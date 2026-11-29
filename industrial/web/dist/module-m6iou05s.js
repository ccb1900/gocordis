let Qr = null;
function Pv(e) {
  Qr = e;
}
function We() {
  if (!Qr && typeof globalThis < "u" && (Qr = globalThis.__CORDIS_CONSOLE ?? null), !Qr)
    throw new Error("[industrial-designer] console facade is not available");
  return Qr;
}
const f = (...e) => We().jsxRuntime.jsx(...e), S = (...e) => We().jsxRuntime.jsxs(...e), Cr = (e) => We().jsxRuntime.jsx(We().jsxRuntime.Fragment, e), ru = (...e) => We().React.createElement(...e), z = (...e) => We().React.useCallback(...e), qe = (...e) => We().React.useEffect(...e), Ir = (...e) => We().React.useMemo(...e), $e = (...e) => We().React.useRef(...e), C = (...e) => We().React.useState(...e), me = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, i) => a == null ? void 0 : a[i], We().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return ru(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, Ne = me("Alert"), F = me("Button"), Mu = me("Divider"), Ov = me("Drawer"), Zh = me("Empty"), tu = Object.assign(me("Form"), {
  Item: me("Form.Item"),
  useForm: (...e) => We().antd.Form.useForm(...e)
}), K = Object.assign(me("Input"), {
  Number: me("InputNumber"),
  TextArea: me("Input.TextArea"),
  Password: me("Input.Password")
}), wt = me("InputNumber"), Nv = Object.assign(me("Layout"), {
  Header: me("Layout.Header"),
  Content: me("Layout.Content")
}), Pr = me("Modal"), Ke = me("Select"), Y = me("Space"), ep = me("Spin"), nt = me("Switch"), Fe = me("Table"), er = me("Tag"), B = Object.assign(me("Typography"), {
  Title: me("Typography.Title"),
  Text: me("Typography.Text"),
  Paragraph: me("Typography.Paragraph")
}), Dv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = We().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), rp = 148, tp = 46, $u = {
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
}, Lu = (e) => $u[e] ?? $u[e.split(".")[0]] ?? "#4d6bfe";
function np(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function Mv(e, r = /* @__PURE__ */ new Map(), t, n) {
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
          fill: Lu(u),
          stroke: i.has(s.id) ? "#ff4d4f" : c ? "#111111" : Lu(u),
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
      id: np(s),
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
const Yr = 20;
function ap(e, r) {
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
      x: Math.round(s / Yr) * Yr,
      y: Math.round(o / Yr) * Yr
    });
  }
  return a;
}
function $v(e, r) {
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
        size: [rp, tp],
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
      { type: "grid-line", size: Yr, stroke: "#e8edf4" },
      { type: "minimap", size: [180, 110], position: "right-bottom" },
      { type: "snapline", lineWidth: 1, stroke: "#4d6bfe" }
    ],
    behaviors: ip()
  };
}
const Lv = "__industrial_drag_target__", jv = "__industrial_connect_source__", Xt = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, ju = (e, r) => {
  var l, d;
  if (r.targetType !== "node" || !((l = r.target) != null && l.id)) return !1;
  const t = ((d = e.gestureOrigin) == null ? void 0 : d.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((h) => String(h.id) === n), i = a == null ? void 0 : a.style;
  if (typeof (i == null ? void 0 : i.x) != "number" || typeof i.y != "number") return !1;
  const [s, o] = e.graph.getCanvasByClient([t.x, t.y]), u = Math.abs(s - i.x), c = Math.abs(o - i.y);
  return Math.abs(u - rp / 2) <= 14 && c <= tp / 2 + 10;
};
function ip(e = {}) {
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
    (d = e.onAlign) == null || d.call(e, ap(u, i));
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
      state: Lv,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !ju(e, n) && !Xt(e, n),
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
      state: jv,
      enable: (n) => Xt(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : ju(e, n) ? (r.armed = !0, !0) : !1,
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
const Fv = (e) => {
  var t;
  const r = e;
  return (r == null ? void 0 : r.targetType) === "node" ? (t = r.target) == null ? void 0 : t.id : void 0;
};
function zv(e) {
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
    onDeleteNodeById: v,
    onDuplicateNode: g,
    onDeleteEdgeById: p
  } = e, b = $e(null), R = $e(null), O = $e(!1), I = $e(!1), D = $e({ armed: !1 }), M = $e(null), [m, T] = C(null), [$, Q] = C([]), G = $e({ onSelect: s, onDropNode: o, onCreateEdge: u, onPositions: c });
  G.current = { onSelect: s, onDropNode: o, onCreateEdge: u, onPositions: c, onSelectIds: l, onSelectEdge: h };
  const j = a.length ? a : n ? [n] : [], J = Ir(
    () => Mv(r, t, j, i),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, i]
  ), L = $e(J);
  L.current = J;
  const V = $e(/* @__PURE__ */ new Set());
  V.current = new Set(r.nodes.map((k) => k.id)), qe(() => {
    const k = (E) => {
      E.code === "Space" && !E.repeat && (I.current = !0);
    }, H = (E) => {
      E.code === "Space" && (I.current = !1);
    }, W = () => {
      I.current = !1;
    };
    return window.addEventListener("keydown", k), window.addEventListener("keyup", H), window.addEventListener("blur", W), () => {
      window.removeEventListener("keydown", k), window.removeEventListener("keyup", H), window.removeEventListener("blur", W);
    };
  }, []), qe(() => {
    const k = b.current;
    if (!k || O.current) return;
    let H = !1;
    return import("./esm-D9LxQ96V.js").then(({ Graph: W }) => {
      if (H || !b.current || O.current) return;
      const E = $v(L.current, k), w = new W({
        ...E,
        behaviors: ip({
          graph: {
            getNodeData: () => {
              var P;
              return ((P = R.current) == null ? void 0 : P.getNodeData()) ?? [];
            },
            getCanvasByClient: (P) => {
              var Z;
              const U = ((Z = R.current) == null ? void 0 : Z.getCanvasByClient(P)) ?? P;
              return [U[0], U[1]];
            }
          },
          isPanModifier: () => I.current,
          gestureOrigin: () => M.current,
          connectionState: D.current,
          allowedIds: () => V.current,
          onPositions: (P) => G.current.onPositions(P),
          onAlign: (P) => Q((U) => P.length > 0 ? P : U),
          onSelectIds: (P) => l == null ? void 0 : l(P),
          onCreateEdge: (P, U) => G.current.onCreateEdge(P, U)
        })
      });
      w.on("node:click", (P) => {
        const U = Fv(P);
        U && G.current.onSelect(U);
      }), w.on("edge:click", (P) => {
        var Z, we, Pe;
        const U = P;
        (Pe = (we = G.current).onSelectEdge) == null || Pe.call(we, ((Z = U.target) == null ? void 0 : Z.id) ?? null);
      }), w.on("node:contextmenu", (P) => {
        var Z, we, Pe;
        const U = P;
        (Z = U.target) != null && Z.id && T({
          x: ((we = U.client) == null ? void 0 : we.x) ?? 0,
          y: ((Pe = U.client) == null ? void 0 : Pe.y) ?? 0,
          type: "node",
          id: U.target.id
        });
      }), w.on("edge:contextmenu", (P) => {
        var Z, we, Pe;
        const U = P;
        (Z = U.target) != null && Z.id && T({
          x: ((we = U.client) == null ? void 0 : we.x) ?? 0,
          y: ((Pe = U.client) == null ? void 0 : Pe.y) ?? 0,
          type: "edge",
          id: U.target.id
        });
      }), w.on("canvas:click", () => G.current.onSelect(null)), w.on("pointerdown", (P) => {
        const U = P;
        M.current = U.client ? { x: U.client.x, y: U.client.y } : null;
      }), w.on("pointerup", () => {
        queueMicrotask(() => {
          D.current.armed = !1, M.current = null;
        });
      }), R.current = w, k.__industrialGraph = w, d == null || d(w), O.current = !0, w.render();
    }), () => {
      H = !0;
    };
  }, []), qe(() => {
    const k = R.current;
    !k || !O.current || (k.setData(J), k.draw());
  }, [J]), qe(() => () => {
    var k;
    (k = R.current) == null || k.destroy(), R.current = null, O.current = !1;
  }, []);
  const ee = () => {
    const k = R.current;
    if (!k) return;
    const H = k.getNodeData().map((w) => ({
      id: String(w.id),
      data: w.data ?? {},
      style: w.style ?? {}
    })), W = nu({ nodes: H }, V.current);
    G.current.onPositions(W);
    const E = ap(W);
    Q(E.length > 0 ? E : ["已对齐到网格"]);
  };
  return /* @__PURE__ */ f("div", { className: "industrial-canvas-wrap", children: /* @__PURE__ */ S("div", { className: "industrial-graph", children: [
    /* @__PURE__ */ f(
      "div",
      {
        ref: b,
        className: "industrial-graph-host",
        onDragOver: (k) => k.preventDefault(),
        onDrop: (k) => {
          k.preventDefault();
          const H = k.dataTransfer.getData("application/x-industrial-node") || k.dataTransfer.getData("text/plain");
          if (!H) return;
          const W = R.current, E = b.current;
          if (!W || !E) return;
          const w = E.getBoundingClientRect(), P = W.getCanvasByViewport([
            k.clientX - w.left,
            k.clientY - w.top
          ]);
          G.current.onDropNode(H, P[0], P[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    m && /* @__PURE__ */ f("div", { className: "industrial-context-menu", style: { left: m.x, top: m.y }, children: m.type === "node" ? /* @__PURE__ */ S(Cr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        g == null || g(m.id), T(null);
      }, children: "复制节点" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        v == null || v(m.id), T(null);
      }, children: "删除节点" })
    ] }) : /* @__PURE__ */ S(Cr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        h == null || h(m.id), T(null);
      }, children: "编辑连线" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        p == null || p(m.id), T(null);
      }, children: "删除连线" })
    ] }) }),
    $.length > 0 && /* @__PURE__ */ S("div", { className: "industrial-align-guide", "data-testid": "align-guide", children: [
      "已对齐 ",
      $.join(" · ")
    ] }),
    /* @__PURE__ */ S("div", { className: "industrial-graph-hint", children: [
      "红色节点=最近运行失败 · Shift+点击多选 · 框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ f("button", { type: "button", "data-testid": "designer-snap", onClick: ee, children: "对齐到网格" })
    ] })
  ] }) });
}
function Gv({ descriptors: e, loading: r, error: t, onAdd: n }) {
  const a = /* @__PURE__ */ new Map();
  for (const s of e) {
    const o = s.category.split(".")[0] || "General", u = a.get(o) ?? [];
    u.push(s), a.set(o, u);
  }
  const i = (s, o) => {
    s.dataTransfer.setData("application/x-industrial-node", o.nodeTypeId), s.dataTransfer.setData("text/plain", o.nodeTypeId), s.dataTransfer.effectAllowed = "copy";
  };
  return /* @__PURE__ */ S("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ f(B.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ f(B.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ f(ep, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ f(B.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ f(Zh, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([s, o]) => /* @__PURE__ */ S("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ f(B.Text, { strong: !0, style: { fontSize: 12 }, children: s }),
      o.map((u) => /* @__PURE__ */ S(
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
            /* @__PURE__ */ S("div", { className: "industrial-palette-node-meta", children: [
              /* @__PURE__ */ f(er, { bordered: !1, color: "blue", children: u.version }),
              /* @__PURE__ */ f(B.Text, { type: "secondary", style: { fontSize: 11 }, children: u.nodeTypeId })
            ] }),
            /* @__PURE__ */ S("div", { className: "industrial-palette-node-ports", children: [
              u.inputs.map((c) => /* @__PURE__ */ S(er, { bordered: !1, color: "default", children: [
                "in ",
                c.name,
                ": ",
                c.type
              ] }, `in-${c.name}`)),
              u.outputs.map((c) => /* @__PURE__ */ S(er, { bordered: !1, color: "green", children: [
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
function Bv(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function Zt(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: Bv(e), x: t, y: n };
}
function ir(e, r) {
  return e.get(r);
}
function qt(e, r, t) {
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
function sp(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function Uv(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((l) => l.id === r.source), i = e.nodes.find((l) => l.id === r.target);
  if (!a || !i)
    return { definition: e, issue: Ue(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((l) => sp(l, r)))
    return { definition: e };
  const s = ir(t, a.type), o = ir(t, i.type);
  if (!s || !o)
    return { definition: e, issue: Ue(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const u = qt(s, r.sourcePort, "outputs"), c = qt(o, r.targetPort, "inputs");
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
function Kv(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function Vv(e, r, t) {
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
function Hv(e) {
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
function Fu(e, r, t) {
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
    const v = qt(d, o.sourcePort, "outputs"), g = qt(h, o.targetPort, "inputs");
    if (!v || !g) {
      n.push(Ue(`edges.${u}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    lu(v.type, g.type) || n.push(Ue(
      `edges.${u}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${v.type} → ${g.type} is not a legal connection`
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
  const s = Hv(e);
  return s && n.push(Ue(`nodes.${s[0]}`, "GRAPH_CYCLE", `cycle: ${s.join(" → ")}`)), n;
}
const au = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function Wv(e) {
  const r = au(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function op(e) {
  return e.format === "resource" ? "resource" : Array.isArray(e.enum) && e.enum.length > 0 ? "enum" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "boolean" : e.type === "array" && au(e.items).type === "string" ? "string-list" : e.type === "object" && au(e.additionalProperties).type === "string" ? "key-value" : e.type === "object" || e.type === "array" ? "json" : "text";
}
function iu(e) {
  return e === null || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, r]) => r != null && typeof r != "object").map(([r, t]) => ({ key: r, value: String(t) }));
}
function zu(e) {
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
function Qv(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const [n, a] of Object.entries(e))
    if (op(a) === "key-value")
      for (const i of iu(r[n]))
        i.key.trim() && t.add(i.key.trim());
  return [...t];
}
function Yv({
  value: e,
  onChange: r,
  valueOptions: t,
  keyTitle: n = "目标字段",
  valueTitle: a = "来源字段",
  testId: i
}) {
  const s = JSON.stringify(e ?? {}), [o, u] = C(() => iu(e)), [c, l] = C(s);
  qe(() => {
    s !== c && (u(iu(e)), l(s));
  }, [s, c, e]);
  const d = (v) => {
    u(v), r == null || r(zu(v).record);
  }, { duplicateKeys: h } = zu(o);
  return /* @__PURE__ */ S("div", { "data-testid": i, className: "industrial-kv-editor", children: [
    o.map((v, g) => /* @__PURE__ */ S("div", { className: "industrial-kv-row", children: [
      /* @__PURE__ */ f(
        K,
        {
          "aria-label": `${n} ${g + 1}`,
          value: v.key,
          placeholder: n,
          onChange: (p) => d(o.map((b, R) => R === g ? { ...b, key: p.target.value } : b))
        }
      ),
      t && t.length > 0 ? /* @__PURE__ */ f(
        Ke,
        {
          "aria-label": `${a} ${g + 1}`,
          value: v.value || void 0,
          placeholder: a,
          options: t.map((p) => ({ label: p, value: p })),
          onChange: (p) => d(o.map((b, R) => R === g ? { ...b, value: p ?? "" } : b))
        }
      ) : /* @__PURE__ */ f(
        K,
        {
          "aria-label": `${a} ${g + 1}`,
          value: v.value,
          placeholder: a,
          onChange: (p) => d(o.map((b, R) => R === g ? { ...b, value: p.target.value } : b))
        }
      ),
      /* @__PURE__ */ f(
        F,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除 ${g + 1}`,
          onClick: () => d(o.filter((p, b) => b !== g)),
          children: "删"
        }
      )
    ] }, g)),
    /* @__PURE__ */ f(
      F,
      {
        size: "small",
        type: "dashed",
        block: !0,
        onClick: () => d([...o, { key: "", value: "" }]),
        children: "添加字段"
      }
    ),
    h.length > 0 && /* @__PURE__ */ S(B.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      h.join("、")
    ] })
  ] });
}
function Jv({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(vt(e)), [i, s] = C(() => vt(e)), [o, u] = C(a);
  qe(() => {
    a !== o && (s(vt(e)), u(a));
  }, [a, o, e]);
  const c = (l) => {
    s(l), r == null || r(vt(l));
  };
  return /* @__PURE__ */ S("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ f("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((l) => /* @__PURE__ */ f("option", { value: l }, l)) }),
    i.map((l, d) => /* @__PURE__ */ S("div", { className: "industrial-list-row", children: [
      /* @__PURE__ */ f(
        K,
        {
          "aria-label": `字段 ${d + 1}`,
          value: l,
          list: `${n ?? "list"}-suggestions`,
          onChange: (h) => c(i.map((v, g) => g === d ? h.target.value : v))
        }
      ),
      /* @__PURE__ */ f(
        F,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除 ${d + 1}`,
          onClick: () => c(i.filter((h, v) => v !== d)),
          children: "删"
        }
      )
    ] }, d)),
    /* @__PURE__ */ f(F, { size: "small", type: "dashed", block: !0, onClick: () => c([...i, ""]), children: "添加字段" }),
    i.length === 0 && /* @__PURE__ */ f(B.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function Xv({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = C(t), [i, s] = C(null);
  qe(() => {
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
  return /* @__PURE__ */ S("div", { children: [
    /* @__PURE__ */ f(K.TextArea, { rows: 5, value: n, onChange: (u) => o(u.target.value) }),
    i && /* @__PURE__ */ f(B.Text, { type: "danger", style: { fontSize: 11 }, children: i })
  ] });
}
function Zv({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: i }) {
  const s = t.filter((u) => u.enabled !== !1 && (!n || u.type === n)).map((u) => ({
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
          s.map((u) => /* @__PURE__ */ f("option", { value: u.value, children: u.label }, u.value))
        ]
      }
    ),
    o && /* @__PURE__ */ S(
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
    /* @__PURE__ */ f(F, { type: "link", size: "small", "data-testid": "resource-picker-create", onClick: i, children: "新建资源" })
  ] });
}
function eg({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: i, config: s, onCreateResource: o }) {
  let u, c = "value";
  switch (op(r)) {
    case "resource":
      u = /* @__PURE__ */ f(
        Zv,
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
        Ke,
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
      u = /* @__PURE__ */ f(nt, {}), c = "checked";
      break;
    case "key-value":
      u = /* @__PURE__ */ f(
        Yv,
        {
          testId: `field-${e}`,
          valueOptions: Wv(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      u = /* @__PURE__ */ f(Jv, { testId: `field-${e}`, suggestions: Qv(i, s) });
      break;
    case "json":
      u = /* @__PURE__ */ f(Xv, {});
      break;
    default:
      u = /* @__PURE__ */ f(K, { placeholder: r.description });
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
function rg(e) {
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
    onSelectNode: v,
    onCreateResource: g,
    selectedEdgeId: p,
    sampleLines: b
  } = e, [R] = tu.useForm(), [O, I] = C("{}"), [D, M] = C(null), [m, T] = C(), [$, Q] = C(), [G, j] = C(!1), [J, L] = C(!1);
  qe(() => {
    R.setFieldsValue((r == null ? void 0 : r.config) ?? {}), I(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), M(null);
  }, [R, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const V = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), ee = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), xe = () => {
    if (ee.length > 0) {
      R.validateFields().then((E) => u(Kv((r == null ? void 0 : r.config) ?? {}, E)));
      return;
    }
    try {
      const E = JSON.parse(O);
      if (E === null || typeof E != "object" || Array.isArray(E))
        throw new Error("配置必须是 JSON 对象");
      M(null), u(E);
    } catch (E) {
      M(E.message);
    }
  }, H = (r && !G ? a.map((E, w) => ({ edge: E, index: w })).filter(({ edge: E }) => E.source === r.id || E.target === r.id) : a.map((E, w) => ({ edge: E, index: w }))).map(({ edge: E, index: w }) => ({
    ...E,
    index: w,
    key: `${w}:${E.source}->${E.target}`
  })), W = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (E, w) => /* @__PURE__ */ f(
        "select",
        {
          "aria-label": `连线 ${w.index} 起点节点`,
          value: w.source,
          onChange: (P) => h(w.index, { ...w, source: P.target.value }),
          children: n.map((P) => /* @__PURE__ */ f("option", { value: P.id, children: P.id }, P.id))
        }
      )
    },
    {
      title: "终点节点",
      key: "reconnect-target",
      width: 108,
      render: (E, w) => /* @__PURE__ */ f(
        "select",
        {
          "aria-label": `连线 ${w.index} 终点节点`,
          value: w.target,
          onChange: (P) => h(w.index, { ...w, target: P.target.value }),
          children: n.map((P) => /* @__PURE__ */ f("option", { value: P.id, children: P.id }, P.id))
        }
      )
    },
    {
      title: "端口",
      key: "ports",
      render: (E, w) => {
        const P = i.get(w.source), U = i.get(w.target);
        return /* @__PURE__ */ S("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ f(
            Ke,
            {
              size: "small",
              value: w.sourcePort,
              style: { width: 110 },
              onChange: (Z) => h(w.index, { ...w, sourcePort: Z }),
              options: ((P == null ? void 0 : P.outputs) ?? []).map((Z) => ({ label: `${Z.name} (${Z.type})`, value: Z.name }))
            }
          ),
          /* @__PURE__ */ f(
            Ke,
            {
              size: "small",
              value: w.targetPort,
              style: { width: 110 },
              onChange: (Z) => h(w.index, { ...w, targetPort: Z }),
              options: ((U == null ? void 0 : U.inputs) ?? []).map((Z) => ({ label: `${Z.name} (${Z.type})`, value: Z.name }))
            }
          )
        ] });
      }
    },
    {
      title: "",
      key: "actions",
      width: 44,
      render: (E, w) => /* @__PURE__ */ f(F, { danger: !0, size: "small", type: "text", onClick: () => l(w.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ S("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ f(Zh, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ S(Cr, { children: [
      /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ f(B.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ f(B.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ S(Y, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ f(er, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ S(er, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((E) => /* @__PURE__ */ S(er, { color: E.required ? "red" : "default", children: [
          "输入 ",
          E.name,
          " · ",
          E.type
        ] }, `in-${E.name}`)),
        t == null ? void 0 : t.outputs.map((E) => /* @__PURE__ */ S(er, { color: "green", children: [
          "输出 ",
          E.name,
          " · ",
          E.type
        ] }, `out-${E.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && b && b.length > 0 && /* @__PURE__ */ S(Cr, { children: [
        /* @__PURE__ */ f(B.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ f("pre", { className: "industrial-sample-preview", children: b.join(`
`) })
      ] }),
      /* @__PURE__ */ f(tu, { form: R, layout: "vertical", size: "small", style: { marginTop: 12 }, children: ee.map(([E, w]) => /* @__PURE__ */ f(
        eg,
        {
          name: E,
          schema: w,
          required: V.has(E),
          resources: s,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: g
        },
        E
      )) }),
      ee.length === 0 && /* @__PURE__ */ f(B.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ f(F, { type: "link", size: "small", onClick: () => L((E) => !E), children: J ? "收起高级配置" : "高级配置" }),
      J && /* @__PURE__ */ S(Cr, { children: [
        /* @__PURE__ */ f(B.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ f(
          K.TextArea,
          {
            rows: 8,
            value: O,
            style: { marginTop: 6 },
            onChange: (E) => I(E.target.value)
          }
        ),
        D && /* @__PURE__ */ f(B.Text, { type: "danger", style: { fontSize: 12 }, children: D }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ S(B.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ f(F, { type: "primary", block: !0, onClick: xe, children: "应用配置" }),
      /* @__PURE__ */ f(F, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: c, children: "删除节点" })
    ] }),
    p && (() => {
      const E = a.findIndex((P) => `e:${P.source}:${P.sourcePort}>${P.target}:${P.targetPort}` === p);
      if (E < 0) return null;
      const w = a[E];
      return /* @__PURE__ */ f(
        Ne,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${w.source}.${w.sourcePort} → ${w.target}.${w.targetPort}`,
          description: /* @__PURE__ */ f(F, { size: "small", danger: !0, onClick: () => l(E), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ S(Mu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      H.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ f(F, { type: "link", size: "small", onClick: () => j((E) => !E), children: G ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ S(Y, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ S(
        "select",
        {
          "aria-label": "连线起点",
          value: m ?? "",
          onChange: (E) => T(E.target.value || void 0),
          children: [
            /* @__PURE__ */ f("option", { value: "", children: "起点节点" }),
            n.map((E) => /* @__PURE__ */ f("option", { value: E.id, children: E.id }, E.id))
          ]
        }
      ),
      /* @__PURE__ */ S(
        "select",
        {
          "aria-label": "连线终点",
          value: $ ?? "",
          onChange: (E) => Q(E.target.value || void 0),
          children: [
            /* @__PURE__ */ f("option", { value: "", children: "终点节点" }),
            n.map((E) => /* @__PURE__ */ f("option", { value: E.id, children: E.id }, E.id))
          ]
        }
      ),
      /* @__PURE__ */ f(
        F,
        {
          size: "small",
          disabled: !m || !$ || m === $,
          onClick: () => {
            m && $ && d(m, $);
          },
          children: "添加连线"
        }
      )
    ] }),
    a.length === 0 ? /* @__PURE__ */ f(B.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ f(Fe, { size: "small", columns: W, dataSource: H, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ S(Cr, { children: [
      /* @__PURE__ */ S(Mu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((E, w) => /* @__PURE__ */ S("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ f(er, { color: "red", children: E.code }),
        /* @__PURE__ */ S(
          B.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const P = /^nodes\.([^.]+)/.exec(E.path);
              P && v(P[1]);
            },
            children: [
              E.path,
              ": ",
              E.message
            ]
          }
        )
      ] }, `${E.path}-${w}`))
    ] })
  ] });
}
const tg = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class ng extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const le = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, ke = (e) => Array.isArray(e) ? e : [], N = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", Ie = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, _ = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function ze(e) {
  const r = le(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new ng(`${r.code}: ${r.message}`);
  return e;
}
function ag(e) {
  const r = N(e).trim().toLowerCase();
  return tg.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function ig(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = le(e), t = N(_(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: ag(_(r, "type", "portType", "dataType")),
    required: _(r, "required", "isRequired") === !0
  } : null;
}
function Gu(e) {
  const r = ke(e).map(ig).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const sg = (e) => {
  const r = le(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function og(e) {
  const r = le(e), t = N(_(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: N(_(r, "name", "title"), t),
    description: N(_(r, "description", "desc")),
    category: N(_(r, "category", "group"), "General"),
    icon: N(_(r, "icon"), "AppstoreOutlined"),
    version: N(_(r, "version"), "1.0.0"),
    inputs: Gu(_(r, "inputs", "inputPorts", "input_ports")),
    outputs: Gu(_(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: sg(_(r, "configurationSchema", "configSchema", "schema")),
    activityType: N(_(r, "activityType", "activity_type")),
    dependencies: ke(_(r, "dependencies")).map((n) => N(n)).filter(Boolean)
  } : null;
}
function up(e) {
  const r = ze(e), t = Array.isArray(r) ? r : ke(_(le(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(og).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function lp(e) {
  const r = ze(e), t = Array.isArray(r) ? r : ke(_(le(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const i = le(a), s = N(_(i, "id")).trim();
    return !s || n.has(s) ? null : (n.add(s), {
      id: s,
      name: N(_(i, "name"), s),
      type: N(_(i, "type"), "unknown"),
      enabled: i.enabled !== !1,
      credentialId: typeof i.credentialId == "string" ? i.credentialId : null,
      credentialName: typeof i.credentialName == "string" ? i.credentialName : null
    });
  }).filter((a) => a !== null);
}
function cp(e) {
  const r = le(e), t = N(_(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: N(_(r, "name", "title"), t),
    version: Ie(_(r, "version"), 1)
  } : null;
}
function dp(e) {
  const r = ze(e);
  return (Array.isArray(r) ? r : ke(_(le(r), "workflows", "items"))).map(cp).filter((n) => n !== null);
}
function Ct(e) {
  const r = le(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function ug(e) {
  const r = le(e), t = N(_(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = le(_(r, "position", "layout"));
  return {
    id: t,
    type: N(_(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: Ct(_(r, "config", "configuration")),
    x: Ie(_(r, "x") ?? _(n, "x"), 0),
    y: Ie(_(r, "y") ?? _(n, "y"), 0)
  };
}
function lg(e) {
  const r = le(e), t = N(_(r, "source", "from", "sourceId")).trim(), n = N(_(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: N(_(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: N(_(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function Bu(e) {
  const r = ze(e), t = le(r), n = cp(t) ?? { workflowId: "", name: "", version: 1 }, a = ke(_(t, "nodes")).map(ug).filter((u) => u !== null), i = ke(_(t, "edges")).map(lg).filter((u) => u !== null), s = le(_(t, "trigger")), o = {
    kind: N(_(s, "kind", "type"), "manual"),
    cron: _(s, "cron") === void 0 ? null : N(s.cron),
    eventName: _(s, "eventName", "event_name") === void 0 ? null : N(_(s, "eventName", "event_name")),
    config: Ct(_(s, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: i,
    trigger: o,
    resourceReferences: ke(_(t, "resourceReferences", "resource_references")).map((u) => N(u)).filter(Boolean),
    layout: Ct(_(t, "layout"))
  };
}
const Fr = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function cg(e) {
  const r = ze(e);
  return (Array.isArray(r) ? r : ke(_(le(r), "resources", "items"))).map((n) => {
    const a = le(n), i = _(a, "credentialId", "credential_id");
    return {
      id: N(_(a, "id"), "—"),
      name: N(_(a, "name"), "—"),
      type: N(_(a, "type"), "—"),
      provider: N(_(a, "provider"), "—"),
      enabled: Fr(_(a, "enabled")),
      credentialId: i == null ? null : N(i),
      credentialName: _(a, "credentialName") == null ? null : N(_(a, "credentialName")),
      config: Ct(_(a, "config", "configuration"))
    };
  });
}
function fp(e) {
  const r = ze(e);
  return (Array.isArray(r) ? r : ke(_(le(r), "credentials", "items"))).map((n) => {
    const a = le(n);
    return {
      id: N(_(a, "id"), "—"),
      name: N(_(a, "name"), "—"),
      kind: N(_(a, "kind"), "—"),
      version: Ie(_(a, "version"))
    };
  });
}
function dg(e) {
  const r = ze(e);
  return (Array.isArray(r) ? r : ke(_(le(r), "tests", "items"))).map((n) => {
    const a = le(n);
    return {
      resourceId: N(_(a, "resourceId", "resource_id"), "—"),
      ok: Fr(_(a, "ok")),
      detail: N(_(a, "detail"), "")
    };
  });
}
const hp = (e) => {
  if (e == null) return null;
  const r = le(e);
  return Object.keys(r).length === 0 ? null : {
    code: N(_(r, "code"), "OTHER"),
    message: N(_(r, "message"), ""),
    action: N(_(r, "action"), "")
  };
};
function fg(e) {
  const r = ze(e);
  return ke(_(le(r), "triggers", "items")).map((n) => {
    const a = le(n), i = (s) => _(a, s) == null ? null : N(_(a, s));
    return {
      workflowId: N(_(a, "workflowId", "workflow_id"), "—"),
      version: Ie(_(a, "version")),
      kind: N(_(a, "kind"), "manual"),
      cron: i("cron"),
      eventName: i("eventName"),
      timezone: i("timezone"),
      resourceId: i("resourceId"),
      nextRun: i("nextRun"),
      lastStatus: i("lastStatus"),
      lastStartedAt: i("lastStartedAt"),
      lastFireStatus: i("lastFireStatus"),
      lastFireDueAt: i("lastFireDueAt"),
      lastFireAttempts: _(a, "lastFireAttempts") == null ? null : Ie(_(a, "lastFireAttempts")),
      skippedFires: _(a, "skippedFires") == null ? null : Ie(_(a, "skippedFires")),
      backlogTruncated: _(a, "backlogTruncated") == null ? null : _(a, "backlogTruncated") === !0,
      lastError: i("lastError")
    };
  });
}
function hg(e) {
  if (e == null) return null;
  const r = ze(e), t = le(r);
  if (Object.keys(t).length === 0) return null;
  const n = ke(_(t, "files")).map((i) => {
    const s = le(i);
    return {
      path: N(_(s, "path"), "—"),
      sourceDate: N(_(s, "sourceDate"), ""),
      inLedger: Fr(_(s, "inLedger")),
      expectedTargets: Ie(_(s, "expectedTargets")),
      succeededTargets: Ie(_(s, "succeededTargets")),
      incompleteTargets: Ie(_(s, "incompleteTargets")),
      missingTargets: N(_(s, "missingTargets"), ""),
      wouldSkip: Fr(_(s, "wouldSkip")),
      wouldCollect: Fr(_(s, "wouldCollect")),
      duplicateRisk: Fr(_(s, "duplicateRisk"))
    };
  }), a = le(_(t, "summary"));
  return {
    resourceId: N(_(t, "resourceId"), "—"),
    from: N(_(t, "from"), ""),
    to: N(_(t, "to"), ""),
    files: n,
    summary: {
      discovered: Ie(_(a, "discovered")),
      alreadyComplete: Ie(_(a, "alreadyComplete")),
      needsCollection: Ie(_(a, "needsCollection")),
      duplicateRisk: Ie(_(a, "duplicateRisk"))
    }
  };
}
function pg(e) {
  const r = ze(e);
  return (Array.isArray(r) ? r : ke(_(le(r), "files", "items"))).map((n) => {
    const a = le(n);
    return {
      id: N(_(a, "id"), "—"),
      path: N(_(a, "path"), "—"),
      identityKey: N(_(a, "identityKey"), ""),
      sourceResourceId: N(_(a, "sourceResourceId"), ""),
      length: Ie(_(a, "length")),
      sourceDate: N(_(a, "sourceDate"), ""),
      collectedAt: N(_(a, "collectedAt"), ""),
      status: N(_(a, "status"), "—"),
      deliveries: ke(_(a, "deliveries")).map((i) => {
        const s = le(i);
        return {
          id: N(_(s, "id"), "—"),
          collectionFileId: N(_(s, "collectionFileId"), ""),
          targetId: N(_(s, "targetId"), "—"),
          targetKind: N(_(s, "targetKind"), "record"),
          status: N(_(s, "status"), "—"),
          attempts: Ie(_(s, "attempts")),
          records: Ie(_(s, "records")),
          error: _(s, "error") == null ? null : N(_(s, "error")),
          accepted: Ie(_(s, "accepted")),
          rejected: Ie(_(s, "rejected")),
          warnings: Ie(_(s, "warnings")),
          diagnosis: hp(_(s, "diagnosis"))
        };
      })
    };
  });
}
function vg(e) {
  const r = ze(e), t = le(r), n = ke(_(t, "runs")).map((i) => {
    const s = le(i);
    return {
      id: N(_(s, "id"), "—"),
      workflowId: N(_(s, "workflowId", "workflow_id"), "—"),
      status: N(_(s, "status"), "—"),
      startedAt: N(_(s, "startedAt", "started_at"), ""),
      finishedAt: _(s, "finishedAt", "finished_at") == null ? null : N(_(s, "finishedAt", "finished_at")),
      error: _(s, "error") == null ? null : N(_(s, "error"))
    };
  }), a = ke(_(t, "deliveries")).map((i) => {
    const s = le(i);
    return {
      id: N(_(s, "id"), "—"),
      collectionFileId: N(_(s, "collectionFileId", "collection_file_id"), ""),
      targetId: N(_(s, "targetId", "target_id"), "—"),
      targetKind: N(_(s, "targetKind", "target_kind"), "record"),
      status: N(_(s, "status"), "—"),
      attempts: Ie(_(s, "attempts")),
      records: Ie(_(s, "records")),
      error: _(s, "error") == null ? null : N(_(s, "error")),
      diagnosis: hp(_(s, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function gg(e) {
  if (e == null) return null;
  const r = ze(e), t = le(r);
  if (Object.keys(t).length === 0) return null;
  const n = ke(_(t, "nodes")).slice(0, 64).map((a) => {
    const i = le(a);
    return {
      nodeId: N(_(i, "nodeId", "node_id"), "—"),
      status: N(_(i, "status"), "—"),
      records: Ie(_(i, "records")),
      files: Ie(_(i, "files")),
      error: _(i, "error") == null ? null : N(_(i, "error"), void 0),
      samples: ke(_(i, "samples")).slice(0, 3).map((s) => N(s))
    };
  });
  return {
    status: N(_(t, "status"), "—"),
    error: _(t, "error") == null ? null : N(_(t, "error"), void 0),
    executed: ke(_(t, "executed")).map((a) => N(a)),
    instanceId: _(t, "instanceId") == null ? null : N(_(t, "instanceId"), void 0),
    definitionId: _(t, "definitionId") == null ? null : N(_(t, "definitionId"), void 0),
    nodes: n
  };
}
const yg = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], mg = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function bg({
  open: e,
  onClose: r,
  trigger: t,
  resourceIds: n,
  onSave: a,
  ctx: i,
  workflowId: s
}) {
  const [o, u] = C(t), [c, l] = C([]), [d, h] = C(null);
  qe(() => {
    u(t);
  }, [t]), qe(() => {
    e && i.hubQuery("industrial/trigger-status").then((p) => l(fg(p))).catch((p) => h(p instanceof Error ? p.message : String(p)));
  }, [i, e]);
  const v = c.find((p) => p.workflowId === s);
  return /* @__PURE__ */ f(
    Pr,
    {
      open: e,
      title: "触发器配置",
      okText: "保存触发器",
      cancelText: "取消",
      onCancel: r,
      onOk: () => {
        var p, b;
        if (o.kind === "schedule" && !((p = o.cron) != null && p.trim())) {
          h("定时运行需要填写 cron 表达式");
          return;
        }
        if (o.kind === "event" && !((b = o.eventName) != null && b.trim())) {
          h("事件触发需要填写事件名称");
          return;
        }
        if (o.kind === "file" && !Uu(o)) {
          h("监听单个文件需要选择运行资源");
          return;
        }
        h(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ S(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ S(Y, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(B.Text, { children: "触发方式" }),
          /* @__PURE__ */ f(Y, { wrap: !0, children: yg.map((p) => /* @__PURE__ */ f(
            F,
            {
              type: o.kind === p.value ? "primary" : "default",
              onClick: () => u({ ...o, kind: p.value }),
              children: p.label
            },
            p.value
          )) })
        ] }),
        /* @__PURE__ */ f(Y, { wrap: !0, children: /* @__PURE__ */ f(
          Ke,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: Uu(o),
            options: n.map((p) => ({ value: p, label: p })),
            onChange: (p) => u({
              ...o,
              config: { ...o.config, resourceId: p ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ S(Y, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(B.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ S(Y, { wrap: !0, children: [
            /* @__PURE__ */ f(B.Text, { children: "常用" }),
            mg.map((p) => /* @__PURE__ */ f(
              F,
              {
                size: "small",
                onClick: () => u({ ...o, cron: p.cron }),
                children: p.label
              },
              p.cron
            ))
          ] }),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "Cron 表达式",
              placeholder: "分 时 日 月 周，例如 0 2 * * *",
              value: o.cron ?? "",
              onChange: (p) => u({ ...o, cron: p.target.value })
            }
          ),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "调度时区",
              placeholder: "时区（默认 UTC，例如 Asia/Shanghai）",
              value: _g(o),
              onChange: (p) => u({
                ...o,
                config: { ...o.config, timezone: p.target.value }
              })
            }
          ),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "事件名称",
              placeholder: "事件名称",
              value: o.eventName ?? "",
              onChange: (p) => u({ ...o, eventName: p.target.value })
            }
          ),
          /* @__PURE__ */ S(B.Text, { type: "secondary", children: [
            "下次运行：",
            (v == null ? void 0 : v.nextRun) ?? "尚未发布定时触发器"
          ] })
        ] }),
        v && /* @__PURE__ */ f(
          Fe,
          {
            rowKey: "workflowId",
            dataSource: [v],
            pagination: !1,
            columns: [
              { title: "时区", dataIndex: "timezone", render: (p) => p ?? "UTC" },
              { title: "状态", dataIndex: "lastStatus", render: (p) => p ?? "未运行" },
              { title: "上次运行", dataIndex: "lastStartedAt", render: (p) => p ?? "—" },
              {
                title: "触发点",
                dataIndex: "lastFireStatus",
                render: (p, b) => b.lastFireStatus ? `${b.lastFireStatus} · ${b.lastFireDueAt ?? "—"} · ${b.lastFireAttempts ?? 0} 次` + (b.skippedFires ? ` · 跳过≥${b.skippedFires}` : "") + (b.backlogTruncated ? " · 积压扫描截断" : "") : "—"
              },
              { title: "错误", dataIndex: "lastError", render: (p) => p ?? "—" }
            ]
          }
        ),
        d && /* @__PURE__ */ f(Ne, { type: "error", showIcon: !0, message: d })
      ] })
    }
  );
}
function Uu(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function _g(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function wg({
  open: e,
  onClose: r,
  ctx: t,
  workflowId: n,
  resourceId: a,
  lookbackDays: i
}) {
  const [s, o] = C(null), [u, c] = C(null), [l, d] = C(!1), h = z(async () => {
    d(!0), c(null);
    try {
      await t.hubCommand("industrial/preview-backfill", {
        workflowId: n,
        resourceId: a,
        lookbackDays: i
      }), o(hg(await t.hubQuery("industrial/backfill-preview")));
    } catch (v) {
      c(v instanceof Error ? v.message : String(v));
    } finally {
      d(!1);
    }
  }, [t, i, a, n]);
  return /* @__PURE__ */ f(
    Pr,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ f(F, { loading: l, onClick: () => void h(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ f(F, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ S(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ S(Y, { children: [
          /* @__PURE__ */ S(F, { type: "primary", loading: l, onClick: () => void h(), children: [
            "扫描最近 ",
            i,
            " 天"
          ] }),
          /* @__PURE__ */ S(B.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        u && /* @__PURE__ */ f(Ne, { type: "error", showIcon: !0, message: u }),
        s && /* @__PURE__ */ S(Cr, { children: [
          /* @__PURE__ */ S(B.Text, { children: [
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
            Fe,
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
                  render: (v, g) => g.wouldSkip ? "跳过" : g.duplicateRisk ? "仅补缺失目标" : "采集"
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
function Ig(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function cu(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var nn, Ku;
function qg() {
  if (Ku) return nn;
  Ku = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return nn = e, nn;
}
var an, Vu;
function zr() {
  if (Vu) return an;
  Vu = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return an = e, an;
}
var sn, Hu;
function Tt() {
  if (Hu) return sn;
  Hu = 1;
  var e = zr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return sn = r, sn;
}
var on, Wu;
function Cg() {
  if (Wu) return on;
  Wu = 1;
  var e = Tt(), r = Array.prototype, t = r.splice;
  function n(a) {
    var i = this.__data__, s = e(i, a);
    if (s < 0)
      return !1;
    var o = i.length - 1;
    return s == o ? i.pop() : t.call(i, s, 1), --this.size, !0;
  }
  return on = n, on;
}
var un, Qu;
function Eg() {
  if (Qu) return un;
  Qu = 1;
  var e = Tt();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return un = r, un;
}
var ln, Yu;
function Sg() {
  if (Yu) return ln;
  Yu = 1;
  var e = Tt();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return ln = r, ln;
}
var cn, Ju;
function xg() {
  if (Ju) return cn;
  Ju = 1;
  var e = Tt();
  function r(t, n) {
    var a = this.__data__, i = e(a, t);
    return i < 0 ? (++this.size, a.push([t, n])) : a[i][1] = n, this;
  }
  return cn = r, cn;
}
var dn, Xu;
function kt() {
  if (Xu) return dn;
  Xu = 1;
  var e = qg(), r = Cg(), t = Eg(), n = Sg(), a = xg();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, dn = i, dn;
}
var fn, Zu;
function Rg() {
  if (Zu) return fn;
  Zu = 1;
  var e = kt();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return fn = r, fn;
}
var hn, el;
function Tg() {
  if (el) return hn;
  el = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return hn = e, hn;
}
var pn, rl;
function kg() {
  if (rl) return pn;
  rl = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return pn = e, pn;
}
var vn, tl;
function Ag() {
  if (tl) return vn;
  tl = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return vn = e, vn;
}
var gn, nl;
function pp() {
  if (nl) return gn;
  nl = 1;
  var e = typeof gt == "object" && gt && gt.Object === Object && gt;
  return gn = e, gn;
}
var yn, al;
function sr() {
  if (al) return yn;
  al = 1;
  var e = pp(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return yn = t, yn;
}
var mn, il;
function Gr() {
  if (il) return mn;
  il = 1;
  var e = sr(), r = e.Symbol;
  return mn = r, mn;
}
var bn, sl;
function Pg() {
  if (sl) return bn;
  sl = 1;
  var e = Gr(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, a = e ? e.toStringTag : void 0;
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
var _n, ol;
function Og() {
  if (ol) return _n;
  ol = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return _n = t, _n;
}
var wn, ul;
function Or() {
  if (ul) return wn;
  ul = 1;
  var e = Gr(), r = Pg(), t = Og(), n = "[object Null]", a = "[object Undefined]", i = e ? e.toStringTag : void 0;
  function s(o) {
    return o == null ? o === void 0 ? a : n : i && i in Object(o) ? r(o) : t(o);
  }
  return wn = s, wn;
}
var In, ll;
function tr() {
  if (ll) return In;
  ll = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return In = e, In;
}
var qn, cl;
function st() {
  if (cl) return qn;
  cl = 1;
  var e = Or(), r = tr(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", i = "[object Proxy]";
  function s(o) {
    if (!r(o))
      return !1;
    var u = e(o);
    return u == n || u == a || u == t || u == i;
  }
  return qn = s, qn;
}
var Cn, dl;
function Ng() {
  if (dl) return Cn;
  dl = 1;
  var e = sr(), r = e["__core-js_shared__"];
  return Cn = r, Cn;
}
var En, fl;
function Dg() {
  if (fl) return En;
  fl = 1;
  var e = Ng(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return En = t, En;
}
var Sn, hl;
function vp() {
  if (hl) return Sn;
  hl = 1;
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
var xn, pl;
function Mg() {
  if (pl) return xn;
  pl = 1;
  var e = st(), r = Dg(), t = tr(), n = vp(), a = /[\\^$.*+?()[\]{}|]/g, i = /^\[object .+?Constructor\]$/, s = Function.prototype, o = Object.prototype, u = s.toString, c = o.hasOwnProperty, l = RegExp(
    "^" + u.call(c).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function d(h) {
    if (!t(h) || r(h))
      return !1;
    var v = e(h) ? l : i;
    return v.test(n(h));
  }
  return xn = d, xn;
}
var Rn, vl;
function $g() {
  if (vl) return Rn;
  vl = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return Rn = e, Rn;
}
var Tn, gl;
function Nr() {
  if (gl) return Tn;
  gl = 1;
  var e = Mg(), r = $g();
  function t(n, a) {
    var i = r(n, a);
    return e(i) ? i : void 0;
  }
  return Tn = t, Tn;
}
var kn, yl;
function du() {
  if (yl) return kn;
  yl = 1;
  var e = Nr(), r = sr(), t = e(r, "Map");
  return kn = t, kn;
}
var An, ml;
function At() {
  if (ml) return An;
  ml = 1;
  var e = Nr(), r = e(Object, "create");
  return An = r, An;
}
var Pn, bl;
function Lg() {
  if (bl) return Pn;
  bl = 1;
  var e = At();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Pn = r, Pn;
}
var On, _l;
function jg() {
  if (_l) return On;
  _l = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return On = e, On;
}
var Nn, wl;
function Fg() {
  if (wl) return Nn;
  wl = 1;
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
var Dn, Il;
function zg() {
  if (Il) return Dn;
  Il = 1;
  var e = At(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var i = this.__data__;
    return e ? i[a] !== void 0 : t.call(i, a);
  }
  return Dn = n, Dn;
}
var Mn, ql;
function Gg() {
  if (ql) return Mn;
  ql = 1;
  var e = At(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var i = this.__data__;
    return this.size += this.has(n) ? 0 : 1, i[n] = e && a === void 0 ? r : a, this;
  }
  return Mn = t, Mn;
}
var $n, Cl;
function Bg() {
  if (Cl) return $n;
  Cl = 1;
  var e = Lg(), r = jg(), t = Fg(), n = zg(), a = Gg();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, $n = i, $n;
}
var Ln, El;
function Ug() {
  if (El) return Ln;
  El = 1;
  var e = Bg(), r = kt(), t = du();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return Ln = n, Ln;
}
var jn, Sl;
function Kg() {
  if (Sl) return jn;
  Sl = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return jn = e, jn;
}
var Fn, xl;
function Pt() {
  if (xl) return Fn;
  xl = 1;
  var e = Kg();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Fn = r, Fn;
}
var zn, Rl;
function Vg() {
  if (Rl) return zn;
  Rl = 1;
  var e = Pt();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return zn = r, zn;
}
var Gn, Tl;
function Hg() {
  if (Tl) return Gn;
  Tl = 1;
  var e = Pt();
  function r(t) {
    return e(this, t).get(t);
  }
  return Gn = r, Gn;
}
var Bn, kl;
function Wg() {
  if (kl) return Bn;
  kl = 1;
  var e = Pt();
  function r(t) {
    return e(this, t).has(t);
  }
  return Bn = r, Bn;
}
var Un, Al;
function Qg() {
  if (Al) return Un;
  Al = 1;
  var e = Pt();
  function r(t, n) {
    var a = e(this, t), i = a.size;
    return a.set(t, n), this.size += a.size == i ? 0 : 1, this;
  }
  return Un = r, Un;
}
var Kn, Pl;
function fu() {
  if (Pl) return Kn;
  Pl = 1;
  var e = Ug(), r = Vg(), t = Hg(), n = Wg(), a = Qg();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, Kn = i, Kn;
}
var Vn, Ol;
function Yg() {
  if (Ol) return Vn;
  Ol = 1;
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
var Hn, Nl;
function Ot() {
  if (Nl) return Hn;
  Nl = 1;
  var e = kt(), r = Rg(), t = Tg(), n = kg(), a = Ag(), i = Yg();
  function s(o) {
    var u = this.__data__ = new e(o);
    this.size = u.size;
  }
  return s.prototype.clear = r, s.prototype.delete = t, s.prototype.get = n, s.prototype.has = a, s.prototype.set = i, Hn = s, Hn;
}
var Wn, Dl;
function hu() {
  if (Dl) return Wn;
  Dl = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return Wn = e, Wn;
}
var Qn, Ml;
function gp() {
  if (Ml) return Qn;
  Ml = 1;
  var e = Nr(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return Qn = r, Qn;
}
var Yn, $l;
function Nt() {
  if ($l) return Yn;
  $l = 1;
  var e = gp();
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
var Jn, Ll;
function Dt() {
  if (Ll) return Jn;
  Ll = 1;
  var e = Nt(), r = zr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(i, s, o) {
    var u = i[s];
    (!(n.call(i, s) && r(u, o)) || o === void 0 && !(s in i)) && e(i, s, o);
  }
  return Jn = a, Jn;
}
var Xn, jl;
function ot() {
  if (jl) return Xn;
  jl = 1;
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
var Zn, Fl;
function Jg() {
  if (Fl) return Zn;
  Fl = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return Zn = e, Zn;
}
var ea, zl;
function cr() {
  if (zl) return ea;
  zl = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return ea = e, ea;
}
var ra, Gl;
function Xg() {
  if (Gl) return ra;
  Gl = 1;
  var e = Or(), r = cr(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ra = n, ra;
}
var ta, Bl;
function ut() {
  if (Bl) return ta;
  Bl = 1;
  var e = Xg(), r = cr(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, i = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(s) {
    return r(s) && n.call(s, "callee") && !a.call(s, "callee");
  };
  return ta = i, ta;
}
var na, Ul;
function Ae() {
  if (Ul) return na;
  Ul = 1;
  var e = Array.isArray;
  return na = e, na;
}
var Jr = { exports: {} }, aa, Kl;
function Zg() {
  if (Kl) return aa;
  Kl = 1;
  function e() {
    return !1;
  }
  return aa = e, aa;
}
Jr.exports;
var Vl;
function Br() {
  return Vl || (Vl = 1, function(e, r) {
    var t = sr(), n = Zg(), a = r && !r.nodeType && r, i = a && !0 && e && !e.nodeType && e, s = i && i.exports === a, o = s ? t.Buffer : void 0, u = o ? o.isBuffer : void 0, c = u || n;
    e.exports = c;
  }(Jr, Jr.exports)), Jr.exports;
}
var ia, Hl;
function Mt() {
  if (Hl) return ia;
  Hl = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var i = typeof n;
    return a = a ?? e, !!a && (i == "number" || i != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return ia = t, ia;
}
var sa, Wl;
function pu() {
  if (Wl) return sa;
  Wl = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return sa = r, sa;
}
var oa, Ql;
function ey() {
  if (Ql) return oa;
  Ql = 1;
  var e = Or(), r = pu(), t = cr(), n = "[object Arguments]", a = "[object Array]", i = "[object Boolean]", s = "[object Date]", o = "[object Error]", u = "[object Function]", c = "[object Map]", l = "[object Number]", d = "[object Object]", h = "[object RegExp]", v = "[object Set]", g = "[object String]", p = "[object WeakMap]", b = "[object ArrayBuffer]", R = "[object DataView]", O = "[object Float32Array]", I = "[object Float64Array]", D = "[object Int8Array]", M = "[object Int16Array]", m = "[object Int32Array]", T = "[object Uint8Array]", $ = "[object Uint8ClampedArray]", Q = "[object Uint16Array]", G = "[object Uint32Array]", j = {};
  j[O] = j[I] = j[D] = j[M] = j[m] = j[T] = j[$] = j[Q] = j[G] = !0, j[n] = j[a] = j[b] = j[i] = j[R] = j[s] = j[o] = j[u] = j[c] = j[l] = j[d] = j[h] = j[v] = j[g] = j[p] = !1;
  function J(L) {
    return t(L) && r(L.length) && !!j[e(L)];
  }
  return oa = J, oa;
}
var ua, Yl;
function $t() {
  if (Yl) return ua;
  Yl = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return ua = e, ua;
}
var Xr = { exports: {} };
Xr.exports;
var Jl;
function vu() {
  return Jl || (Jl = 1, function(e, r) {
    var t = pp(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, i = a && a.exports === n, s = i && t.process, o = function() {
      try {
        var u = a && a.require && a.require("util").types;
        return u || s && s.binding && s.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(Xr, Xr.exports)), Xr.exports;
}
var la, Xl;
function lt() {
  if (Xl) return la;
  Xl = 1;
  var e = ey(), r = $t(), t = vu(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return la = a, la;
}
var ca, Zl;
function yp() {
  if (Zl) return ca;
  Zl = 1;
  var e = Jg(), r = ut(), t = Ae(), n = Br(), a = Mt(), i = lt(), s = Object.prototype, o = s.hasOwnProperty;
  function u(c, l) {
    var d = t(c), h = !d && r(c), v = !d && !h && n(c), g = !d && !h && !v && i(c), p = d || h || v || g, b = p ? e(c.length, String) : [], R = b.length;
    for (var O in c)
      (l || o.call(c, O)) && !(p && // Safari 9 has enumerable `arguments.length` in strict mode.
      (O == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      v && (O == "offset" || O == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      g && (O == "buffer" || O == "byteLength" || O == "byteOffset") || // Skip index properties.
      a(O, R))) && b.push(O);
    return b;
  }
  return ca = u, ca;
}
var da, ec;
function Lt() {
  if (ec) return da;
  ec = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return da = r, da;
}
var fa, rc;
function mp() {
  if (rc) return fa;
  rc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return fa = e, fa;
}
var ha, tc;
function ry() {
  if (tc) return ha;
  tc = 1;
  var e = mp(), r = e(Object.keys, Object);
  return ha = r, ha;
}
var pa, nc;
function gu() {
  if (nc) return pa;
  nc = 1;
  var e = Lt(), r = ry(), t = Object.prototype, n = t.hasOwnProperty;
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
var va, ac;
function yr() {
  if (ac) return va;
  ac = 1;
  var e = st(), r = pu();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return va = t, va;
}
var ga, ic;
function xr() {
  if (ic) return ga;
  ic = 1;
  var e = yp(), r = gu(), t = yr();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return ga = n, ga;
}
var ya, sc;
function ty() {
  if (sc) return ya;
  sc = 1;
  var e = ot(), r = xr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return ya = t, ya;
}
var ma, oc;
function ny() {
  if (oc) return ma;
  oc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return ma = e, ma;
}
var ba, uc;
function ay() {
  if (uc) return ba;
  uc = 1;
  var e = tr(), r = Lt(), t = ny(), n = Object.prototype, a = n.hasOwnProperty;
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
var _a, lc;
function Dr() {
  if (lc) return _a;
  lc = 1;
  var e = yp(), r = ay(), t = yr();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return _a = n, _a;
}
var wa, cc;
function iy() {
  if (cc) return wa;
  cc = 1;
  var e = ot(), r = Dr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return wa = t, wa;
}
var Zr = { exports: {} };
Zr.exports;
var dc;
function bp() {
  return dc || (dc = 1, function(e, r) {
    var t = sr(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, i = a && a.exports === n, s = i ? t.Buffer : void 0, o = s ? s.allocUnsafe : void 0;
    function u(c, l) {
      if (l)
        return c.slice();
      var d = c.length, h = o ? o(d) : new c.constructor(d);
      return c.copy(h), h;
    }
    e.exports = u;
  }(Zr, Zr.exports)), Zr.exports;
}
var Ia, fc;
function _p() {
  if (fc) return Ia;
  fc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return Ia = e, Ia;
}
var qa, hc;
function wp() {
  if (hc) return qa;
  hc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, i = 0, s = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (s[i++] = o);
    }
    return s;
  }
  return qa = e, qa;
}
var Ca, pc;
function Ip() {
  if (pc) return Ca;
  pc = 1;
  function e() {
    return [];
  }
  return Ca = e, Ca;
}
var Ea, vc;
function yu() {
  if (vc) return Ea;
  vc = 1;
  var e = wp(), r = Ip(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, i = a ? function(s) {
    return s == null ? [] : (s = Object(s), e(a(s), function(o) {
      return n.call(s, o);
    }));
  } : r;
  return Ea = i, Ea;
}
var Sa, gc;
function sy() {
  if (gc) return Sa;
  gc = 1;
  var e = ot(), r = yu();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Sa = t, Sa;
}
var xa, yc;
function mu() {
  if (yc) return xa;
  yc = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, i = r.length; ++n < a; )
      r[i + n] = t[n];
    return r;
  }
  return xa = e, xa;
}
var Ra, mc;
function jt() {
  if (mc) return Ra;
  mc = 1;
  var e = mp(), r = e(Object.getPrototypeOf, Object);
  return Ra = r, Ra;
}
var Ta, bc;
function qp() {
  if (bc) return Ta;
  bc = 1;
  var e = mu(), r = jt(), t = yu(), n = Ip(), a = Object.getOwnPropertySymbols, i = a ? function(s) {
    for (var o = []; s; )
      e(o, t(s)), s = r(s);
    return o;
  } : n;
  return Ta = i, Ta;
}
var ka, _c;
function oy() {
  if (_c) return ka;
  _c = 1;
  var e = ot(), r = qp();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return ka = t, ka;
}
var Aa, wc;
function Cp() {
  if (wc) return Aa;
  wc = 1;
  var e = mu(), r = Ae();
  function t(n, a, i) {
    var s = a(n);
    return r(n) ? s : e(s, i(n));
  }
  return Aa = t, Aa;
}
var Pa, Ic;
function Ep() {
  if (Ic) return Pa;
  Ic = 1;
  var e = Cp(), r = yu(), t = xr();
  function n(a) {
    return e(a, t, r);
  }
  return Pa = n, Pa;
}
var Oa, qc;
function uy() {
  if (qc) return Oa;
  qc = 1;
  var e = Cp(), r = qp(), t = Dr();
  function n(a) {
    return e(a, t, r);
  }
  return Oa = n, Oa;
}
var Na, Cc;
function ly() {
  if (Cc) return Na;
  Cc = 1;
  var e = Nr(), r = sr(), t = e(r, "DataView");
  return Na = t, Na;
}
var Da, Ec;
function cy() {
  if (Ec) return Da;
  Ec = 1;
  var e = Nr(), r = sr(), t = e(r, "Promise");
  return Da = t, Da;
}
var Ma, Sc;
function Sp() {
  if (Sc) return Ma;
  Sc = 1;
  var e = Nr(), r = sr(), t = e(r, "Set");
  return Ma = t, Ma;
}
var $a, xc;
function dy() {
  if (xc) return $a;
  xc = 1;
  var e = Nr(), r = sr(), t = e(r, "WeakMap");
  return $a = t, $a;
}
var La, Rc;
function Ur() {
  if (Rc) return La;
  Rc = 1;
  var e = ly(), r = du(), t = cy(), n = Sp(), a = dy(), i = Or(), s = vp(), o = "[object Map]", u = "[object Object]", c = "[object Promise]", l = "[object Set]", d = "[object WeakMap]", h = "[object DataView]", v = s(e), g = s(r), p = s(t), b = s(n), R = s(a), O = i;
  return (e && O(new e(new ArrayBuffer(1))) != h || r && O(new r()) != o || t && O(t.resolve()) != c || n && O(new n()) != l || a && O(new a()) != d) && (O = function(I) {
    var D = i(I), M = D == u ? I.constructor : void 0, m = M ? s(M) : "";
    if (m)
      switch (m) {
        case v:
          return h;
        case g:
          return o;
        case p:
          return c;
        case b:
          return l;
        case R:
          return d;
      }
    return D;
  }), La = O, La;
}
var ja, Tc;
function fy() {
  if (Tc) return ja;
  Tc = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, i = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (i.index = n.index, i.input = n.input), i;
  }
  return ja = t, ja;
}
var Fa, kc;
function xp() {
  if (kc) return Fa;
  kc = 1;
  var e = sr(), r = e.Uint8Array;
  return Fa = r, Fa;
}
var za, Ac;
function bu() {
  if (Ac) return za;
  Ac = 1;
  var e = xp();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return za = r, za;
}
var Ga, Pc;
function hy() {
  if (Pc) return Ga;
  Pc = 1;
  var e = bu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return Ga = r, Ga;
}
var Ba, Oc;
function py() {
  if (Oc) return Ba;
  Oc = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Ba = r, Ba;
}
var Ua, Nc;
function vy() {
  if (Nc) return Ua;
  Nc = 1;
  var e = Gr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return Ua = n, Ua;
}
var Ka, Dc;
function Rp() {
  if (Dc) return Ka;
  Dc = 1;
  var e = bu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return Ka = r, Ka;
}
var Va, Mc;
function gy() {
  if (Mc) return Va;
  Mc = 1;
  var e = bu(), r = hy(), t = py(), n = vy(), a = Rp(), i = "[object Boolean]", s = "[object Date]", o = "[object Map]", u = "[object Number]", c = "[object RegExp]", l = "[object Set]", d = "[object String]", h = "[object Symbol]", v = "[object ArrayBuffer]", g = "[object DataView]", p = "[object Float32Array]", b = "[object Float64Array]", R = "[object Int8Array]", O = "[object Int16Array]", I = "[object Int32Array]", D = "[object Uint8Array]", M = "[object Uint8ClampedArray]", m = "[object Uint16Array]", T = "[object Uint32Array]";
  function $(Q, G, j) {
    var J = Q.constructor;
    switch (G) {
      case v:
        return e(Q);
      case i:
      case s:
        return new J(+Q);
      case g:
        return r(Q, j);
      case p:
      case b:
      case R:
      case O:
      case I:
      case D:
      case M:
      case m:
      case T:
        return a(Q, j);
      case o:
        return new J();
      case u:
      case d:
        return new J(Q);
      case c:
        return t(Q);
      case l:
        return new J();
      case h:
        return n(Q);
    }
  }
  return Va = $, Va;
}
var Ha, $c;
function Tp() {
  if ($c) return Ha;
  $c = 1;
  var e = tr(), r = Object.create, t = /* @__PURE__ */ function() {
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
var Wa, Lc;
function kp() {
  if (Lc) return Wa;
  Lc = 1;
  var e = Tp(), r = jt(), t = Lt();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return Wa = n, Wa;
}
var Qa, jc;
function yy() {
  if (jc) return Qa;
  jc = 1;
  var e = Ur(), r = cr(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return Qa = n, Qa;
}
var Ya, Fc;
function my() {
  if (Fc) return Ya;
  Fc = 1;
  var e = yy(), r = $t(), t = vu(), n = t && t.isMap, a = n ? r(n) : e;
  return Ya = a, Ya;
}
var Ja, zc;
function by() {
  if (zc) return Ja;
  zc = 1;
  var e = Ur(), r = cr(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return Ja = n, Ja;
}
var Xa, Gc;
function _y() {
  if (Gc) return Xa;
  Gc = 1;
  var e = by(), r = $t(), t = vu(), n = t && t.isSet, a = n ? r(n) : e;
  return Xa = a, Xa;
}
var Za, Bc;
function Ap() {
  if (Bc) return Za;
  Bc = 1;
  var e = Ot(), r = hu(), t = Dt(), n = ty(), a = iy(), i = bp(), s = _p(), o = sy(), u = oy(), c = Ep(), l = uy(), d = Ur(), h = fy(), v = gy(), g = kp(), p = Ae(), b = Br(), R = my(), O = tr(), I = _y(), D = xr(), M = Dr(), m = 1, T = 2, $ = 4, Q = "[object Arguments]", G = "[object Array]", j = "[object Boolean]", J = "[object Date]", L = "[object Error]", V = "[object Function]", ee = "[object GeneratorFunction]", xe = "[object Map]", k = "[object Number]", H = "[object Object]", W = "[object RegExp]", E = "[object Set]", w = "[object String]", P = "[object Symbol]", U = "[object WeakMap]", Z = "[object ArrayBuffer]", we = "[object DataView]", Pe = "[object Float32Array]", be = "[object Float64Array]", Rr = "[object Int8Array]", Vr = "[object Int16Array]", dr = "[object Int32Array]", Tr = "[object Uint8Array]", ar = "[object Uint8ClampedArray]", Lr = "[object Uint16Array]", ur = "[object Uint32Array]", ce = {};
  ce[Q] = ce[G] = ce[Z] = ce[we] = ce[j] = ce[J] = ce[Pe] = ce[be] = ce[Rr] = ce[Vr] = ce[dr] = ce[xe] = ce[k] = ce[H] = ce[W] = ce[E] = ce[w] = ce[P] = ce[Tr] = ce[ar] = ce[Lr] = ce[ur] = !0, ce[L] = ce[V] = ce[U] = !1;
  function Le(ue, pe, Ge, ye, Ye, je) {
    var Te, Ve = pe & m, br = pe & T, rr = pe & $;
    if (Ge && (Te = Ye ? Ge(ue, ye, Ye, je) : Ge(ue)), Te !== void 0)
      return Te;
    if (!O(ue))
      return ue;
    var fe = p(ue);
    if (fe) {
      if (Te = h(ue), !Ve)
        return s(ue, Te);
    } else {
      var Je = d(ue), ae = Je == V || Je == ee;
      if (b(ue))
        return i(ue, Ve);
      if (Je == H || Je == Q || ae && !Ye) {
        if (Te = br || ae ? {} : g(ue), !Ve)
          return br ? u(ue, a(Te, ue)) : o(ue, n(Te, ue));
      } else {
        if (!ce[Je])
          return Ye ? ue : {};
        Te = v(ue, Je, Ve);
      }
    }
    je || (je = new e());
    var He = je.get(ue);
    if (He)
      return He;
    je.set(ue, Te), I(ue) ? ue.forEach(function(De) {
      Te.add(Le(De, pe, Ge, De, ue, je));
    }) : R(ue) && ue.forEach(function(De, Me) {
      Te.set(Me, Le(De, pe, Ge, Me, ue, je));
    });
    var ge = rr ? br ? l : c : br ? M : D, Ee = fe ? void 0 : ge(ue);
    return r(Ee || ue, function(De, Me) {
      Ee && (Me = De, De = ue[Me]), t(Te, Me, Le(De, pe, Ge, Me, ue, je));
    }), Te;
  }
  return Za = Le, Za;
}
var ei, Uc;
function wy() {
  if (Uc) return ei;
  Uc = 1;
  var e = Ap(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return ei = t, ei;
}
var ri, Kc;
function _u() {
  if (Kc) return ri;
  Kc = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return ri = e, ri;
}
var ti, Vc;
function Iy() {
  if (Vc) return ti;
  Vc = 1;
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
var ni, Hc;
function wu() {
  if (Hc) return ni;
  Hc = 1;
  var e = Iy(), r = e();
  return ni = r, ni;
}
var ai, Wc;
function Iu() {
  if (Wc) return ai;
  Wc = 1;
  var e = wu(), r = xr();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return ai = t, ai;
}
var ii, Qc;
function qy() {
  if (Qc) return ii;
  Qc = 1;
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
var si, Yc;
function Ft() {
  if (Yc) return si;
  Yc = 1;
  var e = Iu(), r = qy(), t = r(e);
  return si = t, si;
}
var oi, Jc;
function Mr() {
  if (Jc) return oi;
  Jc = 1;
  function e(r) {
    return r;
  }
  return oi = e, oi;
}
var ui, Xc;
function Pp() {
  if (Xc) return ui;
  Xc = 1;
  var e = Mr();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return ui = r, ui;
}
var li, Zc;
function Op() {
  if (Zc) return li;
  Zc = 1;
  var e = hu(), r = Ft(), t = Pp(), n = Ae();
  function a(i, s) {
    var o = n(i) ? e : r;
    return o(i, t(s));
  }
  return li = a, li;
}
var ci, ed;
function Np() {
  return ed || (ed = 1, ci = Op()), ci;
}
var di, rd;
function Cy() {
  if (rd) return di;
  rd = 1;
  var e = Ft();
  function r(t, n) {
    var a = [];
    return e(t, function(i, s, o) {
      n(i, s, o) && a.push(i);
    }), a;
  }
  return di = r, di;
}
var fi, td;
function Ey() {
  if (td) return fi;
  td = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return fi = r, fi;
}
var hi, nd;
function Sy() {
  if (nd) return hi;
  nd = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return hi = e, hi;
}
var pi, ad;
function Dp() {
  if (ad) return pi;
  ad = 1;
  var e = fu(), r = Ey(), t = Sy();
  function n(a) {
    var i = -1, s = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++i < s; )
      this.add(a[i]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, pi = n, pi;
}
var vi, id;
function xy() {
  if (id) return vi;
  id = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return vi = e, vi;
}
var gi, sd;
function Mp() {
  if (sd) return gi;
  sd = 1;
  function e(r, t) {
    return r.has(t);
  }
  return gi = e, gi;
}
var yi, od;
function $p() {
  if (od) return yi;
  od = 1;
  var e = Dp(), r = xy(), t = Mp(), n = 1, a = 2;
  function i(s, o, u, c, l, d) {
    var h = u & n, v = s.length, g = o.length;
    if (v != g && !(h && g > v))
      return !1;
    var p = d.get(s), b = d.get(o);
    if (p && b)
      return p == o && b == s;
    var R = -1, O = !0, I = u & a ? new e() : void 0;
    for (d.set(s, o), d.set(o, s); ++R < v; ) {
      var D = s[R], M = o[R];
      if (c)
        var m = h ? c(M, D, R, o, s, d) : c(D, M, R, s, o, d);
      if (m !== void 0) {
        if (m)
          continue;
        O = !1;
        break;
      }
      if (I) {
        if (!r(o, function(T, $) {
          if (!t(I, $) && (D === T || l(D, T, u, c, d)))
            return I.push($);
        })) {
          O = !1;
          break;
        }
      } else if (!(D === M || l(D, M, u, c, d))) {
        O = !1;
        break;
      }
    }
    return d.delete(s), d.delete(o), O;
  }
  return yi = i, yi;
}
var mi, ud;
function Ry() {
  if (ud) return mi;
  ud = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, i) {
      n[++t] = [i, a];
    }), n;
  }
  return mi = e, mi;
}
var bi, ld;
function qu() {
  if (ld) return bi;
  ld = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return bi = e, bi;
}
var _i, cd;
function Ty() {
  if (cd) return _i;
  cd = 1;
  var e = Gr(), r = xp(), t = zr(), n = $p(), a = Ry(), i = qu(), s = 1, o = 2, u = "[object Boolean]", c = "[object Date]", l = "[object Error]", d = "[object Map]", h = "[object Number]", v = "[object RegExp]", g = "[object Set]", p = "[object String]", b = "[object Symbol]", R = "[object ArrayBuffer]", O = "[object DataView]", I = e ? e.prototype : void 0, D = I ? I.valueOf : void 0;
  function M(m, T, $, Q, G, j, J) {
    switch ($) {
      case O:
        if (m.byteLength != T.byteLength || m.byteOffset != T.byteOffset)
          return !1;
        m = m.buffer, T = T.buffer;
      case R:
        return !(m.byteLength != T.byteLength || !j(new r(m), new r(T)));
      case u:
      case c:
      case h:
        return t(+m, +T);
      case l:
        return m.name == T.name && m.message == T.message;
      case v:
      case p:
        return m == T + "";
      case d:
        var L = a;
      case g:
        var V = Q & s;
        if (L || (L = i), m.size != T.size && !V)
          return !1;
        var ee = J.get(m);
        if (ee)
          return ee == T;
        Q |= o, J.set(m, T);
        var xe = n(L(m), L(T), Q, G, j, J);
        return J.delete(m), xe;
      case b:
        if (D)
          return D.call(m) == D.call(T);
    }
    return !1;
  }
  return _i = M, _i;
}
var wi, dd;
function ky() {
  if (dd) return wi;
  dd = 1;
  var e = Ep(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(i, s, o, u, c, l) {
    var d = o & r, h = e(i), v = h.length, g = e(s), p = g.length;
    if (v != p && !d)
      return !1;
    for (var b = v; b--; ) {
      var R = h[b];
      if (!(d ? R in s : n.call(s, R)))
        return !1;
    }
    var O = l.get(i), I = l.get(s);
    if (O && I)
      return O == s && I == i;
    var D = !0;
    l.set(i, s), l.set(s, i);
    for (var M = d; ++b < v; ) {
      R = h[b];
      var m = i[R], T = s[R];
      if (u)
        var $ = d ? u(T, m, R, s, i, l) : u(m, T, R, i, s, l);
      if (!($ === void 0 ? m === T || c(m, T, o, u, l) : $)) {
        D = !1;
        break;
      }
      M || (M = R == "constructor");
    }
    if (D && !M) {
      var Q = i.constructor, G = s.constructor;
      Q != G && "constructor" in i && "constructor" in s && !(typeof Q == "function" && Q instanceof Q && typeof G == "function" && G instanceof G) && (D = !1);
    }
    return l.delete(i), l.delete(s), D;
  }
  return wi = a, wi;
}
var Ii, fd;
function Ay() {
  if (fd) return Ii;
  fd = 1;
  var e = Ot(), r = $p(), t = Ty(), n = ky(), a = Ur(), i = Ae(), s = Br(), o = lt(), u = 1, c = "[object Arguments]", l = "[object Array]", d = "[object Object]", h = Object.prototype, v = h.hasOwnProperty;
  function g(p, b, R, O, I, D) {
    var M = i(p), m = i(b), T = M ? l : a(p), $ = m ? l : a(b);
    T = T == c ? d : T, $ = $ == c ? d : $;
    var Q = T == d, G = $ == d, j = T == $;
    if (j && s(p)) {
      if (!s(b))
        return !1;
      M = !0, Q = !1;
    }
    if (j && !Q)
      return D || (D = new e()), M || o(p) ? r(p, b, R, O, I, D) : t(p, b, T, R, O, I, D);
    if (!(R & u)) {
      var J = Q && v.call(p, "__wrapped__"), L = G && v.call(b, "__wrapped__");
      if (J || L) {
        var V = J ? p.value() : p, ee = L ? b.value() : b;
        return D || (D = new e()), I(V, ee, R, O, D);
      }
    }
    return j ? (D || (D = new e()), n(p, b, R, O, I, D)) : !1;
  }
  return Ii = g, Ii;
}
var qi, hd;
function Lp() {
  if (hd) return qi;
  hd = 1;
  var e = Ay(), r = cr();
  function t(n, a, i, s, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, i, s, t, o);
  }
  return qi = t, qi;
}
var Ci, pd;
function Py() {
  if (pd) return Ci;
  pd = 1;
  var e = Ot(), r = Lp(), t = 1, n = 2;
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
      var v = h[0], g = i[v], p = h[1];
      if (d && h[2]) {
        if (g === void 0 && !(v in i))
          return !1;
      } else {
        var b = new e();
        if (u)
          var R = u(g, p, v, i, s, b);
        if (!(R === void 0 ? r(p, g, t | n, u, b) : R))
          return !1;
      }
    }
    return !0;
  }
  return Ci = a, Ci;
}
var Ei, vd;
function jp() {
  if (vd) return Ei;
  vd = 1;
  var e = tr();
  function r(t) {
    return t === t && !e(t);
  }
  return Ei = r, Ei;
}
var Si, gd;
function Oy() {
  if (gd) return Si;
  gd = 1;
  var e = jp(), r = xr();
  function t(n) {
    for (var a = r(n), i = a.length; i--; ) {
      var s = a[i], o = n[s];
      a[i] = [s, o, e(o)];
    }
    return a;
  }
  return Si = t, Si;
}
var xi, yd;
function Fp() {
  if (yd) return xi;
  yd = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return xi = e, xi;
}
var Ri, md;
function Ny() {
  if (md) return Ri;
  md = 1;
  var e = Py(), r = Oy(), t = Fp();
  function n(a) {
    var i = r(a);
    return i.length == 1 && i[0][2] ? t(i[0][0], i[0][1]) : function(s) {
      return s === a || e(s, a, i);
    };
  }
  return Ri = n, Ri;
}
var Ti, bd;
function Kr() {
  if (bd) return Ti;
  bd = 1;
  var e = Or(), r = cr(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return Ti = n, Ti;
}
var ki, _d;
function Cu() {
  if (_d) return ki;
  _d = 1;
  var e = Ae(), r = Kr(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(i, s) {
    if (e(i))
      return !1;
    var o = typeof i;
    return o == "number" || o == "symbol" || o == "boolean" || i == null || r(i) ? !0 : n.test(i) || !t.test(i) || s != null && i in Object(s);
  }
  return ki = a, ki;
}
var Ai, wd;
function Dy() {
  if (wd) return Ai;
  wd = 1;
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
var Pi, Id;
function My() {
  if (Id) return Pi;
  Id = 1;
  var e = Dy(), r = 500;
  function t(n) {
    var a = e(n, function(s) {
      return i.size === r && i.clear(), s;
    }), i = a.cache;
    return a;
  }
  return Pi = t, Pi;
}
var Oi, qd;
function $y() {
  if (qd) return Oi;
  qd = 1;
  var e = My(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var i = [];
    return a.charCodeAt(0) === 46 && i.push(""), a.replace(r, function(s, o, u, c) {
      i.push(u ? c.replace(t, "$1") : o || s);
    }), i;
  });
  return Oi = n, Oi;
}
var Ni, Cd;
function zt() {
  if (Cd) return Ni;
  Cd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, i = Array(a); ++n < a; )
      i[n] = t(r[n], n, r);
    return i;
  }
  return Ni = e, Ni;
}
var Di, Ed;
function Ly() {
  if (Ed) return Di;
  Ed = 1;
  var e = Gr(), r = zt(), t = Ae(), n = Kr(), a = e ? e.prototype : void 0, i = a ? a.toString : void 0;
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
var Mi, Sd;
function zp() {
  if (Sd) return Mi;
  Sd = 1;
  var e = Ly();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return Mi = r, Mi;
}
var $i, xd;
function Gt() {
  if (xd) return $i;
  xd = 1;
  var e = Ae(), r = Cu(), t = $y(), n = zp();
  function a(i, s) {
    return e(i) ? i : r(i, s) ? [i] : t(n(i));
  }
  return $i = a, $i;
}
var Li, Rd;
function ct() {
  if (Rd) return Li;
  Rd = 1;
  var e = Kr();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return Li = r, Li;
}
var ji, Td;
function Bt() {
  if (Td) return ji;
  Td = 1;
  var e = Gt(), r = ct();
  function t(n, a) {
    a = e(a, n);
    for (var i = 0, s = a.length; n != null && i < s; )
      n = n[r(a[i++])];
    return i && i == s ? n : void 0;
  }
  return ji = t, ji;
}
var Fi, kd;
function jy() {
  if (kd) return Fi;
  kd = 1;
  var e = Bt();
  function r(t, n, a) {
    var i = t == null ? void 0 : e(t, n);
    return i === void 0 ? a : i;
  }
  return Fi = r, Fi;
}
var zi, Ad;
function Fy() {
  if (Ad) return zi;
  Ad = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return zi = e, zi;
}
var Gi, Pd;
function Gp() {
  if (Pd) return Gi;
  Pd = 1;
  var e = Gt(), r = ut(), t = Ae(), n = Mt(), a = pu(), i = ct();
  function s(o, u, c) {
    u = e(u, o);
    for (var l = -1, d = u.length, h = !1; ++l < d; ) {
      var v = i(u[l]);
      if (!(h = o != null && c(o, v)))
        break;
      o = o[v];
    }
    return h || ++l != d ? h : (d = o == null ? 0 : o.length, !!d && a(d) && n(v, d) && (t(o) || r(o)));
  }
  return Gi = s, Gi;
}
var Bi, Od;
function Bp() {
  if (Od) return Bi;
  Od = 1;
  var e = Fy(), r = Gp();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Bi = t, Bi;
}
var Ui, Nd;
function zy() {
  if (Nd) return Ui;
  Nd = 1;
  var e = Lp(), r = jy(), t = Bp(), n = Cu(), a = jp(), i = Fp(), s = ct(), o = 1, u = 2;
  function c(l, d) {
    return n(l) && a(d) ? i(s(l), d) : function(h) {
      var v = r(h, l);
      return v === void 0 && v === d ? t(h, l) : e(d, v, o | u);
    };
  }
  return Ui = c, Ui;
}
var Ki, Dd;
function Up() {
  if (Dd) return Ki;
  Dd = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Ki = e, Ki;
}
var Vi, Md;
function Gy() {
  if (Md) return Vi;
  Md = 1;
  var e = Bt();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return Vi = r, Vi;
}
var Hi, $d;
function By() {
  if ($d) return Hi;
  $d = 1;
  var e = Up(), r = Gy(), t = Cu(), n = ct();
  function a(i) {
    return t(i) ? e(n(i)) : r(i);
  }
  return Hi = a, Hi;
}
var Wi, Ld;
function mr() {
  if (Ld) return Wi;
  Ld = 1;
  var e = Ny(), r = zy(), t = Mr(), n = Ae(), a = By();
  function i(s) {
    return typeof s == "function" ? s : s == null ? t : typeof s == "object" ? n(s) ? r(s[0], s[1]) : e(s) : a(s);
  }
  return Wi = i, Wi;
}
var Qi, jd;
function Kp() {
  if (jd) return Qi;
  jd = 1;
  var e = wp(), r = Cy(), t = mr(), n = Ae();
  function a(i, s) {
    var o = n(i) ? e : r;
    return o(i, t(s, 3));
  }
  return Qi = a, Qi;
}
var Yi, Fd;
function Uy() {
  if (Fd) return Yi;
  Fd = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return Yi = t, Yi;
}
var Ji, zd;
function Vp() {
  if (zd) return Ji;
  zd = 1;
  var e = Uy(), r = Gp();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Ji = t, Ji;
}
var Xi, Gd;
function Ky() {
  if (Gd) return Xi;
  Gd = 1;
  var e = gu(), r = Ur(), t = ut(), n = Ae(), a = yr(), i = Br(), s = Lt(), o = lt(), u = "[object Map]", c = "[object Set]", l = Object.prototype, d = l.hasOwnProperty;
  function h(v) {
    if (v == null)
      return !0;
    if (a(v) && (n(v) || typeof v == "string" || typeof v.splice == "function" || i(v) || o(v) || t(v)))
      return !v.length;
    var g = r(v);
    if (g == u || g == c)
      return !v.size;
    if (s(v))
      return !e(v).length;
    for (var p in v)
      if (d.call(v, p))
        return !1;
    return !0;
  }
  return Xi = h, Xi;
}
var Zi, Bd;
function Hp() {
  if (Bd) return Zi;
  Bd = 1;
  function e(r) {
    return r === void 0;
  }
  return Zi = e, Zi;
}
var es, Ud;
function Wp() {
  if (Ud) return es;
  Ud = 1;
  var e = Ft(), r = yr();
  function t(n, a) {
    var i = -1, s = r(n) ? Array(n.length) : [];
    return e(n, function(o, u, c) {
      s[++i] = a(o, u, c);
    }), s;
  }
  return es = t, es;
}
var rs, Kd;
function Qp() {
  if (Kd) return rs;
  Kd = 1;
  var e = zt(), r = mr(), t = Wp(), n = Ae();
  function a(i, s) {
    var o = n(i) ? e : t;
    return o(i, r(s, 3));
  }
  return rs = a, rs;
}
var ts, Vd;
function Vy() {
  if (Vd) return ts;
  Vd = 1;
  function e(r, t, n, a) {
    var i = -1, s = r == null ? 0 : r.length;
    for (a && s && (n = r[++i]); ++i < s; )
      n = t(n, r[i], i, r);
    return n;
  }
  return ts = e, ts;
}
var ns, Hd;
function Hy() {
  if (Hd) return ns;
  Hd = 1;
  function e(r, t, n, a, i) {
    return i(r, function(s, o, u) {
      n = a ? (a = !1, s) : t(n, s, o, u);
    }), n;
  }
  return ns = e, ns;
}
var as, Wd;
function Yp() {
  if (Wd) return as;
  Wd = 1;
  var e = Vy(), r = Ft(), t = mr(), n = Hy(), a = Ae();
  function i(s, o, u) {
    var c = a(s) ? e : n, l = arguments.length < 3;
    return c(s, t(o, 4), u, l, r);
  }
  return as = i, as;
}
var is, Qd;
function Wy() {
  if (Qd) return is;
  Qd = 1;
  var e = Or(), r = Ae(), t = cr(), n = "[object String]";
  function a(i) {
    return typeof i == "string" || !r(i) && t(i) && e(i) == n;
  }
  return is = a, is;
}
var ss, Yd;
function Qy() {
  if (Yd) return ss;
  Yd = 1;
  var e = Up(), r = e("length");
  return ss = r, ss;
}
var os, Jd;
function Yy() {
  if (Jd) return os;
  Jd = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, i = "\\ufe0e\\ufe0f", s = "\\u200d", o = RegExp("[" + s + e + a + i + "]");
  function u(c) {
    return o.test(c);
  }
  return os = u, os;
}
var us, Xd;
function Jy() {
  if (Xd) return us;
  Xd = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, i = "\\ufe0e\\ufe0f", s = "[" + e + "]", o = "[" + a + "]", u = "\\ud83c[\\udffb-\\udfff]", c = "(?:" + o + "|" + u + ")", l = "[^" + e + "]", d = "(?:\\ud83c[\\udde6-\\uddff]){2}", h = "[\\ud800-\\udbff][\\udc00-\\udfff]", v = "\\u200d", g = c + "?", p = "[" + i + "]?", b = "(?:" + v + "(?:" + [l, d, h].join("|") + ")" + p + g + ")*", R = p + g + b, O = "(?:" + [l + o + "?", o, d, h, s].join("|") + ")", I = RegExp(u + "(?=" + u + ")|" + O + R, "g");
  function D(M) {
    for (var m = I.lastIndex = 0; I.test(M); )
      ++m;
    return m;
  }
  return us = D, us;
}
var ls, Zd;
function Xy() {
  if (Zd) return ls;
  Zd = 1;
  var e = Qy(), r = Yy(), t = Jy();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return ls = n, ls;
}
var cs, ef;
function Zy() {
  if (ef) return cs;
  ef = 1;
  var e = gu(), r = Ur(), t = yr(), n = Wy(), a = Xy(), i = "[object Map]", s = "[object Set]";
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
var ds, rf;
function em() {
  if (rf) return ds;
  rf = 1;
  var e = hu(), r = Tp(), t = Iu(), n = mr(), a = jt(), i = Ae(), s = Br(), o = st(), u = tr(), c = lt();
  function l(d, h, v) {
    var g = i(d), p = g || s(d) || c(d);
    if (h = n(h, 4), v == null) {
      var b = d && d.constructor;
      p ? v = g ? new b() : [] : u(d) ? v = o(b) ? r(a(d)) : {} : v = {};
    }
    return (p ? e : t)(d, function(R, O, I) {
      return h(v, R, O, I);
    }), v;
  }
  return ds = l, ds;
}
var fs, tf;
function rm() {
  if (tf) return fs;
  tf = 1;
  var e = Gr(), r = ut(), t = Ae(), n = e ? e.isConcatSpreadable : void 0;
  function a(i) {
    return t(i) || r(i) || !!(n && i && i[n]);
  }
  return fs = a, fs;
}
var hs, nf;
function Eu() {
  if (nf) return hs;
  nf = 1;
  var e = mu(), r = rm();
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
var ps, af;
function tm() {
  if (af) return ps;
  af = 1;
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
var vs, sf;
function Jp() {
  if (sf) return vs;
  sf = 1;
  var e = tm(), r = Math.max;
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
var gs, of;
function nm() {
  if (of) return gs;
  of = 1;
  var e = _u(), r = gp(), t = Mr(), n = r ? function(a, i) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(i),
      writable: !0
    });
  } : t;
  return gs = n, gs;
}
var ys, uf;
function am() {
  if (uf) return ys;
  uf = 1;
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
var ms, lf;
function Xp() {
  if (lf) return ms;
  lf = 1;
  var e = nm(), r = am(), t = r(e);
  return ms = t, ms;
}
var bs, cf;
function Ut() {
  if (cf) return bs;
  cf = 1;
  var e = Mr(), r = Jp(), t = Xp();
  function n(a, i) {
    return t(r(a, i, e), a + "");
  }
  return bs = n, bs;
}
var _s, df;
function Zp() {
  if (df) return _s;
  df = 1;
  function e(r, t, n, a) {
    for (var i = r.length, s = n + (a ? 1 : -1); a ? s-- : ++s < i; )
      if (t(r[s], s, r))
        return s;
    return -1;
  }
  return _s = e, _s;
}
var ws, ff;
function im() {
  if (ff) return ws;
  ff = 1;
  function e(r) {
    return r !== r;
  }
  return ws = e, ws;
}
var Is, hf;
function sm() {
  if (hf) return Is;
  hf = 1;
  function e(r, t, n) {
    for (var a = n - 1, i = r.length; ++a < i; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return Is = e, Is;
}
var qs, pf;
function om() {
  if (pf) return qs;
  pf = 1;
  var e = Zp(), r = im(), t = sm();
  function n(a, i, s) {
    return i === i ? t(a, i, s) : e(a, r, s);
  }
  return qs = n, qs;
}
var Cs, vf;
function um() {
  if (vf) return Cs;
  vf = 1;
  var e = om();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return Cs = r, Cs;
}
var Es, gf;
function lm() {
  if (gf) return Es;
  gf = 1;
  function e(r, t, n) {
    for (var a = -1, i = r == null ? 0 : r.length; ++a < i; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return Es = e, Es;
}
var Ss, yf;
function cm() {
  if (yf) return Ss;
  yf = 1;
  function e() {
  }
  return Ss = e, Ss;
}
var xs, mf;
function dm() {
  if (mf) return xs;
  mf = 1;
  var e = Sp(), r = cm(), t = qu(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(i) {
    return new e(i);
  } : r;
  return xs = a, xs;
}
var Rs, bf;
function fm() {
  if (bf) return Rs;
  bf = 1;
  var e = Dp(), r = um(), t = lm(), n = Mp(), a = dm(), i = qu(), s = 200;
  function o(u, c, l) {
    var d = -1, h = r, v = u.length, g = !0, p = [], b = p;
    if (l)
      g = !1, h = t;
    else if (v >= s) {
      var R = c ? null : a(u);
      if (R)
        return i(R);
      g = !1, h = n, b = new e();
    } else
      b = c ? [] : p;
    e:
      for (; ++d < v; ) {
        var O = u[d], I = c ? c(O) : O;
        if (O = l || O !== 0 ? O : 0, g && I === I) {
          for (var D = b.length; D--; )
            if (b[D] === I)
              continue e;
          c && b.push(I), p.push(O);
        } else h(b, I, l) || (b !== p && b.push(I), p.push(O));
      }
    return p;
  }
  return Rs = o, Rs;
}
var Ts, _f;
function ev() {
  if (_f) return Ts;
  _f = 1;
  var e = yr(), r = cr();
  function t(n) {
    return r(n) && e(n);
  }
  return Ts = t, Ts;
}
var ks, wf;
function hm() {
  if (wf) return ks;
  wf = 1;
  var e = Eu(), r = Ut(), t = fm(), n = ev(), a = r(function(i) {
    return t(e(i, 1, n, !0));
  });
  return ks = a, ks;
}
var As, If;
function pm() {
  if (If) return As;
  If = 1;
  var e = zt();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return As = r, As;
}
var Ps, qf;
function rv() {
  if (qf) return Ps;
  qf = 1;
  var e = pm(), r = xr();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Ps = t, Ps;
}
var Os, Cf;
function nr() {
  if (Cf) return Os;
  Cf = 1;
  var e;
  if (typeof cu == "function")
    try {
      e = {
        clone: wy(),
        constant: _u(),
        each: Np(),
        filter: Kp(),
        has: Vp(),
        isArray: Ae(),
        isEmpty: Ky(),
        isFunction: st(),
        isUndefined: Hp(),
        keys: xr(),
        map: Qp(),
        reduce: Yp(),
        size: Zy(),
        transform: em(),
        union: hm(),
        values: rv()
      };
    } catch {
    }
  return e || (e = window._), Os = e, Os;
}
var Ns, Ef;
function Su() {
  if (Ef) return Ns;
  Ef = 1;
  var e = nr();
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
    var h = arguments, v = this;
    return e.each(l, function(g) {
      h.length > 1 ? v.setNode(g, d) : v.setNode(g);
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
      var h = function(v) {
        d.removeEdge(d._edgeObjs[v]);
      };
      delete this._nodes[l], this._isCompound && (this._removeFromParentsChildList(l), delete this._parent[l], e.each(this.children(l), function(v) {
        d.setParent(v);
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
    e.each(this._nodes, function(p, b) {
      l(b) && d.setNode(b, p);
    }), e.each(this._edgeObjs, function(p) {
      d.hasNode(p.v) && d.hasNode(p.w) && d.setEdge(p, h.edge(p));
    });
    var v = {};
    function g(p) {
      var b = h.parent(p);
      return b === void 0 || d.hasNode(b) ? (v[p] = b, b) : b in v ? v[b] : g(b);
    }
    return this._isCompound && e.each(d.nodes(), function(p) {
      d.setParent(p, g(p));
    }), d;
  }, a.prototype.setDefaultEdgeLabel = function(l) {
    return e.isFunction(l) || (l = e.constant(l)), this._defaultEdgeLabelFn = l, this;
  }, a.prototype.edgeCount = function() {
    return this._edgeCount;
  }, a.prototype.edges = function() {
    return e.values(this._edgeObjs);
  }, a.prototype.setPath = function(l, d) {
    var h = this, v = arguments;
    return e.reduce(l, function(g, p) {
      return v.length > 1 ? h.setEdge(g, p, d) : h.setEdge(g, p), p;
    }), this;
  }, a.prototype.setEdge = function() {
    var l, d, h, v, g = !1, p = arguments[0];
    typeof p == "object" && p !== null && "v" in p ? (l = p.v, d = p.w, h = p.name, arguments.length === 2 && (v = arguments[1], g = !0)) : (l = p, d = arguments[1], h = arguments[3], arguments.length > 2 && (v = arguments[2], g = !0)), l = "" + l, d = "" + d, e.isUndefined(h) || (h = "" + h);
    var b = o(this._isDirected, l, d, h);
    if (e.has(this._edgeLabels, b))
      return g && (this._edgeLabels[b] = v), this;
    if (!e.isUndefined(h) && !this._isMultigraph)
      throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(l), this.setNode(d), this._edgeLabels[b] = g ? v : this._defaultEdgeLabelFn(l, d, h);
    var R = u(this._isDirected, l, d, h);
    return l = R.v, d = R.w, Object.freeze(R), this._edgeObjs[b] = R, i(this._preds[d], l), i(this._sucs[l], d), this._in[d][b] = R, this._out[l][b] = R, this._edgeCount++, this;
  }, a.prototype.edge = function(l, d, h) {
    var v = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, d, h);
    return this._edgeLabels[v];
  }, a.prototype.hasEdge = function(l, d, h) {
    var v = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, d, h);
    return e.has(this._edgeLabels, v);
  }, a.prototype.removeEdge = function(l, d, h) {
    var v = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, d, h), g = this._edgeObjs[v];
    return g && (l = g.v, d = g.w, delete this._edgeLabels[v], delete this._edgeObjs[v], s(this._preds[d], l), s(this._sucs[l], d), delete this._in[d][v], delete this._out[l][v], this._edgeCount--), this;
  }, a.prototype.inEdges = function(l, d) {
    var h = this._in[l];
    if (h) {
      var v = e.values(h);
      return d ? e.filter(v, function(g) {
        return g.v === d;
      }) : v;
    }
  }, a.prototype.outEdges = function(l, d) {
    var h = this._out[l];
    if (h) {
      var v = e.values(h);
      return d ? e.filter(v, function(g) {
        return g.w === d;
      }) : v;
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
  function o(l, d, h, v) {
    var g = "" + d, p = "" + h;
    if (!l && g > p) {
      var b = g;
      g = p, p = b;
    }
    return g + n + p + n + (e.isUndefined(v) ? r : v);
  }
  function u(l, d, h, v) {
    var g = "" + d, p = "" + h;
    if (!l && g > p) {
      var b = g;
      g = p, p = b;
    }
    var R = { v: g, w: p };
    return v && (R.name = v), R;
  }
  function c(l, d) {
    return o(l, d.v, d.w, d.name);
  }
  return Ns;
}
var Ds, Sf;
function vm() {
  return Sf || (Sf = 1, Ds = "2.1.8"), Ds;
}
var Ms, xf;
function gm() {
  return xf || (xf = 1, Ms = {
    Graph: Su(),
    version: vm()
  }), Ms;
}
var $s, Rf;
function ym() {
  if (Rf) return $s;
  Rf = 1;
  var e = nr(), r = Su();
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
var Ls, Tf;
function mm() {
  if (Tf) return Ls;
  Tf = 1;
  var e = nr();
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
var js, kf;
function tv() {
  if (kf) return js;
  kf = 1;
  var e = nr();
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
var Fs, Af;
function nv() {
  if (Af) return Fs;
  Af = 1;
  var e = nr(), r = tv();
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
    var c = {}, l = new r(), d, h, v = function(g) {
      var p = g.v !== d ? g.v : g.w, b = c[p], R = o(g), O = h.distance + R;
      if (R < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + g + " Weight: " + R);
      O < b.distance && (b.distance = O, b.predecessor = d, l.decrease(p, O));
    };
    for (i.nodes().forEach(function(g) {
      var p = g === s ? 0 : Number.POSITIVE_INFINITY;
      c[g] = { distance: p }, l.add(g, p);
    }); l.size() > 0 && (d = l.removeMin(), h = c[d], h.distance !== Number.POSITIVE_INFINITY); )
      u(d).forEach(v);
    return c;
  }
  return Fs;
}
var zs, Pf;
function bm() {
  if (Pf) return zs;
  Pf = 1;
  var e = nv(), r = nr();
  zs = t;
  function t(n, a, i) {
    return r.transform(n.nodes(), function(s, o) {
      s[o] = e(n, o, a, i);
    }, {});
  }
  return zs;
}
var Gs, Of;
function av() {
  if (Of) return Gs;
  Of = 1;
  var e = nr();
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
var Bs, Nf;
function _m() {
  if (Nf) return Bs;
  Nf = 1;
  var e = nr(), r = av();
  Bs = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return Bs;
}
var Us, Df;
function wm() {
  if (Df) return Us;
  Df = 1;
  var e = nr();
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
        u.forEach(function(v) {
          var g = h[c], p = l[v], b = h[v], R = g.distance + p.distance;
          R < b.distance && (b.distance = R, b.predecessor = p.predecessor);
        });
      });
    }), o;
  }
  return Us;
}
var Ks, Mf;
function iv() {
  if (Mf) return Ks;
  Mf = 1;
  var e = nr();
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
var Vs, $f;
function Im() {
  if ($f) return Vs;
  $f = 1;
  var e = iv();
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
var Hs, Lf;
function sv() {
  if (Lf) return Hs;
  Lf = 1;
  var e = nr();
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
var Ws, jf;
function qm() {
  if (jf) return Ws;
  jf = 1;
  var e = sv();
  Ws = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return Ws;
}
var Qs, Ff;
function Cm() {
  if (Ff) return Qs;
  Ff = 1;
  var e = sv();
  Qs = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return Qs;
}
var Ys, zf;
function Em() {
  if (zf) return Ys;
  zf = 1;
  var e = nr(), r = Su(), t = tv();
  Ys = n;
  function n(a, i) {
    var s = new r(), o = {}, u = new t(), c;
    function l(h) {
      var v = h.v === c ? h.w : h.v, g = u.priority(v);
      if (g !== void 0) {
        var p = i(h);
        p < g && (o[v] = c, u.decrease(v, p));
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
var Js, Gf;
function Sm() {
  return Gf || (Gf = 1, Js = {
    components: mm(),
    dijkstra: nv(),
    dijkstraAll: bm(),
    findCycles: _m(),
    floydWarshall: wm(),
    isAcyclic: Im(),
    postorder: qm(),
    preorder: Cm(),
    prim: Em(),
    tarjan: av(),
    topsort: iv()
  }), Js;
}
var Xs, Bf;
function xm() {
  if (Bf) return Xs;
  Bf = 1;
  var e = gm();
  return Xs = {
    Graph: e.Graph,
    json: ym(),
    alg: Sm(),
    version: e.version
  }, Xs;
}
var Et;
if (typeof cu == "function")
  try {
    Et = xm();
  } catch {
  }
Et || (Et = window.graphlib);
var or = Et, Zs, Uf;
function Rm() {
  if (Uf) return Zs;
  Uf = 1;
  var e = Ap(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return Zs = n, Zs;
}
var eo, Kf;
function Kt() {
  if (Kf) return eo;
  Kf = 1;
  var e = zr(), r = yr(), t = Mt(), n = tr();
  function a(i, s, o) {
    if (!n(o))
      return !1;
    var u = typeof s;
    return (u == "number" ? r(o) && t(s, o.length) : u == "string" && s in o) ? e(o[s], i) : !1;
  }
  return eo = a, eo;
}
var ro, Vf;
function Tm() {
  if (Vf) return ro;
  Vf = 1;
  var e = Ut(), r = zr(), t = Kt(), n = Dr(), a = Object.prototype, i = a.hasOwnProperty, s = e(function(o, u) {
    o = Object(o);
    var c = -1, l = u.length, d = l > 2 ? u[2] : void 0;
    for (d && t(u[0], u[1], d) && (l = 1); ++c < l; )
      for (var h = u[c], v = n(h), g = -1, p = v.length; ++g < p; ) {
        var b = v[g], R = o[b];
        (R === void 0 || r(R, a[b]) && !i.call(o, b)) && (o[b] = h[b]);
      }
    return o;
  });
  return ro = s, ro;
}
var to, Hf;
function km() {
  if (Hf) return to;
  Hf = 1;
  var e = mr(), r = yr(), t = xr();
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
var no, Wf;
function Am() {
  if (Wf) return no;
  Wf = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return no = r, no;
}
var ao, Qf;
function Pm() {
  if (Qf) return ao;
  Qf = 1;
  var e = Am(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return ao = t, ao;
}
var io, Yf;
function Om() {
  if (Yf) return io;
  Yf = 1;
  var e = Pm(), r = tr(), t = Kr(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, i = /^0b[01]+$/i, s = /^0o[0-7]+$/i, o = parseInt;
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
var so, Jf;
function ov() {
  if (Jf) return so;
  Jf = 1;
  var e = Om(), r = 1 / 0, t = 17976931348623157e292;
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
var oo, Xf;
function Nm() {
  if (Xf) return oo;
  Xf = 1;
  var e = ov();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return oo = r, oo;
}
var uo, Zf;
function Dm() {
  if (Zf) return uo;
  Zf = 1;
  var e = Zp(), r = mr(), t = Nm(), n = Math.max;
  function a(i, s, o) {
    var u = i == null ? 0 : i.length;
    if (!u)
      return -1;
    var c = o == null ? 0 : t(o);
    return c < 0 && (c = n(u + c, 0)), e(i, r(s, 3), c);
  }
  return uo = a, uo;
}
var lo, eh;
function Mm() {
  if (eh) return lo;
  eh = 1;
  var e = km(), r = Dm(), t = e(r);
  return lo = t, lo;
}
var co, rh;
function uv() {
  if (rh) return co;
  rh = 1;
  var e = Eu();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return co = r, co;
}
var fo, th;
function $m() {
  if (th) return fo;
  th = 1;
  var e = wu(), r = Pp(), t = Dr();
  function n(a, i) {
    return a == null ? a : e(a, r(i), t);
  }
  return fo = n, fo;
}
var ho, nh;
function Lm() {
  if (nh) return ho;
  nh = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return ho = e, ho;
}
var po, ah;
function jm() {
  if (ah) return po;
  ah = 1;
  var e = Nt(), r = Iu(), t = mr();
  function n(a, i) {
    var s = {};
    return i = t(i, 3), r(a, function(o, u, c) {
      e(s, u, i(o, u, c));
    }), s;
  }
  return po = n, po;
}
var vo, ih;
function xu() {
  if (ih) return vo;
  ih = 1;
  var e = Kr();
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
var go, sh;
function Fm() {
  if (sh) return go;
  sh = 1;
  function e(r, t) {
    return r > t;
  }
  return go = e, go;
}
var yo, oh;
function zm() {
  if (oh) return yo;
  oh = 1;
  var e = xu(), r = Fm(), t = Mr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return yo = n, yo;
}
var mo, uh;
function lv() {
  if (uh) return mo;
  uh = 1;
  var e = Nt(), r = zr();
  function t(n, a, i) {
    (i !== void 0 && !r(n[a], i) || i === void 0 && !(a in n)) && e(n, a, i);
  }
  return mo = t, mo;
}
var bo, lh;
function Gm() {
  if (lh) return bo;
  lh = 1;
  var e = Or(), r = jt(), t = cr(), n = "[object Object]", a = Function.prototype, i = Object.prototype, s = a.toString, o = i.hasOwnProperty, u = s.call(Object);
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
var _o, ch;
function cv() {
  if (ch) return _o;
  ch = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return _o = e, _o;
}
var wo, dh;
function Bm() {
  if (dh) return wo;
  dh = 1;
  var e = ot(), r = Dr();
  function t(n) {
    return e(n, r(n));
  }
  return wo = t, wo;
}
var Io, fh;
function Um() {
  if (fh) return Io;
  fh = 1;
  var e = lv(), r = bp(), t = Rp(), n = _p(), a = kp(), i = ut(), s = Ae(), o = ev(), u = Br(), c = st(), l = tr(), d = Gm(), h = lt(), v = cv(), g = Bm();
  function p(b, R, O, I, D, M, m) {
    var T = v(b, O), $ = v(R, O), Q = m.get($);
    if (Q) {
      e(b, O, Q);
      return;
    }
    var G = M ? M(T, $, O + "", b, R, m) : void 0, j = G === void 0;
    if (j) {
      var J = s($), L = !J && u($), V = !J && !L && h($);
      G = $, J || L || V ? s(T) ? G = T : o(T) ? G = n(T) : L ? (j = !1, G = r($, !0)) : V ? (j = !1, G = t($, !0)) : G = [] : d($) || i($) ? (G = T, i(T) ? G = g(T) : (!l(T) || c(T)) && (G = a($))) : j = !1;
    }
    j && (m.set($, G), D(G, $, I, M, m), m.delete($)), e(b, O, G);
  }
  return Io = p, Io;
}
var qo, hh;
function Km() {
  if (hh) return qo;
  hh = 1;
  var e = Ot(), r = lv(), t = wu(), n = Um(), a = tr(), i = Dr(), s = cv();
  function o(u, c, l, d, h) {
    u !== c && t(c, function(v, g) {
      if (h || (h = new e()), a(v))
        n(u, c, g, l, o, d, h);
      else {
        var p = d ? d(s(u, g), v, g + "", u, c, h) : void 0;
        p === void 0 && (p = v), r(u, g, p);
      }
    }, i);
  }
  return qo = o, qo;
}
var Co, ph;
function Vm() {
  if (ph) return Co;
  ph = 1;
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
  return Co = t, Co;
}
var Eo, vh;
function Hm() {
  if (vh) return Eo;
  vh = 1;
  var e = Km(), r = Vm(), t = r(function(n, a, i) {
    e(n, a, i);
  });
  return Eo = t, Eo;
}
var So, gh;
function dv() {
  if (gh) return So;
  gh = 1;
  function e(r, t) {
    return r < t;
  }
  return So = e, So;
}
var xo, yh;
function Wm() {
  if (yh) return xo;
  yh = 1;
  var e = xu(), r = dv(), t = Mr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return xo = n, xo;
}
var Ro, mh;
function Qm() {
  if (mh) return Ro;
  mh = 1;
  var e = xu(), r = mr(), t = dv();
  function n(a, i) {
    return a && a.length ? e(a, r(i, 2), t) : void 0;
  }
  return Ro = n, Ro;
}
var To, bh;
function Ym() {
  if (bh) return To;
  bh = 1;
  var e = sr(), r = function() {
    return e.Date.now();
  };
  return To = r, To;
}
var ko, _h;
function Jm() {
  if (_h) return ko;
  _h = 1;
  var e = Dt(), r = Gt(), t = Mt(), n = tr(), a = ct();
  function i(s, o, u, c) {
    if (!n(s))
      return s;
    o = r(o, s);
    for (var l = -1, d = o.length, h = d - 1, v = s; v != null && ++l < d; ) {
      var g = a(o[l]), p = u;
      if (g === "__proto__" || g === "constructor" || g === "prototype")
        return s;
      if (l != h) {
        var b = v[g];
        p = c ? c(b, g, v) : void 0, p === void 0 && (p = n(b) ? b : t(o[l + 1]) ? [] : {});
      }
      e(v, g, p), v = v[g];
    }
    return s;
  }
  return ko = i, ko;
}
var Ao, wh;
function Xm() {
  if (wh) return Ao;
  wh = 1;
  var e = Bt(), r = Jm(), t = Gt();
  function n(a, i, s) {
    for (var o = -1, u = i.length, c = {}; ++o < u; ) {
      var l = i[o], d = e(a, l);
      s(d, l) && r(c, t(l, a), d);
    }
    return c;
  }
  return Ao = n, Ao;
}
var Po, Ih;
function Zm() {
  if (Ih) return Po;
  Ih = 1;
  var e = Xm(), r = Bp();
  function t(n, a) {
    return e(n, a, function(i, s) {
      return r(n, s);
    });
  }
  return Po = t, Po;
}
var Oo, qh;
function eb() {
  if (qh) return Oo;
  qh = 1;
  var e = uv(), r = Jp(), t = Xp();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return Oo = n, Oo;
}
var No, Ch;
function rb() {
  if (Ch) return No;
  Ch = 1;
  var e = Zm(), r = eb(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return No = t, No;
}
var Do, Eh;
function tb() {
  if (Eh) return Do;
  Eh = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, i, s) {
    for (var o = -1, u = r(e((a - n) / (i || 1)), 0), c = Array(u); u--; )
      c[s ? u : ++o] = n, n += i;
    return c;
  }
  return Do = t, Do;
}
var Mo, Sh;
function nb() {
  if (Sh) return Mo;
  Sh = 1;
  var e = tb(), r = Kt(), t = ov();
  function n(a) {
    return function(i, s, o) {
      return o && typeof o != "number" && r(i, s, o) && (s = o = void 0), i = t(i), s === void 0 ? (s = i, i = 0) : s = t(s), o = o === void 0 ? i < s ? 1 : -1 : t(o), e(i, s, o, a);
    };
  }
  return Mo = n, Mo;
}
var $o, xh;
function ab() {
  if (xh) return $o;
  xh = 1;
  var e = nb(), r = e();
  return $o = r, $o;
}
var Lo, Rh;
function ib() {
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
var jo, Th;
function sb() {
  if (Th) return jo;
  Th = 1;
  var e = Kr();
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
var Fo, kh;
function ob() {
  if (kh) return Fo;
  kh = 1;
  var e = sb();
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
var zo, Ah;
function ub() {
  if (Ah) return zo;
  Ah = 1;
  var e = zt(), r = Bt(), t = mr(), n = Wp(), a = ib(), i = $t(), s = ob(), o = Mr(), u = Ae();
  function c(l, d, h) {
    d.length ? d = e(d, function(p) {
      return u(p) ? function(b) {
        return r(b, p.length === 1 ? p[0] : p);
      } : p;
    }) : d = [o];
    var v = -1;
    d = e(d, i(t));
    var g = n(l, function(p, b, R) {
      var O = e(d, function(I) {
        return I(p);
      });
      return { criteria: O, index: ++v, value: p };
    });
    return a(g, function(p, b) {
      return s(p, b, h);
    });
  }
  return zo = c, zo;
}
var Go, Ph;
function lb() {
  if (Ph) return Go;
  Ph = 1;
  var e = Eu(), r = ub(), t = Ut(), n = Kt(), a = t(function(i, s) {
    if (i == null)
      return [];
    var o = s.length;
    return o > 1 && n(i, s[0], s[1]) ? s = [] : o > 2 && n(s[0], s[1], s[2]) && (s = [s[0]]), r(i, e(s, 1), []);
  });
  return Go = a, Go;
}
var Bo, Oh;
function cb() {
  if (Oh) return Bo;
  Oh = 1;
  var e = zp(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return Bo = t, Bo;
}
var Uo, Nh;
function db() {
  if (Nh) return Uo;
  Nh = 1;
  function e(r, t, n) {
    for (var a = -1, i = r.length, s = t.length, o = {}; ++a < i; ) {
      var u = a < s ? t[a] : void 0;
      n(o, r[a], u);
    }
    return o;
  }
  return Uo = e, Uo;
}
var Ko, Dh;
function fb() {
  if (Dh) return Ko;
  Dh = 1;
  var e = Dt(), r = db();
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
      defaults: Tm(),
      each: Np(),
      filter: Kp(),
      find: Mm(),
      flatten: uv(),
      forEach: Op(),
      forIn: $m(),
      has: Vp(),
      isUndefined: Hp(),
      last: Lm(),
      map: Qp(),
      mapValues: jm(),
      max: zm(),
      merge: Hm(),
      min: Wm(),
      minBy: Qm(),
      now: Ym(),
      pick: rb(),
      range: ab(),
      reduce: Yp(),
      sortBy: lb(),
      uniqueId: cb(),
      values: rv(),
      zipObject: fb()
    };
  } catch {
  }
St || (St = window._);
var Ce = St, hb = Vt;
function Vt() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
Vt.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return fv(r), r;
};
Vt.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && fv(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Vt.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, pb)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function fv(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function pb(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var pr = Ce, vb = or.Graph, gb = hb, yb = bb, mb = pr.constant(1);
function bb(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = wb(e, r || mb), n = _b(t.graph, t.buckets, t.zeroIdx);
  return pr.flatten(pr.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function _b(e, r, t) {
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
function wb(e, r) {
  var t = new vb(), n = 0, a = 0;
  pr.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), pr.forEach(e.edges(), function(o) {
    var u = t.edge(o.v, o.w) || 0, c = r(o), l = u + c;
    t.setEdge(o.v, o.w, l), a = Math.max(a, t.node(o.v).out += c), n = Math.max(n, t.node(o.w).in += c);
  });
  var i = pr.range(a + n + 3).map(function() {
    return new gb();
  }), s = n + 1;
  return pr.forEach(t.nodes(), function(o) {
    su(i, s, t.node(o));
  }), { graph: t, buckets: i, zeroIdx: s };
}
function su(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var Ar = Ce, Ib = yb, qb = {
  run: Cb,
  undo: Sb
};
function Cb(e) {
  var r = e.graph().acyclicer === "greedy" ? Ib(e, t(e)) : Eb(e);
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
function Eb(e) {
  var r = [], t = {}, n = {};
  function a(i) {
    Ar.has(n, i) || (n[i] = !0, t[i] = !0, Ar.forEach(e.outEdges(i), function(s) {
      Ar.has(t, s.w) ? r.push(s) : a(s.w);
    }), delete t[i]);
  }
  return Ar.forEach(e.nodes(), a), r;
}
function Sb(e) {
  Ar.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var ve = Ce, hv = or.Graph, Qe = {
  addDummyNode: pv,
  simplify: xb,
  asNonCompoundGraph: Rb,
  successorWeights: Tb,
  predecessorWeights: kb,
  intersectRect: Ab,
  buildLayerMatrix: Pb,
  normalizeRanks: Ob,
  removeEmptyRanks: Nb,
  addBorderNode: Db,
  maxRank: vv,
  partition: Mb,
  time: $b,
  notime: Lb
};
function pv(e, r, t, n) {
  var a;
  do
    a = ve.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function xb(e) {
  var r = new hv().setGraph(e.graph());
  return ve.forEach(e.nodes(), function(t) {
    r.setNode(t, e.node(t));
  }), ve.forEach(e.edges(), function(t) {
    var n = r.edge(t.v, t.w) || { weight: 0, minlen: 1 }, a = e.edge(t);
    r.setEdge(t.v, t.w, {
      weight: n.weight + a.weight,
      minlen: Math.max(n.minlen, a.minlen)
    });
  }), r;
}
function Rb(e) {
  var r = new hv({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return ve.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), ve.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function Tb(e) {
  var r = ve.map(e.nodes(), function(t) {
    var n = {};
    return ve.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return ve.zipObject(e.nodes(), r);
}
function kb(e) {
  var r = ve.map(e.nodes(), function(t) {
    var n = {};
    return ve.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return ve.zipObject(e.nodes(), r);
}
function Ab(e, r) {
  var t = e.x, n = e.y, a = r.x - t, i = r.y - n, s = e.width / 2, o = e.height / 2;
  if (!a && !i)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var u, c;
  return Math.abs(i) * s > Math.abs(a) * o ? (i < 0 && (o = -o), u = o * a / i, c = o) : (a < 0 && (s = -s), u = s, c = s * i / a), { x: t + u, y: n + c };
}
function Pb(e) {
  var r = ve.map(ve.range(vv(e) + 1), function() {
    return [];
  });
  return ve.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    ve.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function Ob(e) {
  var r = ve.min(ve.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  ve.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    ve.has(n, "rank") && (n.rank -= r);
  });
}
function Nb(e) {
  var r = ve.min(ve.map(e.nodes(), function(i) {
    return e.node(i).rank;
  })), t = [];
  ve.forEach(e.nodes(), function(i) {
    var s = e.node(i).rank - r;
    t[s] || (t[s] = []), t[s].push(i);
  });
  var n = 0, a = e.graph().nodeRankFactor;
  ve.forEach(t, function(i, s) {
    ve.isUndefined(i) && s % a !== 0 ? --n : n && ve.forEach(i, function(o) {
      e.node(o).rank += n;
    });
  });
}
function Db(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), pv(e, "border", a, r);
}
function vv(e) {
  return ve.max(ve.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!ve.isUndefined(t))
      return t;
  }));
}
function Mb(e, r) {
  var t = { lhs: [], rhs: [] };
  return ve.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function $b(e, r) {
  var t = ve.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (ve.now() - t) + "ms");
  }
}
function Lb(e, r) {
  return r();
}
var gv = Ce, jb = Qe, Fb = {
  run: zb,
  undo: Bb
};
function zb(e) {
  e.graph().dummyChains = [], gv.forEach(e.edges(), function(r) {
    Gb(e, r);
  });
}
function Gb(e, r) {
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
      }, c = jb.addDummyNode(e, "edge", l, "_d"), n === u && (l.width = o.width, l.height = o.height, l.dummy = "edge-label", l.labelpos = o.labelpos), e.setEdge(t, c, { weight: o.weight }, s), d === 0 && e.graph().dummyChains.push(c), t = c;
    e.setEdge(t, a, { weight: o.weight }, s);
  }
}
function Bb(e) {
  gv.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var yt = Ce, Ht = {
  longestPath: Ub,
  slack: Kb
};
function Ub(e) {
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
function Kb(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var xt = Ce, Vb = or.Graph, Rt = Ht.slack, yv = Hb;
function Hb(e) {
  var r = new Vb({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, i; Wb(r, e) < n; )
    a = Qb(r, e), i = r.hasNode(a.v) ? Rt(e, a) : -Rt(e, a), Yb(r, e, i);
  return r;
}
function Wb(e, r) {
  function t(n) {
    xt.forEach(r.nodeEdges(n), function(a) {
      var i = a.v, s = n === i ? a.w : i;
      !e.hasNode(s) && !Rt(r, a) && (e.setNode(s, {}), e.setEdge(n, s, {}), t(s));
    });
  }
  return xt.forEach(e.nodes(), t), e.nodeCount();
}
function Qb(e, r) {
  return xt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return Rt(r, t);
  });
}
function Yb(e, r, t) {
  xt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var gr = Ce, Jb = yv, Xb = Ht.slack, Zb = Ht.longestPath, e_ = or.alg.preorder, r_ = or.alg.postorder, t_ = Qe.simplify, n_ = $r;
$r.initLowLimValues = Tu;
$r.initCutValues = Ru;
$r.calcCutValue = mv;
$r.leaveEdge = _v;
$r.enterEdge = wv;
$r.exchangeEdges = Iv;
function $r(e) {
  e = t_(e), Zb(e);
  var r = Jb(e);
  Tu(r), Ru(r, e);
  for (var t, n; t = _v(r); )
    n = wv(r, e, t), Iv(r, e, t, n);
}
function Ru(e, r) {
  var t = r_(e, e.nodes());
  t = t.slice(0, t.length - 1), gr.forEach(t, function(n) {
    a_(e, r, n);
  });
}
function a_(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = mv(e, r, t);
}
function mv(e, r, t) {
  var n = e.node(t), a = n.parent, i = !0, s = r.edge(t, a), o = 0;
  return s || (i = !1, s = r.edge(a, t)), o = s.weight, gr.forEach(r.nodeEdges(t), function(u) {
    var c = u.v === t, l = c ? u.w : u.v;
    if (l !== a) {
      var d = c === i, h = r.edge(u).weight;
      if (o += d ? h : -h, s_(e, t, l)) {
        var v = e.edge(t, l).cutvalue;
        o += d ? -v : v;
      }
    }
  }), o;
}
function Tu(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), bv(e, {}, 1, r);
}
function bv(e, r, t, n, a) {
  var i = t, s = e.node(n);
  return r[n] = !0, gr.forEach(e.neighbors(n), function(o) {
    gr.has(r, o) || (t = bv(e, r, t, o, n));
  }), s.low = i, s.lim = t++, a ? s.parent = a : delete s.parent, t;
}
function _v(e) {
  return gr.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function wv(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var i = e.node(n), s = e.node(a), o = i, u = !1;
  i.lim > s.lim && (o = s, u = !0);
  var c = gr.filter(r.edges(), function(l) {
    return u === Mh(e, e.node(l.v), o) && u !== Mh(e, e.node(l.w), o);
  });
  return gr.minBy(c, function(l) {
    return Xb(r, l);
  });
}
function Iv(e, r, t, n) {
  var a = t.v, i = t.w;
  e.removeEdge(a, i), e.setEdge(n.v, n.w, {}), Tu(e), Ru(e, r), i_(e, r);
}
function i_(e, r) {
  var t = gr.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = e_(e, t);
  n = n.slice(1), gr.forEach(n, function(a) {
    var i = e.node(a).parent, s = r.edge(a, i), o = !1;
    s || (s = r.edge(i, a), o = !0), r.node(a).rank = r.node(i).rank + (o ? s.minlen : -s.minlen);
  });
}
function s_(e, r, t) {
  return e.hasEdge(r, t);
}
function Mh(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var o_ = Ht, qv = o_.longestPath, u_ = yv, l_ = n_, c_ = d_;
function d_(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      $h(e);
      break;
    case "tight-tree":
      h_(e);
      break;
    case "longest-path":
      f_(e);
      break;
    default:
      $h(e);
  }
}
var f_ = qv;
function h_(e) {
  qv(e), u_(e);
}
function $h(e) {
  l_(e);
}
var ou = Ce, p_ = v_;
function v_(e) {
  var r = y_(e);
  ou.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, i = g_(e, r, a.v, a.w), s = i.path, o = i.lca, u = 0, c = s[u], l = !0; t !== a.w; ) {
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
function g_(e, r, t, n) {
  var a = [], i = [], s = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), u, c;
  u = t;
  do
    u = e.parent(u), a.push(u);
  while (u && (r[u].low > s || o > r[u].lim));
  for (c = u, u = n; (u = e.parent(u)) !== c; )
    i.push(u);
  return { path: a.concat(i.reverse()), lca: c };
}
function y_(e) {
  var r = {}, t = 0;
  function n(a) {
    var i = t;
    ou.forEach(e.children(a), n), r[a] = { low: i, lim: t++ };
  }
  return ou.forEach(e.children(), n), r;
}
var vr = Ce, uu = Qe, m_ = {
  run: b_,
  cleanup: I_
};
function b_(e) {
  var r = uu.addDummyNode(e, "root", {}, "_root"), t = __(e), n = vr.max(vr.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, vr.forEach(e.edges(), function(s) {
    e.edge(s).minlen *= a;
  });
  var i = w_(e) + 1;
  vr.forEach(e.children(), function(s) {
    Cv(e, r, a, i, n, t, s);
  }), e.graph().nodeRankFactor = a;
}
function Cv(e, r, t, n, a, i, s) {
  var o = e.children(s);
  if (!o.length) {
    s !== r && e.setEdge(r, s, { weight: 0, minlen: t });
    return;
  }
  var u = uu.addBorderNode(e, "_bt"), c = uu.addBorderNode(e, "_bb"), l = e.node(s);
  e.setParent(u, s), l.borderTop = u, e.setParent(c, s), l.borderBottom = c, vr.forEach(o, function(d) {
    Cv(e, r, t, n, a, i, d);
    var h = e.node(d), v = h.borderTop ? h.borderTop : d, g = h.borderBottom ? h.borderBottom : d, p = h.borderTop ? n : 2 * n, b = v !== g ? 1 : a - i[s] + 1;
    e.setEdge(u, v, {
      weight: p,
      minlen: b,
      nestingEdge: !0
    }), e.setEdge(g, c, {
      weight: p,
      minlen: b,
      nestingEdge: !0
    });
  }), e.parent(s) || e.setEdge(r, u, { weight: 0, minlen: a + i[s] });
}
function __(e) {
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
function w_(e) {
  return vr.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function I_(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, vr.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var Ho = Ce, q_ = Qe, C_ = E_;
function E_(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && Ho.forEach(n, r), Ho.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var i = a.minRank, s = a.maxRank + 1; i < s; ++i)
        Lh(e, "borderLeft", "_bl", t, a, i), Lh(e, "borderRight", "_br", t, a, i);
    }
  }
  Ho.forEach(e.children(), r);
}
function Lh(e, r, t, n, a, i) {
  var s = { width: 0, height: 0, rank: i, borderType: r }, o = a[r][i - 1], u = q_.addDummyNode(e, "border", s, t);
  a[r][i] = u, e.setParent(u, n), o && e.setEdge(o, u, { weight: 1 });
}
var lr = Ce, S_ = {
  adjust: x_,
  undo: R_
};
function x_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && Ev(e);
}
function R_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && T_(e), (r === "lr" || r === "rl") && (k_(e), Ev(e));
}
function Ev(e) {
  lr.forEach(e.nodes(), function(r) {
    jh(e.node(r));
  }), lr.forEach(e.edges(), function(r) {
    jh(e.edge(r));
  });
}
function jh(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function T_(e) {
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
function k_(e) {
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
var hr = Ce, A_ = P_;
function P_(e) {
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
var wr = Ce, O_ = N_;
function N_(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += D_(e, r[n - 1], r[n]);
  return t;
}
function D_(e, r, t) {
  for (var n = wr.zipObject(
    t,
    wr.map(t, function(c, l) {
      return l;
    })
  ), a = wr.flatten(wr.map(r, function(c) {
    return wr.sortBy(wr.map(e.outEdges(c), function(l) {
      return { pos: n[l.w], weight: e.edge(l).weight };
    }), "pos");
  }), !0), i = 1; i < t.length; ) i <<= 1;
  var s = 2 * i - 1;
  i -= 1;
  var o = wr.map(new Array(s), function() {
    return 0;
  }), u = 0;
  return wr.forEach(a.forEach(function(c) {
    var l = c.pos + i;
    o[l] += c.weight;
    for (var d = 0; l > 0; )
      l % 2 && (d += o[l + 1]), l = l - 1 >> 1, o[l] += c.weight;
    u += c.weight * d;
  })), u;
}
var Fh = Ce, M_ = $_;
function $_(e, r) {
  return Fh.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = Fh.reduce(n, function(i, s) {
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
var Ze = Ce, L_ = j_;
function j_(e, r) {
  var t = {};
  Ze.forEach(e, function(a, i) {
    var s = t[a.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [a.v],
      i
    };
    Ze.isUndefined(a.barycenter) || (s.barycenter = a.barycenter, s.weight = a.weight);
  }), Ze.forEach(r.edges(), function(a) {
    var i = t[a.v], s = t[a.w];
    !Ze.isUndefined(i) && !Ze.isUndefined(s) && (s.indegree++, i.out.push(t[a.w]));
  });
  var n = Ze.filter(t, function(a) {
    return !a.indegree;
  });
  return F_(n);
}
function F_(e) {
  var r = [];
  function t(i) {
    return function(s) {
      s.merged || (Ze.isUndefined(s.barycenter) || Ze.isUndefined(i.barycenter) || s.barycenter >= i.barycenter) && z_(i, s);
    };
  }
  function n(i) {
    return function(s) {
      s.in.push(i), --s.indegree === 0 && e.push(s);
    };
  }
  for (; e.length; ) {
    var a = e.pop();
    r.push(a), Ze.forEach(a.in.reverse(), t(a)), Ze.forEach(a.out, n(a));
  }
  return Ze.map(
    Ze.filter(r, function(i) {
      return !i.merged;
    }),
    function(i) {
      return Ze.pick(i, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function z_(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var et = Ce, G_ = Qe, B_ = U_;
function U_(e, r) {
  var t = G_.partition(e, function(l) {
    return et.has(l, "barycenter");
  }), n = t.lhs, a = et.sortBy(t.rhs, function(l) {
    return -l.i;
  }), i = [], s = 0, o = 0, u = 0;
  n.sort(K_(!!r)), u = zh(i, a, u), et.forEach(n, function(l) {
    u += l.vs.length, i.push(l.vs), s += l.barycenter * l.weight, o += l.weight, u = zh(i, a, u);
  });
  var c = { vs: et.flatten(i, !0) };
  return o && (c.barycenter = s / o, c.weight = o), c;
}
function zh(e, r, t) {
  for (var n; r.length && (n = et.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function K_(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var qr = Ce, V_ = M_, H_ = L_, W_ = B_, Q_ = Sv;
function Sv(e, r, t, n) {
  var a = e.children(r), i = e.node(r), s = i ? i.borderLeft : void 0, o = i ? i.borderRight : void 0, u = {};
  s && (a = qr.filter(a, function(g) {
    return g !== s && g !== o;
  }));
  var c = V_(e, a);
  qr.forEach(c, function(g) {
    if (e.children(g.v).length) {
      var p = Sv(e, g.v, t, n);
      u[g.v] = p, qr.has(p, "barycenter") && J_(g, p);
    }
  });
  var l = H_(c, t);
  Y_(l, u);
  var d = W_(l, n);
  if (s && (d.vs = qr.flatten([s, d.vs, o], !0), e.predecessors(s).length)) {
    var h = e.node(e.predecessors(s)[0]), v = e.node(e.predecessors(o)[0]);
    qr.has(d, "barycenter") || (d.barycenter = 0, d.weight = 0), d.barycenter = (d.barycenter * d.weight + h.order + v.order) / (d.weight + 2), d.weight += 2;
  }
  return d;
}
function Y_(e, r) {
  qr.forEach(e, function(t) {
    t.vs = qr.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function J_(e, r) {
  qr.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var rt = Ce, X_ = or.Graph, Z_ = ew;
function ew(e, r, t) {
  var n = rw(e), a = new X_({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(i) {
    return e.node(i);
  });
  return rt.forEach(e.nodes(), function(i) {
    var s = e.node(i), o = e.parent(i);
    (s.rank === r || s.minRank <= r && r <= s.maxRank) && (a.setNode(i), a.setParent(i, o || n), rt.forEach(e[t](i), function(u) {
      var c = u.v === i ? u.w : u.v, l = a.edge(c, i), d = rt.isUndefined(l) ? 0 : l.weight;
      a.setEdge(c, i, { weight: e.edge(u).weight + d });
    }), rt.has(s, "minRank") && a.setNode(i, {
      borderLeft: s.borderLeft[r],
      borderRight: s.borderRight[r]
    }));
  }), a;
}
function rw(e) {
  for (var r; e.hasNode(r = rt.uniqueId("_root")); ) ;
  return r;
}
var tw = Ce, nw = aw;
function aw(e, r, t) {
  var n = {}, a;
  tw.forEach(t, function(i) {
    for (var s = e.parent(i), o, u; s; ) {
      if (o = e.parent(s), o ? (u = n[o], n[o] = s) : (u = a, a = s), u && u !== s) {
        r.setEdge(u, s);
        return;
      }
      s = o;
    }
  });
}
var Er = Ce, iw = A_, sw = O_, ow = Q_, uw = Z_, lw = nw, cw = or.Graph, Gh = Qe, dw = fw;
function fw(e) {
  var r = Gh.maxRank(e), t = Bh(e, Er.range(1, r + 1), "inEdges"), n = Bh(e, Er.range(r - 1, -1, -1), "outEdges"), a = iw(e);
  Uh(e, a);
  for (var i = Number.POSITIVE_INFINITY, s, o = 0, u = 0; u < 4; ++o, ++u) {
    hw(o % 2 ? t : n, o % 4 >= 2), a = Gh.buildLayerMatrix(e);
    var c = sw(e, a);
    c < i && (u = 0, s = Er.cloneDeep(a), i = c);
  }
  Uh(e, s);
}
function Bh(e, r, t) {
  return Er.map(r, function(n) {
    return uw(e, n, t);
  });
}
function hw(e, r) {
  var t = new cw();
  Er.forEach(e, function(n) {
    var a = n.graph().root, i = ow(n, a, t, r);
    Er.forEach(i.vs, function(s, o) {
      n.node(s).order = o;
    }), lw(n, t, i.vs);
  });
}
function Uh(e, r) {
  Er.forEach(r, function(t) {
    Er.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var te = Ce, pw = or.Graph, vw = Qe, gw = {
  positionX: xw
};
function yw(e, r) {
  var t = {};
  function n(a, i) {
    var s = 0, o = 0, u = a.length, c = te.last(i);
    return te.forEach(i, function(l, d) {
      var h = bw(e, l), v = h ? e.node(h).order : u;
      (h || l === c) && (te.forEach(i.slice(o, d + 1), function(g) {
        te.forEach(e.predecessors(g), function(p) {
          var b = e.node(p), R = b.order;
          (R < s || v < R) && !(b.dummy && e.node(g).dummy) && xv(t, p, g);
        });
      }), o = d + 1, s = v);
    }), i;
  }
  return te.reduce(r, n), t;
}
function mw(e, r) {
  var t = {};
  function n(i, s, o, u, c) {
    var l;
    te.forEach(te.range(s, o), function(d) {
      l = i[d], e.node(l).dummy && te.forEach(e.predecessors(l), function(h) {
        var v = e.node(h);
        v.dummy && (v.order < u || v.order > c) && xv(t, h, l);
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
function bw(e, r) {
  if (e.node(r).dummy)
    return te.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function xv(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var a = e[r];
  a || (e[r] = a = {}), a[t] = !0;
}
function _w(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return te.has(e[r], t);
}
function ww(e, r, t, n) {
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
        l = te.sortBy(l, function(p) {
          return s[p];
        });
        for (var d = (l.length - 1) / 2, h = Math.floor(d), v = Math.ceil(d); h <= v; ++h) {
          var g = l[h];
          i[c] === c && u < s[g] && !_w(t, c, g) && (i[g] = c, i[c] = a[c] = a[g], u = s[g]);
        }
      }
    });
  }), { root: a, align: i };
}
function Iw(e, r, t, n, a) {
  var i = {}, s = qw(e, r, t, a), o = a ? "borderLeft" : "borderRight";
  function u(d, h) {
    for (var v = s.nodes(), g = v.pop(), p = {}; g; )
      p[g] ? d(g) : (p[g] = !0, v.push(g), v = v.concat(h(g))), g = v.pop();
  }
  function c(d) {
    i[d] = s.inEdges(d).reduce(function(h, v) {
      return Math.max(h, i[v.v] + s.edge(v));
    }, 0);
  }
  function l(d) {
    var h = s.outEdges(d).reduce(function(g, p) {
      return Math.min(g, i[p.w] - s.edge(p));
    }, Number.POSITIVE_INFINITY), v = e.node(d);
    h !== Number.POSITIVE_INFINITY && v.borderType !== o && (i[d] = Math.max(i[d], h));
  }
  return u(c, s.predecessors.bind(s)), u(l, s.successors.bind(s)), te.forEach(n, function(d) {
    i[d] = i[t[d]];
  }), i;
}
function qw(e, r, t, n) {
  var a = new pw(), i = e.graph(), s = Rw(i.nodesep, i.edgesep, n);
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
function Cw(e, r) {
  return te.minBy(te.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return te.forIn(t, function(i, s) {
      var o = Tw(e, s) / 2;
      n = Math.max(i + o, n), a = Math.min(i - o, a);
    }), n - a;
  });
}
function Ew(e, r) {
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
function Sw(e, r) {
  return te.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = te.sortBy(te.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function xw(e) {
  var r = vw.buildLayerMatrix(e), t = te.merge(
    yw(e, r),
    mw(e, r)
  ), n = {}, a;
  te.forEach(["u", "d"], function(s) {
    a = s === "u" ? r : te.values(r).reverse(), te.forEach(["l", "r"], function(o) {
      o === "r" && (a = te.map(a, function(d) {
        return te.values(d).reverse();
      }));
      var u = (s === "u" ? e.predecessors : e.successors).bind(e), c = ww(e, a, t, u), l = Iw(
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
  var i = Cw(e, n);
  return Ew(n, i), Sw(n, e.graph().align);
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
function Tw(e, r) {
  return e.node(r).width;
}
var tt = Ce, Rv = Qe, kw = gw.positionX, Aw = Pw;
function Pw(e) {
  e = Rv.asNonCompoundGraph(e), Ow(e), tt.forEach(kw(e), function(r, t) {
    e.node(t).x = r;
  });
}
function Ow(e) {
  var r = Rv.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  tt.forEach(r, function(a) {
    var i = tt.max(tt.map(a, function(s) {
      return e.node(s).height;
    }));
    tt.forEach(a, function(s) {
      e.node(s).y = n + i / 2;
    }), n += i + t;
  });
}
var oe = Ce, Kh = qb, Vh = Fb, Nw = c_, Dw = Qe.normalizeRanks, Mw = p_, $w = Qe.removeEmptyRanks, Hh = m_, Lw = C_, Wh = S_, jw = dw, Fw = Aw, Sr = Qe, zw = or.Graph, Gw = Bw;
function Bw(e, r) {
  var t = r && r.debugTiming ? Sr.time : Sr.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return e1(e);
    });
    t("  runLayout", function() {
      Uw(n, t);
    }), t("  updateInputGraph", function() {
      Kw(e, n);
    });
  });
}
function Uw(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    r1(e);
  }), r("    removeSelfEdges", function() {
    c1(e);
  }), r("    acyclic", function() {
    Kh.run(e);
  }), r("    nestingGraph.run", function() {
    Hh.run(e);
  }), r("    rank", function() {
    Nw(Sr.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    t1(e);
  }), r("    removeEmptyRanks", function() {
    $w(e);
  }), r("    nestingGraph.cleanup", function() {
    Hh.cleanup(e);
  }), r("    normalizeRanks", function() {
    Dw(e);
  }), r("    assignRankMinMax", function() {
    n1(e);
  }), r("    removeEdgeLabelProxies", function() {
    a1(e);
  }), r("    normalize.run", function() {
    Vh.run(e);
  }), r("    parentDummyChains", function() {
    Mw(e);
  }), r("    addBorderSegments", function() {
    Lw(e);
  }), r("    order", function() {
    jw(e);
  }), r("    insertSelfEdges", function() {
    d1(e);
  }), r("    adjustCoordinateSystem", function() {
    Wh.adjust(e);
  }), r("    position", function() {
    Fw(e);
  }), r("    positionSelfEdges", function() {
    f1(e);
  }), r("    removeBorderNodes", function() {
    l1(e);
  }), r("    normalize.undo", function() {
    Vh.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    o1(e);
  }), r("    undoCoordinateSystem", function() {
    Wh.undo(e);
  }), r("    translateGraph", function() {
    i1(e);
  }), r("    assignNodeIntersects", function() {
    s1(e);
  }), r("    reversePoints", function() {
    u1(e);
  }), r("    acyclic.undo", function() {
    Kh.undo(e);
  });
}
function Kw(e, r) {
  oe.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), oe.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, oe.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var Vw = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], Hw = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, Ww = ["acyclicer", "ranker", "rankdir", "align"], Qw = ["width", "height"], Yw = { width: 0, height: 0 }, Jw = ["minlen", "weight", "width", "height", "labeloffset"], Xw = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, Zw = ["labelpos"];
function e1(e) {
  var r = new zw({ multigraph: !0, compound: !0 }), t = Jo(e.graph());
  return r.setGraph(oe.merge(
    {},
    Hw,
    Yo(t, Vw),
    oe.pick(t, Ww)
  )), oe.forEach(e.nodes(), function(n) {
    var a = Jo(e.node(n));
    r.setNode(n, oe.defaults(Yo(a, Qw), Yw)), r.setParent(n, e.parent(n));
  }), oe.forEach(e.edges(), function(n) {
    var a = Jo(e.edge(n));
    r.setEdge(n, oe.merge(
      {},
      Xw,
      Yo(a, Jw),
      oe.pick(a, Zw)
    ));
  }), r;
}
function r1(e) {
  var r = e.graph();
  r.ranksep /= 2, oe.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function t1(e) {
  oe.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), i = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      Sr.addDummyNode(e, "edge-proxy", i, "_ep");
    }
  });
}
function n1(e) {
  var r = 0;
  oe.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = oe.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function a1(e) {
  oe.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function i1(e) {
  var r = Number.POSITIVE_INFINITY, t = 0, n = Number.POSITIVE_INFINITY, a = 0, i = e.graph(), s = i.marginx || 0, o = i.marginy || 0;
  function u(c) {
    var l = c.x, d = c.y, h = c.width, v = c.height;
    r = Math.min(r, l - h / 2), t = Math.max(t, l + h / 2), n = Math.min(n, d - v / 2), a = Math.max(a, d + v / 2);
  }
  oe.forEach(e.nodes(), function(c) {
    u(e.node(c));
  }), oe.forEach(e.edges(), function(c) {
    var l = e.edge(c);
    oe.has(l, "x") && u(l);
  }), r -= s, n -= o, oe.forEach(e.nodes(), function(c) {
    var l = e.node(c);
    l.x -= r, l.y -= n;
  }), oe.forEach(e.edges(), function(c) {
    var l = e.edge(c);
    oe.forEach(l.points, function(d) {
      d.x -= r, d.y -= n;
    }), oe.has(l, "x") && (l.x -= r), oe.has(l, "y") && (l.y -= n);
  }), i.width = t - r + s, i.height = a - n + o;
}
function s1(e) {
  oe.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), i, s;
    t.points ? (i = t.points[0], s = t.points[t.points.length - 1]) : (t.points = [], i = a, s = n), t.points.unshift(Sr.intersectRect(n, i)), t.points.push(Sr.intersectRect(a, s));
  });
}
function o1(e) {
  oe.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (oe.has(t, "x"))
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
function u1(e) {
  oe.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function l1(e) {
  oe.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), i = e.node(oe.last(t.borderLeft)), s = e.node(oe.last(t.borderRight));
      t.width = Math.abs(s.x - i.x), t.height = Math.abs(a.y - n.y), t.x = i.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), oe.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function c1(e) {
  oe.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function d1(e) {
  var r = Sr.buildLayerMatrix(e);
  oe.forEach(r, function(t) {
    var n = 0;
    oe.forEach(t, function(a, i) {
      var s = e.node(a);
      s.order = i + n, oe.forEach(s.selfEdges, function(o) {
        Sr.addDummyNode(e, "selfedge", {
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
function f1(e) {
  oe.forEach(e.nodes(), function(r) {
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
  return oe.mapValues(oe.pick(e, r), Number);
}
function Jo(e) {
  var r = {};
  return oe.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var mt = Ce, h1 = Qe, p1 = or.Graph, v1 = {
  debugOrdering: g1
};
function g1(e) {
  var r = h1.buildLayerMatrix(e), t = new p1({ compound: !0, multigraph: !0 }).setGraph({});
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
var y1 = "0.8.5", m1 = {
  graphlib: or,
  layout: Gw,
  debug: v1,
  util: {
    time: Qe.time,
    notime: Qe.notime
  },
  version: y1
};
const Qh = /* @__PURE__ */ Ig(m1), at = 148, it = 46, ku = 80, Au = 44;
function b1(e) {
  if (e.nodes.length === 0) return e;
  const r = new Qh.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: at, height: it });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  Qh.layout(r);
  const t = {};
  for (const n of e.nodes) {
    const a = r.node(n.id);
    t[n.id] = a ? { x: Math.round(a.x - at / 2), y: Math.round(a.y - it / 2) } : { x: n.x, y: n.y };
  }
  return {
    ...e,
    nodes: e.nodes.map((n) => ({ ...n, ...t[n.id] })),
    layout: { ...e.layout, positions: t }
  };
}
const Tv = (e, r) => Math.abs(e.x - r.x) < at + ku && Math.abs(e.y - r.y) < it + Au;
function Yh(e) {
  const r = [], t = e.nodes.map((a) => {
    let i = Number.isFinite(a.x) ? a.x : 0, s = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((u) => Tv({ x: i, y: s }, u)) && o++ < 200; )
      i += at + ku, i > 2400 && (i = 80, s += it + Au);
    return r.push({ x: i, y: s }), { ...a, x: i, y: s };
  });
  if (t.every((a, i) => a.x === e.nodes[i].x && a.y === e.nodes[i].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function Xo(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((i) => Tv(n, i)) && a++ < 200; )
    n = { x: n.x + at + ku, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + it + Au });
  return n;
}
const { Header: _1, Content: w1 } = Nv;
function I1({ ctx: e }) {
  var kr, ht;
  const [r, t] = Dv.useMessage(), [n, a] = C([]), [i, s] = C([]), [o, u] = C([]), [c, l] = C([]), [d, h] = C(""), [v, g] = C(1), [p, b] = C(!0), [R, O] = C([]), [I, D] = C(() => It()), [M, m] = C([]), T = M[0] ?? null, [$, Q] = C(null), [G, j] = C([]), [J, L] = C(!1), [V, ee] = C(!0), [xe, k] = C(!1), [H, W] = C(!1), [E, w] = C(0), P = $e([]), U = $e([]), Z = $e(null), we = $e([]), Pe = $e(null), [be, Rr] = C(null), [Vr, dr] = C({}), [Tr, ar] = C(!1), [Lr, ur] = C(!1), ce = $e(1), Le = $e(e);
  Le.current = e;
  const ue = $e(I.trigger);
  qe(() => {
    ue.current = I.trigger;
  }, [I.trigger]), qe(() => {
    let q = !0;
    const x = Le.current.hubQuery;
    return Promise.allSettled([
      x("industrial/nodes"),
      x("industrial/workflows"),
      x("industrial/resources")
    ]).then(async ([re, ie, ne]) => {
      var Oe;
      if (!q) return;
      const se = [];
      if (re.status === "fulfilled" ? a(up(re.value)) : se.push(`节点描述: ${String(re.reason)}`), ie.status === "fulfilled") {
        const he = dp(ie.value);
        s(he);
        const de = new URLSearchParams(window.location.search).get("workflowId"), _e = de && he.some((Xe) => Xe.workflowId === de) ? de : (Oe = he[0]) == null ? void 0 : Oe.workflowId;
        _e && je(_e);
      } else se.push(`工作流: ${String(ie.reason)}`);
      if (ne.status === "fulfilled") {
        const he = lp(ne.value);
        l(he);
        const de = he.map((_e) => _e.id);
        u(de), h((_e) => _e || de[0] || "");
      } else se.push(`资源: ${String(ne.reason)}`);
      O(se);
      try {
        const he = await Le.current.hubQuery("industrial/file-samples");
        q && dr((he == null ? void 0 : he.data) ?? he ?? {});
      } catch {
      }
    }).finally(() => {
      q && b(!1);
    }), () => {
      q = !1;
    };
  }, []);
  const pe = Ir(
    () => new Map(n.map((q) => [q.nodeTypeId, q])),
    [n]
  ), Ge = I.nodes.find((q) => q.id === T) ?? null, ye = z((q) => {
    const x = q.filter(Boolean);
    m(x), Q(null), x.length && k(!0);
  }, []), Ye = z(async (q, x, re) => {
    L(!0);
    try {
      return await We().api.hubCommand(q, x), r.success(re), !0;
    } catch (ie) {
      return r.error(`${q} failed: ${ie instanceof Error ? ie.message : String(ie)}`), !1;
    } finally {
      L(!1);
    }
  }, [r]), je = z(async (q) => {
    try {
      const x = await e.hubQuery("industrial/workflow-definitions"), ie = (ze(x) ?? []).find((he) => {
        const de = he;
        return String((de == null ? void 0 : de.workflowId) ?? "") === q;
      }), ne = ie === void 0 ? { ...It(q), name: q } : Bu(ie), se = Yh(ne);
      D(se), P.current = [], U.current = [], w((he) => he + 1), g(Number(se.layout.lookbackDays ?? 1) || 1);
      const Oe = ne.nodes.map((he) => /^n(\d+)$/.exec(he.id)).filter(Boolean).reduce((he, de) => Math.max(he, Number(de[1])), 0);
      ce.current = Oe + 1, m([]), Q(null), k(!1), j([]), W(!1);
    } catch (x) {
      r.error(`加载工作流失败: ${x instanceof Error ? x.message : String(x)}`);
    }
  }, [e, r]);
  qe(() => {
    I.workflowId && j(Fu(I, pe, new Set(c.map((q) => q.id))));
  }, [pe, I, c]);
  const Te = z(async () => {
    try {
      const q = gg(await e.hubQuery("industrial/execution"));
      if (q === null) return;
      Rr(q);
    } catch {
    }
  }, [e]), Ve = z(async () => {
    var re;
    const q = new Set(I.resourceReferences ?? []);
    for (const ie of I.nodes)
      for (const ne of ["resourceId", "targetResourceId"]) {
        const se = (re = ie.config) == null ? void 0 : re[ne];
        typeof se == "string" && se.trim() && q.add(se.trim());
      }
    const x = {
      ...I,
      trigger: ue.current,
      resourceReferences: [...q],
      layout: { ...I.layout, lookbackDays: v }
    };
    await Ye("industrial/save-workflow", x, "已保存") && (D(x), W(!1));
  }, [Ye, I, v]), br = z(async () => {
    if (H) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await Ye("industrial/publish-workflow", { workflowId: I.workflowId }, "已发布") && await Te();
  }, [Ye, I.workflowId, H, r, Te]), rr = z(async () => {
    if (H) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await Ye(
      "industrial/run-workflow",
      { workflowId: I.workflowId, resourceId: d },
      "采集已启动"
    ) && await Te();
  }, [Ye, I.workflowId, H, r, Te, d]), fe = z((q) => {
    q !== I && (P.current.length >= 50 && P.current.shift(), P.current.push(I), U.current = [], w((x) => x + 1), D(q), W(!0));
  }, [I]), Je = z(() => {
    const q = P.current.pop();
    q && (U.current.push(I), D(q), W(!0), w((x) => x + 1));
  }, [I]), ae = z(() => {
    const q = U.current.pop();
    q && (P.current.push(I), D(q), W(!0), w((x) => x + 1));
  }, [I]), He = z(() => {
    if ($) {
      const q = I.edges.findIndex((x) => np(x) === $);
      q >= 0 && fe(rn(I, q)), Q(null);
      return;
    }
    M.length && (fe(M.reduce((q, x) => en(q, x), I)), ye([]));
  }, [fe, I, ye, $, M]), ge = z((q) => {
    const x = q === "duplicate" ? I.nodes.filter((ne) => M.includes(ne.id)) : we.current;
    if (!x.length) return;
    let re = I;
    const ie = [];
    for (const ne of x) {
      const se = ir(pe, ne.type);
      if (!se) continue;
      const Oe = `n${ce.current++}`, he = Xo(re, ne.x + 40, ne.y + 40);
      re = { ...re, nodes: [
        ...re.nodes,
        { ...Zt(se, Oe, he.x, he.y), config: { ...ne.config } }
      ] }, ie.push(Oe);
    }
    ie.length && (fe(re), ye(ie));
  }, [pe, fe, I, ye, M]);
  qe(() => {
    const q = (x) => {
      const re = x.target;
      if (re && /INPUT|TEXTAREA|SELECT/.test(re.tagName)) return;
      const ie = x.key.toLowerCase(), ne = x.ctrlKey || x.metaKey;
      if (ne && ie === "z") {
        x.preventDefault(), x.shiftKey ? ae() : Je();
        return;
      }
      if (ne && ie === "y") {
        x.preventDefault(), ae();
        return;
      }
      if (x.key === "Escape") {
        ye([]), Q(null);
        return;
      }
      if (x.key === "Delete" || x.key === "Backspace") {
        x.preventDefault(), He();
        return;
      }
      if (ne && ie === "a") {
        x.preventDefault(), ye(I.nodes.map((se) => se.id));
        return;
      }
      if (ne && ie === "c") {
        we.current = I.nodes.filter((se) => M.includes(se.id));
        return;
      }
      if (ne && ie === "d") {
        x.preventDefault(), ge("duplicate");
        return;
      }
      if (ne && ie === "v") {
        x.preventDefault(), ge("paste");
        return;
      }
      if (M.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(x.key)) {
        x.preventDefault();
        const se = ne ? 10 : 1, Oe = x.key === "ArrowLeft" ? -se : x.key === "ArrowRight" ? se : 0, he = x.key === "ArrowUp" ? -se : x.key === "ArrowDown" ? se : 0, de = Object.fromEntries(I.nodes.filter((_e) => M.includes(_e.id)).map((_e) => [_e.id, { x: _e.x + Oe, y: _e.y + he }]));
        fe(tn(I, de));
      }
    };
    return window.addEventListener("keydown", q), () => window.removeEventListener("keydown", q);
  }, [ge, fe, I, He, ae, ye, M, Je]);
  const Ee = z(() => {
    const q = be == null ? void 0 : be.nodes.find((x) => !!x.error || /fail|error|interrupted/i.test(x.status ?? ""));
    if (!q) {
      r.info("最近运行没有失败节点");
      return;
    }
    ye([q.nodeId]), r.warning(q.error || `节点 ${q.nodeId} 运行失败`);
  }, [be, r, ye]), De = z(() => {
    fe(b1(I)), requestAnimationFrame(() => {
      var q, x;
      return (x = (q = Z.current) == null ? void 0 : q.fitView) == null ? void 0 : x.call(q, { when: "always" });
    });
  }, [fe, I]), Me = z((q, x, re) => {
    const ie = ir(pe, q);
    if (!ie) return;
    const ne = `n${ce.current++}`, se = Xo(I, x, re);
    fe({ ...I, nodes: [...I.nodes, Zt(ie, ne, se.x, se.y)] }), ye([ne]), j([]);
  }, [pe, fe, I, ye]), dt = z((q) => {
    const x = ce.current - 1;
    Me(q, 80 + x % 3 * 190, 80 + Math.floor(x / 3) * 130);
  }, [Me]), fr = z((q, x) => {
    const re = I.nodes.find((Xe) => Xe.id === q), ie = I.nodes.find((Xe) => Xe.id === x);
    if (!re || !ie)
      return r.warning("连线失败：端点不在画布上"), null;
    const ne = ir(pe, re.type), se = ir(pe, ie.type);
    if (!ne || !se) return null;
    let Oe = re, he = ie, de = pt(ne, se);
    if (!de) {
      const Xe = pt(se, ne);
      if (!Xe)
        return r.warning(`端口类型不兼容：${ne.name} → ${se.name}`), null;
      Oe = ie, he = re, de = Xe;
    }
    const _e = Uv(I, {
      source: Oe.id,
      sourcePort: de.sourcePort,
      target: he.id,
      targetPort: de.targetPort
    }, pe);
    return _e.issue ? (r.warning(`${_e.issue.code}: ${_e.issue.message}`), j((Xe) => [...Xe, _e.issue]), null) : _e.definition === I ? (r.info("这条连线已经存在"), null) : (fe(_e.definition), de);
  }, [pe, fe, I, r]), Wt = z(() => {
    const q = Fu(I, pe, new Set(o));
    j(q), q.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${q.length} 个问题，见属性抽屉定位列表`), k(!0));
  }, [I, pe, o, r]), Qt = z((q) => {
    fe(en(I, q)), M.includes(q) && ye(M.filter((x) => x !== q));
  }, [fe, I, ye, M]), _r = z((q) => {
    const x = I.nodes.find((se) => se.id === q);
    if (!x) return;
    const re = ir(pe, x.type);
    if (!re) return;
    const ie = `n${ce.current++}`, ne = Xo(I, x.x + 40, x.y + 40);
    fe({ ...I, nodes: [
      ...I.nodes,
      { ...Zt(re, ie, ne.x, ne.y), config: { ...x.config } }
    ] }), ye([ie]);
  }, [pe, fe, I, ye]), Yt = z((q) => {
    const x = I.edges.findIndex((re) => `e:${re.source}:${re.sourcePort}>${re.target}:${re.targetPort}` === q);
    x >= 0 && fe(rn(I, x));
  }, [fe, I]), Jt = z((q, x) => {
    const re = I.nodes.find((de) => de.id === x.source), ie = I.nodes.find((de) => de.id === x.target), ne = re && ir(pe, re.type), se = ie && ir(pe, ie.type);
    if (!ne || !se) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let Oe = x;
    const he = pt(ne, se);
    if (he)
      Oe = { ...x, sourcePort: he.sourcePort, targetPort: he.targetPort };
    else {
      const de = pt(se, ne);
      if (!de) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      Oe = {
        source: x.target,
        sourcePort: de.sourcePort,
        target: x.source,
        targetPort: de.targetPort
      };
    }
    if (I.edges.some((de, _e) => _e !== q && sp(de, Oe))) {
      r.info("这条连线已经存在");
      return;
    }
    fe({
      ...I,
      edges: I.edges.map((de, _e) => _e === q ? Oe : de)
    });
  }, [pe, fe, I, r]), Hr = z(() => {
    if (M.length < 2) return;
    const q = I.nodes.find((x) => x.id === T);
    q && fe(tn(
      I,
      Object.fromEntries(M.map((x) => [x, { x: q.x, y: q.y }]))
    ));
  }, [fe, I, T, M]), ft = z(() => {
    const q = {
      ...I,
      trigger: ue.current,
      resourceReferences: I.resourceReferences ?? [],
      layout: { ...I.layout, lookbackDays: v }
    }, x = URL.createObjectURL(new Blob(
      [JSON.stringify(q, null, 2)],
      { type: "application/json" }
    )), re = document.createElement("a");
    re.href = x, re.download = `${I.workflowId || "workflow"}.json`, re.click(), URL.revokeObjectURL(x), r.success("设计图 JSON 已导出");
  }, [v, I, r]), jr = z(async (q) => {
    if (q)
      try {
        const x = Yh(Bu(JSON.parse(await q.text())));
        ue.current = x.trigger, D(x), P.current = [], U.current = [], w((re) => re + 1), g(Number(x.layout.lookbackDays ?? 1) || 1), ye([]), Q(null), j([]), W(!0), r.success("设计图已导入，请检查后保存");
      } catch (x) {
        r.error(`图导入失败: ${x instanceof Error ? x.message : String(x)}`);
      }
  }, [r, ye]);
  return p ? /* @__PURE__ */ f(ep, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ S("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ S(_1, { className: "industrial-header", children: [
      /* @__PURE__ */ S("div", { className: "industrial-title", children: [
        /* @__PURE__ */ f(B.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ f(B.Text, { type: "secondary", children: I.name || I.workflowId }),
        H && /* @__PURE__ */ f(er, { color: "orange", children: "未保存" }),
        be && /* @__PURE__ */ f(er, { color: be.error ? "error" : "success", children: be.status })
      ] }),
      /* @__PURE__ */ S("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ f(
          F,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": V,
            onClick: () => ee((q) => !q),
            children: V ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ f(
          F,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => k((q) => !q),
            children: "属性"
          }
        ),
        /* @__PURE__ */ f(F, { size: "small", "data-testid": "open-trigger", onClick: () => ar(!0), children: "触发器" }),
        /* @__PURE__ */ f(
          F,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => ur(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ f(
          F,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: P.current.length === 0,
            onClick: Je,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ f(
          F,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: U.current.length === 0,
            onClick: ae,
            children: "重做"
          }
        ),
        /* @__PURE__ */ f(
          F,
          {
            size: "small",
            "data-testid": "designer-align",
            disabled: M.length < 2,
            title: "把选中节点的左边缘对齐到第一个选中节点",
            onClick: Hr,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ f(
          F,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(be != null && be.nodes.some((q) => !!q.error || /fail|error|interrupted/i.test(q.status ?? ""))),
            onClick: Ee,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ f(F, { size: "small", "data-testid": "designer-auto-layout", onClick: De, children: "自动布局" }),
        /* @__PURE__ */ f(F, { size: "small", "data-testid": "designer-export", onClick: ft, children: "导出图" }),
        /* @__PURE__ */ f(F, { size: "small", "data-testid": "designer-import", onClick: () => {
          var q;
          return (q = Pe.current) == null ? void 0 : q.click();
        }, children: "导入图" }),
        /* @__PURE__ */ f(
          "input",
          {
            ref: Pe,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (q) => {
              var x;
              jr((x = q.target.files) == null ? void 0 : x[0]), q.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ f(
          F,
          {
            size: "small",
            "data-testid": "designer-fit",
            title: "缩放并容纳所有节点",
            onClick: () => {
              var q, x;
              return (x = (q = Z.current) == null ? void 0 : q.fitView) == null ? void 0 : x.call(q, { when: "always" });
            },
            children: "适应画布"
          }
        ),
        /* @__PURE__ */ f(
          F,
          {
            size: "small",
            "data-testid": "designer-center",
            title: "保持当前缩放并把画布居中",
            onClick: () => {
              var q, x;
              return (x = (q = Z.current) == null ? void 0 : q.fitCenter) == null ? void 0 : x.call(q);
            },
            children: "居中"
          }
        ),
        /* @__PURE__ */ f("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ S(Y, { size: 4, children: [
          /* @__PURE__ */ f(F, { size: "small", loading: J, onClick: () => void Ve(), children: "保存" }),
          /* @__PURE__ */ f(F, { size: "small", onClick: Wt, children: "校验" }),
          /* @__PURE__ */ f(F, { size: "small", loading: J, onClick: () => void br(), children: "发布" }),
          /* @__PURE__ */ f(F, { size: "small", type: "primary", loading: J, onClick: () => void rr(), children: "运行" })
        ] }),
        /* @__PURE__ */ S(
          "select",
          {
            className: "industrial-resource-select",
            "aria-label": "运行资源",
            value: d,
            onChange: (q) => h(q.target.value),
            children: [
              /* @__PURE__ */ f("option", { value: "", children: "运行资源" }),
              o.map((q) => /* @__PURE__ */ f("option", { value: q, children: q }, q))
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
            value: v,
            onChange: (q) => {
              g(Number(q) || 1), W(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ S(w1, { className: `industrial-body${V ? "" : " industrial-body--collapsed"}`, children: [
      V ? /* @__PURE__ */ S("aside", { className: "industrial-palette", children: [
        i.length > 0 && /* @__PURE__ */ f(
          Ke,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: I.workflowId,
            placeholder: "选择工作流",
            onChange: (q) => void je(q),
            options: i.map((q) => ({ value: q.workflowId, label: q.name }))
          }
        ),
        /* @__PURE__ */ f(Gv, { descriptors: n, loading: !1, onAdd: dt })
      ] }) : /* @__PURE__ */ f("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ f(F, { type: "text", size: "small", onClick: () => ee(!0), children: "节点库" }) }),
      /* @__PURE__ */ S("section", { className: "industrial-center", children: [
        R.length > 0 && /* @__PURE__ */ f(
          Ne,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: R.join("；")
          }
        ),
        /* @__PURE__ */ f(
          zv,
          {
            definition: I,
            catalog: pe,
            selectedId: T,
            selectedIds: M,
            execution: be,
            onSelect: (q) => ye(q ? [q] : []),
            onDropNode: Me,
            onCreateEdge: fr,
            onPositions: (q) => fe(tn(I, q)),
            onSelectIds: (q) => ye(q),
            onGraphReady: (q) => {
              Z.current = q;
            },
            onSelectEdge: (q) => Q(q),
            onDeleteNodeById: Qt,
            onDuplicateNode: _r,
            onDeleteEdgeById: Yt
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ S(
      Ov,
      {
        className: "industrial-properties-drawer",
        title: "节点属性",
        placement: "right",
        width: 420,
        open: xe,
        mask: !1,
        getContainer: !1,
        onClose: () => k(!1),
        children: [
          be && /* @__PURE__ */ f(
            Ne,
            {
              style: { marginBottom: 12 },
              type: be.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${be.status}`,
              description: /* @__PURE__ */ S(Y, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                be.error && /* @__PURE__ */ f("span", { children: be.error }),
                be.executed.length > 0 && /* @__PURE__ */ S("span", { children: [
                  "已执行节点: ",
                  be.executed.join(", ")
                ] }),
                be.nodes.length > 0 && /* @__PURE__ */ f(
                  Fe,
                  {
                    size: "small",
                    pagination: !1,
                    rowKey: "nodeId",
                    dataSource: be.nodes,
                    columns: [
                      { title: "节点", dataIndex: "nodeId", key: "nodeId" },
                      { title: "状态", dataIndex: "status", key: "status" },
                      { title: "记录", dataIndex: "records", key: "records" },
                      { title: "文件", dataIndex: "files", key: "files" },
                      {
                        title: "错误 / 样本",
                        key: "detail",
                        render: (q, x) => x.error ?? (x.samples.length > 0 ? x.samples.join(", ") : "—")
                      }
                    ]
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ f(
            rg,
            {
              node: Ge,
              descriptor: Ge ? ir(pe, Ge.type) ?? null : null,
              nodes: I.nodes,
              edges: I.edges,
              catalog: pe,
              resources: c,
              issues: G,
              onApplyConfig: (q) => {
                T && fe(Vv(I, T, q));
              },
              onDeleteNode: () => {
                T && fe(en(I, T)), ye([]);
              },
              onDeleteEdge: (q) => fe(rn(I, q)),
              onCreateEdge: (q, x) => void fr(q, x),
              onUpdateEdge: Jt,
              onCreateResource: () => {
                var q;
                return (q = e.navigate) == null ? void 0 : q.call(e, "/industrial/resources");
              },
              selectedEdgeId: $,
              sampleLines: Ge ? Vr[String(((kr = Ge.config) == null ? void 0 : kr.resourceId) ?? ((ht = Ge.config) == null ? void 0 : ht.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (q) => ye([q])
            }
          )
        ]
      }
    ),
    Tr && /* @__PURE__ */ f(
      bg,
      {
        open: Tr,
        onClose: () => ar(!1),
        trigger: I.trigger,
        resourceIds: o,
        workflowId: I.workflowId,
        ctx: e,
        onSave: (q) => {
          ue.current = q, fe({ ...I, trigger: q });
        }
      }
    ),
    Lr && /* @__PURE__ */ f(
      wg,
      {
        open: Lr,
        onClose: () => ur(!1),
        ctx: e,
        workflowId: I.workflowId,
        resourceId: d,
        lookbackDays: v
      }
    )
  ] });
}
function q1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(!1), [s, o] = C(""), [u, c] = C(null), [l, d] = C(!1), h = z(async () => {
    try {
      n(dp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (p) {
      c(p instanceof Error ? p.message : String(p));
    }
  }, [e == null ? void 0 : e.query, r]);
  qe(() => {
    h();
  }, [h]);
  const v = z(async () => {
    var b;
    const p = s.trim();
    if (!p) {
      c("请输入工作流名称");
      return;
    }
    d(!0), c(null);
    try {
      const O = `workflow-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`;
      await r.hubCommand("industrial/save-workflow", {
        ...It(O),
        name: p,
        layout: { lookbackDays: 1 }
      }), i(!1), o(""), await h(), (b = r.navigate) == null || b.call(r, `/industrial/designer?workflowId=${encodeURIComponent(O)}`);
    } catch (R) {
      c(R instanceof Error ? R.message : String(R));
    } finally {
      d(!1);
    }
  }, [r, h, s]), g = z((p) => {
    var b;
    (b = r.navigate) == null || b.call(r, `/industrial/designer?workflowId=${encodeURIComponent(p)}`);
  }, [r]);
  return /* @__PURE__ */ S(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(Y, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(B.Title, { level: 4, style: { margin: 0 }, children: "采集工作流" }),
      /* @__PURE__ */ f(F, { type: "primary", onClick: () => i(!0), children: "新建工作流" })
    ] }),
    u && /* @__PURE__ */ f(B.Text, { type: "danger", children: u }),
    /* @__PURE__ */ f(
      Fe,
      {
        rowKey: "workflowId",
        dataSource: t,
        pagination: !1,
        columns: [
          {
            title: "ID",
            dataIndex: "workflowId",
            render: (p) => /* @__PURE__ */ f(F, { type: "link", style: { padding: 0 }, onClick: () => g(p), children: p })
          },
          { title: "名称", dataIndex: "name" },
          { title: "版本", dataIndex: "version" }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Pr,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: l,
        onCancel: () => i(!1),
        onOk: () => void v(),
        children: /* @__PURE__ */ S(Y, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(B.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "工作流名称",
              placeholder: "例如：每日设备数据采集",
              value: s,
              onChange: (p) => o(p.target.value ?? "")
            }
          ),
          u && /* @__PURE__ */ f(B.Text, { type: "danger", children: u })
        ] })
      }
    )
  ] });
}
const Wr = {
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
}, C1 = [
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
}, Jh = {
  sqlserver: { table: "IndustrialRecords" },
  ftp: { port: "21", root: "/" },
  postgresql: { port: "5432" },
  mysql: { port: "3306" }
};
function E1(e) {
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
    case "sqlite":
      t("database", e.database);
      break;
  }
  return r;
}
function S1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C(Wr), [l, d] = C(!1), [h, v] = C(null), [g, p] = C(!1), b = z(async () => {
    try {
      const [m, T, $] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(cg(m)), i(fp(T)), o(dg($));
    } catch (m) {
      v(m instanceof Error ? m.message : String(m));
    }
  }, [e == null ? void 0 : e.query, r]);
  qe(() => {
    b();
  }, [b]);
  const R = z((m) => {
    const T = (...$) => {
      for (const Q of $) {
        const G = m.config[Q];
        if (G != null && String(G).trim()) return String(G);
      }
      return "";
    };
    c({
      id: m.id,
      name: m.name,
      type: m.type,
      provider: bt[m.type] ?? m.provider,
      root: T("root", "path"),
      host: T("server", "host", "dataSource", "data_source"),
      database: T("database", "initialCatalog", "initial_catalog", "path"),
      port: T("port"),
      table: T("table"),
      credentialId: m.credentialId ?? "",
      enabled: m.enabled,
      config: m.config
    }), d(!0);
  }, []), O = z(async () => {
    const m = u.id.trim();
    if (!m) {
      v("请输入资源 ID");
      return;
    }
    p(!0), v(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: m,
        name: u.name || m,
        type: u.type,
        provider: bt[u.type] ?? "manual",
        config: E1(u),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: u.credentialId || null,
        enabled: u.enabled
      }), o((T) => T.filter(($) => $.resourceId !== m)), d(!1), c(Wr), await b();
    } catch (T) {
      v(T instanceof Error ? T.message : String(T));
    } finally {
      p(!1);
    }
  }, [r, u, b]), I = z(async (m) => {
    v(null);
    try {
      await r.hubCommand("industrial/test-resource", { id: m });
    } catch (T) {
      v(T instanceof Error ? T.message : String(T));
    }
    await b();
  }, [r, b]), D = z(async (m) => {
    v(null);
    try {
      await r.hubCommand("industrial/delete-resource", { id: m }), await b();
    } catch (T) {
      v(T instanceof Error ? T.message : String(T));
    }
  }, [r, b]), M = new Map(s.map((m) => [m.resourceId, m]));
  return /* @__PURE__ */ S(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(Y, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(B.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ S(Y, { children: [
        /* @__PURE__ */ f(F, { onClick: () => {
          var m;
          return (m = r.navigate) == null ? void 0 : m.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ f(F, { type: "primary", onClick: () => {
          const m = Jh[Wr.type] ?? {};
          c({ ...Wr, ...m, provider: bt[Wr.type] ?? "manual" }), d(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    h && /* @__PURE__ */ f(Ne, { type: "error", showIcon: !0, message: h }),
    /* @__PURE__ */ f(
      Fe,
      {
        rowKey: "id",
        dataSource: t,
        pagination: !1,
        columns: [
          { title: "ID", dataIndex: "id" },
          { title: "名称", dataIndex: "name" },
          { title: "类型", dataIndex: "type" },
          { title: "凭证", dataIndex: "credentialName", render: (m) => m ?? "—" },
          {
            title: "连接测试",
            key: "test",
            render: (m, T) => {
              const $ = M.get(T.id);
              return $ ? /* @__PURE__ */ f(B.Text, { type: $.ok ? "success" : "danger", children: $.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (m, T) => /* @__PURE__ */ S(Y, { size: 4, children: [
              /* @__PURE__ */ f(F, { size: "small", onClick: () => void I(T.id), children: "测试连接" }),
              /* @__PURE__ */ f(F, { size: "small", onClick: () => R(T), children: "编辑" }),
              /* @__PURE__ */ f(F, { size: "small", danger: !0, onClick: () => void D(T.id), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Pr,
      {
        open: l,
        title: u.id ? "编辑资源" : "新建资源",
        okText: "保存资源",
        cancelText: "取消",
        confirmLoading: g,
        onCancel: () => d(!1),
        onOk: () => void O(),
        children: /* @__PURE__ */ S(Y, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "资源 ID",
              placeholder: "资源 ID（唯一）",
              value: u.id,
              onChange: (m) => c({ ...u, id: m.target.value })
            }
          ),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "资源名称",
              placeholder: "显示名称",
              value: u.name,
              onChange: (m) => c({ ...u, name: m.target.value })
            }
          ),
          /* @__PURE__ */ f(B.Text, { children: "资源类型" }),
          /* @__PURE__ */ f(Y, { wrap: !0, children: C1.map((m) => /* @__PURE__ */ f(
            F,
            {
              size: "small",
              type: u.type === m.value ? "primary" : "default",
              onClick: () => {
                const T = Jh[m.value] ?? {};
                c({
                  ...u,
                  type: m.value,
                  provider: bt[m.value] ?? "manual",
                  root: "",
                  host: "",
                  database: "",
                  port: "",
                  table: "",
                  ...T
                });
              },
              children: m.label
            },
            m.value
          )) }),
          (u.type === "filesystem.local" || u.type === "filesystem.unc") && /* @__PURE__ */ f(
            K,
            {
              "aria-label": "目录路径",
              placeholder: u.type === "filesystem.unc" ? "\\\\server\\share" : "/data/csv",
              value: u.root,
              onChange: (m) => c({ ...u, root: m.target.value })
            }
          ),
          (u.type === "sqlserver" || u.type === "postgresql" || u.type === "mysql") && /* @__PURE__ */ S(Y, { children: [
            /* @__PURE__ */ f(
              K,
              {
                "aria-label": "主机或服务器",
                placeholder: "主机 / 服务器",
                value: u.host,
                onChange: (m) => c({ ...u, host: m.target.value })
              }
            ),
            /* @__PURE__ */ f(
              K,
              {
                "aria-label": "数据库",
                placeholder: "数据库",
                value: u.database,
                onChange: (m) => c({ ...u, database: m.target.value })
              }
            ),
            /* @__PURE__ */ f(
              K,
              {
                "aria-label": "端口",
                placeholder: u.type === "mysql" ? "默认 3306" : "默认 5432",
                value: u.port,
                onChange: (m) => c({ ...u, port: m.target.value })
              }
            )
          ] }),
          u.type === "sqlite" && /* @__PURE__ */ f(
            K,
            {
              "aria-label": "数据库文件",
              placeholder: "数据库文件路径",
              value: u.database,
              onChange: (m) => c({ ...u, database: m.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Ke,
            {
              "aria-label": "凭证",
              allowClear: !0,
              placeholder: "凭证（可选）",
              value: u.credentialId || void 0,
              options: a.map((m) => ({ value: m.id, label: m.name })),
              onChange: (m) => c({ ...u, credentialId: m ?? "" })
            }
          ),
          /* @__PURE__ */ S(Y, { children: [
            /* @__PURE__ */ f(
              nt,
              {
                "aria-label": "启用资源",
                checked: u.enabled,
                onChange: (m) => c({ ...u, enabled: m })
              }
            ),
            /* @__PURE__ */ f(B.Text, { children: "启用" })
          ] })
        ] })
      }
    )
  ] });
}
const Zo = ["username-password", "domain-account", "api-token"];
function x1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(Zo), [s, o] = C(!1), [u, c] = C(""), [l, d] = C(""), [h, v] = C(Zo[0]), [g, p] = C(""), [b, R] = C(""), [O, I] = C(""), [D, M] = C(""), [m, T] = C(""), [$, Q] = C(!1), [G, j] = C(null), [J, L] = C(!1), V = z(async () => {
    try {
      n(fp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const w = await r.hubQuery("industrial/credential-types"), P = Array.isArray(w) ? w : Array.isArray(w == null ? void 0 : w.data) ? w.data : [];
      P.length && i(P.map((U) => U.kind));
    } catch (w) {
      j(w instanceof Error ? w.message : String(w));
    }
  }, [e == null ? void 0 : e.query, r]);
  qe(() => {
    V();
  }, [V]);
  const ee = z(() => {
    c(""), d(""), v(Zo[0]), p(""), R(""), I(""), M(""), T(""), Q(!1), j(null);
  }, []), xe = z(() => {
    ee(), o(!0);
  }, [ee]), k = z((w) => {
    ee(), c(w.id), d(w.name), a.includes(w.kind) && v(w.kind), Q(!0), o(!0);
  }, [a, ee]), H = z(() => m.trim() ? m.trim() : h === "api-token" ? D.trim() ? JSON.stringify({ token: D.trim() }) : null : !g.trim() || !b.trim() ? null : JSON.stringify(h === "domain-account" ? { username: g.trim(), password: b.trim(), domain: O.trim() } : { username: g.trim(), password: b.trim() }), [O, h, b, m, D, g]), W = z(async () => {
    if (!u.trim()) {
      j("请输入凭证 ID");
      return;
    }
    const w = H();
    if (!w) {
      j("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    L(!0), j(null);
    try {
      $ ? await r.hubCommand("industrial/rotate-credential", { id: u, secret: w }) : await r.hubCommand("industrial/save-credential", { id: u, name: l || u, kind: h, secret: w }), o(!1), await V();
    } catch (P) {
      j(P instanceof Error ? P.message : String(P));
    } finally {
      L(!1);
    }
  }, [H, r, u, h, V, l, $, m]), E = z(async (w) => {
    j(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: w.id }), await V();
    } catch (P) {
      j(P instanceof Error ? P.message : String(P));
    }
  }, [r, V]);
  return /* @__PURE__ */ S(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(Y, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(B.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ f(F, { type: "primary", onClick: xe, children: "新建凭证" })
    ] }),
    G && /* @__PURE__ */ f(Ne, { type: "error", showIcon: !0, message: G }),
    /* @__PURE__ */ f(
      Fe,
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
            render: (w, P) => /* @__PURE__ */ S(Y, { children: [
              /* @__PURE__ */ f(F, { size: "small", onClick: () => k(P), children: "轮换" }),
              /* @__PURE__ */ f(F, { size: "small", danger: !0, onClick: () => void E(P), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Pr,
      {
        open: s,
        title: $ ? "轮换凭证" : "新建凭证",
        okText: $ ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: J,
        onCancel: () => o(!1),
        onOk: () => void W(),
        children: /* @__PURE__ */ S(Y, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "凭证 ID",
              placeholder: "凭证 ID",
              value: u,
              disabled: $,
              onChange: (w) => c(w.target.value)
            }
          ),
          !$ && /* @__PURE__ */ f(
            K,
            {
              "aria-label": "凭证名称",
              placeholder: "显示名称",
              value: l,
              onChange: (w) => d(w.target.value)
            }
          ),
          /* @__PURE__ */ f(
            Ke,
            {
              "aria-label": "凭证类型",
              style: { width: "100%" },
              value: h,
              onChange: (w) => v(w),
              options: a.map((w) => ({ value: w, label: w }))
            }
          ),
          h === "api-token" ? /* @__PURE__ */ f(
            K.Password,
            {
              "aria-label": "令牌",
              placeholder: "令牌",
              value: D,
              onChange: (w) => M(w.target.value)
            }
          ) : /* @__PURE__ */ S(Cr, { children: [
            /* @__PURE__ */ f(
              K,
              {
                "aria-label": "用户名",
                placeholder: "用户名",
                value: g,
                onChange: (w) => p(w.target.value)
              }
            ),
            /* @__PURE__ */ f(
              K.Password,
              {
                "aria-label": "密码",
                placeholder: "密码",
                value: b,
                onChange: (w) => R(w.target.value)
              }
            ),
            h === "domain-account" && /* @__PURE__ */ f(
              K,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: O,
                onChange: (w) => I(w.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ f(
            K.Password,
            {
              "aria-label": "凭证内容",
              placeholder: "高级：直接提供凭证内容（优先）",
              value: m,
              onChange: (w) => T(w.target.value)
            }
          ),
          G && /* @__PURE__ */ f(B.Text, { type: "danger", children: G })
        ] })
      }
    )
  ] });
}
const Xh = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function R1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C(null), [u, c] = C(null), [l, d] = C(!1), h = z(async () => {
    try {
      const g = vg(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/execution-center"));
      n(g.runs), i(g.deliveries);
    } catch (g) {
      o(g instanceof Error ? g.message : String(g));
    }
  }, [e == null ? void 0 : e.query, r]);
  qe(() => {
    h();
  }, [h]);
  const v = z(async (g) => {
    d(!0), o(null), c(null);
    try {
      await r.hubCommand("industrial/retry-failed", {
        deliveryId: g.id,
        targetId: g.targetId
      }), c(`已提交目标 ${g.targetId} 的重试`), await h();
    } catch (p) {
      o(p instanceof Error ? p.message : String(p));
    } finally {
      d(!1);
    }
  }, [r, h]);
  return /* @__PURE__ */ S(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(B.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    s && /* @__PURE__ */ f(Ne, { type: "error", showIcon: !0, message: s }),
    u && /* @__PURE__ */ f(Ne, { type: "success", showIcon: !0, message: u }),
    /* @__PURE__ */ f(
      Fe,
      {
        rowKey: "id",
        dataSource: t,
        pagination: !1,
        title: () => "采集运行",
        columns: [
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", render: (g) => /* @__PURE__ */ f(er, { color: Xh(g), children: g }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (g) => g ?? "—" },
          { title: "错误", dataIndex: "error", render: (g) => g ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Fe,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        title: () => "交付目标",
        columns: [
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (g) => /* @__PURE__ */ f(er, { color: Xh(g), children: g }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (g, p) => p.diagnosis ? /* @__PURE__ */ S(Y, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ f(B.Text, { children: p.diagnosis.message }),
              /* @__PURE__ */ f(B.Text, { type: "secondary", children: p.diagnosis.action })
            ] }) : p.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (g, p) => /* @__PURE__ */ f(
              F,
              {
                size: "small",
                disabled: l || p.status !== "Failed" && p.status !== "Interrupted",
                onClick: () => void v(p),
                children: "重试此目标"
              }
            )
          }
        ]
      }
    )
  ] });
}
function T1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(null), s = z(async () => {
    try {
      n(pg(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-details")));
    } catch (u) {
      i(u instanceof Error ? u.message : String(u));
    }
  }, [e == null ? void 0 : e.query, r]);
  qe(() => {
    s();
  }, [s]);
  const o = (u) => /* @__PURE__ */ f(
    Fe,
    {
      rowKey: "id",
      dataSource: u.deliveries,
      pagination: !1,
      size: "small",
      columns: [
        { title: "目标", dataIndex: "targetId" },
        { title: "状态", dataIndex: "status", render: (c) => /* @__PURE__ */ f(er, { children: c }) },
        { title: "记录", dataIndex: "records" },
        {
          title: "接受/拒绝/警告",
          key: "counts",
          render: (c, l) => `${l.accepted} / ${l.rejected} / ${l.warnings}`
        },
        {
          title: "原因与下一步",
          key: "diagnosis",
          render: (c, l) => l.diagnosis ? /* @__PURE__ */ S(Y, { direction: "vertical", size: 0, children: [
            /* @__PURE__ */ f(B.Text, { children: l.diagnosis.message }),
            /* @__PURE__ */ f(B.Text, { type: "secondary", children: l.diagnosis.action }),
            l.error && /* @__PURE__ */ f(B.Text, { type: "secondary", children: l.error })
          ] }) : l.error ?? "—"
        }
      ]
    }
  );
  return /* @__PURE__ */ S(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(B.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    a && /* @__PURE__ */ f(Ne, { type: "error", showIcon: !0, message: a }),
    /* @__PURE__ */ f(
      Fe,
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
  const r = ze(e);
  return Array.isArray(r) ? r : [];
}, k1 = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function A1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C(null), [l, d] = C(""), [h, v] = C(""), [g, p] = C(), [b, R] = C(""), [O, I] = C(!0), [D, M] = C(null), m = z(async () => {
    try {
      n(eu(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), i(eu(await r.hubQuery("industrial/resources"))), o(eu(await r.hubQuery("industrial/credentials")));
    } catch (L) {
      M(L instanceof Error ? L.message : String(L));
    }
  }, [e == null ? void 0 : e.query, r]);
  qe(() => {
    m();
  }, [m]);
  const T = z(() => {
    c({ id: k1(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), d(""), v(""), p(void 0), R(""), I(!0), M(null);
  }, []), $ = z((L) => {
    c(L), d(L.name), v(L.endpoint), p(L.credentialId ?? void 0), R(L.group ?? ""), I(L.enabled), M(null);
  }, []), Q = z(async () => {
    if (u) {
      if (!l.trim()) {
        M("请输入设备名称");
        return;
      }
      M(null);
      try {
        await r.hubCommand("industrial/save-machine", {
          id: u.id,
          name: l.trim(),
          endpoint: h.trim(),
          credentialId: g ?? null,
          enabled: O,
          group: b.trim() || null
        }), c(null), await m();
      } catch (L) {
        M(L instanceof Error ? L.message : String(L));
      }
    }
  }, [r, g, u, h, O, b, m, l]), G = z(async (L) => {
    M(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: L.id }), await m();
    } catch (V) {
      M(V instanceof Error ? V.message : String(V));
    }
  }, [r, m]), j = z(async (L, V) => {
    M(null);
    try {
      await r.hubCommand("industrial/save-machine", {
        id: L.id,
        name: L.name,
        endpoint: L.endpoint,
        credentialId: L.credentialId,
        enabled: V
      }), await m();
    } catch (ee) {
      M(ee instanceof Error ? ee.message : String(ee));
    }
  }, [r, m]), J = z(async (L, V) => {
    M(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: L.id,
        machineId: V || null
      }), await m();
    } catch (ee) {
      M(ee instanceof Error ? ee.message : String(ee));
    }
  }, [r, m]);
  return /* @__PURE__ */ S(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(Y, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(B.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ f(F, { type: "primary", onClick: T, children: "新增设备" })
    ] }),
    /* @__PURE__ */ f(B.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    D && /* @__PURE__ */ f(Ne, { type: "error", showIcon: !0, message: D }),
    /* @__PURE__ */ f(
      Fe,
      {
        rowKey: "id",
        dataSource: t,
        pagination: !1,
        columns: [
          { title: "设备", dataIndex: "name" },
          {
            title: "分组",
            dataIndex: "group",
            render: (L) => L || "未分组"
          },
          { title: "台账地址", dataIndex: "endpoint" },
          {
            title: "凭证",
            dataIndex: "credentialId",
            render: (L) => {
              var V;
              return ((V = s.find((ee) => ee.id === L)) == null ? void 0 : V.name) ?? "—";
            }
          },
          {
            title: "启用",
            dataIndex: "enabled",
            render: (L, V) => /* @__PURE__ */ f(
              nt,
              {
                "aria-label": `设备 ${V.name} 启用`,
                checked: L,
                onChange: (ee) => void j(V, ee)
              }
            )
          },
          { title: "操作", key: "actions", render: (L, V) => /* @__PURE__ */ S(Y, { children: [
            /* @__PURE__ */ f(F, { size: "small", onClick: () => $(V), children: "编辑" }),
            /* @__PURE__ */ f(
              F,
              {
                size: "small",
                onClick: () => {
                  window.location.href = `/industrial/bindings?machineId=${encodeURIComponent(V.id)}`;
                },
                children: "采集配置"
              }
            ),
            /* @__PURE__ */ f(F, { size: "small", danger: !0, onClick: () => void G(V), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ f(
      Fe,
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
            render: (L, V) => /* @__PURE__ */ f(
              Ke,
              {
                "aria-label": `资源 ${V.name} 的设备`,
                style: { width: 220 },
                value: V.machineId ?? void 0,
                allowClear: !0,
                onChange: (ee) => void J(V, ee ?? ""),
                options: t.map((ee) => ({ value: ee.id, label: ee.name }))
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Pr,
      {
        open: u !== null,
        title: u != null && u.name ? "编辑设备" : "新增设备",
        okText: "保存设备",
        cancelText: "取消",
        onCancel: () => c(null),
        onOk: () => void Q(),
        children: /* @__PURE__ */ S(Y, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "设备名称",
              placeholder: "设备名称",
              value: l,
              onChange: (L) => d(L.target.value)
            }
          ),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "设备分组",
              placeholder: "分组，例如 A车间 / 生产线1",
              value: b,
              onChange: (L) => R(L.target.value)
            }
          ),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "设备地址",
              placeholder: "台账地址 / IP",
              value: h,
              onChange: (L) => v(L.target.value)
            }
          ),
          /* @__PURE__ */ f(
            Ke,
            {
              "aria-label": "设备凭证",
              style: { width: "100%" },
              allowClear: !0,
              placeholder: "凭证（可选）",
              value: g,
              onChange: (L) => p(L),
              options: s.map((L) => ({
                value: L.id,
                label: `${L.name} (${L.kind})`
              }))
            }
          )
        ] })
      }
    )
  ] });
}
const P1 = ["filesystem.local", "filesystem.unc"], O1 = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql"];
function N1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C(""), [u, c] = C(""), [l, d] = C("csv"), [h, v] = C([]), [g, p] = C(null), [b, R] = C(!1);
  qe(() => {
    (async () => {
      try {
        n(lp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"))), i(up(await r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes")));
      } catch (m) {
        p(m instanceof Error ? m.message : String(m));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const O = t.filter((m) => P1.includes(m.type)), I = t.filter((m) => O1.some((T) => m.type === T.split(".")[1])), D = Ir(
    () => new Map(a.map((m) => [m.nodeTypeId, m])),
    [a]
  ), M = z(async () => {
    var m;
    if (!s.trim()) {
      p("请输入任务名称");
      return;
    }
    if (!u) {
      p("请选择数据来源");
      return;
    }
    if (h.length === 0) {
      p("请至少选择一个目标");
      return;
    }
    R(!0), p(null);
    try {
      const $ = `quick-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`, G = `industrial.${t.find((H) => H.id === u).type}`, j = `industrial.reader.${l}`, J = (H, W, E, w, P) => ({ id: H, type: W, config: P, x: E, y: w }), L = (H, W) => {
        var P, U;
        const E = D.get(ee[H]), w = D.get(ee[W]);
        return {
          source: H,
          sourcePort: ((P = E.outputs[0]) == null ? void 0 : P.name) ?? "output",
          target: W,
          targetPort: ((U = w.inputs[0]) == null ? void 0 : U.name) ?? "input"
        };
      }, V = [
        J("src", G, 80, 120, { resourceId: u }),
        J("read", j, 280, 120, {}),
        ...h.map((H, W) => J(
          `sink${W + 1}`,
          `industrial.sink.${t.find((E) => E.id === H).type}`,
          500,
          80 + W * 120,
          { targetResourceId: H }
        ))
      ], ee = Object.fromEntries(V.map((H) => [H.id, H.type])), xe = [L("src", "read"), ...h.map((H, W) => L("read", `sink${W + 1}`))], k = {
        ...It($),
        name: s.trim(),
        nodes: V,
        edges: xe,
        resourceReferences: [u, ...h],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", k), await r.hubCommand("industrial/publish-workflow", { workflowId: $ }), (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent($)}`);
    } catch (T) {
      p(T instanceof Error ? T.message : String(T));
    } finally {
      R(!1);
    }
  }, [r, l, D, s, t, u, h]);
  return /* @__PURE__ */ S(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(B.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ f(B.Text, { type: "secondary", children: "生成标准工作流，可在设计器中继续修改。" }),
    g && /* @__PURE__ */ f(Ne, { type: "error", showIcon: !0, message: g }),
    /* @__PURE__ */ f(
      K,
      {
        "aria-label": "任务名称",
        placeholder: "任务名称",
        value: s,
        onChange: (m) => o(m.target.value)
      }
    ),
    /* @__PURE__ */ S(Y, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Ke,
        {
          "aria-label": "数据来源",
          style: { width: 260 },
          placeholder: "数据来源",
          value: u || void 0,
          onChange: (m) => c(m),
          options: O.map((m) => ({ value: m.id, label: `${m.name} (${m.type})` }))
        }
      ),
      /* @__PURE__ */ f(
        Ke,
        {
          "aria-label": "数据格式",
          style: { width: 160 },
          value: l,
          onChange: (m) => d(m),
          options: ["csv", "excel", "json"].map((m) => ({ value: m, label: m.toUpperCase() }))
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
        onChange: (m) => v(Array.from(m.target.selectedOptions).map((T) => T.value)),
        children: I.map((m) => /* @__PURE__ */ S("option", { value: m.id, children: [
          m.name,
          " (",
          m.type,
          ")"
        ] }, m.id))
      }
    ),
    /* @__PURE__ */ f(F, { type: "primary", loading: b, onClick: () => void M(), children: "创建并发布" })
  ] });
}
const D1 = (e) => {
  const r = ze(e);
  return Array.isArray(r) ? r : [];
}, M1 = () => ({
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
function $1({ block: e, ctx: r }) {
  var xe;
  const [t, n] = C([]), [a, i] = C(null), [s, o] = C(""), [u, c] = C(""), [l, d] = C(""), [h, v] = C(""), [g, p] = C("0"), [b, R] = C(""), [O, I] = C(""), [D, M] = C(""), [m, T] = C(""), [$, Q] = C(null), [G, j] = C(null), J = z(async () => {
    try {
      n(D1(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (k) {
      j(k instanceof Error ? k.message : String(k));
    }
  }, [e == null ? void 0 : e.query, r]);
  qe(() => {
    J();
  }, [J]);
  const L = z((k) => {
    const H = k ? { ...k } : M1();
    i(H), o(Object.entries(H.mapping ?? {}).map(([E, w]) => `${E}=${w}`).join(",")), c((H.requiredFields ?? []).join(",")), d((H.metadataRules ?? []).map((E) => `${E.from}|${E.pattern}|${E.key}|${E.required}`).join(`
`));
    const W = H.readerOptions;
    v(((W == null ? void 0 : W.extensions) ?? []).join(",")), p(String((W == null ? void 0 : W.skipLines) ?? 0)), R((W == null ? void 0 : W.commentPrefix) ?? ""), I(Object.entries((W == null ? void 0 : W.columnMap) ?? {}).map(([E, w]) => `${E}=${w}`).join(",")), M(((W == null ? void 0 : W.contentMetadataRules) ?? []).map((E) => `${E.pattern}|${E.key}|${E.required}`).join(`
`)), j(null);
  }, []), V = z(async () => {
    if (a) {
      if (!a.name.trim()) {
        j("请输入配置名称");
        return;
      }
      j(null);
      try {
        const k = {};
        for (const w of s.split(/[,;]/)) {
          const [P, U] = w.split("=").map((Z) => Z == null ? void 0 : Z.trim());
          P && U && (k[P] = U);
        }
        const H = l.split(/\r?\n/).map((w) => w.split("|")).filter((w) => w.length >= 3 && w[0].trim() && w[1].trim() && w[2].trim()).map((w, P) => {
          var Z;
          const U = w[1].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(U);
          } catch (we) {
            throw new Error(`元数据规则第 ${P + 1} 行正则无效：${we instanceof Error ? we.message : String(we)}`);
          }
          return {
            from: w[0].trim(),
            pattern: U,
            key: w[2].trim(),
            required: ((Z = w[3]) == null ? void 0 : Z.trim()) !== "false"
          };
        }), W = {};
        for (const w of O.split(/[,;]/)) {
          const [P, U] = w.split("=").map((Z) => Z == null ? void 0 : Z.trim());
          P && U && (W[P] = U);
        }
        const E = D.split(/\r?\n/).map((w) => w.split("|")).filter((w) => w.length >= 2 && w[0].trim() && w[1].trim()).map((w, P) => {
          var Z;
          const U = w[0].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(U);
          } catch (we) {
            throw new Error(`内容元数据规则第 ${P + 1} 行正则无效：${we instanceof Error ? we.message : String(we)}`);
          }
          return { pattern: U, key: w[1].trim(), required: ((Z = w[2]) == null ? void 0 : Z.trim()) !== "false" };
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
          mapping: k,
          required: u.split(/[,;]/).map((w) => w.trim()).filter(Boolean),
          directoryPattern: a.directoryPattern,
          datePattern: a.datePattern,
          flat: a.flat,
          metadataRules: H,
          reader: {
            extensions: h.split(/[,;]/).map((w) => w.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(g, 10) || 0),
            commentPrefix: b,
            columnMap: W,
            contentMetadataRules: E
          }
        }), i(null), await J();
      } catch (k) {
        j(k instanceof Error ? k.message : String(k));
      }
    }
  }, [
    b,
    O,
    D,
    r,
    a,
    h,
    J,
    s,
    l,
    u,
    g
  ]), ee = z(async () => {
    if (a) {
      j(null);
      try {
        const k = {};
        for (const E of O.split(/[,;]/)) {
          const [w, P] = E.split("=").map((U) => U == null ? void 0 : U.trim());
          w && P && (k[w] = P);
        }
        const H = D.split(/\r?\n/).map((E) => E.split("|")).filter((E) => E.length >= 2 && E[0].trim() && E[1].trim()).map((E) => {
          var w;
          return {
            pattern: E[0].trim(),
            key: E[1].trim(),
            required: ((w = E[2]) == null ? void 0 : w.trim()) !== "false"
          };
        }), W = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `trial-${Date.now()}`;
        await r.hubCommand("industrial/preview-file-profile", {
          requestId: W,
          sample: m,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          skipLines: Math.max(0, Number.parseInt(g, 10) || 0),
          commentPrefix: b,
          columnMap: k,
          contentMetadataRules: H
        }), Q(await r.hubQuery(`industrial/preview-result/${W}`));
      } catch (k) {
        j(k instanceof Error ? k.message : String(k));
      }
    }
  }, [O, b, D, r, a, m, g]);
  return /* @__PURE__ */ S(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(Y, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(B.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ f(F, { type: "primary", onClick: () => L(), children: "新建文件配置" })
    ] }),
    G && /* @__PURE__ */ f(Ne, { type: "error", showIcon: !0, message: G }),
    /* @__PURE__ */ f(
      Fe,
      {
        rowKey: "id",
        dataSource: t,
        pagination: !1,
        columns: [
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (k, H) => /* @__PURE__ */ f(F, { size: "small", onClick: () => L(H), children: "编辑" }) }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Pr,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => i(null),
        onOk: () => void V(),
        children: a && /* @__PURE__ */ S(Y, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "配置名称",
              placeholder: "配置名称",
              value: a.name,
              onChange: (k) => i({ ...a, name: k.target.value })
            }
          ),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "文件匹配规则",
              placeholder: "文件匹配，例如 *.csv",
              value: a.fileNamePattern,
              onChange: (k) => i({ ...a, fileNamePattern: k.target.value })
            }
          ),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "文件格式",
              placeholder: "csv / excel / json",
              value: a.format,
              onChange: (k) => i({ ...a, format: k.target.value })
            }
          ),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "分隔符",
              placeholder: "分隔符",
              value: a.delimiter,
              onChange: (k) => i({ ...a, delimiter: k.target.value })
            }
          ),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "编码",
              placeholder: "编码",
              value: a.encoding,
              onChange: (k) => i({ ...a, encoding: k.target.value })
            }
          ),
          /* @__PURE__ */ f(
            nt,
            {
              "aria-label": "首行为表头",
              checked: a.hasHeader,
              onChange: (k) => i({ ...a, hasHeader: k })
            }
          ),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "字段映射",
              placeholder: "目标字段=来源字段，逗号分隔",
              value: s,
              onChange: (k) => o(k.target.value)
            }
          ),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "必填字段",
              placeholder: "必填字段，逗号分隔",
              value: u,
              onChange: (k) => c(k.target.value)
            }
          ),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "日期目录模板",
              placeholder: "YYYY-MM-DD / 留空按递归扫描",
              value: a.directoryPattern,
              onChange: (k) => i({ ...a, directoryPattern: k.target.value })
            }
          ),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "日期文件模板",
              placeholder: "yyyyMMdd-*.csv / 留空按文件名解析",
              value: a.datePattern,
              onChange: (k) => i({ ...a, datePattern: k.target.value })
            }
          ),
          /* @__PURE__ */ f(
            nt,
            {
              "aria-label": "单文件模式",
              checked: a.flat,
              onChange: (k) => i({ ...a, flat: k })
            }
          ),
          /* @__PURE__ */ f(
            K.TextArea,
            {
              "aria-label": "元数据规则",
              rows: 3,
              placeholder: "每行：filename|正则(?P<value>...)|字段名|required",
              value: l,
              onChange: (k) => d(k.target.value)
            }
          ),
          /* @__PURE__ */ f(B.Text, { type: "secondary", children: "文件格式（可选）：.log/.txt 等扩展名、无表头列映射、工单元数据" }),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "扩展名",
              placeholder: ".log,.txt（逗号分隔）",
              value: h,
              onChange: (k) => v(k.target.value)
            }
          ),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "跳过行数",
              placeholder: "跳过文件头部行数",
              value: g,
              onChange: (k) => p(k.target.value)
            }
          ),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "注释前缀",
              placeholder: "注释行前缀，例如 #",
              value: b,
              onChange: (k) => R(k.target.value)
            }
          ),
          /* @__PURE__ */ f(
            K,
            {
              "aria-label": "无表头列映射",
              placeholder: "目标字段=Column1,目标字段=Column2",
              value: O,
              onChange: (k) => I(k.target.value)
            }
          ),
          /* @__PURE__ */ f(
            K.TextArea,
            {
              "aria-label": "内容元数据规则",
              rows: 2,
              placeholder: "每行：正则(?P<value>...)|字段名|required，从原始数据行提取工单等字段",
              value: D,
              onChange: (k) => M(k.target.value)
            }
          ),
          /* @__PURE__ */ f(B.Text, { type: "secondary", children: "配置试运行：粘贴真实文件样本，使用生产解析器查看前 20 条结果" }),
          /* @__PURE__ */ f(
            K.TextArea,
            {
              "aria-label": "文件样本",
              rows: 3,
              placeholder: "粘贴 CSV / log / txt 样本",
              value: m,
              onChange: (k) => T(k.target.value)
            }
          ),
          /* @__PURE__ */ f(F, { size: "small", onClick: () => void ee(), children: "试解析样本" }),
          $ && /* @__PURE__ */ S("div", { "data-testid": "profile-trial-result", children: [
            /* @__PURE__ */ S(B.Text, { type: "secondary", children: [
              "解析 ",
              $.count,
              " 行，告警 ",
              $.warnings
            ] }),
            /* @__PURE__ */ f(
              Fe,
              {
                rowKey: "__index",
                size: "small",
                pagination: !1,
                dataSource: ($.records ?? []).map((k, H) => ({ ...k, __index: H })),
                columns: Object.keys(((xe = $.records) == null ? void 0 : xe[0]) ?? {}).filter((k) => k !== "__index").map((k) => ({ title: k, dataIndex: k, key: k }))
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
const _t = (e) => {
  const r = ze(e);
  return Array.isArray(r) ? r : [];
}, L1 = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
});
function j1({ block: e, ctx: r }) {
  var Pu, Ou, Nu, Du;
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C([]), [l, d] = C([]), [h, v] = C([]), [g, p] = C(), [b, R] = C(1), [O, I] = C("resource-{machine}"), [D, M] = C([]), [m, T] = C(""), [$, Q] = C(""), [G, j] = C(null), [J, L] = C(""), [V, ee] = C(""), [xe, k] = C(null), [H, W] = C("manual"), [E, w] = C(""), [P, U] = C(""), [Z, we] = C(""), [Pe, be] = C(""), [Rr, Vr] = C(""), [dr, Tr] = C(""), [ar, Lr] = C(null), [ur, ce] = C(null), [Le, ue] = C(null), [pe, Ge] = C(1), [ye, Ye] = C(""), [je, Te] = C(""), [Ve, br] = C(), [rr, fe] = C(), [Je, ae] = C(null), [He, ge] = C(!1), Ee = z(async () => {
    try {
      n(_t(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/bindings"))), i(_t(await r.hubQuery("industrial/machines"))), o(_t(await r.hubQuery("industrial/file-profiles"))), c(_t(await r.hubQuery("industrial/workflows")));
      try {
        k(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (y) {
      ae(y instanceof Error ? y.message : String(y));
    }
  }, [e == null ? void 0 : e.query, r]);
  qe(() => {
    Ee();
  }, [Ee]), qe(() => {
    const y = new URLSearchParams(window.location.search).get("machineId");
    y && d((A) => A.includes(y) ? A : [...A, y]);
  }, []);
  const De = (y, A) => `${y}:${A}`, Me = Ir(
    () => l.flatMap((y) => h.map((A) => De(y, A))),
    [l, h]
  ), dt = Ir(
    () => new Set(dr.split(/[,\n;]/).map((y) => y.trim()).filter(Boolean)),
    [dr]
  ), fr = Ir(
    () => new Set(Me.filter((y) => !dt.has(y))),
    [Me, dt]
  ), Wt = Ir(
    () => [...new Set(a.map((y) => y.group).filter(Boolean))].sort(),
    [a]
  ), Qt = Ir(
    () => a.filter((y) => !je || y.group === je),
    [je, a]
  ), _r = z((y) => {
    Tr(Me.filter((A) => !y.has(A)).join(","));
  }, [Me]), Yt = z((y, A) => {
    const X = new Set(fr), Re = De(y, A);
    X.has(Re) ? X.delete(Re) : X.add(Re), _r(X);
  }, [fr, _r]), Jt = z(() => {
    if (!Ve || !rr || Ve === rr) return;
    const y = new Set(fr);
    for (const A of h)
      fr.has(De(Ve, A)) ? y.add(De(rr, A)) : y.delete(De(rr, A));
    _r(y);
  }, [Ve, rr, h, fr, _r]), Hr = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, ft = () => {
    if (H !== "schedule") return null;
    const y = E.trim().split(/\s+/).filter(Boolean);
    if (y.length < 5 || y.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      P.trim() && new Intl.DateTimeFormat("en-US", { timeZone: P.trim() });
    } catch {
      return `无效的时区：${P}`;
    }
    return null;
  }, jr = z(() => ({
    machineIds: l,
    fileProfileIds: h,
    workflowId: g,
    workflowVersion: b,
    sourceResourcePattern: O,
    targetResourceIds: D,
    triggerKind: H,
    cron: E || null,
    timezone: P || null,
    parameters: Object.fromEntries(Rr.split(";").map((y) => y.split("=")).filter((y) => y.length === 2 && y[0].trim() && y[1].trim()).map((y) => [y[0].trim(), y[1].trim()])),
    exclusions: dr.split(/[,\n;]/).map((y) => y.trim()).filter(Boolean)
  }), [E, dr, l, h, Rr, O, D, P, H, b, g]), kr = z(async (y) => {
    const A = Hr();
    await r.hubCommand("industrial/preview-bindings", { ...y, requestId: A });
    const X = await r.hubQuery(`industrial/preview-result/${A}`);
    return Lr(X), X;
  }, [r]), ht = z(async () => {
    var X, Re, Be;
    if (!g || l.length === 0 || h.length === 0 || D.length === 0) {
      ae("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const y = ft();
    if (y) {
      ae(y);
      return;
    }
    const A = jr();
    ge(!0), ae(null);
    try {
      const Se = await kr(A);
      if ((((X = Se == null ? void 0 : Se.errors) == null ? void 0 : X.length) ?? 0) > 0 || (((Re = Se == null ? void 0 : Se.missing) == null ? void 0 : Re.length) ?? 0) > 0 || (((Be = Se == null ? void 0 : Se.conflicts) == null ? void 0 : Be.length) ?? 0) > 0) {
        ae("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      await r.hubCommand("industrial/create-bindings", A), await Ee();
    } catch (Se) {
      ae(Se instanceof Error ? Se.message : String(Se));
    } finally {
      ge(!1);
    }
  }, [jr, r, Ee, l, h, kr, D, g]), q = z(async (y, A) => {
    ge(!0), ae(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: y.id, enabled: A }), await Ee();
    } catch (X) {
      ae(X instanceof Error ? X.message : String(X));
    } finally {
      ge(!1);
    }
  }, [r, Ee]), x = z(async (y, A) => {
    ge(!0), ae(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: y.id,
        lookbackDays: A
      }), k(await r.hubQuery("industrial/binding-status"));
    } catch (X) {
      ae(X instanceof Error ? X.message : String(X));
    } finally {
      ge(!1);
    }
  }, [r]), re = z(async () => {
    ge(!0), ae(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: Z }), we(""), await Ee();
    } catch (y) {
      ae(y instanceof Error ? y.message : String(y));
    } finally {
      ge(!1);
    }
  }, [r, Ee, Z]), ie = z(async () => {
    ge(!0), ae(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: Pe }), be(""), await Ee();
    } catch (y) {
      ae(y instanceof Error ? y.message : String(y));
    } finally {
      ge(!1);
    }
  }, [r, Ee, Pe]), ne = z(async (y, A) => {
    if (A) {
      ge(!0), ae(null);
      try {
        const X = y === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${y}`;
        await r.hubCommand(X, { xlsx: await L1(A) }), await Ee();
      } catch (X) {
        ae(X instanceof Error ? X.message : String(X));
      } finally {
        ge(!1);
      }
    }
  }, [r, Ee]), se = z(async () => {
    const y = ft();
    if (y) {
      ae(y);
      return;
    }
    ge(!0), ae(null);
    try {
      await kr(jr());
    } catch (A) {
      ae(A instanceof Error ? A.message : String(A));
    } finally {
      ge(!1);
    }
  }, [jr, kr]), Oe = z(async () => {
    ge(!0), ae(null);
    try {
      const y = Hr();
      await r.hubCommand("industrial/preview-import", { csv: Pe, requestId: y }), ce(await r.hubQuery(`industrial/preview-result/${y}`));
    } catch (y) {
      ae(y instanceof Error ? y.message : String(y));
    } finally {
      ge(!1);
    }
  }, [r, Pe]), he = z(async () => {
    ge(!0), ae(null);
    try {
      const y = t.filter((A) => A.workflowId === g).map((A) => A.id);
      await r.hubCommand("industrial/upgrade-binding-version", { ids: y, version: pe }), await Ee();
    } catch (y) {
      ae(y instanceof Error ? y.message : String(y));
    } finally {
      ge(!1);
    }
  }, [t, r, Ee, pe, g]), de = z(async () => {
    ge(!0), ae(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: m }), T(""), await Ee();
    } catch (y) {
      ae(y instanceof Error ? y.message : String(y));
    } finally {
      ge(!1);
    }
  }, [r, m, Ee]), _e = z(async () => {
    ae(null);
    try {
      const y = await r.hubQuery("industrial/export-config"), A = (y == null ? void 0 : y.data) ?? y, X = JSON.stringify(A, null, 2);
      Q(X), j(A);
      const Re = new Blob([X], { type: "application/json" }), Be = window.URL.createObjectURL(Re), Se = document.createElement("a");
      Se.href = Be, Se.download = `gocordis-industrial-config-v${(A == null ? void 0 : A.formatVersion) ?? 1}.json`, Se.click(), window.URL.revokeObjectURL(Be);
    } catch (y) {
      ae(y instanceof Error ? y.message : String(y));
    }
  }, [r]), Xe = (y) => {
    const A = {};
    for (const X of y.split(/[\n,;]/)) {
      const [Re, Be] = X.split("=").map((Se) => Se == null ? void 0 : Se.trim());
      Re && Be && (A[Re] = Be);
    }
    return A;
  }, kv = z(async (y) => {
    if (y) {
      ae(null);
      try {
        const A = await y.text();
        Q(A), j(JSON.parse(A));
      } catch (A) {
        ae(A instanceof Error ? A.message : String(A));
      }
    }
  }, []), Av = z(async () => {
    ge(!0), ae(null), ue(null);
    try {
      const y = JSON.parse($), A = Xe(J), X = Xe(V);
      Object.keys(A).length > 0 && (y.resourceMap = { ...y.resourceMap ?? {}, ...A }), Object.keys(X).length > 0 && (y.credentialMap = { ...y.credentialMap ?? {}, ...X });
      const Re = Hr();
      await r.hubCommand("industrial/import-config", { ...y, requestId: Re }), ue(await r.hubQuery(`industrial/preview-result/${Re}`)), await Ee();
    } catch (y) {
      ae(y instanceof Error ? y.message : String(y));
    } finally {
      ge(!1);
    }
  }, [r, V, Ee, $, J]);
  return /* @__PURE__ */ S(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(B.Title, { level: 4, style: { margin: 0 }, children: "采集任务绑定" }),
    Je && /* @__PURE__ */ f(Ne, { type: "error", showIcon: !0, message: Je }),
    /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: "1. 选择设备与格式关系" }),
    /* @__PURE__ */ f(B.Text, { type: "secondary", children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
    /* @__PURE__ */ S(Y, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Ke,
        {
          "aria-label": "设备分组筛选",
          allowClear: !0,
          placeholder: "全部设备分组",
          value: je || void 0,
          style: { width: 200 },
          onChange: (y) => Te(y ?? ""),
          options: Wt.map((y) => ({ value: y, label: y }))
        }
      ),
      /* @__PURE__ */ f(F, { size: "small", onClick: () => _r(new Set(Me)), children: "全选关系" }),
      /* @__PURE__ */ f(F, { size: "small", onClick: () => _r(/* @__PURE__ */ new Set()), children: "清空关系" }),
      /* @__PURE__ */ f(
        Ke,
        {
          "aria-label": "复制来源设备",
          allowClear: !0,
          placeholder: "复制来源设备",
          value: Ve,
          onChange: (y) => br(y),
          options: l.map((y) => {
            var A;
            return { value: y, label: ((A = a.find((X) => X.id === y)) == null ? void 0 : A.name) ?? y };
          })
        }
      ),
      /* @__PURE__ */ f(
        Ke,
        {
          "aria-label": "复制目标设备",
          allowClear: !0,
          placeholder: "复制目标设备",
          value: rr,
          onChange: (y) => fe(y),
          options: l.map((y) => {
            var A;
            return { value: y, label: ((A = a.find((X) => X.id === y)) == null ? void 0 : A.name) ?? y };
          })
        }
      ),
      /* @__PURE__ */ f(
        F,
        {
          size: "small",
          disabled: !Ve || !rr || Ve === rr,
          onClick: Jt,
          children: "复制设备关系"
        }
      )
    ] }),
    /* @__PURE__ */ f("div", { "data-testid": "binding-relation-matrix", style: { overflowX: "auto" }, children: /* @__PURE__ */ S("table", { style: { borderCollapse: "collapse", width: "100%", fontSize: 12 }, children: [
      /* @__PURE__ */ f("thead", { children: /* @__PURE__ */ S("tr", { children: [
        /* @__PURE__ */ f("th", { style: { textAlign: "left", padding: 4 }, children: "设备 / 格式" }),
        h.map((y) => {
          var A;
          return /* @__PURE__ */ f("th", { style: { padding: 4 }, children: ((A = s.find((X) => X.id === y)) == null ? void 0 : A.name) ?? y }, y);
        })
      ] }) }),
      /* @__PURE__ */ f("tbody", { children: Qt.map((y) => /* @__PURE__ */ S("tr", { "data-testid": `relation-row-${y.id}`, children: [
        /* @__PURE__ */ S("td", { style: { padding: 4, whiteSpace: "nowrap" }, children: [
          y.name,
          " ",
          /* @__PURE__ */ S(B.Text, { type: "secondary", children: [
            "(",
            y.group || "未分组",
            ")"
          ] })
        ] }),
        h.map((A) => {
          var Be;
          const X = De(y.id, A), Re = fr.has(X);
          return /* @__PURE__ */ f("td", { style: { textAlign: "center", padding: 4 }, children: /* @__PURE__ */ f(
            "input",
            {
              type: "checkbox",
              "aria-label": `${y.name} 使用 ${((Be = s.find((Se) => Se.id === A)) == null ? void 0 : Be.name) ?? A}`,
              checked: Re,
              onChange: () => Yt(y.id, A)
            }
          ) }, A);
        })
      ] }, y.id)) })
    ] }) }),
    /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: "2. 采集流程与参数" }),
    /* @__PURE__ */ S("details", { open: !0, children: [
      /* @__PURE__ */ f("summary", { children: "高级：直接编辑工作流 ID、模板版本、来源资源模板等字段" }),
      /* @__PURE__ */ S(Y, { wrap: !0, children: [
        /* @__PURE__ */ f(
          K,
          {
            "aria-label": "工作流 ID",
            placeholder: "工作流 ID",
            value: g ?? "",
            onChange: (y) => p(y.target.value)
          }
        ),
        /* @__PURE__ */ f(
          wt,
          {
            "aria-label": "模板版本",
            min: 1,
            value: b,
            onChange: (y) => R(Number(y) || 1)
          }
        ),
        /* @__PURE__ */ f(
          K,
          {
            "aria-label": "机台 ID 列表",
            placeholder: "机台 ID，逗号分隔",
            value: l.join(","),
            onChange: (y) => d(y.target.value.split(",").map((A) => A.trim()).filter(Boolean))
          }
        ),
        /* @__PURE__ */ f(
          K,
          {
            "aria-label": "文件配置 ID 列表",
            placeholder: "文件配置 ID，逗号分隔",
            value: h.join(","),
            onChange: (y) => v(y.target.value.split(",").map((A) => A.trim()).filter(Boolean))
          }
        ),
        /* @__PURE__ */ f(
          K,
          {
            "aria-label": "目标资源 ID 列表",
            placeholder: "目标资源 ID，逗号分隔",
            value: D.join(","),
            onChange: (y) => M(y.target.value.split(",").map((A) => A.trim()).filter(Boolean))
          }
        ),
        /* @__PURE__ */ S(
          "select",
          {
            "aria-label": "绑定触发策略",
            value: H,
            onChange: (y) => W(y.target.value),
            children: [
              /* @__PURE__ */ f("option", { value: "manual", children: "手动" }),
              /* @__PURE__ */ f("option", { value: "schedule", children: "定时" })
            ]
          }
        ),
        /* @__PURE__ */ f(
          K,
          {
            "aria-label": "绑定 Cron",
            placeholder: "cron（定时策略）",
            value: E,
            onChange: (y) => w(y.target.value)
          }
        ),
        /* @__PURE__ */ f(
          K,
          {
            "aria-label": "绑定时区",
            placeholder: "时区（可选，如 Asia/Shanghai）",
            value: P,
            onChange: (y) => U(y.target.value)
          }
        ),
        /* @__PURE__ */ f(
          K,
          {
            "aria-label": "来源资源模板",
            placeholder: "来源资源模板，{machine} 占位符",
            value: O,
            onChange: (y) => I(y.target.value)
          }
        ),
        /* @__PURE__ */ f(
          K,
          {
            "aria-label": "运行参数",
            placeholder: "运行参数，如 lookbackDays=7;shift=day",
            value: Rr,
            onChange: (y) => Vr(y.target.value)
          }
        ),
        /* @__PURE__ */ f(
          K,
          {
            "aria-label": "例外规则",
            placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
            value: dr,
            onChange: (y) => Tr(y.target.value)
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: "3. 预览并创建" }),
    /* @__PURE__ */ S(Y, { wrap: !0, children: [
      /* @__PURE__ */ f(F, { size: "small", onClick: () => d(a.map((y) => y.id)), children: "全选机台" }),
      /* @__PURE__ */ f(F, { size: "small", onClick: () => v(s.map((y) => y.id)), children: "全选文件配置" }),
      /* @__PURE__ */ f(F, { size: "small", onClick: () => {
        d([]), v([]);
      }, children: "清空范围" })
    ] }),
    /* @__PURE__ */ S(Y, { wrap: !0, children: [
      /* @__PURE__ */ f(F, { type: "primary", loading: He, onClick: () => void ht(), children: "生成绑定" }),
      /* @__PURE__ */ f(F, { loading: He, onClick: () => void se(), children: "预览绑定" }),
      /* @__PURE__ */ f(F, { loading: He, onClick: () => void Oe(), children: "预览导入" })
    ] }),
    ar && /* @__PURE__ */ f(
      Ne,
      {
        type: "info",
        showIcon: !0,
        "data-testid": "binding-preview-report",
        message: `批量预览：${ar.total} 组合，创建 ${ar.create}`,
        description: `冲突 ${((Pu = ar.conflicts) == null ? void 0 : Pu.length) ?? 0}；缺失 ${((Ou = ar.missing) == null ? void 0 : Ou.length) ?? 0}；错误 ${((Nu = ar.errors) == null ? void 0 : Nu.length) ?? 0}`
      }
    ),
    ur && /* @__PURE__ */ f(
      Ne,
      {
        type: (Du = ur.errors) != null && Du.length ? "warning" : "success",
        showIcon: !0,
        "data-testid": "import-preview-report",
        message: `导入预览：${ur.valid ?? 0}/${ur.total ?? 0} 行有效`,
        description: (ur.errors ?? []).map((y, A) => /* @__PURE__ */ S("div", { "data-testid": `import-error-row-${y.row}`, children: [
          "第 ",
          y.row,
          " 行：",
          y.message
        ] }, A))
      }
    ),
    /* @__PURE__ */ S(Y, { wrap: !0, children: [
      /* @__PURE__ */ f(
        wt,
        {
          "aria-label": "升级到模板版本",
          min: 1,
          value: pe,
          onChange: (y) => Ge(Number(y) || 1)
        }
      ),
      /* @__PURE__ */ f(F, { loading: He, onClick: () => void he(), children: "升级当前工作流绑定版本" })
    ] }),
    /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: "批量导入机台（CSV）" }),
    /* @__PURE__ */ f(
      K.TextArea,
      {
        "aria-label": "机台 CSV",
        rows: 4,
        value: m,
        placeholder: "id,name,endpoint,credentialId,group",
        onChange: (y) => T(y.target.value)
      }
    ),
    /* @__PURE__ */ f(F, { loading: He, onClick: () => void de(), children: "导入机台" }),
    /* @__PURE__ */ S("details", { open: !0, children: [
      /* @__PURE__ */ f("summary", { children: "更多批量导入：文件格式、采集绑定、Excel 与配置包" }),
      /* @__PURE__ */ f(
        K.TextArea,
        {
          "aria-label": "文件配置 CSV",
          rows: 3,
          value: Z,
          placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
          onChange: (y) => we(y.target.value)
        }
      ),
      /* @__PURE__ */ f(F, { loading: He, onClick: () => void re(), children: "导入文件配置" }),
      /* @__PURE__ */ f(
        K.TextArea,
        {
          "aria-label": "绑定 CSV",
          rows: 3,
          value: Pe,
          placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
          onChange: (y) => be(y.target.value)
        }
      ),
      /* @__PURE__ */ f(F, { loading: He, onClick: () => void ie(), children: "导入采集绑定" }),
      /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
      /* @__PURE__ */ S(Y, { wrap: !0, children: [
        /* @__PURE__ */ S("label", { children: [
          "机台 Excel",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".xlsx",
              "aria-label": "机台 Excel 文件",
              onChange: (y) => {
                var A;
                return void ne("machines", (A = y.target.files) == null ? void 0 : A[0]);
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
              onChange: (y) => {
                var A;
                return void ne("profiles", (A = y.target.files) == null ? void 0 : A[0]);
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
              onChange: (y) => {
                var A;
                return void ne("bindings", (A = y.target.files) == null ? void 0 : A[0]);
              }
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
      /* @__PURE__ */ S(Y, { wrap: !0, children: [
        /* @__PURE__ */ f(F, { onClick: () => void _e(), children: "导出配置" }),
        /* @__PURE__ */ f(F, { loading: He, onClick: () => void Av(), children: "导入配置" }),
        /* @__PURE__ */ S("label", { children: [
          "上传配置文件",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".json,application/json",
              "aria-label": "上传配置文件",
              onChange: (y) => {
                var A;
                return void kv((A = y.target.files) == null ? void 0 : A[0]);
              }
            }
          )
        ] })
      ] }),
      Le && /* @__PURE__ */ f(
        Ne,
        {
          type: "warning",
          showIcon: !0,
          "data-testid": "config-import-report",
          message: `配置导入：工作流 ${Le.workflows ?? 0} · 机台 ${Le.machines ?? 0} · 资源 ${Le.resources ?? 0} · 绑定 ${Le.bindings ?? 0}`,
          description: Le.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : Le.message
        }
      ),
      (G == null ? void 0 : G.dependencies) && /* @__PURE__ */ f(
        Ne,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "package-dependencies",
          message: `配置包 v${G.formatVersion ?? 1} · ${G.dependencies.length} 项依赖`,
          description: G.dependencies.map((y, A) => /* @__PURE__ */ S("div", { children: [
            y.kind,
            ": ",
            y.id,
            y.version ? ` @ ${y.version}` : ""
          ] }, A))
        }
      ),
      /* @__PURE__ */ f(
        K,
        {
          "aria-label": "资源 ID 映射",
          placeholder: "旧资源ID=新资源ID，逗号或换行分隔",
          value: J,
          onChange: (y) => L(y.target.value)
        }
      ),
      /* @__PURE__ */ f(
        K,
        {
          "aria-label": "凭证别名映射",
          placeholder: "旧凭证ID=新凭证ID",
          value: V,
          onChange: (y) => ee(y.target.value)
        }
      ),
      /* @__PURE__ */ f(
        K.TextArea,
        {
          "aria-label": "配置包",
          rows: 5,
          value: $,
          placeholder: "导出后可跨环境导入；资源 ID 需自行映射",
          onChange: (y) => Q(y.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: "4. 已建立的采集配置" }),
    /* @__PURE__ */ f(
      K,
      {
        "aria-label": "绑定筛选",
        placeholder: "按绑定名称/ID筛选",
        value: ye,
        onChange: (y) => Ye(y.target.value)
      }
    ),
    /* @__PURE__ */ f(
      Fe,
      {
        rowKey: "id",
        dataSource: t.filter((y) => {
          const A = ye.trim().toLocaleLowerCase();
          return A ? [
            y.id,
            y.name,
            y.machineId,
            y.fileProfileId,
            y.workflowId,
            y.workflowVersion,
            y.sourceResourceId,
            ...y.targetResourceIds ?? [],
            ...Object.entries(y.parameters ?? {}).flatMap(([X, Re]) => [X, String(Re)]),
            y.enabled ? "恢复" : "暂停"
          ].some((X) => String(X ?? "").toLocaleLowerCase().includes(A)) : !0;
        }),
        pagination: { pageSize: 20 },
        columns: [
          { title: "绑定", dataIndex: "name" },
          { title: "机台", dataIndex: "machineId" },
          { title: "文件配置", dataIndex: "fileProfileId" },
          { title: "模板版本", dataIndex: "workflowVersion" },
          { title: "运行参数", key: "parameters", render: (y, A) => /* @__PURE__ */ f("span", { "data-testid": `binding-parameters-${A.id}`, children: Object.entries(A.parameters ?? {}).map(([X, Re]) => `${X}=${Re}`).join(";") || "—" }) },
          { title: "状态", dataIndex: "enabled", render: (y, A) => /* @__PURE__ */ S(Y, { children: [
            /* @__PURE__ */ f(F, { size: "small", onClick: () => void q(A, !A.enabled), children: A.enabled ? "暂停" : "恢复" }),
            /* @__PURE__ */ f(F, { size: "small", onClick: () => void x(A, 7), children: "补采 7 天" }),
            /* @__PURE__ */ f(F, { size: "small", onClick: () => void x(A, 1), children: "运行" })
          ] }) },
          { title: "关联对象", key: "links", render: (y, A) => /* @__PURE__ */ S(Y, { size: 2, children: [
            /* @__PURE__ */ f(F, { size: "small", onClick: () => {
              window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(A.workflowId)}`;
            }, children: "流程" }),
            /* @__PURE__ */ f(F, { size: "small", onClick: () => {
              window.location.href = "/industrial/machines";
            }, children: "设备" }),
            /* @__PURE__ */ f(F, { size: "small", onClick: () => {
              window.location.href = "/industrial/file-profiles";
            }, children: "格式" }),
            /* @__PURE__ */ f(F, { size: "small", onClick: () => {
              window.location.href = "/industrial/execution";
            }, children: "日志" })
          ] }) },
          { title: "排障", key: "diagnostics", render: (y, A) => {
            const X = ((xe == null ? void 0 : xe.runs) ?? []).filter((Be) => Be.workflowId === A.workflowId), Re = ((xe == null ? void 0 : xe.deliveries) ?? []).filter((Be) => Be.status === "Failed");
            return /* @__PURE__ */ S(B.Text, { style: { fontSize: 11 }, children: [
              X.length ? `最近运行 ${X[0].status}` : "暂无运行",
              " · 失败交付 ",
              Re.length
            ] });
          } }
        ]
      }
    )
  ] });
}
const F1 = `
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
function z1(e) {
  Pv(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = F1, document.head.appendChild(r));
  const t = ({ ctx: i }) => ru(I1, { ctx: i });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (i, s) => {
    const o = ({ block: u, ctx: c }) => ru(s, { block: u, ctx: c });
    return o.displayName = i, e.blocks.register(i, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", q1),
    n("industrial-resource-console", S1),
    n("industrial-credential-console", x1),
    n("industrial-execution-center", R1),
    n("industrial-file-details", T1),
    n("industrial-machine-console", A1),
    n("industrial-collection-wizard", N1),
    n("industrial-file-profiles", $1),
    n("industrial-binding-console", j1)
  ];
  return () => {
    for (const i of a) i == null || i();
    r == null || r.remove();
  };
}
export {
  Ig as g,
  z1 as r
};
