let $r = null;
function mv(e) {
  $r = e;
}
function Le() {
  if (!$r && typeof globalThis < "u" && ($r = globalThis.__CORDIS_CONSOLE ?? null), !$r)
    throw new Error("[industrial-designer] console facade is not available");
  return $r;
}
const f = (...e) => Le().jsxRuntime.jsx(...e), k = (...e) => Le().jsxRuntime.jsxs(...e), fr = (e) => Le().jsxRuntime.jsx(Le().jsxRuntime.Fragment, e), Ho = (...e) => Le().React.createElement(...e), $ = (...e) => Le().React.useCallback(...e), we = (...e) => Le().React.useEffect(...e), ru = (...e) => Le().React.useMemo(...e), Re = (...e) => Le().React.useRef(...e), C = (...e) => Le().React.useState(...e), ve = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, i) => a == null ? void 0 : a[i], Le().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return Ho(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, Ee = ve("Alert"), F = ve("Button"), Eu = ve("Divider"), bv = ve("Drawer"), zh = ve("Empty"), Wo = Object.assign(ve("Form"), {
  Item: ve("Form.Item"),
  useForm: (...e) => Le().antd.Form.useForm(...e)
}), V = Object.assign(ve("Input"), {
  Number: ve("InputNumber"),
  TextArea: ve("Input.TextArea"),
  Password: ve("Input.Password")
}), dt = ve("InputNumber"), _v = Object.assign(ve("Layout"), {
  Header: ve("Layout.Header"),
  Content: ve("Layout.Content")
}), _r = ve("Modal"), Ue = ve("Select"), Y = ve("Space"), Gh = ve("Spin"), Hr = ve("Switch"), De = ve("Table"), Ge = ve("Tag"), U = Object.assign(ve("Typography"), {
  Title: ve("Typography.Title"),
  Text: ve("Typography.Text"),
  Paragraph: ve("Typography.Paragraph")
}), wv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = Le().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), Bh = 148, Uh = 46, Su = {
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
}, Ru = (e) => Su[e] ?? Su[e.split(".")[0]] ?? "#4d6bfe";
function Kh(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function Iv(e, r = /* @__PURE__ */ new Map(), t) {
  const n = new Set(
    Array.isArray(t) ? t : t ? [t] : []
  );
  return {
    nodes: e.nodes.map((a) => {
      const i = r.get(a.type), s = (i == null ? void 0 : i.category) ?? "General", o = n.has(a.id);
      return {
        id: a.id,
        states: o ? ["__industrial_selected__"] : [],
        data: {
          label: (i == null ? void 0 : i.name) ?? a.type,
          nodeTypeId: a.type,
          category: s,
          icon: (i == null ? void 0 : i.icon) ?? "AppstoreOutlined",
          config: { ...a.config }
        },
        style: {
          x: a.x,
          y: a.y,
          fill: Ru(s),
          stroke: o ? "#111111" : Ru(s),
          lineWidth: o ? 3 : 1.5,
          radius: 10,
          port: !0,
          ports: [
            ...((i == null ? void 0 : i.inputs) ?? []).map((u, c, l) => ({
              key: `in:${u.name}`,
              placement: [0, (c + 1) / (l.length + 1)],
              r: 5,
              stroke: u.required ? "#fa541c" : "#8a93a6",
              fill: "#fff"
            })),
            ...((i == null ? void 0 : i.outputs) ?? []).map((u, c, l) => ({
              key: `out:${u.name}`,
              placement: [1, (c + 1) / (l.length + 1)],
              r: 5,
              stroke: u.type === "Control" ? "#52c41a" : "#1677ff",
              fill: "#fff"
            }))
          ]
        }
      };
    }),
    edges: e.edges.map((a) => ({
      id: Kh(a),
      source: a.source,
      sourcePort: `out:${a.sourcePort}`,
      target: a.target,
      targetPort: `in:${a.targetPort}`,
      data: {
        label: `${a.sourcePort} → ${a.targetPort}`,
        sourcePort: a.sourcePort,
        targetPort: a.targetPort
      },
      style: { stroke: "#8a93a6", lineWidth: 1.5, endArrow: !0 }
    }))
  };
}
const Fr = 20;
function Vh(e, r) {
  const t = r != null && r.length ? new Set(r) : new Set(Object.keys(e)), n = /* @__PURE__ */ new Set(), a = Object.keys(e);
  for (let i = 0; i < a.length; i++)
    for (let s = i + 1; s < a.length; s++) {
      if (!t.has(a[i]) && !t.has(a[s])) continue;
      const o = e[a[i]], u = e[a[s]];
      o.x === u.x && n.add(`x=${o.x}`), o.y === u.y && n.add(`y=${o.y}`);
    }
  return [...n];
}
function Yo(e, r, t) {
  const n = t && t.length > 0 ? new Set(t) : null, a = {};
  for (const i of e.nodes) {
    if (!r.has(i.id) || n && !n.has(i.id)) continue;
    const s = i.style.x, o = i.style.y;
    typeof s == "number" && typeof o == "number" && (a[i.id] = {
      x: Math.round(s / Fr) * Fr,
      y: Math.round(o / Fr) * Fr
    });
  }
  return a;
}
function qv(e, r) {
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
        size: [Bh, Uh],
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
      { type: "grid-line", size: Fr, stroke: "#e8edf4" },
      { type: "minimap", size: [180, 110], position: "right-bottom" },
      { type: "snapline", lineWidth: 1, stroke: "#4d6bfe" }
    ],
    behaviors: Hh()
  };
}
const Cv = "__industrial_drag_target__", Ev = "__industrial_connect_source__", Ut = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, xu = (e, r) => {
  var l, d;
  if (r.targetType !== "node" || !((l = r.target) != null && l.id)) return !1;
  const t = ((d = e.gestureOrigin) == null ? void 0 : d.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((h) => String(h.id) === n), i = a == null ? void 0 : a.style;
  if (typeof (i == null ? void 0 : i.x) != "number" || typeof i.y != "number") return !1;
  const [s, o] = e.graph.getCanvasByClient([t.x, t.y]), u = Math.abs(s - i.x), c = Math.abs(o - i.y);
  return Math.abs(u - Bh / 2) <= 14 && c <= Uh / 2 + 10;
};
function Hh(e = {}) {
  const r = e.connectionState ?? { armed: !1 }, t = (n) => {
    var c, l, d;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const i = Array.isArray(n) ? n : n ? [String(n)] : void 0, s = a.getNodeData().map((h) => ({
      id: String(h.id),
      data: h.data ?? {},
      style: h.style ?? {}
    })), o = Yo(
      { nodes: s },
      ((c = e.allowedIds) == null ? void 0 : c.call(e)) ?? /* @__PURE__ */ new Set(),
      i
    );
    e.onPositions(o);
    const u = Yo(
      { nodes: s },
      ((l = e.allowedIds) == null ? void 0 : l.call(e)) ?? /* @__PURE__ */ new Set()
    );
    (d = e.onAlign) == null || d.call(e, Vh(u, i));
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
      enable: (n) => n.targetType === "canvas" || Ut(e, n),
      range: 0.9
    },
    {
      type: "drag-element",
      state: Cv,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !xu(e, n) && !Ut(e, n),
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
      state: Ev,
      enable: (n) => Ut(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : xu(e, n) ? (r.armed = !0, !0) : !1,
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
const Sv = (e) => {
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
    onSelect: i,
    onDropNode: s,
    onCreateEdge: o,
    onPositions: u,
    onSelectIds: c,
    onGraphReady: l,
    onSelectEdge: d,
    onDeleteNodeById: h,
    onDuplicateNode: v,
    onDeleteEdgeById: g
  } = e, p = Re(null), _ = Re(null), I = Re(!1), A = Re(!1), b = Re({ armed: !1 }), O = Re(null), [M, m] = C(null), [R, L] = C([]), G = Re({ onSelect: i, onDropNode: s, onCreateEdge: o, onPositions: u });
  G.current = { onSelect: i, onDropNode: s, onCreateEdge: o, onPositions: u, onSelectIds: c, onSelectEdge: d };
  const B = a.length ? a : n ? [n] : [], T = ru(
    () => Iv(r, t, B),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n]
  ), z = Re(T);
  z.current = T;
  const H = Re(/* @__PURE__ */ new Set());
  H.current = new Set(r.nodes.map((Q) => Q.id)), we(() => {
    const Q = (te) => {
      te.code === "Space" && !te.repeat && (A.current = !0);
    }, pe = (te) => {
      te.code === "Space" && (A.current = !1);
    }, X = () => {
      A.current = !1;
    };
    return window.addEventListener("keydown", Q), window.addEventListener("keyup", pe), window.addEventListener("blur", X), () => {
      window.removeEventListener("keydown", Q), window.removeEventListener("keyup", pe), window.removeEventListener("blur", X);
    };
  }, []), we(() => {
    const Q = p.current;
    if (!Q || I.current) return;
    let pe = !1;
    return import("./esm-DHB9iIMB.js").then(({ Graph: X }) => {
      if (pe || !p.current || I.current) return;
      const te = qv(z.current, Q), P = new X({
        ...te,
        behaviors: Hh({
          graph: {
            getNodeData: () => {
              var E;
              return ((E = _.current) == null ? void 0 : E.getNodeData()) ?? [];
            },
            getCanvasByClient: (E) => {
              var le;
              const N = ((le = _.current) == null ? void 0 : le.getCanvasByClient(E)) ?? E;
              return [N[0], N[1]];
            }
          },
          isPanModifier: () => A.current,
          gestureOrigin: () => O.current,
          connectionState: b.current,
          allowedIds: () => H.current,
          onPositions: (E) => G.current.onPositions(E),
          onAlign: (E) => L((N) => E.length > 0 ? E : N),
          onSelectIds: (E) => c == null ? void 0 : c(E),
          onCreateEdge: (E, N) => G.current.onCreateEdge(E, N)
        })
      });
      P.on("node:click", (E) => {
        const N = Sv(E);
        N && G.current.onSelect(N);
      }), P.on("edge:click", (E) => {
        var le, ce, xe;
        const N = E;
        (xe = (ce = G.current).onSelectEdge) == null || xe.call(ce, ((le = N.target) == null ? void 0 : le.id) ?? null);
      }), P.on("node:contextmenu", (E) => {
        var le, ce, xe;
        const N = E;
        (le = N.target) != null && le.id && m({
          x: ((ce = N.client) == null ? void 0 : ce.x) ?? 0,
          y: ((xe = N.client) == null ? void 0 : xe.y) ?? 0,
          type: "node",
          id: N.target.id
        });
      }), P.on("edge:contextmenu", (E) => {
        var le, ce, xe;
        const N = E;
        (le = N.target) != null && le.id && m({
          x: ((ce = N.client) == null ? void 0 : ce.x) ?? 0,
          y: ((xe = N.client) == null ? void 0 : xe.y) ?? 0,
          type: "edge",
          id: N.target.id
        });
      }), P.on("canvas:click", () => G.current.onSelect(null)), P.on("pointerdown", (E) => {
        const N = E;
        O.current = N.client ? { x: N.client.x, y: N.client.y } : null;
      }), P.on("pointerup", () => {
        queueMicrotask(() => {
          b.current.armed = !1, O.current = null;
        });
      }), _.current = P, Q.__industrialGraph = P, l == null || l(P), I.current = !0, P.render();
    }), () => {
      pe = !0;
    };
  }, []), we(() => {
    const Q = _.current;
    !Q || !I.current || (Q.setData(T), Q.draw());
  }, [T]), we(() => () => {
    var Q;
    (Q = _.current) == null || Q.destroy(), _.current = null, I.current = !1;
  }, []);
  const ue = () => {
    const Q = _.current;
    if (!Q) return;
    const pe = Q.getNodeData().map((P) => ({
      id: String(P.id),
      data: P.data ?? {},
      style: P.style ?? {}
    })), X = Yo({ nodes: pe }, H.current);
    G.current.onPositions(X);
    const te = Vh(X);
    L(te.length > 0 ? te : ["已对齐到网格"]);
  };
  return /* @__PURE__ */ f("div", { className: "industrial-canvas-wrap", children: /* @__PURE__ */ k("div", { className: "industrial-graph", children: [
    /* @__PURE__ */ f(
      "div",
      {
        ref: p,
        className: "industrial-graph-host",
        onDragOver: (Q) => Q.preventDefault(),
        onDrop: (Q) => {
          Q.preventDefault();
          const pe = Q.dataTransfer.getData("application/x-industrial-node") || Q.dataTransfer.getData("text/plain");
          if (!pe) return;
          const X = _.current, te = p.current;
          if (!X || !te) return;
          const P = te.getBoundingClientRect(), E = X.getCanvasByViewport([
            Q.clientX - P.left,
            Q.clientY - P.top
          ]);
          G.current.onDropNode(pe, E[0], E[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    M && /* @__PURE__ */ f("div", { className: "industrial-context-menu", style: { left: M.x, top: M.y }, children: M.type === "node" ? /* @__PURE__ */ k(fr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        v == null || v(M.id), m(null);
      }, children: "复制节点" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        h == null || h(M.id), m(null);
      }, children: "删除节点" })
    ] }) : /* @__PURE__ */ k(fr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        d == null || d(M.id), m(null);
      }, children: "编辑连线" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        g == null || g(M.id), m(null);
      }, children: "删除连线" })
    ] }) }),
    R.length > 0 && /* @__PURE__ */ k("div", { className: "industrial-align-guide", "data-testid": "align-guide", children: [
      "已对齐 ",
      R.join(" · ")
    ] }),
    /* @__PURE__ */ k("div", { className: "industrial-graph-hint", children: [
      "Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ f("button", { type: "button", "data-testid": "designer-snap", onClick: ue, children: "对齐到网格" })
    ] })
  ] }) });
}
function xv({ descriptors: e, loading: r, error: t, onAdd: n }) {
  const a = /* @__PURE__ */ new Map();
  for (const s of e) {
    const o = s.category.split(".")[0] || "General", u = a.get(o) ?? [];
    u.push(s), a.set(o, u);
  }
  const i = (s, o) => {
    s.dataTransfer.setData("application/x-industrial-node", o.nodeTypeId), s.dataTransfer.setData("text/plain", o.nodeTypeId), s.dataTransfer.effectAllowed = "copy";
  };
  return /* @__PURE__ */ k("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ f(U.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ f(U.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ f(Gh, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ f(U.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ f(zh, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([s, o]) => /* @__PURE__ */ k("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ f(U.Text, { strong: !0, style: { fontSize: 12 }, children: s }),
      o.map((u) => /* @__PURE__ */ k(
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
            /* @__PURE__ */ k("div", { className: "industrial-palette-node-meta", children: [
              /* @__PURE__ */ f(Ge, { bordered: !1, color: "blue", children: u.version }),
              /* @__PURE__ */ f(U.Text, { type: "secondary", style: { fontSize: 11 }, children: u.nodeTypeId })
            ] }),
            /* @__PURE__ */ k("div", { className: "industrial-palette-node-ports", children: [
              u.inputs.map((c) => /* @__PURE__ */ k(Ge, { bordered: !1, color: "default", children: [
                "in ",
                c.name,
                ": ",
                c.type
              ] }, `in-${c.name}`)),
              u.outputs.map((c) => /* @__PURE__ */ k(Ge, { bordered: !1, color: "green", children: [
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
const ft = (e = "daily-collection") => ({
  workflowId: e,
  name: e,
  version: 1,
  nodes: [],
  edges: [],
  trigger: { kind: "manual", cron: null, eventName: null, config: {} },
  resourceReferences: [],
  layout: {}
});
function Tv(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function Kt(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: Tv(e), x: t, y: n };
}
function Ye(e, r) {
  return e.get(r);
}
function ht(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function tu(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function at(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (tu(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const Ne = (e, r, t) => ({ path: e, code: r, message: t });
function Wh(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function kv(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((l) => l.id === r.source), i = e.nodes.find((l) => l.id === r.target);
  if (!a || !i)
    return { definition: e, issue: Ne(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((l) => Wh(l, r)))
    return { definition: e };
  const s = Ye(t, a.type), o = Ye(t, i.type);
  if (!s || !o)
    return { definition: e, issue: Ne(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const u = ht(s, r.sourcePort, "outputs"), c = ht(o, r.targetPort, "inputs");
  return !u || !c ? { definition: e, issue: Ne(n, "PORT_MISSING", "declared port does not exist") } : tu(u.type, c.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: Ne(
      n,
      "PORT_TYPE_INCOMPATIBLE",
      `${u.type} → ${c.type} is not a legal connection`
    )
  };
}
function Vt(e, r) {
  return {
    ...e,
    nodes: e.nodes.filter((t) => t.id !== r),
    edges: e.edges.filter((t) => t.source !== r && t.target !== r)
  };
}
function Ht(e, r) {
  return { ...e, edges: e.edges.filter((t, n) => n !== r) };
}
function Av(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function Pv(e, r, t) {
  return {
    ...e,
    nodes: e.nodes.map((n) => n.id === r ? { ...n, config: t } : n)
  };
}
function Wt(e, r) {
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
function Ov(e) {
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
function Tu(e, r, t) {
  const n = [];
  e.workflowId.trim() || n.push(Ne("workflow", "INVALID_IDENTITY", "workflowId is required")), e.version < 1 && n.push(Ne("workflow", "INVALID_VERSION", "version must be positive"));
  const a = /* @__PURE__ */ new Map();
  for (const o of e.nodes)
    a.has(o.id) && n.push(Ne(`nodes.${o.id}`, "DUPLICATE_NODE_ID", `duplicate node '${o.id}'`)), a.set(o.id, o);
  const i = /* @__PURE__ */ new Map();
  for (const o of e.nodes) {
    const u = Ye(r, o.type);
    if (!u) {
      n.push(Ne(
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
      (d == null || d === "") && n.push(Ne(
        `nodes.${o.id}.config.${l}`,
        "REQUIRED_CONFIG_MISSING",
        `required configuration '${l}' is missing`
      ));
    }
    t && typeof o.config.resourceId == "string" && (t.has(o.config.resourceId) || n.push(Ne(
      `nodes.${o.id}.config.resourceId`,
      "RESOURCE_MISSING",
      `resource '${o.config.resourceId}' does not exist`
    )));
  }
  e.edges.forEach((o, u) => {
    const c = a.get(o.source), l = a.get(o.target);
    if (!c || !l) {
      n.push(Ne(`edges.${u}`, "ENDPOINT_MISSING", "edge endpoint is missing"));
      return;
    }
    const d = i.get(o.source), h = i.get(o.target);
    if (!d || !h) return;
    const v = ht(d, o.sourcePort, "outputs"), g = ht(h, o.targetPort, "inputs");
    if (!v || !g) {
      n.push(Ne(`edges.${u}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    tu(v.type, g.type) || n.push(Ne(
      `edges.${u}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${v.type} → ${g.type} is not a legal connection`
    ));
  });
  for (const o of e.nodes) {
    const u = i.get(o.id);
    if (u)
      for (const c of u.inputs.filter((l) => l.required))
        e.edges.some((l) => l.target === o.id && l.targetPort === c.name && a.has(l.source)) || n.push(Ne(
          `nodes.${o.id}.inputs.${c.name}`,
          "MISSING_INPUT",
          `required input '${c.name}' is not connected`
        ));
  }
  const s = Ov(e);
  return s && n.push(Ne(`nodes.${s[0]}`, "GRAPH_CYCLE", `cycle: ${s.join(" → ")}`)), n;
}
const Qo = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function Nv(e) {
  const r = Qo(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function Yh(e) {
  return e.format === "resource" ? "resource" : Array.isArray(e.enum) && e.enum.length > 0 ? "enum" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "boolean" : e.type === "array" && Qo(e.items).type === "string" ? "string-list" : e.type === "object" && Qo(e.additionalProperties).type === "string" ? "key-value" : e.type === "object" || e.type === "array" ? "json" : "text";
}
function Jo(e) {
  return e === null || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, r]) => r != null && typeof r != "object").map(([r, t]) => ({ key: r, value: String(t) }));
}
function ku(e) {
  const r = {}, t = [];
  for (const n of e) {
    const a = n.key.trim();
    a && (Object.prototype.hasOwnProperty.call(r, a) && t.push(a), r[a] = n.value);
  }
  return { record: r, duplicateKeys: t };
}
function it(e) {
  if (!Array.isArray(e)) return [];
  const r = /* @__PURE__ */ new Set(), t = [];
  for (const n of e) {
    if (typeof n != "string") continue;
    const a = n.trim();
    !a || r.has(a) || (r.add(a), t.push(a));
  }
  return t;
}
function Dv(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const [n, a] of Object.entries(e))
    if (Yh(a) === "key-value")
      for (const i of Jo(r[n]))
        i.key.trim() && t.add(i.key.trim());
  return [...t];
}
function Mv({
  value: e,
  onChange: r,
  valueOptions: t,
  keyTitle: n = "目标字段",
  valueTitle: a = "来源字段",
  testId: i
}) {
  const s = JSON.stringify(e ?? {}), [o, u] = C(() => Jo(e)), [c, l] = C(s);
  we(() => {
    s !== c && (u(Jo(e)), l(s));
  }, [s, c, e]);
  const d = (v) => {
    u(v), r == null || r(ku(v).record);
  }, { duplicateKeys: h } = ku(o);
  return /* @__PURE__ */ k("div", { "data-testid": i, className: "industrial-kv-editor", children: [
    o.map((v, g) => /* @__PURE__ */ k("div", { className: "industrial-kv-row", children: [
      /* @__PURE__ */ f(
        V,
        {
          "aria-label": `${n} ${g + 1}`,
          value: v.key,
          placeholder: n,
          onChange: (p) => d(o.map((_, I) => I === g ? { ..._, key: p.target.value } : _))
        }
      ),
      t && t.length > 0 ? /* @__PURE__ */ f(
        Ue,
        {
          "aria-label": `${a} ${g + 1}`,
          value: v.value || void 0,
          placeholder: a,
          options: t.map((p) => ({ label: p, value: p })),
          onChange: (p) => d(o.map((_, I) => I === g ? { ..._, value: p ?? "" } : _))
        }
      ) : /* @__PURE__ */ f(
        V,
        {
          "aria-label": `${a} ${g + 1}`,
          value: v.value,
          placeholder: a,
          onChange: (p) => d(o.map((_, I) => I === g ? { ..._, value: p.target.value } : _))
        }
      ),
      /* @__PURE__ */ f(
        F,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除 ${g + 1}`,
          onClick: () => d(o.filter((p, _) => _ !== g)),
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
    h.length > 0 && /* @__PURE__ */ k(U.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      h.join("、")
    ] })
  ] });
}
function Lv({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(it(e)), [i, s] = C(() => it(e)), [o, u] = C(a);
  we(() => {
    a !== o && (s(it(e)), u(a));
  }, [a, o, e]);
  const c = (l) => {
    s(l), r == null || r(it(l));
  };
  return /* @__PURE__ */ k("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ f("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((l) => /* @__PURE__ */ f("option", { value: l }, l)) }),
    i.map((l, d) => /* @__PURE__ */ k("div", { className: "industrial-list-row", children: [
      /* @__PURE__ */ f(
        V,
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
    i.length === 0 && /* @__PURE__ */ f(U.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function jv({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = C(t), [i, s] = C(null);
  we(() => {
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
  return /* @__PURE__ */ k("div", { children: [
    /* @__PURE__ */ f(V.TextArea, { rows: 5, value: n, onChange: (u) => o(u.target.value) }),
    i && /* @__PURE__ */ f(U.Text, { type: "danger", style: { fontSize: 11 }, children: i })
  ] });
}
function $v({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: i }) {
  const s = t.filter((u) => u.enabled !== !1 && (!n || u.type === n)).map((u) => ({
    value: u.id,
    label: `${u.name} (${u.type})`
  })), o = t.find((u) => u.id === e);
  return /* @__PURE__ */ k("div", { children: [
    /* @__PURE__ */ k(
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
    o && /* @__PURE__ */ k(
      U.Text,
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
function Fv({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: i, config: s, onCreateResource: o }) {
  let u, c = "value";
  switch (Yh(r)) {
    case "resource":
      u = /* @__PURE__ */ f(
        $v,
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
        Ue,
        {
          allowClear: !0,
          options: (r.enum ?? []).map((l) => ({ label: String(l), value: l }))
        }
      );
      break;
    case "number":
      u = /* @__PURE__ */ f(dt, { style: { width: "100%" } });
      break;
    case "boolean":
      u = /* @__PURE__ */ f(Hr, {}), c = "checked";
      break;
    case "key-value":
      u = /* @__PURE__ */ f(
        Mv,
        {
          testId: `field-${e}`,
          valueOptions: Nv(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      u = /* @__PURE__ */ f(Lv, { testId: `field-${e}`, suggestions: Dv(i, s) });
      break;
    case "json":
      u = /* @__PURE__ */ f(jv, {});
      break;
    default:
      u = /* @__PURE__ */ f(V, { placeholder: r.description });
      break;
  }
  return /* @__PURE__ */ f(
    Wo.Item,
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
function zv(e) {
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
    sampleLines: _
  } = e, [I] = Wo.useForm(), [A, b] = C("{}"), [O, M] = C(null), [m, R] = C(), [L, G] = C(), [B, T] = C(!1), [z, H] = C(!1);
  we(() => {
    I.setFieldsValue((r == null ? void 0 : r.config) ?? {}), b(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), M(null);
  }, [I, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const ue = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), ge = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), Q = () => {
    if (ge.length > 0) {
      I.validateFields().then((P) => u(Av((r == null ? void 0 : r.config) ?? {}, P)));
      return;
    }
    try {
      const P = JSON.parse(A);
      if (P === null || typeof P != "object" || Array.isArray(P))
        throw new Error("配置必须是 JSON 对象");
      M(null), u(P);
    } catch (P) {
      M(P.message);
    }
  }, X = (r && !B ? a.map((P, E) => ({ edge: P, index: E })).filter(({ edge: P }) => P.source === r.id || P.target === r.id) : a.map((P, E) => ({ edge: P, index: E }))).map(({ edge: P, index: E }) => ({
    ...P,
    index: E,
    key: `${E}:${P.source}->${P.target}`
  })), te = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (P, E) => /* @__PURE__ */ f(
        "select",
        {
          "aria-label": `连线 ${E.index} 起点节点`,
          value: E.source,
          onChange: (N) => h(E.index, { ...E, source: N.target.value }),
          children: n.map((N) => /* @__PURE__ */ f("option", { value: N.id, children: N.id }, N.id))
        }
      )
    },
    {
      title: "终点节点",
      key: "reconnect-target",
      width: 108,
      render: (P, E) => /* @__PURE__ */ f(
        "select",
        {
          "aria-label": `连线 ${E.index} 终点节点`,
          value: E.target,
          onChange: (N) => h(E.index, { ...E, target: N.target.value }),
          children: n.map((N) => /* @__PURE__ */ f("option", { value: N.id, children: N.id }, N.id))
        }
      )
    },
    {
      title: "端口",
      key: "ports",
      render: (P, E) => {
        const N = i.get(E.source), le = i.get(E.target);
        return /* @__PURE__ */ k("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ f(
            Ue,
            {
              size: "small",
              value: E.sourcePort,
              style: { width: 110 },
              onChange: (ce) => h(E.index, { ...E, sourcePort: ce }),
              options: ((N == null ? void 0 : N.outputs) ?? []).map((ce) => ({ label: `${ce.name} (${ce.type})`, value: ce.name }))
            }
          ),
          /* @__PURE__ */ f(
            Ue,
            {
              size: "small",
              value: E.targetPort,
              style: { width: 110 },
              onChange: (ce) => h(E.index, { ...E, targetPort: ce }),
              options: ((le == null ? void 0 : le.inputs) ?? []).map((ce) => ({ label: `${ce.name} (${ce.type})`, value: ce.name }))
            }
          )
        ] });
      }
    },
    {
      title: "",
      key: "actions",
      width: 44,
      render: (P, E) => /* @__PURE__ */ f(F, { danger: !0, size: "small", type: "text", onClick: () => l(E.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ k("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ f(zh, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ k(fr, { children: [
      /* @__PURE__ */ f(U.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ f(U.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ f(U.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ k(Y, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ f(Ge, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ k(Ge, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((P) => /* @__PURE__ */ k(Ge, { color: P.required ? "red" : "default", children: [
          "输入 ",
          P.name,
          " · ",
          P.type
        ] }, `in-${P.name}`)),
        t == null ? void 0 : t.outputs.map((P) => /* @__PURE__ */ k(Ge, { color: "green", children: [
          "输出 ",
          P.name,
          " · ",
          P.type
        ] }, `out-${P.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && _ && _.length > 0 && /* @__PURE__ */ k(fr, { children: [
        /* @__PURE__ */ f(U.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ f("pre", { className: "industrial-sample-preview", children: _.join(`
`) })
      ] }),
      /* @__PURE__ */ f(Wo, { form: I, layout: "vertical", size: "small", style: { marginTop: 12 }, children: ge.map(([P, E]) => /* @__PURE__ */ f(
        Fv,
        {
          name: P,
          schema: E,
          required: ue.has(P),
          resources: s,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: g
        },
        P
      )) }),
      ge.length === 0 && /* @__PURE__ */ f(U.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ f(F, { type: "link", size: "small", onClick: () => H((P) => !P), children: z ? "收起高级配置" : "高级配置" }),
      z && /* @__PURE__ */ k(fr, { children: [
        /* @__PURE__ */ f(U.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ f(
          V.TextArea,
          {
            rows: 8,
            value: A,
            style: { marginTop: 6 },
            onChange: (P) => b(P.target.value)
          }
        ),
        O && /* @__PURE__ */ f(U.Text, { type: "danger", style: { fontSize: 12 }, children: O }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ k(U.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ f(F, { type: "primary", block: !0, onClick: Q, children: "应用配置" }),
      /* @__PURE__ */ f(F, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: c, children: "删除节点" })
    ] }),
    p && (() => {
      const P = a.findIndex((N) => `e:${N.source}:${N.sourcePort}>${N.target}:${N.targetPort}` === p);
      if (P < 0) return null;
      const E = a[P];
      return /* @__PURE__ */ f(
        Ee,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${E.source}.${E.sourcePort} → ${E.target}.${E.targetPort}`,
          description: /* @__PURE__ */ f(F, { size: "small", danger: !0, onClick: () => l(P), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ k(Eu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      X.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ f(F, { type: "link", size: "small", onClick: () => T((P) => !P), children: B ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ k(Y, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ k(
        "select",
        {
          "aria-label": "连线起点",
          value: m ?? "",
          onChange: (P) => R(P.target.value || void 0),
          children: [
            /* @__PURE__ */ f("option", { value: "", children: "起点节点" }),
            n.map((P) => /* @__PURE__ */ f("option", { value: P.id, children: P.id }, P.id))
          ]
        }
      ),
      /* @__PURE__ */ k(
        "select",
        {
          "aria-label": "连线终点",
          value: L ?? "",
          onChange: (P) => G(P.target.value || void 0),
          children: [
            /* @__PURE__ */ f("option", { value: "", children: "终点节点" }),
            n.map((P) => /* @__PURE__ */ f("option", { value: P.id, children: P.id }, P.id))
          ]
        }
      ),
      /* @__PURE__ */ f(
        F,
        {
          size: "small",
          disabled: !m || !L || m === L,
          onClick: () => {
            m && L && d(m, L);
          },
          children: "添加连线"
        }
      )
    ] }),
    a.length === 0 ? /* @__PURE__ */ f(U.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ f(De, { size: "small", columns: te, dataSource: X, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ k(fr, { children: [
      /* @__PURE__ */ k(Eu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((P, E) => /* @__PURE__ */ k("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ f(Ge, { color: "red", children: P.code }),
        /* @__PURE__ */ k(
          U.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const N = /^nodes\.([^.]+)/.exec(P.path);
              N && v(N[1]);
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
const Gv = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class Bv extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const ie = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, qe = (e) => Array.isArray(e) ? e : [], D = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", me = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, w = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function ke(e) {
  const r = ie(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new Bv(`${r.code}: ${r.message}`);
  return e;
}
function Uv(e) {
  const r = D(e).trim().toLowerCase();
  return Gv.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function Kv(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = ie(e), t = D(w(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: Uv(w(r, "type", "portType", "dataType")),
    required: w(r, "required", "isRequired") === !0
  } : null;
}
function Au(e) {
  const r = qe(e).map(Kv).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const Vv = (e) => {
  const r = ie(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function Hv(e) {
  const r = ie(e), t = D(w(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: D(w(r, "name", "title"), t),
    description: D(w(r, "description", "desc")),
    category: D(w(r, "category", "group"), "General"),
    icon: D(w(r, "icon"), "AppstoreOutlined"),
    version: D(w(r, "version"), "1.0.0"),
    inputs: Au(w(r, "inputs", "inputPorts", "input_ports")),
    outputs: Au(w(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: Vv(w(r, "configurationSchema", "configSchema", "schema")),
    activityType: D(w(r, "activityType", "activity_type")),
    dependencies: qe(w(r, "dependencies")).map((n) => D(n)).filter(Boolean)
  } : null;
}
function Qh(e) {
  const r = ke(e), t = Array.isArray(r) ? r : qe(w(ie(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(Hv).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function Jh(e) {
  const r = ke(e), t = Array.isArray(r) ? r : qe(w(ie(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const i = ie(a), s = D(w(i, "id")).trim();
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
function Xh(e) {
  const r = ie(e), t = D(w(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: D(w(r, "name", "title"), t),
    version: me(w(r, "version"), 1)
  } : null;
}
function Zh(e) {
  const r = ke(e);
  return (Array.isArray(r) ? r : qe(w(ie(r), "workflows", "items"))).map(Xh).filter((n) => n !== null);
}
function pt(e) {
  const r = ie(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function Wv(e) {
  const r = ie(e), t = D(w(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = ie(w(r, "position", "layout"));
  return {
    id: t,
    type: D(w(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: pt(w(r, "config", "configuration")),
    x: me(w(r, "x") ?? w(n, "x"), 0),
    y: me(w(r, "y") ?? w(n, "y"), 0)
  };
}
function Yv(e) {
  const r = ie(e), t = D(w(r, "source", "from", "sourceId")).trim(), n = D(w(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: D(w(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: D(w(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function Pu(e) {
  const r = ke(e), t = ie(r), n = Xh(t) ?? { workflowId: "", name: "", version: 1 }, a = qe(w(t, "nodes")).map(Wv).filter((u) => u !== null), i = qe(w(t, "edges")).map(Yv).filter((u) => u !== null), s = ie(w(t, "trigger")), o = {
    kind: D(w(s, "kind", "type"), "manual"),
    cron: w(s, "cron") === void 0 ? null : D(s.cron),
    eventName: w(s, "eventName", "event_name") === void 0 ? null : D(w(s, "eventName", "event_name")),
    config: pt(w(s, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: i,
    trigger: o,
    resourceReferences: qe(w(t, "resourceReferences", "resource_references")).map((u) => D(u)).filter(Boolean),
    layout: pt(w(t, "layout"))
  };
}
const Tr = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function Qv(e) {
  const r = ke(e);
  return (Array.isArray(r) ? r : qe(w(ie(r), "resources", "items"))).map((n) => {
    const a = ie(n), i = w(a, "credentialId", "credential_id");
    return {
      id: D(w(a, "id"), "—"),
      name: D(w(a, "name"), "—"),
      type: D(w(a, "type"), "—"),
      provider: D(w(a, "provider"), "—"),
      enabled: Tr(w(a, "enabled")),
      credentialId: i == null ? null : D(i),
      credentialName: w(a, "credentialName") == null ? null : D(w(a, "credentialName")),
      config: pt(w(a, "config", "configuration"))
    };
  });
}
function ep(e) {
  const r = ke(e);
  return (Array.isArray(r) ? r : qe(w(ie(r), "credentials", "items"))).map((n) => {
    const a = ie(n);
    return {
      id: D(w(a, "id"), "—"),
      name: D(w(a, "name"), "—"),
      kind: D(w(a, "kind"), "—"),
      version: me(w(a, "version"))
    };
  });
}
function Jv(e) {
  const r = ke(e);
  return (Array.isArray(r) ? r : qe(w(ie(r), "tests", "items"))).map((n) => {
    const a = ie(n);
    return {
      resourceId: D(w(a, "resourceId", "resource_id"), "—"),
      ok: Tr(w(a, "ok")),
      detail: D(w(a, "detail"), "")
    };
  });
}
const rp = (e) => {
  if (e == null) return null;
  const r = ie(e);
  return Object.keys(r).length === 0 ? null : {
    code: D(w(r, "code"), "OTHER"),
    message: D(w(r, "message"), ""),
    action: D(w(r, "action"), "")
  };
};
function Xv(e) {
  const r = ke(e);
  return qe(w(ie(r), "triggers", "items")).map((n) => {
    const a = ie(n), i = (s) => w(a, s) == null ? null : D(w(a, s));
    return {
      workflowId: D(w(a, "workflowId", "workflow_id"), "—"),
      version: me(w(a, "version")),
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
      lastFireAttempts: w(a, "lastFireAttempts") == null ? null : me(w(a, "lastFireAttempts")),
      skippedFires: w(a, "skippedFires") == null ? null : me(w(a, "skippedFires")),
      backlogTruncated: w(a, "backlogTruncated") == null ? null : w(a, "backlogTruncated") === !0,
      lastError: i("lastError")
    };
  });
}
function Zv(e) {
  if (e == null) return null;
  const r = ke(e), t = ie(r);
  if (Object.keys(t).length === 0) return null;
  const n = qe(w(t, "files")).map((i) => {
    const s = ie(i);
    return {
      path: D(w(s, "path"), "—"),
      sourceDate: D(w(s, "sourceDate"), ""),
      inLedger: Tr(w(s, "inLedger")),
      expectedTargets: me(w(s, "expectedTargets")),
      succeededTargets: me(w(s, "succeededTargets")),
      incompleteTargets: me(w(s, "incompleteTargets")),
      missingTargets: D(w(s, "missingTargets"), ""),
      wouldSkip: Tr(w(s, "wouldSkip")),
      wouldCollect: Tr(w(s, "wouldCollect")),
      duplicateRisk: Tr(w(s, "duplicateRisk"))
    };
  }), a = ie(w(t, "summary"));
  return {
    resourceId: D(w(t, "resourceId"), "—"),
    from: D(w(t, "from"), ""),
    to: D(w(t, "to"), ""),
    files: n,
    summary: {
      discovered: me(w(a, "discovered")),
      alreadyComplete: me(w(a, "alreadyComplete")),
      needsCollection: me(w(a, "needsCollection")),
      duplicateRisk: me(w(a, "duplicateRisk"))
    }
  };
}
function eg(e) {
  const r = ke(e);
  return (Array.isArray(r) ? r : qe(w(ie(r), "files", "items"))).map((n) => {
    const a = ie(n);
    return {
      id: D(w(a, "id"), "—"),
      path: D(w(a, "path"), "—"),
      identityKey: D(w(a, "identityKey"), ""),
      sourceResourceId: D(w(a, "sourceResourceId"), ""),
      length: me(w(a, "length")),
      sourceDate: D(w(a, "sourceDate"), ""),
      collectedAt: D(w(a, "collectedAt"), ""),
      status: D(w(a, "status"), "—"),
      deliveries: qe(w(a, "deliveries")).map((i) => {
        const s = ie(i);
        return {
          id: D(w(s, "id"), "—"),
          collectionFileId: D(w(s, "collectionFileId"), ""),
          targetId: D(w(s, "targetId"), "—"),
          targetKind: D(w(s, "targetKind"), "record"),
          status: D(w(s, "status"), "—"),
          attempts: me(w(s, "attempts")),
          records: me(w(s, "records")),
          error: w(s, "error") == null ? null : D(w(s, "error")),
          accepted: me(w(s, "accepted")),
          rejected: me(w(s, "rejected")),
          warnings: me(w(s, "warnings")),
          diagnosis: rp(w(s, "diagnosis"))
        };
      })
    };
  });
}
function rg(e) {
  const r = ke(e), t = ie(r), n = qe(w(t, "runs")).map((i) => {
    const s = ie(i);
    return {
      id: D(w(s, "id"), "—"),
      workflowId: D(w(s, "workflowId", "workflow_id"), "—"),
      status: D(w(s, "status"), "—"),
      startedAt: D(w(s, "startedAt", "started_at"), ""),
      finishedAt: w(s, "finishedAt", "finished_at") == null ? null : D(w(s, "finishedAt", "finished_at")),
      error: w(s, "error") == null ? null : D(w(s, "error"))
    };
  }), a = qe(w(t, "deliveries")).map((i) => {
    const s = ie(i);
    return {
      id: D(w(s, "id"), "—"),
      collectionFileId: D(w(s, "collectionFileId", "collection_file_id"), ""),
      targetId: D(w(s, "targetId", "target_id"), "—"),
      targetKind: D(w(s, "targetKind", "target_kind"), "record"),
      status: D(w(s, "status"), "—"),
      attempts: me(w(s, "attempts")),
      records: me(w(s, "records")),
      error: w(s, "error") == null ? null : D(w(s, "error")),
      diagnosis: rp(w(s, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function tg(e) {
  if (e == null) return null;
  const r = ke(e), t = ie(r);
  if (Object.keys(t).length === 0) return null;
  const n = qe(w(t, "nodes")).slice(0, 64).map((a) => {
    const i = ie(a);
    return {
      nodeId: D(w(i, "nodeId", "node_id"), "—"),
      status: D(w(i, "status"), "—"),
      records: me(w(i, "records")),
      files: me(w(i, "files")),
      error: w(i, "error") == null ? null : D(w(i, "error"), void 0),
      samples: qe(w(i, "samples")).slice(0, 3).map((s) => D(s))
    };
  });
  return {
    status: D(w(t, "status"), "—"),
    error: w(t, "error") == null ? null : D(w(t, "error"), void 0),
    executed: qe(w(t, "executed")).map((a) => D(a)),
    instanceId: w(t, "instanceId") == null ? null : D(w(t, "instanceId"), void 0),
    definitionId: w(t, "definitionId") == null ? null : D(w(t, "definitionId"), void 0),
    nodes: n
  };
}
const ng = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" }
], ag = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function ig({
  open: e,
  onClose: r,
  trigger: t,
  resourceIds: n,
  onSave: a,
  ctx: i,
  workflowId: s
}) {
  const [o, u] = C(t), [c, l] = C([]), [d, h] = C(null);
  we(() => {
    u(t);
  }, [t]), we(() => {
    e && i.hubQuery("industrial/trigger-status").then((p) => l(Xv(p))).catch((p) => h(p instanceof Error ? p.message : String(p)));
  }, [i, e]);
  const v = c.find((p) => p.workflowId === s);
  return /* @__PURE__ */ f(
    _r,
    {
      open: e,
      title: "触发器配置",
      okText: "保存触发器",
      cancelText: "取消",
      onCancel: r,
      onOk: () => {
        var p, _;
        if (o.kind === "schedule" && !((p = o.cron) != null && p.trim())) {
          h("定时运行需要填写 cron 表达式");
          return;
        }
        if (o.kind === "event" && !((_ = o.eventName) != null && _.trim())) {
          h("事件触发需要填写事件名称");
          return;
        }
        h(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ k(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ k(Y, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(U.Text, { children: "触发方式" }),
          /* @__PURE__ */ f(Y, { wrap: !0, children: ng.map((p) => /* @__PURE__ */ f(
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
          Ue,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: sg(o),
            options: n.map((p) => ({ value: p, label: p })),
            onChange: (p) => u({
              ...o,
              config: { ...o.config, resourceId: p ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ k(Y, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(U.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ k(Y, { wrap: !0, children: [
            /* @__PURE__ */ f(U.Text, { children: "常用" }),
            ag.map((p) => /* @__PURE__ */ f(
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
            V,
            {
              "aria-label": "Cron 表达式",
              placeholder: "分 时 日 月 周，例如 0 2 * * *",
              value: o.cron ?? "",
              onChange: (p) => u({ ...o, cron: p.target.value })
            }
          ),
          /* @__PURE__ */ f(
            V,
            {
              "aria-label": "调度时区",
              placeholder: "时区（默认 UTC，例如 Asia/Shanghai）",
              value: og(o),
              onChange: (p) => u({
                ...o,
                config: { ...o.config, timezone: p.target.value }
              })
            }
          ),
          /* @__PURE__ */ f(
            V,
            {
              "aria-label": "事件名称",
              placeholder: "事件名称",
              value: o.eventName ?? "",
              onChange: (p) => u({ ...o, eventName: p.target.value })
            }
          ),
          /* @__PURE__ */ k(U.Text, { type: "secondary", children: [
            "下次运行：",
            (v == null ? void 0 : v.nextRun) ?? "尚未发布定时触发器"
          ] })
        ] }),
        v && /* @__PURE__ */ f(
          De,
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
                render: (p, _) => _.lastFireStatus ? `${_.lastFireStatus} · ${_.lastFireDueAt ?? "—"} · ${_.lastFireAttempts ?? 0} 次` + (_.skippedFires ? ` · 跳过≥${_.skippedFires}` : "") + (_.backlogTruncated ? " · 积压扫描截断" : "") : "—"
              },
              { title: "错误", dataIndex: "lastError", render: (p) => p ?? "—" }
            ]
          }
        ),
        d && /* @__PURE__ */ f(Ee, { type: "error", showIcon: !0, message: d })
      ] })
    }
  );
}
function sg(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function og(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function ug({
  open: e,
  onClose: r,
  ctx: t,
  workflowId: n,
  resourceId: a,
  lookbackDays: i
}) {
  const [s, o] = C(null), [u, c] = C(null), [l, d] = C(!1), h = $(async () => {
    d(!0), c(null);
    try {
      await t.hubCommand("industrial/preview-backfill", {
        workflowId: n,
        resourceId: a,
        lookbackDays: i
      }), o(Zv(await t.hubQuery("industrial/backfill-preview")));
    } catch (v) {
      c(v instanceof Error ? v.message : String(v));
    } finally {
      d(!1);
    }
  }, [t, i, a, n]);
  return /* @__PURE__ */ f(
    _r,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ f(F, { loading: l, onClick: () => void h(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ f(F, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ k(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ k(Y, { children: [
          /* @__PURE__ */ k(F, { type: "primary", loading: l, onClick: () => void h(), children: [
            "扫描最近 ",
            i,
            " 天"
          ] }),
          /* @__PURE__ */ k(U.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        u && /* @__PURE__ */ f(Ee, { type: "error", showIcon: !0, message: u }),
        s && /* @__PURE__ */ k(fr, { children: [
          /* @__PURE__ */ k(U.Text, { children: [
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
            De,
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
var st = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function lg(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function nu(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var Yt, Ou;
function cg() {
  if (Ou) return Yt;
  Ou = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return Yt = e, Yt;
}
var Qt, Nu;
function kr() {
  if (Nu) return Qt;
  Nu = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return Qt = e, Qt;
}
var Jt, Du;
function bt() {
  if (Du) return Jt;
  Du = 1;
  var e = kr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return Jt = r, Jt;
}
var Xt, Mu;
function dg() {
  if (Mu) return Xt;
  Mu = 1;
  var e = bt(), r = Array.prototype, t = r.splice;
  function n(a) {
    var i = this.__data__, s = e(i, a);
    if (s < 0)
      return !1;
    var o = i.length - 1;
    return s == o ? i.pop() : t.call(i, s, 1), --this.size, !0;
  }
  return Xt = n, Xt;
}
var Zt, Lu;
function fg() {
  if (Lu) return Zt;
  Lu = 1;
  var e = bt();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return Zt = r, Zt;
}
var en, ju;
function hg() {
  if (ju) return en;
  ju = 1;
  var e = bt();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return en = r, en;
}
var rn, $u;
function pg() {
  if ($u) return rn;
  $u = 1;
  var e = bt();
  function r(t, n) {
    var a = this.__data__, i = e(a, t);
    return i < 0 ? (++this.size, a.push([t, n])) : a[i][1] = n, this;
  }
  return rn = r, rn;
}
var tn, Fu;
function _t() {
  if (Fu) return tn;
  Fu = 1;
  var e = cg(), r = dg(), t = fg(), n = hg(), a = pg();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, tn = i, tn;
}
var nn, zu;
function vg() {
  if (zu) return nn;
  zu = 1;
  var e = _t();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return nn = r, nn;
}
var an, Gu;
function gg() {
  if (Gu) return an;
  Gu = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return an = e, an;
}
var sn, Bu;
function yg() {
  if (Bu) return sn;
  Bu = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return sn = e, sn;
}
var on, Uu;
function mg() {
  if (Uu) return on;
  Uu = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return on = e, on;
}
var un, Ku;
function tp() {
  if (Ku) return un;
  Ku = 1;
  var e = typeof st == "object" && st && st.Object === Object && st;
  return un = e, un;
}
var ln, Vu;
function Qe() {
  if (Vu) return ln;
  Vu = 1;
  var e = tp(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return ln = t, ln;
}
var cn, Hu;
function Ar() {
  if (Hu) return cn;
  Hu = 1;
  var e = Qe(), r = e.Symbol;
  return cn = r, cn;
}
var dn, Wu;
function bg() {
  if (Wu) return dn;
  Wu = 1;
  var e = Ar(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, a = e ? e.toStringTag : void 0;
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
  return dn = i, dn;
}
var fn, Yu;
function _g() {
  if (Yu) return fn;
  Yu = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return fn = t, fn;
}
var hn, Qu;
function wr() {
  if (Qu) return hn;
  Qu = 1;
  var e = Ar(), r = bg(), t = _g(), n = "[object Null]", a = "[object Undefined]", i = e ? e.toStringTag : void 0;
  function s(o) {
    return o == null ? o === void 0 ? a : n : i && i in Object(o) ? r(o) : t(o);
  }
  return hn = s, hn;
}
var pn, Ju;
function Ke() {
  if (Ju) return pn;
  Ju = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return pn = e, pn;
}
var vn, Xu;
function Qr() {
  if (Xu) return vn;
  Xu = 1;
  var e = wr(), r = Ke(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", i = "[object Proxy]";
  function s(o) {
    if (!r(o))
      return !1;
    var u = e(o);
    return u == n || u == a || u == t || u == i;
  }
  return vn = s, vn;
}
var gn, Zu;
function wg() {
  if (Zu) return gn;
  Zu = 1;
  var e = Qe(), r = e["__core-js_shared__"];
  return gn = r, gn;
}
var yn, el;
function Ig() {
  if (el) return yn;
  el = 1;
  var e = wg(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return yn = t, yn;
}
var mn, rl;
function np() {
  if (rl) return mn;
  rl = 1;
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
  return mn = t, mn;
}
var bn, tl;
function qg() {
  if (tl) return bn;
  tl = 1;
  var e = Qr(), r = Ig(), t = Ke(), n = np(), a = /[\\^$.*+?()[\]{}|]/g, i = /^\[object .+?Constructor\]$/, s = Function.prototype, o = Object.prototype, u = s.toString, c = o.hasOwnProperty, l = RegExp(
    "^" + u.call(c).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function d(h) {
    if (!t(h) || r(h))
      return !1;
    var v = e(h) ? l : i;
    return v.test(n(h));
  }
  return bn = d, bn;
}
var _n, nl;
function Cg() {
  if (nl) return _n;
  nl = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return _n = e, _n;
}
var wn, al;
function Ir() {
  if (al) return wn;
  al = 1;
  var e = qg(), r = Cg();
  function t(n, a) {
    var i = r(n, a);
    return e(i) ? i : void 0;
  }
  return wn = t, wn;
}
var In, il;
function au() {
  if (il) return In;
  il = 1;
  var e = Ir(), r = Qe(), t = e(r, "Map");
  return In = t, In;
}
var qn, sl;
function wt() {
  if (sl) return qn;
  sl = 1;
  var e = Ir(), r = e(Object, "create");
  return qn = r, qn;
}
var Cn, ol;
function Eg() {
  if (ol) return Cn;
  ol = 1;
  var e = wt();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Cn = r, Cn;
}
var En, ul;
function Sg() {
  if (ul) return En;
  ul = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return En = e, En;
}
var Sn, ll;
function Rg() {
  if (ll) return Sn;
  ll = 1;
  var e = wt(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function a(i) {
    var s = this.__data__;
    if (e) {
      var o = s[i];
      return o === r ? void 0 : o;
    }
    return n.call(s, i) ? s[i] : void 0;
  }
  return Sn = a, Sn;
}
var Rn, cl;
function xg() {
  if (cl) return Rn;
  cl = 1;
  var e = wt(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var i = this.__data__;
    return e ? i[a] !== void 0 : t.call(i, a);
  }
  return Rn = n, Rn;
}
var xn, dl;
function Tg() {
  if (dl) return xn;
  dl = 1;
  var e = wt(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var i = this.__data__;
    return this.size += this.has(n) ? 0 : 1, i[n] = e && a === void 0 ? r : a, this;
  }
  return xn = t, xn;
}
var Tn, fl;
function kg() {
  if (fl) return Tn;
  fl = 1;
  var e = Eg(), r = Sg(), t = Rg(), n = xg(), a = Tg();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, Tn = i, Tn;
}
var kn, hl;
function Ag() {
  if (hl) return kn;
  hl = 1;
  var e = kg(), r = _t(), t = au();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return kn = n, kn;
}
var An, pl;
function Pg() {
  if (pl) return An;
  pl = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return An = e, An;
}
var Pn, vl;
function It() {
  if (vl) return Pn;
  vl = 1;
  var e = Pg();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Pn = r, Pn;
}
var On, gl;
function Og() {
  if (gl) return On;
  gl = 1;
  var e = It();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return On = r, On;
}
var Nn, yl;
function Ng() {
  if (yl) return Nn;
  yl = 1;
  var e = It();
  function r(t) {
    return e(this, t).get(t);
  }
  return Nn = r, Nn;
}
var Dn, ml;
function Dg() {
  if (ml) return Dn;
  ml = 1;
  var e = It();
  function r(t) {
    return e(this, t).has(t);
  }
  return Dn = r, Dn;
}
var Mn, bl;
function Mg() {
  if (bl) return Mn;
  bl = 1;
  var e = It();
  function r(t, n) {
    var a = e(this, t), i = a.size;
    return a.set(t, n), this.size += a.size == i ? 0 : 1, this;
  }
  return Mn = r, Mn;
}
var Ln, _l;
function iu() {
  if (_l) return Ln;
  _l = 1;
  var e = Ag(), r = Og(), t = Ng(), n = Dg(), a = Mg();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, Ln = i, Ln;
}
var jn, wl;
function Lg() {
  if (wl) return jn;
  wl = 1;
  var e = _t(), r = au(), t = iu(), n = 200;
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
  return jn = a, jn;
}
var $n, Il;
function qt() {
  if (Il) return $n;
  Il = 1;
  var e = _t(), r = vg(), t = gg(), n = yg(), a = mg(), i = Lg();
  function s(o) {
    var u = this.__data__ = new e(o);
    this.size = u.size;
  }
  return s.prototype.clear = r, s.prototype.delete = t, s.prototype.get = n, s.prototype.has = a, s.prototype.set = i, $n = s, $n;
}
var Fn, ql;
function su() {
  if (ql) return Fn;
  ql = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return Fn = e, Fn;
}
var zn, Cl;
function ap() {
  if (Cl) return zn;
  Cl = 1;
  var e = Ir(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return zn = r, zn;
}
var Gn, El;
function Ct() {
  if (El) return Gn;
  El = 1;
  var e = ap();
  function r(t, n, a) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: a,
      writable: !0
    }) : t[n] = a;
  }
  return Gn = r, Gn;
}
var Bn, Sl;
function Et() {
  if (Sl) return Bn;
  Sl = 1;
  var e = Ct(), r = kr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(i, s, o) {
    var u = i[s];
    (!(n.call(i, s) && r(u, o)) || o === void 0 && !(s in i)) && e(i, s, o);
  }
  return Bn = a, Bn;
}
var Un, Rl;
function Jr() {
  if (Rl) return Un;
  Rl = 1;
  var e = Et(), r = Ct();
  function t(n, a, i, s) {
    var o = !i;
    i || (i = {});
    for (var u = -1, c = a.length; ++u < c; ) {
      var l = a[u], d = s ? s(i[l], n[l], l, i, n) : void 0;
      d === void 0 && (d = n[l]), o ? r(i, l, d) : e(i, l, d);
    }
    return i;
  }
  return Un = t, Un;
}
var Kn, xl;
function jg() {
  if (xl) return Kn;
  xl = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return Kn = e, Kn;
}
var Vn, Tl;
function nr() {
  if (Tl) return Vn;
  Tl = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return Vn = e, Vn;
}
var Hn, kl;
function $g() {
  if (kl) return Hn;
  kl = 1;
  var e = wr(), r = nr(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return Hn = n, Hn;
}
var Wn, Al;
function Xr() {
  if (Al) return Wn;
  Al = 1;
  var e = $g(), r = nr(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, i = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(s) {
    return r(s) && n.call(s, "callee") && !a.call(s, "callee");
  };
  return Wn = i, Wn;
}
var Yn, Pl;
function Ce() {
  if (Pl) return Yn;
  Pl = 1;
  var e = Array.isArray;
  return Yn = e, Yn;
}
var zr = { exports: {} }, Qn, Ol;
function Fg() {
  if (Ol) return Qn;
  Ol = 1;
  function e() {
    return !1;
  }
  return Qn = e, Qn;
}
zr.exports;
var Nl;
function Pr() {
  return Nl || (Nl = 1, function(e, r) {
    var t = Qe(), n = Fg(), a = r && !r.nodeType && r, i = a && !0 && e && !e.nodeType && e, s = i && i.exports === a, o = s ? t.Buffer : void 0, u = o ? o.isBuffer : void 0, c = u || n;
    e.exports = c;
  }(zr, zr.exports)), zr.exports;
}
var Jn, Dl;
function St() {
  if (Dl) return Jn;
  Dl = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var i = typeof n;
    return a = a ?? e, !!a && (i == "number" || i != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return Jn = t, Jn;
}
var Xn, Ml;
function ou() {
  if (Ml) return Xn;
  Ml = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return Xn = r, Xn;
}
var Zn, Ll;
function zg() {
  if (Ll) return Zn;
  Ll = 1;
  var e = wr(), r = ou(), t = nr(), n = "[object Arguments]", a = "[object Array]", i = "[object Boolean]", s = "[object Date]", o = "[object Error]", u = "[object Function]", c = "[object Map]", l = "[object Number]", d = "[object Object]", h = "[object RegExp]", v = "[object Set]", g = "[object String]", p = "[object WeakMap]", _ = "[object ArrayBuffer]", I = "[object DataView]", A = "[object Float32Array]", b = "[object Float64Array]", O = "[object Int8Array]", M = "[object Int16Array]", m = "[object Int32Array]", R = "[object Uint8Array]", L = "[object Uint8ClampedArray]", G = "[object Uint16Array]", B = "[object Uint32Array]", T = {};
  T[A] = T[b] = T[O] = T[M] = T[m] = T[R] = T[L] = T[G] = T[B] = !0, T[n] = T[a] = T[_] = T[i] = T[I] = T[s] = T[o] = T[u] = T[c] = T[l] = T[d] = T[h] = T[v] = T[g] = T[p] = !1;
  function z(H) {
    return t(H) && r(H.length) && !!T[e(H)];
  }
  return Zn = z, Zn;
}
var ea, jl;
function Rt() {
  if (jl) return ea;
  jl = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return ea = e, ea;
}
var Gr = { exports: {} };
Gr.exports;
var $l;
function uu() {
  return $l || ($l = 1, function(e, r) {
    var t = tp(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, i = a && a.exports === n, s = i && t.process, o = function() {
      try {
        var u = a && a.require && a.require("util").types;
        return u || s && s.binding && s.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(Gr, Gr.exports)), Gr.exports;
}
var ra, Fl;
function Zr() {
  if (Fl) return ra;
  Fl = 1;
  var e = zg(), r = Rt(), t = uu(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return ra = a, ra;
}
var ta, zl;
function ip() {
  if (zl) return ta;
  zl = 1;
  var e = jg(), r = Xr(), t = Ce(), n = Pr(), a = St(), i = Zr(), s = Object.prototype, o = s.hasOwnProperty;
  function u(c, l) {
    var d = t(c), h = !d && r(c), v = !d && !h && n(c), g = !d && !h && !v && i(c), p = d || h || v || g, _ = p ? e(c.length, String) : [], I = _.length;
    for (var A in c)
      (l || o.call(c, A)) && !(p && // Safari 9 has enumerable `arguments.length` in strict mode.
      (A == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      v && (A == "offset" || A == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      g && (A == "buffer" || A == "byteLength" || A == "byteOffset") || // Skip index properties.
      a(A, I))) && _.push(A);
    return _;
  }
  return ta = u, ta;
}
var na, Gl;
function xt() {
  if (Gl) return na;
  Gl = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return na = r, na;
}
var aa, Bl;
function sp() {
  if (Bl) return aa;
  Bl = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return aa = e, aa;
}
var ia, Ul;
function Gg() {
  if (Ul) return ia;
  Ul = 1;
  var e = sp(), r = e(Object.keys, Object);
  return ia = r, ia;
}
var sa, Kl;
function lu() {
  if (Kl) return sa;
  Kl = 1;
  var e = xt(), r = Gg(), t = Object.prototype, n = t.hasOwnProperty;
  function a(i) {
    if (!e(i))
      return r(i);
    var s = [];
    for (var o in Object(i))
      n.call(i, o) && o != "constructor" && s.push(o);
    return s;
  }
  return sa = a, sa;
}
var oa, Vl;
function ur() {
  if (Vl) return oa;
  Vl = 1;
  var e = Qr(), r = ou();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return oa = t, oa;
}
var ua, Hl;
function vr() {
  if (Hl) return ua;
  Hl = 1;
  var e = ip(), r = lu(), t = ur();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return ua = n, ua;
}
var la, Wl;
function Bg() {
  if (Wl) return la;
  Wl = 1;
  var e = Jr(), r = vr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return la = t, la;
}
var ca, Yl;
function Ug() {
  if (Yl) return ca;
  Yl = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return ca = e, ca;
}
var da, Ql;
function Kg() {
  if (Ql) return da;
  Ql = 1;
  var e = Ke(), r = xt(), t = Ug(), n = Object.prototype, a = n.hasOwnProperty;
  function i(s) {
    if (!e(s))
      return t(s);
    var o = r(s), u = [];
    for (var c in s)
      c == "constructor" && (o || !a.call(s, c)) || u.push(c);
    return u;
  }
  return da = i, da;
}
var fa, Jl;
function qr() {
  if (Jl) return fa;
  Jl = 1;
  var e = ip(), r = Kg(), t = ur();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return fa = n, fa;
}
var ha, Xl;
function Vg() {
  if (Xl) return ha;
  Xl = 1;
  var e = Jr(), r = qr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return ha = t, ha;
}
var Br = { exports: {} };
Br.exports;
var Zl;
function op() {
  return Zl || (Zl = 1, function(e, r) {
    var t = Qe(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, i = a && a.exports === n, s = i ? t.Buffer : void 0, o = s ? s.allocUnsafe : void 0;
    function u(c, l) {
      if (l)
        return c.slice();
      var d = c.length, h = o ? o(d) : new c.constructor(d);
      return c.copy(h), h;
    }
    e.exports = u;
  }(Br, Br.exports)), Br.exports;
}
var pa, ec;
function up() {
  if (ec) return pa;
  ec = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return pa = e, pa;
}
var va, rc;
function lp() {
  if (rc) return va;
  rc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, i = 0, s = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (s[i++] = o);
    }
    return s;
  }
  return va = e, va;
}
var ga, tc;
function cp() {
  if (tc) return ga;
  tc = 1;
  function e() {
    return [];
  }
  return ga = e, ga;
}
var ya, nc;
function cu() {
  if (nc) return ya;
  nc = 1;
  var e = lp(), r = cp(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, i = a ? function(s) {
    return s == null ? [] : (s = Object(s), e(a(s), function(o) {
      return n.call(s, o);
    }));
  } : r;
  return ya = i, ya;
}
var ma, ac;
function Hg() {
  if (ac) return ma;
  ac = 1;
  var e = Jr(), r = cu();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return ma = t, ma;
}
var ba, ic;
function du() {
  if (ic) return ba;
  ic = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, i = r.length; ++n < a; )
      r[i + n] = t[n];
    return r;
  }
  return ba = e, ba;
}
var _a, sc;
function Tt() {
  if (sc) return _a;
  sc = 1;
  var e = sp(), r = e(Object.getPrototypeOf, Object);
  return _a = r, _a;
}
var wa, oc;
function dp() {
  if (oc) return wa;
  oc = 1;
  var e = du(), r = Tt(), t = cu(), n = cp(), a = Object.getOwnPropertySymbols, i = a ? function(s) {
    for (var o = []; s; )
      e(o, t(s)), s = r(s);
    return o;
  } : n;
  return wa = i, wa;
}
var Ia, uc;
function Wg() {
  if (uc) return Ia;
  uc = 1;
  var e = Jr(), r = dp();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Ia = t, Ia;
}
var qa, lc;
function fp() {
  if (lc) return qa;
  lc = 1;
  var e = du(), r = Ce();
  function t(n, a, i) {
    var s = a(n);
    return r(n) ? s : e(s, i(n));
  }
  return qa = t, qa;
}
var Ca, cc;
function hp() {
  if (cc) return Ca;
  cc = 1;
  var e = fp(), r = cu(), t = vr();
  function n(a) {
    return e(a, t, r);
  }
  return Ca = n, Ca;
}
var Ea, dc;
function Yg() {
  if (dc) return Ea;
  dc = 1;
  var e = fp(), r = dp(), t = qr();
  function n(a) {
    return e(a, t, r);
  }
  return Ea = n, Ea;
}
var Sa, fc;
function Qg() {
  if (fc) return Sa;
  fc = 1;
  var e = Ir(), r = Qe(), t = e(r, "DataView");
  return Sa = t, Sa;
}
var Ra, hc;
function Jg() {
  if (hc) return Ra;
  hc = 1;
  var e = Ir(), r = Qe(), t = e(r, "Promise");
  return Ra = t, Ra;
}
var xa, pc;
function pp() {
  if (pc) return xa;
  pc = 1;
  var e = Ir(), r = Qe(), t = e(r, "Set");
  return xa = t, xa;
}
var Ta, vc;
function Xg() {
  if (vc) return Ta;
  vc = 1;
  var e = Ir(), r = Qe(), t = e(r, "WeakMap");
  return Ta = t, Ta;
}
var ka, gc;
function Or() {
  if (gc) return ka;
  gc = 1;
  var e = Qg(), r = au(), t = Jg(), n = pp(), a = Xg(), i = wr(), s = np(), o = "[object Map]", u = "[object Object]", c = "[object Promise]", l = "[object Set]", d = "[object WeakMap]", h = "[object DataView]", v = s(e), g = s(r), p = s(t), _ = s(n), I = s(a), A = i;
  return (e && A(new e(new ArrayBuffer(1))) != h || r && A(new r()) != o || t && A(t.resolve()) != c || n && A(new n()) != l || a && A(new a()) != d) && (A = function(b) {
    var O = i(b), M = O == u ? b.constructor : void 0, m = M ? s(M) : "";
    if (m)
      switch (m) {
        case v:
          return h;
        case g:
          return o;
        case p:
          return c;
        case _:
          return l;
        case I:
          return d;
      }
    return O;
  }), ka = A, ka;
}
var Aa, yc;
function Zg() {
  if (yc) return Aa;
  yc = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, i = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (i.index = n.index, i.input = n.input), i;
  }
  return Aa = t, Aa;
}
var Pa, mc;
function vp() {
  if (mc) return Pa;
  mc = 1;
  var e = Qe(), r = e.Uint8Array;
  return Pa = r, Pa;
}
var Oa, bc;
function fu() {
  if (bc) return Oa;
  bc = 1;
  var e = vp();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Oa = r, Oa;
}
var Na, _c;
function ey() {
  if (_c) return Na;
  _c = 1;
  var e = fu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return Na = r, Na;
}
var Da, wc;
function ry() {
  if (wc) return Da;
  wc = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Da = r, Da;
}
var Ma, Ic;
function ty() {
  if (Ic) return Ma;
  Ic = 1;
  var e = Ar(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return Ma = n, Ma;
}
var La, qc;
function gp() {
  if (qc) return La;
  qc = 1;
  var e = fu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return La = r, La;
}
var ja, Cc;
function ny() {
  if (Cc) return ja;
  Cc = 1;
  var e = fu(), r = ey(), t = ry(), n = ty(), a = gp(), i = "[object Boolean]", s = "[object Date]", o = "[object Map]", u = "[object Number]", c = "[object RegExp]", l = "[object Set]", d = "[object String]", h = "[object Symbol]", v = "[object ArrayBuffer]", g = "[object DataView]", p = "[object Float32Array]", _ = "[object Float64Array]", I = "[object Int8Array]", A = "[object Int16Array]", b = "[object Int32Array]", O = "[object Uint8Array]", M = "[object Uint8ClampedArray]", m = "[object Uint16Array]", R = "[object Uint32Array]";
  function L(G, B, T) {
    var z = G.constructor;
    switch (B) {
      case v:
        return e(G);
      case i:
      case s:
        return new z(+G);
      case g:
        return r(G, T);
      case p:
      case _:
      case I:
      case A:
      case b:
      case O:
      case M:
      case m:
      case R:
        return a(G, T);
      case o:
        return new z();
      case u:
      case d:
        return new z(G);
      case c:
        return t(G);
      case l:
        return new z();
      case h:
        return n(G);
    }
  }
  return ja = L, ja;
}
var $a, Ec;
function yp() {
  if (Ec) return $a;
  Ec = 1;
  var e = Ke(), r = Object.create, t = /* @__PURE__ */ function() {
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
  return $a = t, $a;
}
var Fa, Sc;
function mp() {
  if (Sc) return Fa;
  Sc = 1;
  var e = yp(), r = Tt(), t = xt();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return Fa = n, Fa;
}
var za, Rc;
function ay() {
  if (Rc) return za;
  Rc = 1;
  var e = Or(), r = nr(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return za = n, za;
}
var Ga, xc;
function iy() {
  if (xc) return Ga;
  xc = 1;
  var e = ay(), r = Rt(), t = uu(), n = t && t.isMap, a = n ? r(n) : e;
  return Ga = a, Ga;
}
var Ba, Tc;
function sy() {
  if (Tc) return Ba;
  Tc = 1;
  var e = Or(), r = nr(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return Ba = n, Ba;
}
var Ua, kc;
function oy() {
  if (kc) return Ua;
  kc = 1;
  var e = sy(), r = Rt(), t = uu(), n = t && t.isSet, a = n ? r(n) : e;
  return Ua = a, Ua;
}
var Ka, Ac;
function bp() {
  if (Ac) return Ka;
  Ac = 1;
  var e = qt(), r = su(), t = Et(), n = Bg(), a = Vg(), i = op(), s = up(), o = Hg(), u = Wg(), c = hp(), l = Yg(), d = Or(), h = Zg(), v = ny(), g = mp(), p = Ce(), _ = Pr(), I = iy(), A = Ke(), b = oy(), O = vr(), M = qr(), m = 1, R = 2, L = 4, G = "[object Arguments]", B = "[object Array]", T = "[object Boolean]", z = "[object Date]", H = "[object Error]", ue = "[object Function]", ge = "[object GeneratorFunction]", Q = "[object Map]", pe = "[object Number]", X = "[object Object]", te = "[object RegExp]", P = "[object Set]", E = "[object String]", N = "[object Symbol]", le = "[object WeakMap]", ce = "[object ArrayBuffer]", xe = "[object DataView]", Xe = "[object Float32Array]", Se = "[object Float64Array]", gr = "[object Int8Array]", Dr = "[object Int16Array]", yr = "[object Int32Array]", Sr = "[object Uint8Array]", He = "[object Uint8ClampedArray]", Rr = "[object Uint16Array]", Ze = "[object Uint32Array]", se = {};
  se[G] = se[B] = se[ce] = se[xe] = se[T] = se[z] = se[Xe] = se[Se] = se[gr] = se[Dr] = se[yr] = se[Q] = se[pe] = se[X] = se[te] = se[P] = se[E] = se[N] = se[Sr] = se[He] = se[Rr] = se[Ze] = !0, se[H] = se[ue] = se[le] = !1;
  function Te(ne, de, Ae, ye, $e, Me) {
    var W, Pe = de & m, he = de & R, Ie = de & L;
    if (Ae && (W = $e ? Ae(ne, ye, $e, Me) : Ae(ne)), W !== void 0)
      return W;
    if (!A(ne))
      return ne;
    var ae = p(ne);
    if (ae) {
      if (W = h(ne), !Pe)
        return s(ne, W);
    } else {
      var Fe = d(ne), Be = Fe == ue || Fe == ge;
      if (_(ne))
        return i(ne, Pe);
      if (Fe == X || Fe == G || Be && !$e) {
        if (W = he || Be ? {} : g(ne), !Pe)
          return he ? u(ne, a(W, ne)) : o(ne, n(W, ne));
      } else {
        if (!se[Fe])
          return $e ? ne : {};
        W = v(ne, Fe, Pe);
      }
    }
    Me || (Me = new e());
    var er = Me.get(ne);
    if (er)
      return er;
    Me.set(ne, W), b(ne) ? ne.forEach(function(Oe) {
      W.add(Te(Oe, de, Ae, Oe, ne, Me));
    }) : I(ne) && ne.forEach(function(Oe, We) {
      W.set(We, Te(Oe, de, Ae, We, ne, Me));
    });
    var mr = Ie ? he ? l : c : he ? M : O, xr = ae ? void 0 : mr(ne);
    return r(xr || ne, function(Oe, We) {
      xr && (We = Oe, Oe = ne[We]), t(W, We, Te(Oe, de, Ae, We, ne, Me));
    }), W;
  }
  return Ka = Te, Ka;
}
var Va, Pc;
function uy() {
  if (Pc) return Va;
  Pc = 1;
  var e = bp(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return Va = t, Va;
}
var Ha, Oc;
function hu() {
  if (Oc) return Ha;
  Oc = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return Ha = e, Ha;
}
var Wa, Nc;
function ly() {
  if (Nc) return Wa;
  Nc = 1;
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
  return Wa = e, Wa;
}
var Ya, Dc;
function pu() {
  if (Dc) return Ya;
  Dc = 1;
  var e = ly(), r = e();
  return Ya = r, Ya;
}
var Qa, Mc;
function vu() {
  if (Mc) return Qa;
  Mc = 1;
  var e = pu(), r = vr();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return Qa = t, Qa;
}
var Ja, Lc;
function cy() {
  if (Lc) return Ja;
  Lc = 1;
  var e = ur();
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
  return Ja = r, Ja;
}
var Xa, jc;
function kt() {
  if (jc) return Xa;
  jc = 1;
  var e = vu(), r = cy(), t = r(e);
  return Xa = t, Xa;
}
var Za, $c;
function Cr() {
  if ($c) return Za;
  $c = 1;
  function e(r) {
    return r;
  }
  return Za = e, Za;
}
var ei, Fc;
function _p() {
  if (Fc) return ei;
  Fc = 1;
  var e = Cr();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return ei = r, ei;
}
var ri, zc;
function wp() {
  if (zc) return ri;
  zc = 1;
  var e = su(), r = kt(), t = _p(), n = Ce();
  function a(i, s) {
    var o = n(i) ? e : r;
    return o(i, t(s));
  }
  return ri = a, ri;
}
var ti, Gc;
function Ip() {
  return Gc || (Gc = 1, ti = wp()), ti;
}
var ni, Bc;
function dy() {
  if (Bc) return ni;
  Bc = 1;
  var e = kt();
  function r(t, n) {
    var a = [];
    return e(t, function(i, s, o) {
      n(i, s, o) && a.push(i);
    }), a;
  }
  return ni = r, ni;
}
var ai, Uc;
function fy() {
  if (Uc) return ai;
  Uc = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return ai = r, ai;
}
var ii, Kc;
function hy() {
  if (Kc) return ii;
  Kc = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return ii = e, ii;
}
var si, Vc;
function qp() {
  if (Vc) return si;
  Vc = 1;
  var e = iu(), r = fy(), t = hy();
  function n(a) {
    var i = -1, s = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++i < s; )
      this.add(a[i]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, si = n, si;
}
var oi, Hc;
function py() {
  if (Hc) return oi;
  Hc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return oi = e, oi;
}
var ui, Wc;
function Cp() {
  if (Wc) return ui;
  Wc = 1;
  function e(r, t) {
    return r.has(t);
  }
  return ui = e, ui;
}
var li, Yc;
function Ep() {
  if (Yc) return li;
  Yc = 1;
  var e = qp(), r = py(), t = Cp(), n = 1, a = 2;
  function i(s, o, u, c, l, d) {
    var h = u & n, v = s.length, g = o.length;
    if (v != g && !(h && g > v))
      return !1;
    var p = d.get(s), _ = d.get(o);
    if (p && _)
      return p == o && _ == s;
    var I = -1, A = !0, b = u & a ? new e() : void 0;
    for (d.set(s, o), d.set(o, s); ++I < v; ) {
      var O = s[I], M = o[I];
      if (c)
        var m = h ? c(M, O, I, o, s, d) : c(O, M, I, s, o, d);
      if (m !== void 0) {
        if (m)
          continue;
        A = !1;
        break;
      }
      if (b) {
        if (!r(o, function(R, L) {
          if (!t(b, L) && (O === R || l(O, R, u, c, d)))
            return b.push(L);
        })) {
          A = !1;
          break;
        }
      } else if (!(O === M || l(O, M, u, c, d))) {
        A = !1;
        break;
      }
    }
    return d.delete(s), d.delete(o), A;
  }
  return li = i, li;
}
var ci, Qc;
function vy() {
  if (Qc) return ci;
  Qc = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, i) {
      n[++t] = [i, a];
    }), n;
  }
  return ci = e, ci;
}
var di, Jc;
function gu() {
  if (Jc) return di;
  Jc = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return di = e, di;
}
var fi, Xc;
function gy() {
  if (Xc) return fi;
  Xc = 1;
  var e = Ar(), r = vp(), t = kr(), n = Ep(), a = vy(), i = gu(), s = 1, o = 2, u = "[object Boolean]", c = "[object Date]", l = "[object Error]", d = "[object Map]", h = "[object Number]", v = "[object RegExp]", g = "[object Set]", p = "[object String]", _ = "[object Symbol]", I = "[object ArrayBuffer]", A = "[object DataView]", b = e ? e.prototype : void 0, O = b ? b.valueOf : void 0;
  function M(m, R, L, G, B, T, z) {
    switch (L) {
      case A:
        if (m.byteLength != R.byteLength || m.byteOffset != R.byteOffset)
          return !1;
        m = m.buffer, R = R.buffer;
      case I:
        return !(m.byteLength != R.byteLength || !T(new r(m), new r(R)));
      case u:
      case c:
      case h:
        return t(+m, +R);
      case l:
        return m.name == R.name && m.message == R.message;
      case v:
      case p:
        return m == R + "";
      case d:
        var H = a;
      case g:
        var ue = G & s;
        if (H || (H = i), m.size != R.size && !ue)
          return !1;
        var ge = z.get(m);
        if (ge)
          return ge == R;
        G |= o, z.set(m, R);
        var Q = n(H(m), H(R), G, B, T, z);
        return z.delete(m), Q;
      case _:
        if (O)
          return O.call(m) == O.call(R);
    }
    return !1;
  }
  return fi = M, fi;
}
var hi, Zc;
function yy() {
  if (Zc) return hi;
  Zc = 1;
  var e = hp(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(i, s, o, u, c, l) {
    var d = o & r, h = e(i), v = h.length, g = e(s), p = g.length;
    if (v != p && !d)
      return !1;
    for (var _ = v; _--; ) {
      var I = h[_];
      if (!(d ? I in s : n.call(s, I)))
        return !1;
    }
    var A = l.get(i), b = l.get(s);
    if (A && b)
      return A == s && b == i;
    var O = !0;
    l.set(i, s), l.set(s, i);
    for (var M = d; ++_ < v; ) {
      I = h[_];
      var m = i[I], R = s[I];
      if (u)
        var L = d ? u(R, m, I, s, i, l) : u(m, R, I, i, s, l);
      if (!(L === void 0 ? m === R || c(m, R, o, u, l) : L)) {
        O = !1;
        break;
      }
      M || (M = I == "constructor");
    }
    if (O && !M) {
      var G = i.constructor, B = s.constructor;
      G != B && "constructor" in i && "constructor" in s && !(typeof G == "function" && G instanceof G && typeof B == "function" && B instanceof B) && (O = !1);
    }
    return l.delete(i), l.delete(s), O;
  }
  return hi = a, hi;
}
var pi, ed;
function my() {
  if (ed) return pi;
  ed = 1;
  var e = qt(), r = Ep(), t = gy(), n = yy(), a = Or(), i = Ce(), s = Pr(), o = Zr(), u = 1, c = "[object Arguments]", l = "[object Array]", d = "[object Object]", h = Object.prototype, v = h.hasOwnProperty;
  function g(p, _, I, A, b, O) {
    var M = i(p), m = i(_), R = M ? l : a(p), L = m ? l : a(_);
    R = R == c ? d : R, L = L == c ? d : L;
    var G = R == d, B = L == d, T = R == L;
    if (T && s(p)) {
      if (!s(_))
        return !1;
      M = !0, G = !1;
    }
    if (T && !G)
      return O || (O = new e()), M || o(p) ? r(p, _, I, A, b, O) : t(p, _, R, I, A, b, O);
    if (!(I & u)) {
      var z = G && v.call(p, "__wrapped__"), H = B && v.call(_, "__wrapped__");
      if (z || H) {
        var ue = z ? p.value() : p, ge = H ? _.value() : _;
        return O || (O = new e()), b(ue, ge, I, A, O);
      }
    }
    return T ? (O || (O = new e()), n(p, _, I, A, b, O)) : !1;
  }
  return pi = g, pi;
}
var vi, rd;
function Sp() {
  if (rd) return vi;
  rd = 1;
  var e = my(), r = nr();
  function t(n, a, i, s, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, i, s, t, o);
  }
  return vi = t, vi;
}
var gi, td;
function by() {
  if (td) return gi;
  td = 1;
  var e = qt(), r = Sp(), t = 1, n = 2;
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
        var _ = new e();
        if (u)
          var I = u(g, p, v, i, s, _);
        if (!(I === void 0 ? r(p, g, t | n, u, _) : I))
          return !1;
      }
    }
    return !0;
  }
  return gi = a, gi;
}
var yi, nd;
function Rp() {
  if (nd) return yi;
  nd = 1;
  var e = Ke();
  function r(t) {
    return t === t && !e(t);
  }
  return yi = r, yi;
}
var mi, ad;
function _y() {
  if (ad) return mi;
  ad = 1;
  var e = Rp(), r = vr();
  function t(n) {
    for (var a = r(n), i = a.length; i--; ) {
      var s = a[i], o = n[s];
      a[i] = [s, o, e(o)];
    }
    return a;
  }
  return mi = t, mi;
}
var bi, id;
function xp() {
  if (id) return bi;
  id = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return bi = e, bi;
}
var _i, sd;
function wy() {
  if (sd) return _i;
  sd = 1;
  var e = by(), r = _y(), t = xp();
  function n(a) {
    var i = r(a);
    return i.length == 1 && i[0][2] ? t(i[0][0], i[0][1]) : function(s) {
      return s === a || e(s, a, i);
    };
  }
  return _i = n, _i;
}
var wi, od;
function Nr() {
  if (od) return wi;
  od = 1;
  var e = wr(), r = nr(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return wi = n, wi;
}
var Ii, ud;
function yu() {
  if (ud) return Ii;
  ud = 1;
  var e = Ce(), r = Nr(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(i, s) {
    if (e(i))
      return !1;
    var o = typeof i;
    return o == "number" || o == "symbol" || o == "boolean" || i == null || r(i) ? !0 : n.test(i) || !t.test(i) || s != null && i in Object(s);
  }
  return Ii = a, Ii;
}
var qi, ld;
function Iy() {
  if (ld) return qi;
  ld = 1;
  var e = iu(), r = "Expected a function";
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
  return t.Cache = e, qi = t, qi;
}
var Ci, cd;
function qy() {
  if (cd) return Ci;
  cd = 1;
  var e = Iy(), r = 500;
  function t(n) {
    var a = e(n, function(s) {
      return i.size === r && i.clear(), s;
    }), i = a.cache;
    return a;
  }
  return Ci = t, Ci;
}
var Ei, dd;
function Cy() {
  if (dd) return Ei;
  dd = 1;
  var e = qy(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var i = [];
    return a.charCodeAt(0) === 46 && i.push(""), a.replace(r, function(s, o, u, c) {
      i.push(u ? c.replace(t, "$1") : o || s);
    }), i;
  });
  return Ei = n, Ei;
}
var Si, fd;
function At() {
  if (fd) return Si;
  fd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, i = Array(a); ++n < a; )
      i[n] = t(r[n], n, r);
    return i;
  }
  return Si = e, Si;
}
var Ri, hd;
function Ey() {
  if (hd) return Ri;
  hd = 1;
  var e = Ar(), r = At(), t = Ce(), n = Nr(), a = e ? e.prototype : void 0, i = a ? a.toString : void 0;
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
  return Ri = s, Ri;
}
var xi, pd;
function Tp() {
  if (pd) return xi;
  pd = 1;
  var e = Ey();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return xi = r, xi;
}
var Ti, vd;
function Pt() {
  if (vd) return Ti;
  vd = 1;
  var e = Ce(), r = yu(), t = Cy(), n = Tp();
  function a(i, s) {
    return e(i) ? i : r(i, s) ? [i] : t(n(i));
  }
  return Ti = a, Ti;
}
var ki, gd;
function et() {
  if (gd) return ki;
  gd = 1;
  var e = Nr();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return ki = r, ki;
}
var Ai, yd;
function Ot() {
  if (yd) return Ai;
  yd = 1;
  var e = Pt(), r = et();
  function t(n, a) {
    a = e(a, n);
    for (var i = 0, s = a.length; n != null && i < s; )
      n = n[r(a[i++])];
    return i && i == s ? n : void 0;
  }
  return Ai = t, Ai;
}
var Pi, md;
function Sy() {
  if (md) return Pi;
  md = 1;
  var e = Ot();
  function r(t, n, a) {
    var i = t == null ? void 0 : e(t, n);
    return i === void 0 ? a : i;
  }
  return Pi = r, Pi;
}
var Oi, bd;
function Ry() {
  if (bd) return Oi;
  bd = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Oi = e, Oi;
}
var Ni, _d;
function kp() {
  if (_d) return Ni;
  _d = 1;
  var e = Pt(), r = Xr(), t = Ce(), n = St(), a = ou(), i = et();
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
  return Ni = s, Ni;
}
var Di, wd;
function Ap() {
  if (wd) return Di;
  wd = 1;
  var e = Ry(), r = kp();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Di = t, Di;
}
var Mi, Id;
function xy() {
  if (Id) return Mi;
  Id = 1;
  var e = Sp(), r = Sy(), t = Ap(), n = yu(), a = Rp(), i = xp(), s = et(), o = 1, u = 2;
  function c(l, d) {
    return n(l) && a(d) ? i(s(l), d) : function(h) {
      var v = r(h, l);
      return v === void 0 && v === d ? t(h, l) : e(d, v, o | u);
    };
  }
  return Mi = c, Mi;
}
var Li, qd;
function Pp() {
  if (qd) return Li;
  qd = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Li = e, Li;
}
var ji, Cd;
function Ty() {
  if (Cd) return ji;
  Cd = 1;
  var e = Ot();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return ji = r, ji;
}
var $i, Ed;
function ky() {
  if (Ed) return $i;
  Ed = 1;
  var e = Pp(), r = Ty(), t = yu(), n = et();
  function a(i) {
    return t(i) ? e(n(i)) : r(i);
  }
  return $i = a, $i;
}
var Fi, Sd;
function lr() {
  if (Sd) return Fi;
  Sd = 1;
  var e = wy(), r = xy(), t = Cr(), n = Ce(), a = ky();
  function i(s) {
    return typeof s == "function" ? s : s == null ? t : typeof s == "object" ? n(s) ? r(s[0], s[1]) : e(s) : a(s);
  }
  return Fi = i, Fi;
}
var zi, Rd;
function Op() {
  if (Rd) return zi;
  Rd = 1;
  var e = lp(), r = dy(), t = lr(), n = Ce();
  function a(i, s) {
    var o = n(i) ? e : r;
    return o(i, t(s, 3));
  }
  return zi = a, zi;
}
var Gi, xd;
function Ay() {
  if (xd) return Gi;
  xd = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return Gi = t, Gi;
}
var Bi, Td;
function Np() {
  if (Td) return Bi;
  Td = 1;
  var e = Ay(), r = kp();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Bi = t, Bi;
}
var Ui, kd;
function Py() {
  if (kd) return Ui;
  kd = 1;
  var e = lu(), r = Or(), t = Xr(), n = Ce(), a = ur(), i = Pr(), s = xt(), o = Zr(), u = "[object Map]", c = "[object Set]", l = Object.prototype, d = l.hasOwnProperty;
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
  return Ui = h, Ui;
}
var Ki, Ad;
function Dp() {
  if (Ad) return Ki;
  Ad = 1;
  function e(r) {
    return r === void 0;
  }
  return Ki = e, Ki;
}
var Vi, Pd;
function Mp() {
  if (Pd) return Vi;
  Pd = 1;
  var e = kt(), r = ur();
  function t(n, a) {
    var i = -1, s = r(n) ? Array(n.length) : [];
    return e(n, function(o, u, c) {
      s[++i] = a(o, u, c);
    }), s;
  }
  return Vi = t, Vi;
}
var Hi, Od;
function Lp() {
  if (Od) return Hi;
  Od = 1;
  var e = At(), r = lr(), t = Mp(), n = Ce();
  function a(i, s) {
    var o = n(i) ? e : t;
    return o(i, r(s, 3));
  }
  return Hi = a, Hi;
}
var Wi, Nd;
function Oy() {
  if (Nd) return Wi;
  Nd = 1;
  function e(r, t, n, a) {
    var i = -1, s = r == null ? 0 : r.length;
    for (a && s && (n = r[++i]); ++i < s; )
      n = t(n, r[i], i, r);
    return n;
  }
  return Wi = e, Wi;
}
var Yi, Dd;
function Ny() {
  if (Dd) return Yi;
  Dd = 1;
  function e(r, t, n, a, i) {
    return i(r, function(s, o, u) {
      n = a ? (a = !1, s) : t(n, s, o, u);
    }), n;
  }
  return Yi = e, Yi;
}
var Qi, Md;
function jp() {
  if (Md) return Qi;
  Md = 1;
  var e = Oy(), r = kt(), t = lr(), n = Ny(), a = Ce();
  function i(s, o, u) {
    var c = a(s) ? e : n, l = arguments.length < 3;
    return c(s, t(o, 4), u, l, r);
  }
  return Qi = i, Qi;
}
var Ji, Ld;
function Dy() {
  if (Ld) return Ji;
  Ld = 1;
  var e = wr(), r = Ce(), t = nr(), n = "[object String]";
  function a(i) {
    return typeof i == "string" || !r(i) && t(i) && e(i) == n;
  }
  return Ji = a, Ji;
}
var Xi, jd;
function My() {
  if (jd) return Xi;
  jd = 1;
  var e = Pp(), r = e("length");
  return Xi = r, Xi;
}
var Zi, $d;
function Ly() {
  if ($d) return Zi;
  $d = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, i = "\\ufe0e\\ufe0f", s = "\\u200d", o = RegExp("[" + s + e + a + i + "]");
  function u(c) {
    return o.test(c);
  }
  return Zi = u, Zi;
}
var es, Fd;
function jy() {
  if (Fd) return es;
  Fd = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, i = "\\ufe0e\\ufe0f", s = "[" + e + "]", o = "[" + a + "]", u = "\\ud83c[\\udffb-\\udfff]", c = "(?:" + o + "|" + u + ")", l = "[^" + e + "]", d = "(?:\\ud83c[\\udde6-\\uddff]){2}", h = "[\\ud800-\\udbff][\\udc00-\\udfff]", v = "\\u200d", g = c + "?", p = "[" + i + "]?", _ = "(?:" + v + "(?:" + [l, d, h].join("|") + ")" + p + g + ")*", I = p + g + _, A = "(?:" + [l + o + "?", o, d, h, s].join("|") + ")", b = RegExp(u + "(?=" + u + ")|" + A + I, "g");
  function O(M) {
    for (var m = b.lastIndex = 0; b.test(M); )
      ++m;
    return m;
  }
  return es = O, es;
}
var rs, zd;
function $y() {
  if (zd) return rs;
  zd = 1;
  var e = My(), r = Ly(), t = jy();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return rs = n, rs;
}
var ts, Gd;
function Fy() {
  if (Gd) return ts;
  Gd = 1;
  var e = lu(), r = Or(), t = ur(), n = Dy(), a = $y(), i = "[object Map]", s = "[object Set]";
  function o(u) {
    if (u == null)
      return 0;
    if (t(u))
      return n(u) ? a(u) : u.length;
    var c = r(u);
    return c == i || c == s ? u.size : e(u).length;
  }
  return ts = o, ts;
}
var ns, Bd;
function zy() {
  if (Bd) return ns;
  Bd = 1;
  var e = su(), r = yp(), t = vu(), n = lr(), a = Tt(), i = Ce(), s = Pr(), o = Qr(), u = Ke(), c = Zr();
  function l(d, h, v) {
    var g = i(d), p = g || s(d) || c(d);
    if (h = n(h, 4), v == null) {
      var _ = d && d.constructor;
      p ? v = g ? new _() : [] : u(d) ? v = o(_) ? r(a(d)) : {} : v = {};
    }
    return (p ? e : t)(d, function(I, A, b) {
      return h(v, I, A, b);
    }), v;
  }
  return ns = l, ns;
}
var as, Ud;
function Gy() {
  if (Ud) return as;
  Ud = 1;
  var e = Ar(), r = Xr(), t = Ce(), n = e ? e.isConcatSpreadable : void 0;
  function a(i) {
    return t(i) || r(i) || !!(n && i && i[n]);
  }
  return as = a, as;
}
var is, Kd;
function mu() {
  if (Kd) return is;
  Kd = 1;
  var e = du(), r = Gy();
  function t(n, a, i, s, o) {
    var u = -1, c = n.length;
    for (i || (i = r), o || (o = []); ++u < c; ) {
      var l = n[u];
      a > 0 && i(l) ? a > 1 ? t(l, a - 1, i, s, o) : e(o, l) : s || (o[o.length] = l);
    }
    return o;
  }
  return is = t, is;
}
var ss, Vd;
function By() {
  if (Vd) return ss;
  Vd = 1;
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
  return ss = e, ss;
}
var os, Hd;
function $p() {
  if (Hd) return os;
  Hd = 1;
  var e = By(), r = Math.max;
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
  return os = t, os;
}
var us, Wd;
function Uy() {
  if (Wd) return us;
  Wd = 1;
  var e = hu(), r = ap(), t = Cr(), n = r ? function(a, i) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(i),
      writable: !0
    });
  } : t;
  return us = n, us;
}
var ls, Yd;
function Ky() {
  if (Yd) return ls;
  Yd = 1;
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
  return ls = n, ls;
}
var cs, Qd;
function Fp() {
  if (Qd) return cs;
  Qd = 1;
  var e = Uy(), r = Ky(), t = r(e);
  return cs = t, cs;
}
var ds, Jd;
function Nt() {
  if (Jd) return ds;
  Jd = 1;
  var e = Cr(), r = $p(), t = Fp();
  function n(a, i) {
    return t(r(a, i, e), a + "");
  }
  return ds = n, ds;
}
var fs, Xd;
function zp() {
  if (Xd) return fs;
  Xd = 1;
  function e(r, t, n, a) {
    for (var i = r.length, s = n + (a ? 1 : -1); a ? s-- : ++s < i; )
      if (t(r[s], s, r))
        return s;
    return -1;
  }
  return fs = e, fs;
}
var hs, Zd;
function Vy() {
  if (Zd) return hs;
  Zd = 1;
  function e(r) {
    return r !== r;
  }
  return hs = e, hs;
}
var ps, ef;
function Hy() {
  if (ef) return ps;
  ef = 1;
  function e(r, t, n) {
    for (var a = n - 1, i = r.length; ++a < i; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return ps = e, ps;
}
var vs, rf;
function Wy() {
  if (rf) return vs;
  rf = 1;
  var e = zp(), r = Vy(), t = Hy();
  function n(a, i, s) {
    return i === i ? t(a, i, s) : e(a, r, s);
  }
  return vs = n, vs;
}
var gs, tf;
function Yy() {
  if (tf) return gs;
  tf = 1;
  var e = Wy();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return gs = r, gs;
}
var ys, nf;
function Qy() {
  if (nf) return ys;
  nf = 1;
  function e(r, t, n) {
    for (var a = -1, i = r == null ? 0 : r.length; ++a < i; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return ys = e, ys;
}
var ms, af;
function Jy() {
  if (af) return ms;
  af = 1;
  function e() {
  }
  return ms = e, ms;
}
var bs, sf;
function Xy() {
  if (sf) return bs;
  sf = 1;
  var e = pp(), r = Jy(), t = gu(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(i) {
    return new e(i);
  } : r;
  return bs = a, bs;
}
var _s, of;
function Zy() {
  if (of) return _s;
  of = 1;
  var e = qp(), r = Yy(), t = Qy(), n = Cp(), a = Xy(), i = gu(), s = 200;
  function o(u, c, l) {
    var d = -1, h = r, v = u.length, g = !0, p = [], _ = p;
    if (l)
      g = !1, h = t;
    else if (v >= s) {
      var I = c ? null : a(u);
      if (I)
        return i(I);
      g = !1, h = n, _ = new e();
    } else
      _ = c ? [] : p;
    e:
      for (; ++d < v; ) {
        var A = u[d], b = c ? c(A) : A;
        if (A = l || A !== 0 ? A : 0, g && b === b) {
          for (var O = _.length; O--; )
            if (_[O] === b)
              continue e;
          c && _.push(b), p.push(A);
        } else h(_, b, l) || (_ !== p && _.push(b), p.push(A));
      }
    return p;
  }
  return _s = o, _s;
}
var ws, uf;
function Gp() {
  if (uf) return ws;
  uf = 1;
  var e = ur(), r = nr();
  function t(n) {
    return r(n) && e(n);
  }
  return ws = t, ws;
}
var Is, lf;
function em() {
  if (lf) return Is;
  lf = 1;
  var e = mu(), r = Nt(), t = Zy(), n = Gp(), a = r(function(i) {
    return t(e(i, 1, n, !0));
  });
  return Is = a, Is;
}
var qs, cf;
function rm() {
  if (cf) return qs;
  cf = 1;
  var e = At();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return qs = r, qs;
}
var Cs, df;
function Bp() {
  if (df) return Cs;
  df = 1;
  var e = rm(), r = vr();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Cs = t, Cs;
}
var Es, ff;
function Ve() {
  if (ff) return Es;
  ff = 1;
  var e;
  if (typeof nu == "function")
    try {
      e = {
        clone: uy(),
        constant: hu(),
        each: Ip(),
        filter: Op(),
        has: Np(),
        isArray: Ce(),
        isEmpty: Py(),
        isFunction: Qr(),
        isUndefined: Dp(),
        keys: vr(),
        map: Lp(),
        reduce: jp(),
        size: Fy(),
        transform: zy(),
        union: em(),
        values: Bp()
      };
    } catch {
    }
  return e || (e = window._), Es = e, Es;
}
var Ss, hf;
function bu() {
  if (hf) return Ss;
  hf = 1;
  var e = Ve();
  Ss = a;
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
    e.each(this._nodes, function(p, _) {
      l(_) && d.setNode(_, p);
    }), e.each(this._edgeObjs, function(p) {
      d.hasNode(p.v) && d.hasNode(p.w) && d.setEdge(p, h.edge(p));
    });
    var v = {};
    function g(p) {
      var _ = h.parent(p);
      return _ === void 0 || d.hasNode(_) ? (v[p] = _, _) : _ in v ? v[_] : g(_);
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
    var _ = o(this._isDirected, l, d, h);
    if (e.has(this._edgeLabels, _))
      return g && (this._edgeLabels[_] = v), this;
    if (!e.isUndefined(h) && !this._isMultigraph)
      throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(l), this.setNode(d), this._edgeLabels[_] = g ? v : this._defaultEdgeLabelFn(l, d, h);
    var I = u(this._isDirected, l, d, h);
    return l = I.v, d = I.w, Object.freeze(I), this._edgeObjs[_] = I, i(this._preds[d], l), i(this._sucs[l], d), this._in[d][_] = I, this._out[l][_] = I, this._edgeCount++, this;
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
      var _ = g;
      g = p, p = _;
    }
    return g + n + p + n + (e.isUndefined(v) ? r : v);
  }
  function u(l, d, h, v) {
    var g = "" + d, p = "" + h;
    if (!l && g > p) {
      var _ = g;
      g = p, p = _;
    }
    var I = { v: g, w: p };
    return v && (I.name = v), I;
  }
  function c(l, d) {
    return o(l, d.v, d.w, d.name);
  }
  return Ss;
}
var Rs, pf;
function tm() {
  return pf || (pf = 1, Rs = "2.1.8"), Rs;
}
var xs, vf;
function nm() {
  return vf || (vf = 1, xs = {
    Graph: bu(),
    version: tm()
  }), xs;
}
var Ts, gf;
function am() {
  if (gf) return Ts;
  gf = 1;
  var e = Ve(), r = bu();
  Ts = {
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
  return Ts;
}
var ks, yf;
function im() {
  if (yf) return ks;
  yf = 1;
  var e = Ve();
  ks = r;
  function r(t) {
    var n = {}, a = [], i;
    function s(o) {
      e.has(n, o) || (n[o] = !0, i.push(o), e.each(t.successors(o), s), e.each(t.predecessors(o), s));
    }
    return e.each(t.nodes(), function(o) {
      i = [], s(o), i.length && a.push(i);
    }), a;
  }
  return ks;
}
var As, mf;
function Up() {
  if (mf) return As;
  mf = 1;
  var e = Ve();
  As = r;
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
  }, As;
}
var Ps, bf;
function Kp() {
  if (bf) return Ps;
  bf = 1;
  var e = Ve(), r = Up();
  Ps = n;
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
      var p = g.v !== d ? g.v : g.w, _ = c[p], I = o(g), A = h.distance + I;
      if (I < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + g + " Weight: " + I);
      A < _.distance && (_.distance = A, _.predecessor = d, l.decrease(p, A));
    };
    for (i.nodes().forEach(function(g) {
      var p = g === s ? 0 : Number.POSITIVE_INFINITY;
      c[g] = { distance: p }, l.add(g, p);
    }); l.size() > 0 && (d = l.removeMin(), h = c[d], h.distance !== Number.POSITIVE_INFINITY); )
      u(d).forEach(v);
    return c;
  }
  return Ps;
}
var Os, _f;
function sm() {
  if (_f) return Os;
  _f = 1;
  var e = Kp(), r = Ve();
  Os = t;
  function t(n, a, i) {
    return r.transform(n.nodes(), function(s, o) {
      s[o] = e(n, o, a, i);
    }, {});
  }
  return Os;
}
var Ns, wf;
function Vp() {
  if (wf) return Ns;
  wf = 1;
  var e = Ve();
  Ns = r;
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
  return Ns;
}
var Ds, If;
function om() {
  if (If) return Ds;
  If = 1;
  var e = Ve(), r = Vp();
  Ds = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return Ds;
}
var Ms, qf;
function um() {
  if (qf) return Ms;
  qf = 1;
  var e = Ve();
  Ms = t;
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
          var g = h[c], p = l[v], _ = h[v], I = g.distance + p.distance;
          I < _.distance && (_.distance = I, _.predecessor = p.predecessor);
        });
      });
    }), o;
  }
  return Ms;
}
var Ls, Cf;
function Hp() {
  if (Cf) return Ls;
  Cf = 1;
  var e = Ve();
  Ls = r, r.CycleException = t;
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
  return t.prototype = new Error(), Ls;
}
var js, Ef;
function lm() {
  if (Ef) return js;
  Ef = 1;
  var e = Hp();
  js = r;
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
  return js;
}
var $s, Sf;
function Wp() {
  if (Sf) return $s;
  Sf = 1;
  var e = Ve();
  $s = r;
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
  return $s;
}
var Fs, Rf;
function cm() {
  if (Rf) return Fs;
  Rf = 1;
  var e = Wp();
  Fs = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return Fs;
}
var zs, xf;
function dm() {
  if (xf) return zs;
  xf = 1;
  var e = Wp();
  zs = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return zs;
}
var Gs, Tf;
function fm() {
  if (Tf) return Gs;
  Tf = 1;
  var e = Ve(), r = bu(), t = Up();
  Gs = n;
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
  return Gs;
}
var Bs, kf;
function hm() {
  return kf || (kf = 1, Bs = {
    components: im(),
    dijkstra: Kp(),
    dijkstraAll: sm(),
    findCycles: om(),
    floydWarshall: um(),
    isAcyclic: lm(),
    postorder: cm(),
    preorder: dm(),
    prim: fm(),
    tarjan: Vp(),
    topsort: Hp()
  }), Bs;
}
var Us, Af;
function pm() {
  if (Af) return Us;
  Af = 1;
  var e = nm();
  return Us = {
    Graph: e.Graph,
    json: am(),
    alg: hm(),
    version: e.version
  }, Us;
}
var vt;
if (typeof nu == "function")
  try {
    vt = pm();
  } catch {
  }
vt || (vt = window.graphlib);
var Je = vt, Ks, Pf;
function vm() {
  if (Pf) return Ks;
  Pf = 1;
  var e = bp(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return Ks = n, Ks;
}
var Vs, Of;
function Dt() {
  if (Of) return Vs;
  Of = 1;
  var e = kr(), r = ur(), t = St(), n = Ke();
  function a(i, s, o) {
    if (!n(o))
      return !1;
    var u = typeof s;
    return (u == "number" ? r(o) && t(s, o.length) : u == "string" && s in o) ? e(o[s], i) : !1;
  }
  return Vs = a, Vs;
}
var Hs, Nf;
function gm() {
  if (Nf) return Hs;
  Nf = 1;
  var e = Nt(), r = kr(), t = Dt(), n = qr(), a = Object.prototype, i = a.hasOwnProperty, s = e(function(o, u) {
    o = Object(o);
    var c = -1, l = u.length, d = l > 2 ? u[2] : void 0;
    for (d && t(u[0], u[1], d) && (l = 1); ++c < l; )
      for (var h = u[c], v = n(h), g = -1, p = v.length; ++g < p; ) {
        var _ = v[g], I = o[_];
        (I === void 0 || r(I, a[_]) && !i.call(o, _)) && (o[_] = h[_]);
      }
    return o;
  });
  return Hs = s, Hs;
}
var Ws, Df;
function ym() {
  if (Df) return Ws;
  Df = 1;
  var e = lr(), r = ur(), t = vr();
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
  return Ws = n, Ws;
}
var Ys, Mf;
function mm() {
  if (Mf) return Ys;
  Mf = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return Ys = r, Ys;
}
var Qs, Lf;
function bm() {
  if (Lf) return Qs;
  Lf = 1;
  var e = mm(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return Qs = t, Qs;
}
var Js, jf;
function _m() {
  if (jf) return Js;
  jf = 1;
  var e = bm(), r = Ke(), t = Nr(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, i = /^0b[01]+$/i, s = /^0o[0-7]+$/i, o = parseInt;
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
  return Js = u, Js;
}
var Xs, $f;
function Yp() {
  if ($f) return Xs;
  $f = 1;
  var e = _m(), r = 1 / 0, t = 17976931348623157e292;
  function n(a) {
    if (!a)
      return a === 0 ? a : 0;
    if (a = e(a), a === r || a === -r) {
      var i = a < 0 ? -1 : 1;
      return i * t;
    }
    return a === a ? a : 0;
  }
  return Xs = n, Xs;
}
var Zs, Ff;
function wm() {
  if (Ff) return Zs;
  Ff = 1;
  var e = Yp();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return Zs = r, Zs;
}
var eo, zf;
function Im() {
  if (zf) return eo;
  zf = 1;
  var e = zp(), r = lr(), t = wm(), n = Math.max;
  function a(i, s, o) {
    var u = i == null ? 0 : i.length;
    if (!u)
      return -1;
    var c = o == null ? 0 : t(o);
    return c < 0 && (c = n(u + c, 0)), e(i, r(s, 3), c);
  }
  return eo = a, eo;
}
var ro, Gf;
function qm() {
  if (Gf) return ro;
  Gf = 1;
  var e = ym(), r = Im(), t = e(r);
  return ro = t, ro;
}
var to, Bf;
function Qp() {
  if (Bf) return to;
  Bf = 1;
  var e = mu();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return to = r, to;
}
var no, Uf;
function Cm() {
  if (Uf) return no;
  Uf = 1;
  var e = pu(), r = _p(), t = qr();
  function n(a, i) {
    return a == null ? a : e(a, r(i), t);
  }
  return no = n, no;
}
var ao, Kf;
function Em() {
  if (Kf) return ao;
  Kf = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return ao = e, ao;
}
var io, Vf;
function Sm() {
  if (Vf) return io;
  Vf = 1;
  var e = Ct(), r = vu(), t = lr();
  function n(a, i) {
    var s = {};
    return i = t(i, 3), r(a, function(o, u, c) {
      e(s, u, i(o, u, c));
    }), s;
  }
  return io = n, io;
}
var so, Hf;
function _u() {
  if (Hf) return so;
  Hf = 1;
  var e = Nr();
  function r(t, n, a) {
    for (var i = -1, s = t.length; ++i < s; ) {
      var o = t[i], u = n(o);
      if (u != null && (c === void 0 ? u === u && !e(u) : a(u, c)))
        var c = u, l = o;
    }
    return l;
  }
  return so = r, so;
}
var oo, Wf;
function Rm() {
  if (Wf) return oo;
  Wf = 1;
  function e(r, t) {
    return r > t;
  }
  return oo = e, oo;
}
var uo, Yf;
function xm() {
  if (Yf) return uo;
  Yf = 1;
  var e = _u(), r = Rm(), t = Cr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return uo = n, uo;
}
var lo, Qf;
function Jp() {
  if (Qf) return lo;
  Qf = 1;
  var e = Ct(), r = kr();
  function t(n, a, i) {
    (i !== void 0 && !r(n[a], i) || i === void 0 && !(a in n)) && e(n, a, i);
  }
  return lo = t, lo;
}
var co, Jf;
function Tm() {
  if (Jf) return co;
  Jf = 1;
  var e = wr(), r = Tt(), t = nr(), n = "[object Object]", a = Function.prototype, i = Object.prototype, s = a.toString, o = i.hasOwnProperty, u = s.call(Object);
  function c(l) {
    if (!t(l) || e(l) != n)
      return !1;
    var d = r(l);
    if (d === null)
      return !0;
    var h = o.call(d, "constructor") && d.constructor;
    return typeof h == "function" && h instanceof h && s.call(h) == u;
  }
  return co = c, co;
}
var fo, Xf;
function Xp() {
  if (Xf) return fo;
  Xf = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return fo = e, fo;
}
var ho, Zf;
function km() {
  if (Zf) return ho;
  Zf = 1;
  var e = Jr(), r = qr();
  function t(n) {
    return e(n, r(n));
  }
  return ho = t, ho;
}
var po, eh;
function Am() {
  if (eh) return po;
  eh = 1;
  var e = Jp(), r = op(), t = gp(), n = up(), a = mp(), i = Xr(), s = Ce(), o = Gp(), u = Pr(), c = Qr(), l = Ke(), d = Tm(), h = Zr(), v = Xp(), g = km();
  function p(_, I, A, b, O, M, m) {
    var R = v(_, A), L = v(I, A), G = m.get(L);
    if (G) {
      e(_, A, G);
      return;
    }
    var B = M ? M(R, L, A + "", _, I, m) : void 0, T = B === void 0;
    if (T) {
      var z = s(L), H = !z && u(L), ue = !z && !H && h(L);
      B = L, z || H || ue ? s(R) ? B = R : o(R) ? B = n(R) : H ? (T = !1, B = r(L, !0)) : ue ? (T = !1, B = t(L, !0)) : B = [] : d(L) || i(L) ? (B = R, i(R) ? B = g(R) : (!l(R) || c(R)) && (B = a(L))) : T = !1;
    }
    T && (m.set(L, B), O(B, L, b, M, m), m.delete(L)), e(_, A, B);
  }
  return po = p, po;
}
var vo, rh;
function Pm() {
  if (rh) return vo;
  rh = 1;
  var e = qt(), r = Jp(), t = pu(), n = Am(), a = Ke(), i = qr(), s = Xp();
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
  return vo = o, vo;
}
var go, th;
function Om() {
  if (th) return go;
  th = 1;
  var e = Nt(), r = Dt();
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
  return go = t, go;
}
var yo, nh;
function Nm() {
  if (nh) return yo;
  nh = 1;
  var e = Pm(), r = Om(), t = r(function(n, a, i) {
    e(n, a, i);
  });
  return yo = t, yo;
}
var mo, ah;
function Zp() {
  if (ah) return mo;
  ah = 1;
  function e(r, t) {
    return r < t;
  }
  return mo = e, mo;
}
var bo, ih;
function Dm() {
  if (ih) return bo;
  ih = 1;
  var e = _u(), r = Zp(), t = Cr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return bo = n, bo;
}
var _o, sh;
function Mm() {
  if (sh) return _o;
  sh = 1;
  var e = _u(), r = lr(), t = Zp();
  function n(a, i) {
    return a && a.length ? e(a, r(i, 2), t) : void 0;
  }
  return _o = n, _o;
}
var wo, oh;
function Lm() {
  if (oh) return wo;
  oh = 1;
  var e = Qe(), r = function() {
    return e.Date.now();
  };
  return wo = r, wo;
}
var Io, uh;
function jm() {
  if (uh) return Io;
  uh = 1;
  var e = Et(), r = Pt(), t = St(), n = Ke(), a = et();
  function i(s, o, u, c) {
    if (!n(s))
      return s;
    o = r(o, s);
    for (var l = -1, d = o.length, h = d - 1, v = s; v != null && ++l < d; ) {
      var g = a(o[l]), p = u;
      if (g === "__proto__" || g === "constructor" || g === "prototype")
        return s;
      if (l != h) {
        var _ = v[g];
        p = c ? c(_, g, v) : void 0, p === void 0 && (p = n(_) ? _ : t(o[l + 1]) ? [] : {});
      }
      e(v, g, p), v = v[g];
    }
    return s;
  }
  return Io = i, Io;
}
var qo, lh;
function $m() {
  if (lh) return qo;
  lh = 1;
  var e = Ot(), r = jm(), t = Pt();
  function n(a, i, s) {
    for (var o = -1, u = i.length, c = {}; ++o < u; ) {
      var l = i[o], d = e(a, l);
      s(d, l) && r(c, t(l, a), d);
    }
    return c;
  }
  return qo = n, qo;
}
var Co, ch;
function Fm() {
  if (ch) return Co;
  ch = 1;
  var e = $m(), r = Ap();
  function t(n, a) {
    return e(n, a, function(i, s) {
      return r(n, s);
    });
  }
  return Co = t, Co;
}
var Eo, dh;
function zm() {
  if (dh) return Eo;
  dh = 1;
  var e = Qp(), r = $p(), t = Fp();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return Eo = n, Eo;
}
var So, fh;
function Gm() {
  if (fh) return So;
  fh = 1;
  var e = Fm(), r = zm(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return So = t, So;
}
var Ro, hh;
function Bm() {
  if (hh) return Ro;
  hh = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, i, s) {
    for (var o = -1, u = r(e((a - n) / (i || 1)), 0), c = Array(u); u--; )
      c[s ? u : ++o] = n, n += i;
    return c;
  }
  return Ro = t, Ro;
}
var xo, ph;
function Um() {
  if (ph) return xo;
  ph = 1;
  var e = Bm(), r = Dt(), t = Yp();
  function n(a) {
    return function(i, s, o) {
      return o && typeof o != "number" && r(i, s, o) && (s = o = void 0), i = t(i), s === void 0 ? (s = i, i = 0) : s = t(s), o = o === void 0 ? i < s ? 1 : -1 : t(o), e(i, s, o, a);
    };
  }
  return xo = n, xo;
}
var To, vh;
function Km() {
  if (vh) return To;
  vh = 1;
  var e = Um(), r = e();
  return To = r, To;
}
var ko, gh;
function Vm() {
  if (gh) return ko;
  gh = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return ko = e, ko;
}
var Ao, yh;
function Hm() {
  if (yh) return Ao;
  yh = 1;
  var e = Nr();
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
  return Ao = r, Ao;
}
var Po, mh;
function Wm() {
  if (mh) return Po;
  mh = 1;
  var e = Hm();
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
  return Po = r, Po;
}
var Oo, bh;
function Ym() {
  if (bh) return Oo;
  bh = 1;
  var e = At(), r = Ot(), t = lr(), n = Mp(), a = Vm(), i = Rt(), s = Wm(), o = Cr(), u = Ce();
  function c(l, d, h) {
    d.length ? d = e(d, function(p) {
      return u(p) ? function(_) {
        return r(_, p.length === 1 ? p[0] : p);
      } : p;
    }) : d = [o];
    var v = -1;
    d = e(d, i(t));
    var g = n(l, function(p, _, I) {
      var A = e(d, function(b) {
        return b(p);
      });
      return { criteria: A, index: ++v, value: p };
    });
    return a(g, function(p, _) {
      return s(p, _, h);
    });
  }
  return Oo = c, Oo;
}
var No, _h;
function Qm() {
  if (_h) return No;
  _h = 1;
  var e = mu(), r = Ym(), t = Nt(), n = Dt(), a = t(function(i, s) {
    if (i == null)
      return [];
    var o = s.length;
    return o > 1 && n(i, s[0], s[1]) ? s = [] : o > 2 && n(s[0], s[1], s[2]) && (s = [s[0]]), r(i, e(s, 1), []);
  });
  return No = a, No;
}
var Do, wh;
function Jm() {
  if (wh) return Do;
  wh = 1;
  var e = Tp(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return Do = t, Do;
}
var Mo, Ih;
function Xm() {
  if (Ih) return Mo;
  Ih = 1;
  function e(r, t, n) {
    for (var a = -1, i = r.length, s = t.length, o = {}; ++a < i; ) {
      var u = a < s ? t[a] : void 0;
      n(o, r[a], u);
    }
    return o;
  }
  return Mo = e, Mo;
}
var Lo, qh;
function Zm() {
  if (qh) return Lo;
  qh = 1;
  var e = Et(), r = Xm();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return Lo = t, Lo;
}
var gt;
if (typeof nu == "function")
  try {
    gt = {
      cloneDeep: vm(),
      constant: hu(),
      defaults: gm(),
      each: Ip(),
      filter: Op(),
      find: qm(),
      flatten: Qp(),
      forEach: wp(),
      forIn: Cm(),
      has: Np(),
      isUndefined: Dp(),
      last: Em(),
      map: Lp(),
      mapValues: Sm(),
      max: xm(),
      merge: Nm(),
      min: Dm(),
      minBy: Mm(),
      now: Lm(),
      pick: Gm(),
      range: Km(),
      reduce: jp(),
      sortBy: Qm(),
      uniqueId: Jm(),
      values: Bp(),
      zipObject: Zm()
    };
  } catch {
  }
gt || (gt = window._);
var be = gt, eb = Mt;
function Mt() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
Mt.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return ev(r), r;
};
Mt.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && ev(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Mt.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, rb)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function ev(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function rb(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var ir = be, tb = Je.Graph, nb = eb, ab = sb, ib = ir.constant(1);
function sb(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = ub(e, r || ib), n = ob(t.graph, t.buckets, t.zeroIdx);
  return ir.flatten(ir.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function ob(e, r, t) {
  for (var n = [], a = r[r.length - 1], i = r[0], s; e.nodeCount(); ) {
    for (; s = i.dequeue(); )
      jo(e, r, t, s);
    for (; s = a.dequeue(); )
      jo(e, r, t, s);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (s = r[o].dequeue(), s) {
          n = n.concat(jo(e, r, t, s, !0));
          break;
        }
    }
  }
  return n;
}
function jo(e, r, t, n, a) {
  var i = a ? [] : void 0;
  return ir.forEach(e.inEdges(n.v), function(s) {
    var o = e.edge(s), u = e.node(s.v);
    a && i.push({ v: s.v, w: s.w }), u.out -= o, Xo(r, t, u);
  }), ir.forEach(e.outEdges(n.v), function(s) {
    var o = e.edge(s), u = s.w, c = e.node(u);
    c.in -= o, Xo(r, t, c);
  }), e.removeNode(n.v), i;
}
function ub(e, r) {
  var t = new tb(), n = 0, a = 0;
  ir.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), ir.forEach(e.edges(), function(o) {
    var u = t.edge(o.v, o.w) || 0, c = r(o), l = u + c;
    t.setEdge(o.v, o.w, l), a = Math.max(a, t.node(o.v).out += c), n = Math.max(n, t.node(o.w).in += c);
  });
  var i = ir.range(a + n + 3).map(function() {
    return new nb();
  }), s = n + 1;
  return ir.forEach(t.nodes(), function(o) {
    Xo(i, s, t.node(o));
  }), { graph: t, buckets: i, zeroIdx: s };
}
function Xo(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var br = be, lb = ab, cb = {
  run: db,
  undo: hb
};
function db(e) {
  var r = e.graph().acyclicer === "greedy" ? lb(e, t(e)) : fb(e);
  br.forEach(r, function(n) {
    var a = e.edge(n);
    e.removeEdge(n), a.forwardName = n.name, a.reversed = !0, e.setEdge(n.w, n.v, a, br.uniqueId("rev"));
  });
  function t(n) {
    return function(a) {
      return n.edge(a).weight;
    };
  }
}
function fb(e) {
  var r = [], t = {}, n = {};
  function a(i) {
    br.has(n, i) || (n[i] = !0, t[i] = !0, br.forEach(e.outEdges(i), function(s) {
      br.has(t, s.w) ? r.push(s) : a(s.w);
    }), delete t[i]);
  }
  return br.forEach(e.nodes(), a), r;
}
function hb(e) {
  br.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var fe = be, rv = Je.Graph, je = {
  addDummyNode: tv,
  simplify: pb,
  asNonCompoundGraph: vb,
  successorWeights: gb,
  predecessorWeights: yb,
  intersectRect: mb,
  buildLayerMatrix: bb,
  normalizeRanks: _b,
  removeEmptyRanks: wb,
  addBorderNode: Ib,
  maxRank: nv,
  partition: qb,
  time: Cb,
  notime: Eb
};
function tv(e, r, t, n) {
  var a;
  do
    a = fe.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function pb(e) {
  var r = new rv().setGraph(e.graph());
  return fe.forEach(e.nodes(), function(t) {
    r.setNode(t, e.node(t));
  }), fe.forEach(e.edges(), function(t) {
    var n = r.edge(t.v, t.w) || { weight: 0, minlen: 1 }, a = e.edge(t);
    r.setEdge(t.v, t.w, {
      weight: n.weight + a.weight,
      minlen: Math.max(n.minlen, a.minlen)
    });
  }), r;
}
function vb(e) {
  var r = new rv({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return fe.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), fe.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function gb(e) {
  var r = fe.map(e.nodes(), function(t) {
    var n = {};
    return fe.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return fe.zipObject(e.nodes(), r);
}
function yb(e) {
  var r = fe.map(e.nodes(), function(t) {
    var n = {};
    return fe.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return fe.zipObject(e.nodes(), r);
}
function mb(e, r) {
  var t = e.x, n = e.y, a = r.x - t, i = r.y - n, s = e.width / 2, o = e.height / 2;
  if (!a && !i)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var u, c;
  return Math.abs(i) * s > Math.abs(a) * o ? (i < 0 && (o = -o), u = o * a / i, c = o) : (a < 0 && (s = -s), u = s, c = s * i / a), { x: t + u, y: n + c };
}
function bb(e) {
  var r = fe.map(fe.range(nv(e) + 1), function() {
    return [];
  });
  return fe.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    fe.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function _b(e) {
  var r = fe.min(fe.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  fe.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    fe.has(n, "rank") && (n.rank -= r);
  });
}
function wb(e) {
  var r = fe.min(fe.map(e.nodes(), function(i) {
    return e.node(i).rank;
  })), t = [];
  fe.forEach(e.nodes(), function(i) {
    var s = e.node(i).rank - r;
    t[s] || (t[s] = []), t[s].push(i);
  });
  var n = 0, a = e.graph().nodeRankFactor;
  fe.forEach(t, function(i, s) {
    fe.isUndefined(i) && s % a !== 0 ? --n : n && fe.forEach(i, function(o) {
      e.node(o).rank += n;
    });
  });
}
function Ib(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), tv(e, "border", a, r);
}
function nv(e) {
  return fe.max(fe.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!fe.isUndefined(t))
      return t;
  }));
}
function qb(e, r) {
  var t = { lhs: [], rhs: [] };
  return fe.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function Cb(e, r) {
  var t = fe.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (fe.now() - t) + "ms");
  }
}
function Eb(e, r) {
  return r();
}
var av = be, Sb = je, Rb = {
  run: xb,
  undo: kb
};
function xb(e) {
  e.graph().dummyChains = [], av.forEach(e.edges(), function(r) {
    Tb(e, r);
  });
}
function Tb(e, r) {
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
      }, c = Sb.addDummyNode(e, "edge", l, "_d"), n === u && (l.width = o.width, l.height = o.height, l.dummy = "edge-label", l.labelpos = o.labelpos), e.setEdge(t, c, { weight: o.weight }, s), d === 0 && e.graph().dummyChains.push(c), t = c;
    e.setEdge(t, a, { weight: o.weight }, s);
  }
}
function kb(e) {
  av.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var ot = be, Lt = {
  longestPath: Ab,
  slack: Pb
};
function Ab(e) {
  var r = {};
  function t(n) {
    var a = e.node(n);
    if (ot.has(r, n))
      return a.rank;
    r[n] = !0;
    var i = ot.min(ot.map(e.outEdges(n), function(s) {
      return t(s.w) - e.edge(s).minlen;
    }));
    return (i === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    i === void 0 || // return value of _.map([]) for Lodash 4
    i === null) && (i = 0), a.rank = i;
  }
  ot.forEach(e.sources(), t);
}
function Pb(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var yt = be, Ob = Je.Graph, mt = Lt.slack, iv = Nb;
function Nb(e) {
  var r = new Ob({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, i; Db(r, e) < n; )
    a = Mb(r, e), i = r.hasNode(a.v) ? mt(e, a) : -mt(e, a), Lb(r, e, i);
  return r;
}
function Db(e, r) {
  function t(n) {
    yt.forEach(r.nodeEdges(n), function(a) {
      var i = a.v, s = n === i ? a.w : i;
      !e.hasNode(s) && !mt(r, a) && (e.setNode(s, {}), e.setEdge(n, s, {}), t(s));
    });
  }
  return yt.forEach(e.nodes(), t), e.nodeCount();
}
function Mb(e, r) {
  return yt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return mt(r, t);
  });
}
function Lb(e, r, t) {
  yt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var or = be, jb = iv, $b = Lt.slack, Fb = Lt.longestPath, zb = Je.alg.preorder, Gb = Je.alg.postorder, Bb = je.simplify, Ub = Er;
Er.initLowLimValues = Iu;
Er.initCutValues = wu;
Er.calcCutValue = sv;
Er.leaveEdge = uv;
Er.enterEdge = lv;
Er.exchangeEdges = cv;
function Er(e) {
  e = Bb(e), Fb(e);
  var r = jb(e);
  Iu(r), wu(r, e);
  for (var t, n; t = uv(r); )
    n = lv(r, e, t), cv(r, e, t, n);
}
function wu(e, r) {
  var t = Gb(e, e.nodes());
  t = t.slice(0, t.length - 1), or.forEach(t, function(n) {
    Kb(e, r, n);
  });
}
function Kb(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = sv(e, r, t);
}
function sv(e, r, t) {
  var n = e.node(t), a = n.parent, i = !0, s = r.edge(t, a), o = 0;
  return s || (i = !1, s = r.edge(a, t)), o = s.weight, or.forEach(r.nodeEdges(t), function(u) {
    var c = u.v === t, l = c ? u.w : u.v;
    if (l !== a) {
      var d = c === i, h = r.edge(u).weight;
      if (o += d ? h : -h, Hb(e, t, l)) {
        var v = e.edge(t, l).cutvalue;
        o += d ? -v : v;
      }
    }
  }), o;
}
function Iu(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), ov(e, {}, 1, r);
}
function ov(e, r, t, n, a) {
  var i = t, s = e.node(n);
  return r[n] = !0, or.forEach(e.neighbors(n), function(o) {
    or.has(r, o) || (t = ov(e, r, t, o, n));
  }), s.low = i, s.lim = t++, a ? s.parent = a : delete s.parent, t;
}
function uv(e) {
  return or.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function lv(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var i = e.node(n), s = e.node(a), o = i, u = !1;
  i.lim > s.lim && (o = s, u = !0);
  var c = or.filter(r.edges(), function(l) {
    return u === Ch(e, e.node(l.v), o) && u !== Ch(e, e.node(l.w), o);
  });
  return or.minBy(c, function(l) {
    return $b(r, l);
  });
}
function cv(e, r, t, n) {
  var a = t.v, i = t.w;
  e.removeEdge(a, i), e.setEdge(n.v, n.w, {}), Iu(e), wu(e, r), Vb(e, r);
}
function Vb(e, r) {
  var t = or.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = zb(e, t);
  n = n.slice(1), or.forEach(n, function(a) {
    var i = e.node(a).parent, s = r.edge(a, i), o = !1;
    s || (s = r.edge(i, a), o = !0), r.node(a).rank = r.node(i).rank + (o ? s.minlen : -s.minlen);
  });
}
function Hb(e, r, t) {
  return e.hasEdge(r, t);
}
function Ch(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var Wb = Lt, dv = Wb.longestPath, Yb = iv, Qb = Ub, Jb = Xb;
function Xb(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      Eh(e);
      break;
    case "tight-tree":
      e_(e);
      break;
    case "longest-path":
      Zb(e);
      break;
    default:
      Eh(e);
  }
}
var Zb = dv;
function e_(e) {
  dv(e), Yb(e);
}
function Eh(e) {
  Qb(e);
}
var Zo = be, r_ = t_;
function t_(e) {
  var r = a_(e);
  Zo.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, i = n_(e, r, a.v, a.w), s = i.path, o = i.lca, u = 0, c = s[u], l = !0; t !== a.w; ) {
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
function n_(e, r, t, n) {
  var a = [], i = [], s = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), u, c;
  u = t;
  do
    u = e.parent(u), a.push(u);
  while (u && (r[u].low > s || o > r[u].lim));
  for (c = u, u = n; (u = e.parent(u)) !== c; )
    i.push(u);
  return { path: a.concat(i.reverse()), lca: c };
}
function a_(e) {
  var r = {}, t = 0;
  function n(a) {
    var i = t;
    Zo.forEach(e.children(a), n), r[a] = { low: i, lim: t++ };
  }
  return Zo.forEach(e.children(), n), r;
}
var sr = be, eu = je, i_ = {
  run: s_,
  cleanup: l_
};
function s_(e) {
  var r = eu.addDummyNode(e, "root", {}, "_root"), t = o_(e), n = sr.max(sr.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, sr.forEach(e.edges(), function(s) {
    e.edge(s).minlen *= a;
  });
  var i = u_(e) + 1;
  sr.forEach(e.children(), function(s) {
    fv(e, r, a, i, n, t, s);
  }), e.graph().nodeRankFactor = a;
}
function fv(e, r, t, n, a, i, s) {
  var o = e.children(s);
  if (!o.length) {
    s !== r && e.setEdge(r, s, { weight: 0, minlen: t });
    return;
  }
  var u = eu.addBorderNode(e, "_bt"), c = eu.addBorderNode(e, "_bb"), l = e.node(s);
  e.setParent(u, s), l.borderTop = u, e.setParent(c, s), l.borderBottom = c, sr.forEach(o, function(d) {
    fv(e, r, t, n, a, i, d);
    var h = e.node(d), v = h.borderTop ? h.borderTop : d, g = h.borderBottom ? h.borderBottom : d, p = h.borderTop ? n : 2 * n, _ = v !== g ? 1 : a - i[s] + 1;
    e.setEdge(u, v, {
      weight: p,
      minlen: _,
      nestingEdge: !0
    }), e.setEdge(g, c, {
      weight: p,
      minlen: _,
      nestingEdge: !0
    });
  }), e.parent(s) || e.setEdge(r, u, { weight: 0, minlen: a + i[s] });
}
function o_(e) {
  var r = {};
  function t(n, a) {
    var i = e.children(n);
    i && i.length && sr.forEach(i, function(s) {
      t(s, a + 1);
    }), r[n] = a;
  }
  return sr.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function u_(e) {
  return sr.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function l_(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, sr.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var $o = be, c_ = je, d_ = f_;
function f_(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && $o.forEach(n, r), $o.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var i = a.minRank, s = a.maxRank + 1; i < s; ++i)
        Sh(e, "borderLeft", "_bl", t, a, i), Sh(e, "borderRight", "_br", t, a, i);
    }
  }
  $o.forEach(e.children(), r);
}
function Sh(e, r, t, n, a, i) {
  var s = { width: 0, height: 0, rank: i, borderType: r }, o = a[r][i - 1], u = c_.addDummyNode(e, "border", s, t);
  a[r][i] = u, e.setParent(u, n), o && e.setEdge(o, u, { weight: 1 });
}
var tr = be, h_ = {
  adjust: p_,
  undo: v_
};
function p_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && hv(e);
}
function v_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && g_(e), (r === "lr" || r === "rl") && (y_(e), hv(e));
}
function hv(e) {
  tr.forEach(e.nodes(), function(r) {
    Rh(e.node(r));
  }), tr.forEach(e.edges(), function(r) {
    Rh(e.edge(r));
  });
}
function Rh(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function g_(e) {
  tr.forEach(e.nodes(), function(r) {
    Fo(e.node(r));
  }), tr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    tr.forEach(t.points, Fo), tr.has(t, "y") && Fo(t);
  });
}
function Fo(e) {
  e.y = -e.y;
}
function y_(e) {
  tr.forEach(e.nodes(), function(r) {
    zo(e.node(r));
  }), tr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    tr.forEach(t.points, zo), tr.has(t, "x") && zo(t);
  });
}
function zo(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var ar = be, m_ = b_;
function b_(e) {
  var r = {}, t = ar.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = ar.max(ar.map(t, function(o) {
    return e.node(o).rank;
  })), a = ar.map(ar.range(n + 1), function() {
    return [];
  });
  function i(o) {
    if (!ar.has(r, o)) {
      r[o] = !0;
      var u = e.node(o);
      a[u.rank].push(o), ar.forEach(e.successors(o), i);
    }
  }
  var s = ar.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return ar.forEach(s, i), a;
}
var cr = be, __ = w_;
function w_(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += I_(e, r[n - 1], r[n]);
  return t;
}
function I_(e, r, t) {
  for (var n = cr.zipObject(
    t,
    cr.map(t, function(c, l) {
      return l;
    })
  ), a = cr.flatten(cr.map(r, function(c) {
    return cr.sortBy(cr.map(e.outEdges(c), function(l) {
      return { pos: n[l.w], weight: e.edge(l).weight };
    }), "pos");
  }), !0), i = 1; i < t.length; ) i <<= 1;
  var s = 2 * i - 1;
  i -= 1;
  var o = cr.map(new Array(s), function() {
    return 0;
  }), u = 0;
  return cr.forEach(a.forEach(function(c) {
    var l = c.pos + i;
    o[l] += c.weight;
    for (var d = 0; l > 0; )
      l % 2 && (d += o[l + 1]), l = l - 1 >> 1, o[l] += c.weight;
    u += c.weight * d;
  })), u;
}
var xh = be, q_ = C_;
function C_(e, r) {
  return xh.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = xh.reduce(n, function(i, s) {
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
var ze = be, E_ = S_;
function S_(e, r) {
  var t = {};
  ze.forEach(e, function(a, i) {
    var s = t[a.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [a.v],
      i
    };
    ze.isUndefined(a.barycenter) || (s.barycenter = a.barycenter, s.weight = a.weight);
  }), ze.forEach(r.edges(), function(a) {
    var i = t[a.v], s = t[a.w];
    !ze.isUndefined(i) && !ze.isUndefined(s) && (s.indegree++, i.out.push(t[a.w]));
  });
  var n = ze.filter(t, function(a) {
    return !a.indegree;
  });
  return R_(n);
}
function R_(e) {
  var r = [];
  function t(i) {
    return function(s) {
      s.merged || (ze.isUndefined(s.barycenter) || ze.isUndefined(i.barycenter) || s.barycenter >= i.barycenter) && x_(i, s);
    };
  }
  function n(i) {
    return function(s) {
      s.in.push(i), --s.indegree === 0 && e.push(s);
    };
  }
  for (; e.length; ) {
    var a = e.pop();
    r.push(a), ze.forEach(a.in.reverse(), t(a)), ze.forEach(a.out, n(a));
  }
  return ze.map(
    ze.filter(r, function(i) {
      return !i.merged;
    }),
    function(i) {
      return ze.pick(i, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function x_(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var Ur = be, T_ = je, k_ = A_;
function A_(e, r) {
  var t = T_.partition(e, function(l) {
    return Ur.has(l, "barycenter");
  }), n = t.lhs, a = Ur.sortBy(t.rhs, function(l) {
    return -l.i;
  }), i = [], s = 0, o = 0, u = 0;
  n.sort(P_(!!r)), u = Th(i, a, u), Ur.forEach(n, function(l) {
    u += l.vs.length, i.push(l.vs), s += l.barycenter * l.weight, o += l.weight, u = Th(i, a, u);
  });
  var c = { vs: Ur.flatten(i, !0) };
  return o && (c.barycenter = s / o, c.weight = o), c;
}
function Th(e, r, t) {
  for (var n; r.length && (n = Ur.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function P_(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var dr = be, O_ = q_, N_ = E_, D_ = k_, M_ = pv;
function pv(e, r, t, n) {
  var a = e.children(r), i = e.node(r), s = i ? i.borderLeft : void 0, o = i ? i.borderRight : void 0, u = {};
  s && (a = dr.filter(a, function(g) {
    return g !== s && g !== o;
  }));
  var c = O_(e, a);
  dr.forEach(c, function(g) {
    if (e.children(g.v).length) {
      var p = pv(e, g.v, t, n);
      u[g.v] = p, dr.has(p, "barycenter") && j_(g, p);
    }
  });
  var l = N_(c, t);
  L_(l, u);
  var d = D_(l, n);
  if (s && (d.vs = dr.flatten([s, d.vs, o], !0), e.predecessors(s).length)) {
    var h = e.node(e.predecessors(s)[0]), v = e.node(e.predecessors(o)[0]);
    dr.has(d, "barycenter") || (d.barycenter = 0, d.weight = 0), d.barycenter = (d.barycenter * d.weight + h.order + v.order) / (d.weight + 2), d.weight += 2;
  }
  return d;
}
function L_(e, r) {
  dr.forEach(e, function(t) {
    t.vs = dr.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function j_(e, r) {
  dr.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var Kr = be, $_ = Je.Graph, F_ = z_;
function z_(e, r, t) {
  var n = G_(e), a = new $_({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(i) {
    return e.node(i);
  });
  return Kr.forEach(e.nodes(), function(i) {
    var s = e.node(i), o = e.parent(i);
    (s.rank === r || s.minRank <= r && r <= s.maxRank) && (a.setNode(i), a.setParent(i, o || n), Kr.forEach(e[t](i), function(u) {
      var c = u.v === i ? u.w : u.v, l = a.edge(c, i), d = Kr.isUndefined(l) ? 0 : l.weight;
      a.setEdge(c, i, { weight: e.edge(u).weight + d });
    }), Kr.has(s, "minRank") && a.setNode(i, {
      borderLeft: s.borderLeft[r],
      borderRight: s.borderRight[r]
    }));
  }), a;
}
function G_(e) {
  for (var r; e.hasNode(r = Kr.uniqueId("_root")); ) ;
  return r;
}
var B_ = be, U_ = K_;
function K_(e, r, t) {
  var n = {}, a;
  B_.forEach(t, function(i) {
    for (var s = e.parent(i), o, u; s; ) {
      if (o = e.parent(s), o ? (u = n[o], n[o] = s) : (u = a, a = s), u && u !== s) {
        r.setEdge(u, s);
        return;
      }
      s = o;
    }
  });
}
var hr = be, V_ = m_, H_ = __, W_ = M_, Y_ = F_, Q_ = U_, J_ = Je.Graph, kh = je, X_ = Z_;
function Z_(e) {
  var r = kh.maxRank(e), t = Ah(e, hr.range(1, r + 1), "inEdges"), n = Ah(e, hr.range(r - 1, -1, -1), "outEdges"), a = V_(e);
  Ph(e, a);
  for (var i = Number.POSITIVE_INFINITY, s, o = 0, u = 0; u < 4; ++o, ++u) {
    ew(o % 2 ? t : n, o % 4 >= 2), a = kh.buildLayerMatrix(e);
    var c = H_(e, a);
    c < i && (u = 0, s = hr.cloneDeep(a), i = c);
  }
  Ph(e, s);
}
function Ah(e, r, t) {
  return hr.map(r, function(n) {
    return Y_(e, n, t);
  });
}
function ew(e, r) {
  var t = new J_();
  hr.forEach(e, function(n) {
    var a = n.graph().root, i = W_(n, a, t, r);
    hr.forEach(i.vs, function(s, o) {
      n.node(s).order = o;
    }), Q_(n, t, i.vs);
  });
}
function Ph(e, r) {
  hr.forEach(r, function(t) {
    hr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var ee = be, rw = Je.Graph, tw = je, nw = {
  positionX: pw
};
function aw(e, r) {
  var t = {};
  function n(a, i) {
    var s = 0, o = 0, u = a.length, c = ee.last(i);
    return ee.forEach(i, function(l, d) {
      var h = sw(e, l), v = h ? e.node(h).order : u;
      (h || l === c) && (ee.forEach(i.slice(o, d + 1), function(g) {
        ee.forEach(e.predecessors(g), function(p) {
          var _ = e.node(p), I = _.order;
          (I < s || v < I) && !(_.dummy && e.node(g).dummy) && vv(t, p, g);
        });
      }), o = d + 1, s = v);
    }), i;
  }
  return ee.reduce(r, n), t;
}
function iw(e, r) {
  var t = {};
  function n(i, s, o, u, c) {
    var l;
    ee.forEach(ee.range(s, o), function(d) {
      l = i[d], e.node(l).dummy && ee.forEach(e.predecessors(l), function(h) {
        var v = e.node(h);
        v.dummy && (v.order < u || v.order > c) && vv(t, h, l);
      });
    });
  }
  function a(i, s) {
    var o = -1, u, c = 0;
    return ee.forEach(s, function(l, d) {
      if (e.node(l).dummy === "border") {
        var h = e.predecessors(l);
        h.length && (u = e.node(h[0]).order, n(s, c, d, o, u), c = d, o = u);
      }
      n(s, c, s.length, u, i.length);
    }), s;
  }
  return ee.reduce(r, a), t;
}
function sw(e, r) {
  if (e.node(r).dummy)
    return ee.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function vv(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var a = e[r];
  a || (e[r] = a = {}), a[t] = !0;
}
function ow(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return ee.has(e[r], t);
}
function uw(e, r, t, n) {
  var a = {}, i = {}, s = {};
  return ee.forEach(r, function(o) {
    ee.forEach(o, function(u, c) {
      a[u] = u, i[u] = u, s[u] = c;
    });
  }), ee.forEach(r, function(o) {
    var u = -1;
    ee.forEach(o, function(c) {
      var l = n(c);
      if (l.length) {
        l = ee.sortBy(l, function(p) {
          return s[p];
        });
        for (var d = (l.length - 1) / 2, h = Math.floor(d), v = Math.ceil(d); h <= v; ++h) {
          var g = l[h];
          i[c] === c && u < s[g] && !ow(t, c, g) && (i[g] = c, i[c] = a[c] = a[g], u = s[g]);
        }
      }
    });
  }), { root: a, align: i };
}
function lw(e, r, t, n, a) {
  var i = {}, s = cw(e, r, t, a), o = a ? "borderLeft" : "borderRight";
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
  return u(c, s.predecessors.bind(s)), u(l, s.successors.bind(s)), ee.forEach(n, function(d) {
    i[d] = i[t[d]];
  }), i;
}
function cw(e, r, t, n) {
  var a = new rw(), i = e.graph(), s = vw(i.nodesep, i.edgesep, n);
  return ee.forEach(r, function(o) {
    var u;
    ee.forEach(o, function(c) {
      var l = t[c];
      if (a.setNode(l), u) {
        var d = t[u], h = a.edge(d, l);
        a.setEdge(d, l, Math.max(s(e, c, u), h || 0));
      }
      u = c;
    });
  }), a;
}
function dw(e, r) {
  return ee.minBy(ee.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return ee.forIn(t, function(i, s) {
      var o = gw(e, s) / 2;
      n = Math.max(i + o, n), a = Math.min(i - o, a);
    }), n - a;
  });
}
function fw(e, r) {
  var t = ee.values(r), n = ee.min(t), a = ee.max(t);
  ee.forEach(["u", "d"], function(i) {
    ee.forEach(["l", "r"], function(s) {
      var o = i + s, u = e[o], c;
      if (u !== r) {
        var l = ee.values(u);
        c = s === "l" ? n - ee.min(l) : a - ee.max(l), c && (e[o] = ee.mapValues(u, function(d) {
          return d + c;
        }));
      }
    });
  });
}
function hw(e, r) {
  return ee.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = ee.sortBy(ee.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function pw(e) {
  var r = tw.buildLayerMatrix(e), t = ee.merge(
    aw(e, r),
    iw(e, r)
  ), n = {}, a;
  ee.forEach(["u", "d"], function(s) {
    a = s === "u" ? r : ee.values(r).reverse(), ee.forEach(["l", "r"], function(o) {
      o === "r" && (a = ee.map(a, function(d) {
        return ee.values(d).reverse();
      }));
      var u = (s === "u" ? e.predecessors : e.successors).bind(e), c = uw(e, a, t, u), l = lw(
        e,
        a,
        c.root,
        c.align,
        o === "r"
      );
      o === "r" && (l = ee.mapValues(l, function(d) {
        return -d;
      })), n[s + o] = l;
    });
  });
  var i = dw(e, n);
  return fw(n, i), hw(n, e.graph().align);
}
function vw(e, r, t) {
  return function(n, a, i) {
    var s = n.node(a), o = n.node(i), u = 0, c;
    if (u += s.width / 2, ee.has(s, "labelpos"))
      switch (s.labelpos.toLowerCase()) {
        case "l":
          c = -s.width / 2;
          break;
        case "r":
          c = s.width / 2;
          break;
      }
    if (c && (u += t ? c : -c), c = 0, u += (s.dummy ? r : e) / 2, u += (o.dummy ? r : e) / 2, u += o.width / 2, ee.has(o, "labelpos"))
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
function gw(e, r) {
  return e.node(r).width;
}
var Vr = be, gv = je, yw = nw.positionX, mw = bw;
function bw(e) {
  e = gv.asNonCompoundGraph(e), _w(e), Vr.forEach(yw(e), function(r, t) {
    e.node(t).x = r;
  });
}
function _w(e) {
  var r = gv.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  Vr.forEach(r, function(a) {
    var i = Vr.max(Vr.map(a, function(s) {
      return e.node(s).height;
    }));
    Vr.forEach(a, function(s) {
      e.node(s).y = n + i / 2;
    }), n += i + t;
  });
}
var re = be, Oh = cb, Nh = Rb, ww = Jb, Iw = je.normalizeRanks, qw = r_, Cw = je.removeEmptyRanks, Dh = i_, Ew = d_, Mh = h_, Sw = X_, Rw = mw, pr = je, xw = Je.Graph, Tw = kw;
function kw(e, r) {
  var t = r && r.debugTiming ? pr.time : pr.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return zw(e);
    });
    t("  runLayout", function() {
      Aw(n, t);
    }), t("  updateInputGraph", function() {
      Pw(e, n);
    });
  });
}
function Aw(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    Gw(e);
  }), r("    removeSelfEdges", function() {
    Jw(e);
  }), r("    acyclic", function() {
    Oh.run(e);
  }), r("    nestingGraph.run", function() {
    Dh.run(e);
  }), r("    rank", function() {
    ww(pr.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    Bw(e);
  }), r("    removeEmptyRanks", function() {
    Cw(e);
  }), r("    nestingGraph.cleanup", function() {
    Dh.cleanup(e);
  }), r("    normalizeRanks", function() {
    Iw(e);
  }), r("    assignRankMinMax", function() {
    Uw(e);
  }), r("    removeEdgeLabelProxies", function() {
    Kw(e);
  }), r("    normalize.run", function() {
    Nh.run(e);
  }), r("    parentDummyChains", function() {
    qw(e);
  }), r("    addBorderSegments", function() {
    Ew(e);
  }), r("    order", function() {
    Sw(e);
  }), r("    insertSelfEdges", function() {
    Xw(e);
  }), r("    adjustCoordinateSystem", function() {
    Mh.adjust(e);
  }), r("    position", function() {
    Rw(e);
  }), r("    positionSelfEdges", function() {
    Zw(e);
  }), r("    removeBorderNodes", function() {
    Qw(e);
  }), r("    normalize.undo", function() {
    Nh.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    Ww(e);
  }), r("    undoCoordinateSystem", function() {
    Mh.undo(e);
  }), r("    translateGraph", function() {
    Vw(e);
  }), r("    assignNodeIntersects", function() {
    Hw(e);
  }), r("    reversePoints", function() {
    Yw(e);
  }), r("    acyclic.undo", function() {
    Oh.undo(e);
  });
}
function Pw(e, r) {
  re.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), re.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, re.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var Ow = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], Nw = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, Dw = ["acyclicer", "ranker", "rankdir", "align"], Mw = ["width", "height"], Lw = { width: 0, height: 0 }, jw = ["minlen", "weight", "width", "height", "labeloffset"], $w = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, Fw = ["labelpos"];
function zw(e) {
  var r = new xw({ multigraph: !0, compound: !0 }), t = Bo(e.graph());
  return r.setGraph(re.merge(
    {},
    Nw,
    Go(t, Ow),
    re.pick(t, Dw)
  )), re.forEach(e.nodes(), function(n) {
    var a = Bo(e.node(n));
    r.setNode(n, re.defaults(Go(a, Mw), Lw)), r.setParent(n, e.parent(n));
  }), re.forEach(e.edges(), function(n) {
    var a = Bo(e.edge(n));
    r.setEdge(n, re.merge(
      {},
      $w,
      Go(a, jw),
      re.pick(a, Fw)
    ));
  }), r;
}
function Gw(e) {
  var r = e.graph();
  r.ranksep /= 2, re.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function Bw(e) {
  re.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), i = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      pr.addDummyNode(e, "edge-proxy", i, "_ep");
    }
  });
}
function Uw(e) {
  var r = 0;
  re.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = re.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function Kw(e) {
  re.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function Vw(e) {
  var r = Number.POSITIVE_INFINITY, t = 0, n = Number.POSITIVE_INFINITY, a = 0, i = e.graph(), s = i.marginx || 0, o = i.marginy || 0;
  function u(c) {
    var l = c.x, d = c.y, h = c.width, v = c.height;
    r = Math.min(r, l - h / 2), t = Math.max(t, l + h / 2), n = Math.min(n, d - v / 2), a = Math.max(a, d + v / 2);
  }
  re.forEach(e.nodes(), function(c) {
    u(e.node(c));
  }), re.forEach(e.edges(), function(c) {
    var l = e.edge(c);
    re.has(l, "x") && u(l);
  }), r -= s, n -= o, re.forEach(e.nodes(), function(c) {
    var l = e.node(c);
    l.x -= r, l.y -= n;
  }), re.forEach(e.edges(), function(c) {
    var l = e.edge(c);
    re.forEach(l.points, function(d) {
      d.x -= r, d.y -= n;
    }), re.has(l, "x") && (l.x -= r), re.has(l, "y") && (l.y -= n);
  }), i.width = t - r + s, i.height = a - n + o;
}
function Hw(e) {
  re.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), i, s;
    t.points ? (i = t.points[0], s = t.points[t.points.length - 1]) : (t.points = [], i = a, s = n), t.points.unshift(pr.intersectRect(n, i)), t.points.push(pr.intersectRect(a, s));
  });
}
function Ww(e) {
  re.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (re.has(t, "x"))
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
function Yw(e) {
  re.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function Qw(e) {
  re.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), i = e.node(re.last(t.borderLeft)), s = e.node(re.last(t.borderRight));
      t.width = Math.abs(s.x - i.x), t.height = Math.abs(a.y - n.y), t.x = i.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), re.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function Jw(e) {
  re.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function Xw(e) {
  var r = pr.buildLayerMatrix(e);
  re.forEach(r, function(t) {
    var n = 0;
    re.forEach(t, function(a, i) {
      var s = e.node(a);
      s.order = i + n, re.forEach(s.selfEdges, function(o) {
        pr.addDummyNode(e, "selfedge", {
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
function Zw(e) {
  re.forEach(e.nodes(), function(r) {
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
function Go(e, r) {
  return re.mapValues(re.pick(e, r), Number);
}
function Bo(e) {
  var r = {};
  return re.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var ut = be, e1 = je, r1 = Je.Graph, t1 = {
  debugOrdering: n1
};
function n1(e) {
  var r = e1.buildLayerMatrix(e), t = new r1({ compound: !0, multigraph: !0 }).setGraph({});
  return ut.forEach(e.nodes(), function(n) {
    t.setNode(n, { label: n }), t.setParent(n, "layer" + e.node(n).rank);
  }), ut.forEach(e.edges(), function(n) {
    t.setEdge(n.v, n.w, {}, n.name);
  }), ut.forEach(r, function(n, a) {
    var i = "layer" + a;
    t.setNode(i, { rank: "same" }), ut.reduce(n, function(s, o) {
      return t.setEdge(s, o, { style: "invis" }), o;
    });
  }), t;
}
var a1 = "0.8.5", i1 = {
  graphlib: Je,
  layout: Tw,
  debug: t1,
  util: {
    time: je.time,
    notime: je.notime
  },
  version: a1
};
const Lh = /* @__PURE__ */ lg(i1), Wr = 148, Yr = 46, qu = 80, Cu = 44;
function s1(e) {
  if (e.nodes.length === 0) return e;
  const r = new Lh.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: Wr, height: Yr });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  Lh.layout(r);
  const t = {};
  for (const n of e.nodes) {
    const a = r.node(n.id);
    t[n.id] = a ? { x: Math.round(a.x - Wr / 2), y: Math.round(a.y - Yr / 2) } : { x: n.x, y: n.y };
  }
  return {
    ...e,
    nodes: e.nodes.map((n) => ({ ...n, ...t[n.id] })),
    layout: { ...e.layout, positions: t }
  };
}
const yv = (e, r) => Math.abs(e.x - r.x) < Wr + qu && Math.abs(e.y - r.y) < Yr + Cu;
function jh(e) {
  const r = [], t = e.nodes.map((a) => {
    let i = Number.isFinite(a.x) ? a.x : 0, s = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((u) => yv({ x: i, y: s }, u)) && o++ < 200; )
      i += Wr + qu, i > 2400 && (i = 80, s += Yr + Cu);
    return r.push({ x: i, y: s }), { ...a, x: i, y: s };
  });
  if (t.every((a, i) => a.x === e.nodes[i].x && a.y === e.nodes[i].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function Uo(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((i) => yv(n, i)) && a++ < 200; )
    n = { x: n.x + Wr + qu, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + Yr + Cu });
  return n;
}
const { Header: o1, Content: u1 } = _v;
function l1({ ctx: e }) {
  var nt, Lr;
  const [r, t] = wv.useMessage(), [n, a] = C([]), [i, s] = C([]), [o, u] = C([]), [c, l] = C([]), [d, h] = C(""), [v, g] = C(1), [p, _] = C(!0), [I, A] = C([]), [b, O] = C(() => ft()), [M, m] = C([]), R = M[0] ?? null, [L, G] = C(null), [B, T] = C([]), [z, H] = C(!1), [ue, ge] = C(!0), [Q, pe] = C(!1), [X, te] = C(!1), [P, E] = C(0), N = Re([]), le = Re([]), ce = Re(null), xe = Re([]), Xe = Re(null), [Se, gr] = C(null), [Dr, yr] = C({}), [Sr, He] = C(!1), [Rr, Ze] = C(!1), se = Re(1), Te = Re(e);
  Te.current = e;
  const ne = Re(b.trigger);
  we(() => {
    ne.current = b.trigger;
  }, [b.trigger]), we(() => {
    let q = !0;
    const x = Te.current.hubQuery;
    return Promise.allSettled([
      x("industrial/nodes"),
      x("industrial/workflows"),
      x("industrial/resources")
    ]).then(async ([J, y, S]) => {
      var oe;
      if (!q) return;
      const j = [];
      if (J.status === "fulfilled" ? a(Qh(J.value)) : j.push(`节点描述: ${String(J.reason)}`), y.status === "fulfilled") {
        const Z = Zh(y.value);
        s(Z);
        const K = new URLSearchParams(window.location.search).get("workflowId"), _e = K && Z.some((rr) => rr.workflowId === K) ? K : (oe = Z[0]) == null ? void 0 : oe.workflowId;
        _e && Me(_e);
      } else j.push(`工作流: ${String(y.reason)}`);
      if (S.status === "fulfilled") {
        const Z = Jh(S.value);
        l(Z);
        const K = Z.map((_e) => _e.id);
        u(K), h((_e) => _e || K[0] || "");
      } else j.push(`资源: ${String(S.reason)}`);
      A(j);
      try {
        const Z = await Te.current.hubQuery("industrial/file-samples");
        q && yr((Z == null ? void 0 : Z.data) ?? Z ?? {});
      } catch {
      }
    }).finally(() => {
      q && _(!1);
    }), () => {
      q = !1;
    };
  }, []);
  const de = ru(
    () => new Map(n.map((q) => [q.nodeTypeId, q])),
    [n]
  ), Ae = b.nodes.find((q) => q.id === R) ?? null, ye = $((q) => {
    const x = q.filter(Boolean);
    m(x), G(null), x.length && pe(!0);
  }, []), $e = $(async (q, x, J) => {
    H(!0);
    try {
      return await Le().api.hubCommand(q, x), r.success(J), !0;
    } catch (y) {
      return r.error(`${q} failed: ${y instanceof Error ? y.message : String(y)}`), !1;
    } finally {
      H(!1);
    }
  }, [r]), Me = $(async (q) => {
    try {
      const x = await e.hubQuery("industrial/workflow-definitions"), y = (ke(x) ?? []).find((Z) => {
        const K = Z;
        return String((K == null ? void 0 : K.workflowId) ?? "") === q;
      }), S = y === void 0 ? { ...ft(q), name: q } : Pu(y), j = jh(S);
      O(j), N.current = [], le.current = [], E((Z) => Z + 1), g(Number(j.layout.lookbackDays ?? 1) || 1);
      const oe = S.nodes.map((Z) => /^n(\d+)$/.exec(Z.id)).filter(Boolean).reduce((Z, K) => Math.max(Z, Number(K[1])), 0);
      se.current = oe + 1, m([]), G(null), pe(!1), T([]), te(!1);
    } catch (x) {
      r.error(`加载工作流失败: ${x instanceof Error ? x.message : String(x)}`);
    }
  }, [e, r]);
  we(() => {
    b.workflowId && T(Tu(b, de, new Set(c.map((q) => q.id))));
  }, [de, b, c]);
  const W = $(async () => {
    try {
      const q = tg(await e.hubQuery("industrial/execution"));
      if (q === null) return;
      gr(q);
    } catch {
    }
  }, [e]), Pe = $(async () => {
    var J;
    const q = new Set(b.resourceReferences ?? []);
    for (const y of b.nodes)
      for (const S of ["resourceId", "targetResourceId"]) {
        const j = (J = y.config) == null ? void 0 : J[S];
        typeof j == "string" && j.trim() && q.add(j.trim());
      }
    const x = {
      ...b,
      trigger: ne.current,
      resourceReferences: [...q],
      layout: { ...b.layout, lookbackDays: v }
    };
    await $e("industrial/save-workflow", x, "已保存") && (O(x), te(!1));
  }, [$e, b, v]), he = $(async () => {
    if (X) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await $e("industrial/publish-workflow", { workflowId: b.workflowId }, "已发布") && await W();
  }, [$e, b.workflowId, X, r, W]), Ie = $(async () => {
    if (X) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await $e(
      "industrial/run-workflow",
      { workflowId: b.workflowId, resourceId: d },
      "采集已启动"
    ) && await W();
  }, [$e, b.workflowId, X, r, W, d]), ae = $((q) => {
    q !== b && (N.current.length >= 50 && N.current.shift(), N.current.push(b), le.current = [], E((x) => x + 1), O(q), te(!0));
  }, [b]), Fe = $(() => {
    const q = N.current.pop();
    q && (le.current.push(b), O(q), te(!0), E((x) => x + 1));
  }, [b]), Be = $(() => {
    const q = le.current.pop();
    q && (N.current.push(b), O(q), te(!0), E((x) => x + 1));
  }, [b]), er = $(() => {
    if (L) {
      const q = b.edges.findIndex((x) => Kh(x) === L);
      q >= 0 && ae(Ht(b, q)), G(null);
      return;
    }
    M.length && (ae(M.reduce((q, x) => Vt(q, x), b)), ye([]));
  }, [ae, b, ye, L, M]), mr = $((q) => {
    const x = q === "duplicate" ? b.nodes.filter((S) => M.includes(S.id)) : xe.current;
    if (!x.length) return;
    let J = b;
    const y = [];
    for (const S of x) {
      const j = Ye(de, S.type);
      if (!j) continue;
      const oe = `n${se.current++}`, Z = Uo(J, S.x + 40, S.y + 40);
      J = { ...J, nodes: [
        ...J.nodes,
        { ...Kt(j, oe, Z.x, Z.y), config: { ...S.config } }
      ] }, y.push(oe);
    }
    y.length && (ae(J), ye(y));
  }, [de, ae, b, ye, M]);
  we(() => {
    const q = (x) => {
      const J = x.target;
      if (J && /INPUT|TEXTAREA|SELECT/.test(J.tagName)) return;
      const y = x.key.toLowerCase(), S = x.ctrlKey || x.metaKey;
      if (S && y === "z") {
        x.preventDefault(), x.shiftKey ? Be() : Fe();
        return;
      }
      if (S && y === "y") {
        x.preventDefault(), Be();
        return;
      }
      if (x.key === "Escape") {
        ye([]), G(null);
        return;
      }
      if (x.key === "Delete" || x.key === "Backspace") {
        x.preventDefault(), er();
        return;
      }
      if (S && y === "a") {
        x.preventDefault(), ye(b.nodes.map((j) => j.id));
        return;
      }
      if (S && y === "c") {
        xe.current = b.nodes.filter((j) => M.includes(j.id));
        return;
      }
      if (S && y === "d") {
        x.preventDefault(), mr("duplicate");
        return;
      }
      if (S && y === "v") {
        x.preventDefault(), mr("paste");
        return;
      }
      if (M.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(x.key)) {
        x.preventDefault();
        const j = S ? 10 : 1, oe = x.key === "ArrowLeft" ? -j : x.key === "ArrowRight" ? j : 0, Z = x.key === "ArrowUp" ? -j : x.key === "ArrowDown" ? j : 0, K = Object.fromEntries(b.nodes.filter((_e) => M.includes(_e.id)).map((_e) => [_e.id, { x: _e.x + oe, y: _e.y + Z }]));
        ae(Wt(b, K));
      }
    };
    return window.addEventListener("keydown", q), () => window.removeEventListener("keydown", q);
  }, [mr, ae, b, er, Be, ye, M, Fe]);
  const xr = $(() => {
    ae(s1(b)), requestAnimationFrame(() => {
      var q, x;
      return (x = (q = ce.current) == null ? void 0 : q.fitView) == null ? void 0 : x.call(q, { when: "always" });
    });
  }, [ae, b]), Oe = $((q, x, J) => {
    const y = Ye(de, q);
    if (!y) return;
    const S = `n${se.current++}`, j = Uo(b, x, J);
    ae({ ...b, nodes: [...b.nodes, Kt(y, S, j.x, j.y)] }), ye([S]), T([]);
  }, [de, ae, b, ye]), We = $((q) => {
    const x = se.current - 1;
    Oe(q, 80 + x % 3 * 190, 80 + Math.floor(x / 3) * 130);
  }, [Oe]), rt = $((q, x) => {
    const J = b.nodes.find((rr) => rr.id === q), y = b.nodes.find((rr) => rr.id === x);
    if (!J || !y)
      return r.warning("连线失败：端点不在画布上"), null;
    const S = Ye(de, J.type), j = Ye(de, y.type);
    if (!S || !j) return null;
    let oe = J, Z = y, K = at(S, j);
    if (!K) {
      const rr = at(j, S);
      if (!rr)
        return r.warning(`端口类型不兼容：${S.name} → ${j.name}`), null;
      oe = y, Z = J, K = rr;
    }
    const _e = kv(b, {
      source: oe.id,
      sourcePort: K.sourcePort,
      target: Z.id,
      targetPort: K.targetPort
    }, de);
    return _e.issue ? (r.warning(`${_e.issue.code}: ${_e.issue.message}`), T((rr) => [...rr, _e.issue]), null) : _e.definition === b ? (r.info("这条连线已经存在"), null) : (ae(_e.definition), K);
  }, [de, ae, b, r]), Mr = $(() => {
    const q = Tu(b, de, new Set(o));
    T(q), q.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${q.length} 个问题，见属性抽屉定位列表`), pe(!0));
  }, [b, de, o, r]), jt = $((q) => {
    ae(Vt(b, q)), M.includes(q) && ye(M.filter((x) => x !== q));
  }, [ae, b, ye, M]), $t = $((q) => {
    const x = b.nodes.find((j) => j.id === q);
    if (!x) return;
    const J = Ye(de, x.type);
    if (!J) return;
    const y = `n${se.current++}`, S = Uo(b, x.x + 40, x.y + 40);
    ae({ ...b, nodes: [
      ...b.nodes,
      { ...Kt(J, y, S.x, S.y), config: { ...x.config } }
    ] }), ye([y]);
  }, [de, ae, b, ye]), Ft = $((q) => {
    const x = b.edges.findIndex((J) => `e:${J.source}:${J.sourcePort}>${J.target}:${J.targetPort}` === q);
    x >= 0 && ae(Ht(b, x));
  }, [ae, b]), zt = $((q, x) => {
    const J = b.nodes.find((K) => K.id === x.source), y = b.nodes.find((K) => K.id === x.target), S = J && Ye(de, J.type), j = y && Ye(de, y.type);
    if (!S || !j) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let oe = x;
    const Z = at(S, j);
    if (Z)
      oe = { ...x, sourcePort: Z.sourcePort, targetPort: Z.targetPort };
    else {
      const K = at(j, S);
      if (!K) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      oe = {
        source: x.target,
        sourcePort: K.sourcePort,
        target: x.source,
        targetPort: K.targetPort
      };
    }
    if (b.edges.some((K, _e) => _e !== q && Wh(K, oe))) {
      r.info("这条连线已经存在");
      return;
    }
    ae({
      ...b,
      edges: b.edges.map((K, _e) => _e === q ? oe : K)
    });
  }, [de, ae, b, r]), Gt = $(() => {
    if (M.length < 2) return;
    const q = b.nodes.find((x) => x.id === R);
    q && ae(Wt(
      b,
      Object.fromEntries(M.map((x) => [x, { x: q.x, y: q.y }]))
    ));
  }, [ae, b, R, M]), tt = $(() => {
    const q = {
      ...b,
      trigger: ne.current,
      resourceReferences: b.resourceReferences ?? [],
      layout: { ...b.layout, lookbackDays: v }
    }, x = URL.createObjectURL(new Blob(
      [JSON.stringify(q, null, 2)],
      { type: "application/json" }
    )), J = document.createElement("a");
    J.href = x, J.download = `${b.workflowId || "workflow"}.json`, J.click(), URL.revokeObjectURL(x), r.success("设计图 JSON 已导出");
  }, [v, b, r]), Bt = $(async (q) => {
    if (q)
      try {
        const x = jh(Pu(JSON.parse(await q.text())));
        ne.current = x.trigger, O(x), N.current = [], le.current = [], E((J) => J + 1), g(Number(x.layout.lookbackDays ?? 1) || 1), ye([]), G(null), T([]), te(!0), r.success("设计图已导入，请检查后保存");
      } catch (x) {
        r.error(`图导入失败: ${x instanceof Error ? x.message : String(x)}`);
      }
  }, [r, ye]);
  return p ? /* @__PURE__ */ f(Gh, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ k("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ k(o1, { className: "industrial-header", children: [
      /* @__PURE__ */ k("div", { className: "industrial-title", children: [
        /* @__PURE__ */ f(U.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ f(U.Text, { type: "secondary", children: b.name || b.workflowId }),
        X && /* @__PURE__ */ f(Ge, { color: "orange", children: "未保存" }),
        Se && /* @__PURE__ */ f(Ge, { color: Se.error ? "error" : "success", children: Se.status })
      ] }),
      /* @__PURE__ */ k("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ f(
          F,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": ue,
            onClick: () => ge((q) => !q),
            children: ue ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ f(
          F,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => pe((q) => !q),
            children: "属性"
          }
        ),
        /* @__PURE__ */ f(F, { size: "small", "data-testid": "open-trigger", onClick: () => He(!0), children: "触发器" }),
        /* @__PURE__ */ f(
          F,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => Ze(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ f(
          F,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: N.current.length === 0,
            onClick: Fe,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ f(
          F,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: le.current.length === 0,
            onClick: Be,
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
            onClick: Gt,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ f(F, { size: "small", "data-testid": "designer-auto-layout", onClick: xr, children: "自动布局" }),
        /* @__PURE__ */ f(F, { size: "small", "data-testid": "designer-export", onClick: tt, children: "导出图" }),
        /* @__PURE__ */ f(F, { size: "small", "data-testid": "designer-import", onClick: () => {
          var q;
          return (q = Xe.current) == null ? void 0 : q.click();
        }, children: "导入图" }),
        /* @__PURE__ */ f(
          "input",
          {
            ref: Xe,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (q) => {
              var x;
              Bt((x = q.target.files) == null ? void 0 : x[0]), q.target.value = "";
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
              return (x = (q = ce.current) == null ? void 0 : q.fitView) == null ? void 0 : x.call(q, { when: "always" });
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
              return (x = (q = ce.current) == null ? void 0 : q.fitCenter) == null ? void 0 : x.call(q);
            },
            children: "居中"
          }
        ),
        /* @__PURE__ */ f("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ k(Y, { size: 4, children: [
          /* @__PURE__ */ f(F, { size: "small", loading: z, onClick: () => void Pe(), children: "保存" }),
          /* @__PURE__ */ f(F, { size: "small", onClick: Mr, children: "校验" }),
          /* @__PURE__ */ f(F, { size: "small", loading: z, onClick: () => void he(), children: "发布" }),
          /* @__PURE__ */ f(F, { size: "small", type: "primary", loading: z, onClick: () => void Ie(), children: "运行" })
        ] }),
        /* @__PURE__ */ k(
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
          dt,
          {
            className: "industrial-backfill-input",
            size: "small",
            min: 1,
            max: 365,
            value: v,
            onChange: (q) => {
              g(Number(q) || 1), te(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ k(u1, { className: `industrial-body${ue ? "" : " industrial-body--collapsed"}`, children: [
      ue ? /* @__PURE__ */ k("aside", { className: "industrial-palette", children: [
        i.length > 0 && /* @__PURE__ */ f(
          Ue,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: b.workflowId,
            placeholder: "选择工作流",
            onChange: (q) => void Me(q),
            options: i.map((q) => ({ value: q.workflowId, label: q.name }))
          }
        ),
        /* @__PURE__ */ f(xv, { descriptors: n, loading: !1, onAdd: We })
      ] }) : /* @__PURE__ */ f("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ f(F, { type: "text", size: "small", onClick: () => ge(!0), children: "节点库" }) }),
      /* @__PURE__ */ k("section", { className: "industrial-center", children: [
        I.length > 0 && /* @__PURE__ */ f(
          Ee,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: I.join("；")
          }
        ),
        /* @__PURE__ */ f(
          Rv,
          {
            definition: b,
            catalog: de,
            selectedId: R,
            selectedIds: M,
            onSelect: (q) => ye(q ? [q] : []),
            onDropNode: Oe,
            onCreateEdge: rt,
            onPositions: (q) => ae(Wt(b, q)),
            onSelectIds: (q) => ye(q),
            onGraphReady: (q) => {
              ce.current = q;
            },
            onSelectEdge: (q) => G(q),
            onDeleteNodeById: jt,
            onDuplicateNode: $t,
            onDeleteEdgeById: Ft
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ k(
      bv,
      {
        className: "industrial-properties-drawer",
        title: "节点属性",
        placement: "right",
        width: 420,
        open: Q,
        mask: !1,
        getContainer: !1,
        onClose: () => pe(!1),
        children: [
          Se && /* @__PURE__ */ f(
            Ee,
            {
              style: { marginBottom: 12 },
              type: Se.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${Se.status}`,
              description: /* @__PURE__ */ k(Y, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                Se.error && /* @__PURE__ */ f("span", { children: Se.error }),
                Se.executed.length > 0 && /* @__PURE__ */ k("span", { children: [
                  "已执行节点: ",
                  Se.executed.join(", ")
                ] }),
                Se.nodes.length > 0 && /* @__PURE__ */ f(
                  De,
                  {
                    size: "small",
                    pagination: !1,
                    rowKey: "nodeId",
                    dataSource: Se.nodes,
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
            zv,
            {
              node: Ae,
              descriptor: Ae ? Ye(de, Ae.type) ?? null : null,
              nodes: b.nodes,
              edges: b.edges,
              catalog: de,
              resources: c,
              issues: B,
              onApplyConfig: (q) => {
                R && ae(Pv(b, R, q));
              },
              onDeleteNode: () => {
                R && ae(Vt(b, R)), ye([]);
              },
              onDeleteEdge: (q) => ae(Ht(b, q)),
              onCreateEdge: (q, x) => void rt(q, x),
              onUpdateEdge: zt,
              onCreateResource: () => {
                var q;
                return (q = e.navigate) == null ? void 0 : q.call(e, "/industrial/resources");
              },
              selectedEdgeId: L,
              sampleLines: Ae ? Dr[String(((nt = Ae.config) == null ? void 0 : nt.resourceId) ?? ((Lr = Ae.config) == null ? void 0 : Lr.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (q) => ye([q])
            }
          )
        ]
      }
    ),
    Sr && /* @__PURE__ */ f(
      ig,
      {
        open: Sr,
        onClose: () => He(!1),
        trigger: b.trigger,
        resourceIds: o,
        workflowId: b.workflowId,
        ctx: e,
        onSave: (q) => {
          ne.current = q, ae({ ...b, trigger: q });
        }
      }
    ),
    Rr && /* @__PURE__ */ f(
      ug,
      {
        open: Rr,
        onClose: () => Ze(!1),
        ctx: e,
        workflowId: b.workflowId,
        resourceId: d,
        lookbackDays: v
      }
    )
  ] });
}
function c1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(!1), [s, o] = C(""), [u, c] = C(null), [l, d] = C(!1), h = $(async () => {
    try {
      n(Zh(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (p) {
      c(p instanceof Error ? p.message : String(p));
    }
  }, [e == null ? void 0 : e.query, r]);
  we(() => {
    h();
  }, [h]);
  const v = $(async () => {
    var _;
    const p = s.trim();
    if (!p) {
      c("请输入工作流名称");
      return;
    }
    d(!0), c(null);
    try {
      const A = `workflow-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`;
      await r.hubCommand("industrial/save-workflow", {
        ...ft(A),
        name: p,
        layout: { lookbackDays: 1 }
      }), i(!1), o(""), await h(), (_ = r.navigate) == null || _.call(r, `/industrial/designer?workflowId=${encodeURIComponent(A)}`);
    } catch (I) {
      c(I instanceof Error ? I.message : String(I));
    } finally {
      d(!1);
    }
  }, [r, h, s]), g = $((p) => {
    var _;
    (_ = r.navigate) == null || _.call(r, `/industrial/designer?workflowId=${encodeURIComponent(p)}`);
  }, [r]);
  return /* @__PURE__ */ k(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ k(Y, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(U.Title, { level: 4, style: { margin: 0 }, children: "采集工作流" }),
      /* @__PURE__ */ f(F, { type: "primary", onClick: () => i(!0), children: "新建工作流" })
    ] }),
    u && /* @__PURE__ */ f(U.Text, { type: "danger", children: u }),
    /* @__PURE__ */ f(
      De,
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
      _r,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: l,
        onCancel: () => i(!1),
        onOk: () => void v(),
        children: /* @__PURE__ */ k(Y, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(U.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ f(
            V,
            {
              "aria-label": "工作流名称",
              placeholder: "例如：每日设备数据采集",
              value: s,
              onChange: (p) => o(p.target.value ?? "")
            }
          ),
          u && /* @__PURE__ */ f(U.Text, { type: "danger", children: u })
        ] })
      }
    )
  ] });
}
const jr = {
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
}, d1 = [
  { value: "filesystem.local", label: "本地目录" },
  { value: "filesystem.unc", label: "Windows UNC 共享" },
  { value: "sqlserver", label: "SQL Server" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "mysql", label: "MySQL" },
  { value: "sqlite", label: "SQLite" }
], lt = {
  "filesystem.local": "local",
  "filesystem.unc": "local",
  sqlserver: "sqlserver",
  postgresql: "postgresql",
  mysql: "mysql",
  sqlite: "sqlite"
}, $h = {
  sqlserver: { table: "IndustrialRecords" },
  postgresql: { port: "5432" },
  mysql: { port: "3306" }
};
function f1(e) {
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
function h1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C(jr), [l, d] = C(!1), [h, v] = C(null), [g, p] = C(!1), _ = $(async () => {
    try {
      const [m, R, L] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(Qv(m)), i(ep(R)), o(Jv(L));
    } catch (m) {
      v(m instanceof Error ? m.message : String(m));
    }
  }, [e == null ? void 0 : e.query, r]);
  we(() => {
    _();
  }, [_]);
  const I = $((m) => {
    const R = (...L) => {
      for (const G of L) {
        const B = m.config[G];
        if (B != null && String(B).trim()) return String(B);
      }
      return "";
    };
    c({
      id: m.id,
      name: m.name,
      type: m.type,
      provider: lt[m.type] ?? m.provider,
      root: R("root", "path"),
      host: R("server", "host", "dataSource", "data_source"),
      database: R("database", "initialCatalog", "initial_catalog", "path"),
      port: R("port"),
      table: R("table"),
      credentialId: m.credentialId ?? "",
      enabled: m.enabled,
      config: m.config
    }), d(!0);
  }, []), A = $(async () => {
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
        provider: lt[u.type] ?? "manual",
        config: f1(u),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: u.credentialId || null,
        enabled: u.enabled
      }), o((R) => R.filter((L) => L.resourceId !== m)), d(!1), c(jr), await _();
    } catch (R) {
      v(R instanceof Error ? R.message : String(R));
    } finally {
      p(!1);
    }
  }, [r, u, _]), b = $(async (m) => {
    v(null);
    try {
      await r.hubCommand("industrial/test-resource", { id: m });
    } catch (R) {
      v(R instanceof Error ? R.message : String(R));
    }
    await _();
  }, [r, _]), O = $(async (m) => {
    v(null);
    try {
      await r.hubCommand("industrial/delete-resource", { id: m }), await _();
    } catch (R) {
      v(R instanceof Error ? R.message : String(R));
    }
  }, [r, _]), M = new Map(s.map((m) => [m.resourceId, m]));
  return /* @__PURE__ */ k(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ k(Y, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(U.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ k(Y, { children: [
        /* @__PURE__ */ f(F, { onClick: () => {
          var m;
          return (m = r.navigate) == null ? void 0 : m.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ f(F, { type: "primary", onClick: () => {
          const m = $h[jr.type] ?? {};
          c({ ...jr, ...m, provider: lt[jr.type] ?? "manual" }), d(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    h && /* @__PURE__ */ f(Ee, { type: "error", showIcon: !0, message: h }),
    /* @__PURE__ */ f(
      De,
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
            render: (m, R) => {
              const L = M.get(R.id);
              return L ? /* @__PURE__ */ f(U.Text, { type: L.ok ? "success" : "danger", children: L.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (m, R) => /* @__PURE__ */ k(Y, { size: 4, children: [
              /* @__PURE__ */ f(F, { size: "small", onClick: () => void b(R.id), children: "测试连接" }),
              /* @__PURE__ */ f(F, { size: "small", onClick: () => I(R), children: "编辑" }),
              /* @__PURE__ */ f(F, { size: "small", danger: !0, onClick: () => void O(R.id), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      _r,
      {
        open: l,
        title: u.id ? "编辑资源" : "新建资源",
        okText: "保存资源",
        cancelText: "取消",
        confirmLoading: g,
        onCancel: () => d(!1),
        onOk: () => void A(),
        children: /* @__PURE__ */ k(Y, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            V,
            {
              "aria-label": "资源 ID",
              placeholder: "资源 ID（唯一）",
              value: u.id,
              onChange: (m) => c({ ...u, id: m.target.value })
            }
          ),
          /* @__PURE__ */ f(
            V,
            {
              "aria-label": "资源名称",
              placeholder: "显示名称",
              value: u.name,
              onChange: (m) => c({ ...u, name: m.target.value })
            }
          ),
          /* @__PURE__ */ f(U.Text, { children: "资源类型" }),
          /* @__PURE__ */ f(Y, { wrap: !0, children: d1.map((m) => /* @__PURE__ */ f(
            F,
            {
              size: "small",
              type: u.type === m.value ? "primary" : "default",
              onClick: () => {
                const R = $h[m.value] ?? {};
                c({
                  ...u,
                  type: m.value,
                  provider: lt[m.value] ?? "manual",
                  root: "",
                  host: "",
                  database: "",
                  port: "",
                  table: "",
                  ...R
                });
              },
              children: m.label
            },
            m.value
          )) }),
          (u.type === "filesystem.local" || u.type === "filesystem.unc") && /* @__PURE__ */ f(
            V,
            {
              "aria-label": "目录路径",
              placeholder: u.type === "filesystem.unc" ? "\\\\server\\share" : "/data/csv",
              value: u.root,
              onChange: (m) => c({ ...u, root: m.target.value })
            }
          ),
          (u.type === "sqlserver" || u.type === "postgresql" || u.type === "mysql") && /* @__PURE__ */ k(Y, { children: [
            /* @__PURE__ */ f(
              V,
              {
                "aria-label": "主机或服务器",
                placeholder: "主机 / 服务器",
                value: u.host,
                onChange: (m) => c({ ...u, host: m.target.value })
              }
            ),
            /* @__PURE__ */ f(
              V,
              {
                "aria-label": "数据库",
                placeholder: "数据库",
                value: u.database,
                onChange: (m) => c({ ...u, database: m.target.value })
              }
            ),
            /* @__PURE__ */ f(
              V,
              {
                "aria-label": "端口",
                placeholder: u.type === "mysql" ? "默认 3306" : "默认 5432",
                value: u.port,
                onChange: (m) => c({ ...u, port: m.target.value })
              }
            )
          ] }),
          u.type === "sqlite" && /* @__PURE__ */ f(
            V,
            {
              "aria-label": "数据库文件",
              placeholder: "数据库文件路径",
              value: u.database,
              onChange: (m) => c({ ...u, database: m.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Ue,
            {
              "aria-label": "凭证",
              allowClear: !0,
              placeholder: "凭证（可选）",
              value: u.credentialId || void 0,
              options: a.map((m) => ({ value: m.id, label: m.name })),
              onChange: (m) => c({ ...u, credentialId: m ?? "" })
            }
          ),
          /* @__PURE__ */ k(Y, { children: [
            /* @__PURE__ */ f(
              Hr,
              {
                "aria-label": "启用资源",
                checked: u.enabled,
                onChange: (m) => c({ ...u, enabled: m })
              }
            ),
            /* @__PURE__ */ f(U.Text, { children: "启用" })
          ] })
        ] })
      }
    )
  ] });
}
const Ko = ["username-password", "domain-account", "api-token"];
function p1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(Ko), [s, o] = C(!1), [u, c] = C(""), [l, d] = C(""), [h, v] = C(Ko[0]), [g, p] = C(""), [_, I] = C(""), [A, b] = C(""), [O, M] = C(""), [m, R] = C(""), [L, G] = C(!1), [B, T] = C(null), [z, H] = C(!1), ue = $(async () => {
    try {
      n(ep(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const E = await r.hubQuery("industrial/credential-types"), N = Array.isArray(E) ? E : Array.isArray(E == null ? void 0 : E.data) ? E.data : [];
      N.length && i(N.map((le) => le.kind));
    } catch (E) {
      T(E instanceof Error ? E.message : String(E));
    }
  }, [e == null ? void 0 : e.query, r]);
  we(() => {
    ue();
  }, [ue]);
  const ge = $(() => {
    c(""), d(""), v(Ko[0]), p(""), I(""), b(""), M(""), R(""), G(!1), T(null);
  }, []), Q = $(() => {
    ge(), o(!0);
  }, [ge]), pe = $((E) => {
    ge(), c(E.id), d(E.name), a.includes(E.kind) && v(E.kind), G(!0), o(!0);
  }, [a, ge]), X = $(() => m.trim() ? m.trim() : h === "api-token" ? O.trim() ? JSON.stringify({ token: O.trim() }) : null : !g.trim() || !_.trim() ? null : JSON.stringify(h === "domain-account" ? { username: g.trim(), password: _.trim(), domain: A.trim() } : { username: g.trim(), password: _.trim() }), [A, h, _, m, O, g]), te = $(async () => {
    if (!u.trim()) {
      T("请输入凭证 ID");
      return;
    }
    const E = X();
    if (!E) {
      T("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    H(!0), T(null);
    try {
      L ? await r.hubCommand("industrial/rotate-credential", { id: u, secret: E }) : await r.hubCommand("industrial/save-credential", { id: u, name: l || u, kind: h, secret: E }), o(!1), await ue();
    } catch (N) {
      T(N instanceof Error ? N.message : String(N));
    } finally {
      H(!1);
    }
  }, [X, r, u, h, ue, l, L, m]), P = $(async (E) => {
    T(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: E.id }), await ue();
    } catch (N) {
      T(N instanceof Error ? N.message : String(N));
    }
  }, [r, ue]);
  return /* @__PURE__ */ k(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ k(Y, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(U.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ f(F, { type: "primary", onClick: Q, children: "新建凭证" })
    ] }),
    B && /* @__PURE__ */ f(Ee, { type: "error", showIcon: !0, message: B }),
    /* @__PURE__ */ f(
      De,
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
            render: (E, N) => /* @__PURE__ */ k(Y, { children: [
              /* @__PURE__ */ f(F, { size: "small", onClick: () => pe(N), children: "轮换" }),
              /* @__PURE__ */ f(F, { size: "small", danger: !0, onClick: () => void P(N), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      _r,
      {
        open: s,
        title: L ? "轮换凭证" : "新建凭证",
        okText: L ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: z,
        onCancel: () => o(!1),
        onOk: () => void te(),
        children: /* @__PURE__ */ k(Y, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            V,
            {
              "aria-label": "凭证 ID",
              placeholder: "凭证 ID",
              value: u,
              disabled: L,
              onChange: (E) => c(E.target.value)
            }
          ),
          !L && /* @__PURE__ */ f(
            V,
            {
              "aria-label": "凭证名称",
              placeholder: "显示名称",
              value: l,
              onChange: (E) => d(E.target.value)
            }
          ),
          /* @__PURE__ */ f(
            Ue,
            {
              "aria-label": "凭证类型",
              style: { width: "100%" },
              value: h,
              onChange: (E) => v(E),
              options: a.map((E) => ({ value: E, label: E }))
            }
          ),
          h === "api-token" ? /* @__PURE__ */ f(
            V.Password,
            {
              "aria-label": "令牌",
              placeholder: "令牌",
              value: O,
              onChange: (E) => M(E.target.value)
            }
          ) : /* @__PURE__ */ k(fr, { children: [
            /* @__PURE__ */ f(
              V,
              {
                "aria-label": "用户名",
                placeholder: "用户名",
                value: g,
                onChange: (E) => p(E.target.value)
              }
            ),
            /* @__PURE__ */ f(
              V.Password,
              {
                "aria-label": "密码",
                placeholder: "密码",
                value: _,
                onChange: (E) => I(E.target.value)
              }
            ),
            h === "domain-account" && /* @__PURE__ */ f(
              V,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: A,
                onChange: (E) => b(E.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ f(
            V.Password,
            {
              "aria-label": "凭证内容",
              placeholder: "高级：直接提供凭证内容（优先）",
              value: m,
              onChange: (E) => R(E.target.value)
            }
          ),
          B && /* @__PURE__ */ f(U.Text, { type: "danger", children: B })
        ] })
      }
    )
  ] });
}
const Fh = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function v1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C(null), [u, c] = C(null), [l, d] = C(!1), h = $(async () => {
    try {
      const g = rg(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/execution-center"));
      n(g.runs), i(g.deliveries);
    } catch (g) {
      o(g instanceof Error ? g.message : String(g));
    }
  }, [e == null ? void 0 : e.query, r]);
  we(() => {
    h();
  }, [h]);
  const v = $(async (g) => {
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
  return /* @__PURE__ */ k(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(U.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    s && /* @__PURE__ */ f(Ee, { type: "error", showIcon: !0, message: s }),
    u && /* @__PURE__ */ f(Ee, { type: "success", showIcon: !0, message: u }),
    /* @__PURE__ */ f(
      De,
      {
        rowKey: "id",
        dataSource: t,
        pagination: !1,
        title: () => "采集运行",
        columns: [
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", render: (g) => /* @__PURE__ */ f(Ge, { color: Fh(g), children: g }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (g) => g ?? "—" },
          { title: "错误", dataIndex: "error", render: (g) => g ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ f(
      De,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        title: () => "交付目标",
        columns: [
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (g) => /* @__PURE__ */ f(Ge, { color: Fh(g), children: g }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (g, p) => p.diagnosis ? /* @__PURE__ */ k(Y, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ f(U.Text, { children: p.diagnosis.message }),
              /* @__PURE__ */ f(U.Text, { type: "secondary", children: p.diagnosis.action })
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
function g1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(null), s = $(async () => {
    try {
      n(eg(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-details")));
    } catch (u) {
      i(u instanceof Error ? u.message : String(u));
    }
  }, [e == null ? void 0 : e.query, r]);
  we(() => {
    s();
  }, [s]);
  const o = (u) => /* @__PURE__ */ f(
    De,
    {
      rowKey: "id",
      dataSource: u.deliveries,
      pagination: !1,
      size: "small",
      columns: [
        { title: "目标", dataIndex: "targetId" },
        { title: "状态", dataIndex: "status", render: (c) => /* @__PURE__ */ f(Ge, { children: c }) },
        { title: "记录", dataIndex: "records" },
        {
          title: "接受/拒绝/警告",
          key: "counts",
          render: (c, l) => `${l.accepted} / ${l.rejected} / ${l.warnings}`
        },
        {
          title: "原因与下一步",
          key: "diagnosis",
          render: (c, l) => l.diagnosis ? /* @__PURE__ */ k(Y, { direction: "vertical", size: 0, children: [
            /* @__PURE__ */ f(U.Text, { children: l.diagnosis.message }),
            /* @__PURE__ */ f(U.Text, { type: "secondary", children: l.diagnosis.action }),
            l.error && /* @__PURE__ */ f(U.Text, { type: "secondary", children: l.error })
          ] }) : l.error ?? "—"
        }
      ]
    }
  );
  return /* @__PURE__ */ k(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(U.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    a && /* @__PURE__ */ f(Ee, { type: "error", showIcon: !0, message: a }),
    /* @__PURE__ */ f(
      De,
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
const Vo = (e) => {
  const r = ke(e);
  return Array.isArray(r) ? r : [];
}, y1 = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function m1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C(null), [l, d] = C(""), [h, v] = C(""), [g, p] = C(), [_, I] = C(!0), [A, b] = C(null), O = $(async () => {
    try {
      n(Vo(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), i(Vo(await r.hubQuery("industrial/resources"))), o(Vo(await r.hubQuery("industrial/credentials")));
    } catch (T) {
      b(T instanceof Error ? T.message : String(T));
    }
  }, [e == null ? void 0 : e.query, r]);
  we(() => {
    O();
  }, [O]);
  const M = $(() => {
    c({ id: y1(), name: "", endpoint: "", credentialId: null, enabled: !0 }), d(""), v(""), p(void 0), I(!0), b(null);
  }, []), m = $((T) => {
    c(T), d(T.name), v(T.endpoint), p(T.credentialId ?? void 0), I(T.enabled), b(null);
  }, []), R = $(async () => {
    if (u) {
      if (!l.trim()) {
        b("请输入设备名称");
        return;
      }
      b(null);
      try {
        await r.hubCommand("industrial/save-machine", {
          id: u.id,
          name: l.trim(),
          endpoint: h.trim(),
          credentialId: g ?? null,
          enabled: _
        }), c(null), await O();
      } catch (T) {
        b(T instanceof Error ? T.message : String(T));
      }
    }
  }, [r, g, u, h, _, O, l]), L = $(async (T) => {
    b(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: T.id }), await O();
    } catch (z) {
      b(z instanceof Error ? z.message : String(z));
    }
  }, [r, O]), G = $(async (T, z) => {
    b(null);
    try {
      await r.hubCommand("industrial/save-machine", {
        id: T.id,
        name: T.name,
        endpoint: T.endpoint,
        credentialId: T.credentialId,
        enabled: z
      }), await O();
    } catch (H) {
      b(H instanceof Error ? H.message : String(H));
    }
  }, [r, O]), B = $(async (T, z) => {
    b(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: T.id,
        machineId: z || null
      }), await O();
    } catch (H) {
      b(H instanceof Error ? H.message : String(H));
    }
  }, [r, O]);
  return /* @__PURE__ */ k(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ k(Y, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(U.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ f(F, { type: "primary", onClick: M, children: "新增设备" })
    ] }),
    /* @__PURE__ */ f(U.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    A && /* @__PURE__ */ f(Ee, { type: "error", showIcon: !0, message: A }),
    /* @__PURE__ */ f(
      De,
      {
        rowKey: "id",
        dataSource: t,
        pagination: !1,
        columns: [
          { title: "设备", dataIndex: "name" },
          { title: "台账地址", dataIndex: "endpoint" },
          {
            title: "凭证",
            dataIndex: "credentialId",
            render: (T) => {
              var z;
              return ((z = s.find((H) => H.id === T)) == null ? void 0 : z.name) ?? "—";
            }
          },
          {
            title: "启用",
            dataIndex: "enabled",
            render: (T, z) => /* @__PURE__ */ f(
              Hr,
              {
                "aria-label": `设备 ${z.name} 启用`,
                checked: T,
                onChange: (H) => void G(z, H)
              }
            )
          },
          { title: "操作", key: "actions", render: (T, z) => /* @__PURE__ */ k(Y, { children: [
            /* @__PURE__ */ f(F, { size: "small", onClick: () => m(z), children: "编辑" }),
            /* @__PURE__ */ f(F, { size: "small", danger: !0, onClick: () => void L(z), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ f(U.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ f(
      De,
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
            render: (T, z) => /* @__PURE__ */ f(
              Ue,
              {
                "aria-label": `资源 ${z.name} 的设备`,
                style: { width: 220 },
                value: z.machineId ?? void 0,
                allowClear: !0,
                onChange: (H) => void B(z, H ?? ""),
                options: t.map((H) => ({ value: H.id, label: H.name }))
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      _r,
      {
        open: u !== null,
        title: u != null && u.name ? "编辑设备" : "新增设备",
        okText: "保存设备",
        cancelText: "取消",
        onCancel: () => c(null),
        onOk: () => void R(),
        children: /* @__PURE__ */ k(Y, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            V,
            {
              "aria-label": "设备名称",
              placeholder: "设备名称",
              value: l,
              onChange: (T) => d(T.target.value)
            }
          ),
          /* @__PURE__ */ f(
            V,
            {
              "aria-label": "设备地址",
              placeholder: "台账地址 / IP",
              value: h,
              onChange: (T) => v(T.target.value)
            }
          ),
          /* @__PURE__ */ f(
            Ue,
            {
              "aria-label": "设备凭证",
              style: { width: "100%" },
              allowClear: !0,
              placeholder: "凭证（可选）",
              value: g,
              onChange: (T) => p(T),
              options: s.map((T) => ({
                value: T.id,
                label: `${T.name} (${T.kind})`
              }))
            }
          )
        ] })
      }
    )
  ] });
}
const b1 = ["filesystem.local", "filesystem.unc"], _1 = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql"];
function w1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C(""), [u, c] = C(""), [l, d] = C("csv"), [h, v] = C([]), [g, p] = C(null), [_, I] = C(!1);
  we(() => {
    (async () => {
      try {
        n(Jh(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"))), i(Qh(await r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes")));
      } catch (m) {
        p(m instanceof Error ? m.message : String(m));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const A = t.filter((m) => b1.includes(m.type)), b = t.filter((m) => _1.some((R) => m.type === R.split(".")[1])), O = ru(
    () => new Map(a.map((m) => [m.nodeTypeId, m])),
    [a]
  ), M = $(async () => {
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
    I(!0), p(null);
    try {
      const L = `quick-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`, B = `industrial.${t.find((X) => X.id === u).type}`, T = `industrial.reader.${l}`, z = (X, te, P, E, N) => ({ id: X, type: te, config: N, x: P, y: E }), H = (X, te) => {
        var N, le;
        const P = O.get(ge[X]), E = O.get(ge[te]);
        return {
          source: X,
          sourcePort: ((N = P.outputs[0]) == null ? void 0 : N.name) ?? "output",
          target: te,
          targetPort: ((le = E.inputs[0]) == null ? void 0 : le.name) ?? "input"
        };
      }, ue = [
        z("src", B, 80, 120, { resourceId: u }),
        z("read", T, 280, 120, {}),
        ...h.map((X, te) => z(
          `sink${te + 1}`,
          `industrial.sink.${t.find((P) => P.id === X).type}`,
          500,
          80 + te * 120,
          { targetResourceId: X }
        ))
      ], ge = Object.fromEntries(ue.map((X) => [X.id, X.type])), Q = [H("src", "read"), ...h.map((X, te) => H("read", `sink${te + 1}`))], pe = {
        ...ft(L),
        name: s.trim(),
        nodes: ue,
        edges: Q,
        resourceReferences: [u, ...h],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", pe), await r.hubCommand("industrial/publish-workflow", { workflowId: L }), (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(L)}`);
    } catch (R) {
      p(R instanceof Error ? R.message : String(R));
    } finally {
      I(!1);
    }
  }, [r, l, O, s, t, u, h]);
  return /* @__PURE__ */ k(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(U.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ f(U.Text, { type: "secondary", children: "生成标准工作流，可在设计器中继续修改。" }),
    g && /* @__PURE__ */ f(Ee, { type: "error", showIcon: !0, message: g }),
    /* @__PURE__ */ f(
      V,
      {
        "aria-label": "任务名称",
        placeholder: "任务名称",
        value: s,
        onChange: (m) => o(m.target.value)
      }
    ),
    /* @__PURE__ */ k(Y, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Ue,
        {
          "aria-label": "数据来源",
          style: { width: 260 },
          placeholder: "数据来源",
          value: u || void 0,
          onChange: (m) => c(m),
          options: A.map((m) => ({ value: m.id, label: `${m.name} (${m.type})` }))
        }
      ),
      /* @__PURE__ */ f(
        Ue,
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
        onChange: (m) => v(Array.from(m.target.selectedOptions).map((R) => R.value)),
        children: b.map((m) => /* @__PURE__ */ k("option", { value: m.id, children: [
          m.name,
          " (",
          m.type,
          ")"
        ] }, m.id))
      }
    ),
    /* @__PURE__ */ f(F, { type: "primary", loading: _, onClick: () => void M(), children: "创建并发布" })
  ] });
}
const I1 = (e) => {
  const r = ke(e);
  return Array.isArray(r) ? r : [];
}, q1 = () => ({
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
function C1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(null), [s, o] = C(""), [u, c] = C(""), [l, d] = C(""), [h, v] = C(null), g = $(async () => {
    try {
      n(I1(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (I) {
      v(I instanceof Error ? I.message : String(I));
    }
  }, [e == null ? void 0 : e.query, r]);
  we(() => {
    g();
  }, [g]);
  const p = $((I) => {
    const A = I ? { ...I } : q1();
    i(A), o(Object.entries(A.mapping ?? {}).map(([b, O]) => `${b}=${O}`).join(",")), c((A.requiredFields ?? []).join(",")), d((A.metadataRules ?? []).map((b) => `${b.from}|${b.pattern}|${b.key}|${b.required}`).join(`
`)), v(null);
  }, []), _ = $(async () => {
    if (a) {
      if (!a.name.trim()) {
        v("请输入配置名称");
        return;
      }
      v(null);
      try {
        const I = {};
        for (const b of s.split(/[,;]/)) {
          const [O, M] = b.split("=").map((m) => m == null ? void 0 : m.trim());
          O && M && (I[O] = M);
        }
        const A = l.split(/\r?\n/).map((b) => b.split("|")).filter((b) => b.length >= 3 && b[0].trim() && b[1].trim() && b[2].trim()).map((b, O) => {
          var m;
          const M = b[1].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(M);
          } catch (R) {
            throw new Error(`元数据规则第 ${O + 1} 行正则无效：${R instanceof Error ? R.message : String(R)}`);
          }
          return {
            from: b[0].trim(),
            pattern: M,
            key: b[2].trim(),
            required: ((m = b[3]) == null ? void 0 : m.trim()) !== "false"
          };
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
          mapping: I,
          required: u.split(/[,;]/).map((b) => b.trim()).filter(Boolean),
          directoryPattern: a.directoryPattern,
          datePattern: a.datePattern,
          flat: a.flat,
          metadataRules: A
        }), i(null), await g();
      } catch (I) {
        v(I instanceof Error ? I.message : String(I));
      }
    }
  }, [r, a, g, s, l, u]);
  return /* @__PURE__ */ k(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ k(Y, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(U.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ f(F, { type: "primary", onClick: () => p(), children: "新建文件配置" })
    ] }),
    h && /* @__PURE__ */ f(Ee, { type: "error", showIcon: !0, message: h }),
    /* @__PURE__ */ f(
      De,
      {
        rowKey: "id",
        dataSource: t,
        pagination: !1,
        columns: [
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (I, A) => /* @__PURE__ */ f(F, { size: "small", onClick: () => p(A), children: "编辑" }) }
        ]
      }
    ),
    /* @__PURE__ */ f(
      _r,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => i(null),
        onOk: () => void _(),
        children: a && /* @__PURE__ */ k(Y, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            V,
            {
              "aria-label": "配置名称",
              placeholder: "配置名称",
              value: a.name,
              onChange: (I) => i({ ...a, name: I.target.value })
            }
          ),
          /* @__PURE__ */ f(
            V,
            {
              "aria-label": "文件匹配规则",
              placeholder: "文件匹配，例如 *.csv",
              value: a.fileNamePattern,
              onChange: (I) => i({ ...a, fileNamePattern: I.target.value })
            }
          ),
          /* @__PURE__ */ f(
            V,
            {
              "aria-label": "文件格式",
              placeholder: "csv / excel / json",
              value: a.format,
              onChange: (I) => i({ ...a, format: I.target.value })
            }
          ),
          /* @__PURE__ */ f(
            V,
            {
              "aria-label": "分隔符",
              placeholder: "分隔符",
              value: a.delimiter,
              onChange: (I) => i({ ...a, delimiter: I.target.value })
            }
          ),
          /* @__PURE__ */ f(
            V,
            {
              "aria-label": "编码",
              placeholder: "编码",
              value: a.encoding,
              onChange: (I) => i({ ...a, encoding: I.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Hr,
            {
              "aria-label": "首行为表头",
              checked: a.hasHeader,
              onChange: (I) => i({ ...a, hasHeader: I })
            }
          ),
          /* @__PURE__ */ f(
            V,
            {
              "aria-label": "字段映射",
              placeholder: "目标字段=来源字段，逗号分隔",
              value: s,
              onChange: (I) => o(I.target.value)
            }
          ),
          /* @__PURE__ */ f(
            V,
            {
              "aria-label": "必填字段",
              placeholder: "必填字段，逗号分隔",
              value: u,
              onChange: (I) => c(I.target.value)
            }
          ),
          /* @__PURE__ */ f(
            V,
            {
              "aria-label": "日期目录模板",
              placeholder: "YYYY-MM-DD / 留空按递归扫描",
              value: a.directoryPattern,
              onChange: (I) => i({ ...a, directoryPattern: I.target.value })
            }
          ),
          /* @__PURE__ */ f(
            V,
            {
              "aria-label": "日期文件模板",
              placeholder: "yyyyMMdd-*.csv / 留空按文件名解析",
              value: a.datePattern,
              onChange: (I) => i({ ...a, datePattern: I.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Hr,
            {
              "aria-label": "单文件模式",
              checked: a.flat,
              onChange: (I) => i({ ...a, flat: I })
            }
          ),
          /* @__PURE__ */ f(
            V.TextArea,
            {
              "aria-label": "元数据规则",
              rows: 3,
              placeholder: "每行：filename|正则(?P<value>...)|字段名|required",
              value: l,
              onChange: (I) => d(I.target.value)
            }
          )
        ] })
      }
    )
  ] });
}
const ct = (e) => {
  const r = ke(e);
  return Array.isArray(r) ? r : [];
}, E1 = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
});
function S1({ block: e, ctx: r }) {
  var Lr, q, x, J;
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C([]), [l, d] = C([]), [h, v] = C([]), [g, p] = C(), [_, I] = C(1), [A, b] = C("resource-{machine}"), [O, M] = C([]), [m, R] = C(""), [L, G] = C(""), [B, T] = C(null), [z, H] = C(""), [ue, ge] = C(""), [Q, pe] = C(null), [X, te] = C("manual"), [P, E] = C(""), [N, le] = C(""), [ce, xe] = C(""), [Xe, Se] = C(""), [gr, Dr] = C(""), [yr, Sr] = C(""), [He, Rr] = C(null), [Ze, se] = C(null), [Te, ne] = C(null), [de, Ae] = C(1), [ye, $e] = C(""), [Me, W] = C(null), [Pe, he] = C(!1), Ie = $(async () => {
    try {
      n(ct(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/bindings"))), i(ct(await r.hubQuery("industrial/machines"))), o(ct(await r.hubQuery("industrial/file-profiles"))), c(ct(await r.hubQuery("industrial/workflows")));
      try {
        pe(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (y) {
      W(y instanceof Error ? y.message : String(y));
    }
  }, [e == null ? void 0 : e.query, r]);
  we(() => {
    Ie();
  }, [Ie]);
  const ae = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, Fe = () => {
    if (X !== "schedule") return null;
    const y = P.trim().split(/\s+/).filter(Boolean);
    if (y.length < 5 || y.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      N.trim() && new Intl.DateTimeFormat("en-US", { timeZone: N.trim() });
    } catch {
      return `无效的时区：${N}`;
    }
    return null;
  }, Be = $(() => ({
    machineIds: l,
    fileProfileIds: h,
    workflowId: g,
    workflowVersion: _,
    sourceResourcePattern: A,
    targetResourceIds: O,
    triggerKind: X,
    cron: P || null,
    timezone: N || null,
    parameters: Object.fromEntries(gr.split(";").map((y) => y.split("=")).filter((y) => y.length === 2 && y[0].trim() && y[1].trim()).map((y) => [y[0].trim(), y[1].trim()])),
    exclusions: yr.split(/[,\n;]/).map((y) => y.trim()).filter(Boolean)
  }), [P, yr, l, h, gr, A, O, N, X, _, g]), er = $(async (y) => {
    const S = ae();
    await r.hubCommand("industrial/preview-bindings", { ...y, requestId: S });
    const j = await r.hubQuery(`industrial/preview-result/${S}`);
    return Rr(j), j;
  }, [r]), mr = $(async () => {
    var j, oe, Z;
    if (!g || l.length === 0 || h.length === 0 || O.length === 0) {
      W("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const y = Fe();
    if (y) {
      W(y);
      return;
    }
    const S = Be();
    he(!0), W(null);
    try {
      const K = await er(S);
      if ((((j = K == null ? void 0 : K.errors) == null ? void 0 : j.length) ?? 0) > 0 || (((oe = K == null ? void 0 : K.missing) == null ? void 0 : oe.length) ?? 0) > 0 || (((Z = K == null ? void 0 : K.conflicts) == null ? void 0 : Z.length) ?? 0) > 0) {
        W("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      await r.hubCommand("industrial/create-bindings", S), await Ie();
    } catch (K) {
      W(K instanceof Error ? K.message : String(K));
    } finally {
      he(!1);
    }
  }, [Be, r, Ie, l, h, er, O, g]), xr = $(async (y, S) => {
    he(!0), W(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: y.id, enabled: S }), await Ie();
    } catch (j) {
      W(j instanceof Error ? j.message : String(j));
    } finally {
      he(!1);
    }
  }, [r, Ie]), Oe = $(async (y, S) => {
    he(!0), W(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: y.id,
        lookbackDays: S
      }), pe(await r.hubQuery("industrial/binding-status"));
    } catch (j) {
      W(j instanceof Error ? j.message : String(j));
    } finally {
      he(!1);
    }
  }, [r]), We = $(async () => {
    he(!0), W(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: ce }), xe(""), await Ie();
    } catch (y) {
      W(y instanceof Error ? y.message : String(y));
    } finally {
      he(!1);
    }
  }, [r, Ie, ce]), rt = $(async () => {
    he(!0), W(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: Xe }), Se(""), await Ie();
    } catch (y) {
      W(y instanceof Error ? y.message : String(y));
    } finally {
      he(!1);
    }
  }, [r, Ie, Xe]), Mr = $(async (y, S) => {
    if (S) {
      he(!0), W(null);
      try {
        const j = y === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${y}`;
        await r.hubCommand(j, { xlsx: await E1(S) }), await Ie();
      } catch (j) {
        W(j instanceof Error ? j.message : String(j));
      } finally {
        he(!1);
      }
    }
  }, [r, Ie]), jt = $(async () => {
    const y = Fe();
    if (y) {
      W(y);
      return;
    }
    he(!0), W(null);
    try {
      await er(Be());
    } catch (S) {
      W(S instanceof Error ? S.message : String(S));
    } finally {
      he(!1);
    }
  }, [Be, er]), $t = $(async () => {
    he(!0), W(null);
    try {
      const y = ae();
      await r.hubCommand("industrial/preview-import", { csv: Xe, requestId: y }), se(await r.hubQuery(`industrial/preview-result/${y}`));
    } catch (y) {
      W(y instanceof Error ? y.message : String(y));
    } finally {
      he(!1);
    }
  }, [r, Xe]), Ft = $(async () => {
    he(!0), W(null);
    try {
      const y = t.filter((S) => S.workflowId === g).map((S) => S.id);
      await r.hubCommand("industrial/upgrade-binding-version", { ids: y, version: de }), await Ie();
    } catch (y) {
      W(y instanceof Error ? y.message : String(y));
    } finally {
      he(!1);
    }
  }, [t, r, Ie, de, g]), zt = $(async () => {
    he(!0), W(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: m }), R(""), await Ie();
    } catch (y) {
      W(y instanceof Error ? y.message : String(y));
    } finally {
      he(!1);
    }
  }, [r, m, Ie]), Gt = $(async () => {
    W(null);
    try {
      const y = await r.hubQuery("industrial/export-config"), S = (y == null ? void 0 : y.data) ?? y, j = JSON.stringify(S, null, 2);
      G(j), T(S);
      const oe = new Blob([j], { type: "application/json" }), Z = window.URL.createObjectURL(oe), K = document.createElement("a");
      K.href = Z, K.download = `gocordis-industrial-config-v${(S == null ? void 0 : S.formatVersion) ?? 1}.json`, K.click(), window.URL.revokeObjectURL(Z);
    } catch (y) {
      W(y instanceof Error ? y.message : String(y));
    }
  }, [r]), tt = (y) => {
    const S = {};
    for (const j of y.split(/[\n,;]/)) {
      const [oe, Z] = j.split("=").map((K) => K == null ? void 0 : K.trim());
      oe && Z && (S[oe] = Z);
    }
    return S;
  }, Bt = $(async (y) => {
    if (y) {
      W(null);
      try {
        const S = await y.text();
        G(S), T(JSON.parse(S));
      } catch (S) {
        W(S instanceof Error ? S.message : String(S));
      }
    }
  }, []), nt = $(async () => {
    he(!0), W(null), ne(null);
    try {
      const y = JSON.parse(L), S = tt(z), j = tt(ue);
      Object.keys(S).length > 0 && (y.resourceMap = { ...y.resourceMap ?? {}, ...S }), Object.keys(j).length > 0 && (y.credentialMap = { ...y.credentialMap ?? {}, ...j });
      const oe = ae();
      await r.hubCommand("industrial/import-config", { ...y, requestId: oe }), ne(await r.hubQuery(`industrial/preview-result/${oe}`)), await Ie();
    } catch (y) {
      W(y instanceof Error ? y.message : String(y));
    } finally {
      he(!1);
    }
  }, [r, ue, Ie, L, z]);
  return /* @__PURE__ */ k(Y, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(U.Title, { level: 4, style: { margin: 0 }, children: "采集任务绑定" }),
    Me && /* @__PURE__ */ f(Ee, { type: "error", showIcon: !0, message: Me }),
    /* @__PURE__ */ k(Y, { wrap: !0, children: [
      /* @__PURE__ */ f(
        V,
        {
          "aria-label": "工作流 ID",
          placeholder: "工作流 ID",
          value: g ?? "",
          onChange: (y) => p(y.target.value)
        }
      ),
      /* @__PURE__ */ f(
        dt,
        {
          "aria-label": "模板版本",
          min: 1,
          value: _,
          onChange: (y) => I(Number(y) || 1)
        }
      ),
      /* @__PURE__ */ f(
        V,
        {
          "aria-label": "机台 ID 列表",
          placeholder: "机台 ID，逗号分隔",
          value: l.join(","),
          onChange: (y) => d(y.target.value.split(",").map((S) => S.trim()).filter(Boolean))
        }
      ),
      /* @__PURE__ */ f(
        V,
        {
          "aria-label": "文件配置 ID 列表",
          placeholder: "文件配置 ID，逗号分隔",
          value: h.join(","),
          onChange: (y) => v(y.target.value.split(",").map((S) => S.trim()).filter(Boolean))
        }
      ),
      /* @__PURE__ */ f(
        V,
        {
          "aria-label": "目标资源 ID 列表",
          placeholder: "目标资源 ID，逗号分隔",
          value: O.join(","),
          onChange: (y) => M(y.target.value.split(",").map((S) => S.trim()).filter(Boolean))
        }
      ),
      /* @__PURE__ */ k(
        "select",
        {
          "aria-label": "绑定触发策略",
          value: X,
          onChange: (y) => te(y.target.value),
          children: [
            /* @__PURE__ */ f("option", { value: "manual", children: "手动" }),
            /* @__PURE__ */ f("option", { value: "schedule", children: "定时" })
          ]
        }
      ),
      /* @__PURE__ */ f(
        V,
        {
          "aria-label": "绑定 Cron",
          placeholder: "cron（定时策略）",
          value: P,
          onChange: (y) => E(y.target.value)
        }
      ),
      /* @__PURE__ */ f(
        V,
        {
          "aria-label": "绑定时区",
          placeholder: "时区（可选，如 Asia/Shanghai）",
          value: N,
          onChange: (y) => le(y.target.value)
        }
      ),
      /* @__PURE__ */ f(
        V,
        {
          "aria-label": "来源资源模板",
          placeholder: "来源资源模板，{machine} 占位符",
          value: A,
          onChange: (y) => b(y.target.value)
        }
      ),
      /* @__PURE__ */ f(
        V,
        {
          "aria-label": "运行参数",
          placeholder: "运行参数，如 lookbackDays=7;shift=day",
          value: gr,
          onChange: (y) => Dr(y.target.value)
        }
      ),
      /* @__PURE__ */ f(
        V,
        {
          "aria-label": "例外规则",
          placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
          value: yr,
          onChange: (y) => Sr(y.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ k(Y, { wrap: !0, children: [
      /* @__PURE__ */ f(F, { size: "small", onClick: () => d(a.map((y) => y.id)), children: "全选机台" }),
      /* @__PURE__ */ f(F, { size: "small", onClick: () => v(s.map((y) => y.id)), children: "全选文件配置" }),
      /* @__PURE__ */ f(F, { size: "small", onClick: () => {
        d([]), v([]);
      }, children: "清空范围" })
    ] }),
    /* @__PURE__ */ k(Y, { wrap: !0, children: [
      /* @__PURE__ */ f(F, { type: "primary", loading: Pe, onClick: () => void mr(), children: "生成绑定" }),
      /* @__PURE__ */ f(F, { loading: Pe, onClick: () => void jt(), children: "预览绑定" }),
      /* @__PURE__ */ f(F, { loading: Pe, onClick: () => void $t(), children: "预览导入" })
    ] }),
    He && /* @__PURE__ */ f(
      Ee,
      {
        type: "info",
        showIcon: !0,
        "data-testid": "binding-preview-report",
        message: `批量预览：${He.total} 组合，创建 ${He.create}`,
        description: `冲突 ${((Lr = He.conflicts) == null ? void 0 : Lr.length) ?? 0}；缺失 ${((q = He.missing) == null ? void 0 : q.length) ?? 0}；错误 ${((x = He.errors) == null ? void 0 : x.length) ?? 0}`
      }
    ),
    Ze && /* @__PURE__ */ f(
      Ee,
      {
        type: (J = Ze.errors) != null && J.length ? "warning" : "success",
        showIcon: !0,
        "data-testid": "import-preview-report",
        message: `导入预览：${Ze.valid ?? 0}/${Ze.total ?? 0} 行有效`,
        description: (Ze.errors ?? []).map((y, S) => /* @__PURE__ */ k("div", { "data-testid": `import-error-row-${y.row}`, children: [
          "第 ",
          y.row,
          " 行：",
          y.message
        ] }, S))
      }
    ),
    /* @__PURE__ */ k(Y, { wrap: !0, children: [
      /* @__PURE__ */ f(
        dt,
        {
          "aria-label": "升级到模板版本",
          min: 1,
          value: de,
          onChange: (y) => Ae(Number(y) || 1)
        }
      ),
      /* @__PURE__ */ f(F, { loading: Pe, onClick: () => void Ft(), children: "升级当前工作流绑定版本" })
    ] }),
    /* @__PURE__ */ f(U.Title, { level: 5, style: { margin: 0 }, children: "批量导入机台（CSV）" }),
    /* @__PURE__ */ f(
      V.TextArea,
      {
        "aria-label": "机台 CSV",
        rows: 4,
        value: m,
        placeholder: "id,name,endpoint,credentialId",
        onChange: (y) => R(y.target.value)
      }
    ),
    /* @__PURE__ */ f(F, { loading: Pe, onClick: () => void zt(), children: "导入机台" }),
    /* @__PURE__ */ f(
      V.TextArea,
      {
        "aria-label": "文件配置 CSV",
        rows: 3,
        value: ce,
        placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
        onChange: (y) => xe(y.target.value)
      }
    ),
    /* @__PURE__ */ f(F, { loading: Pe, onClick: () => void We(), children: "导入文件配置" }),
    /* @__PURE__ */ f(
      V.TextArea,
      {
        "aria-label": "绑定 CSV",
        rows: 3,
        value: Xe,
        placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
        onChange: (y) => Se(y.target.value)
      }
    ),
    /* @__PURE__ */ f(F, { loading: Pe, onClick: () => void rt(), children: "导入采集绑定" }),
    /* @__PURE__ */ f(U.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
    /* @__PURE__ */ k(Y, { wrap: !0, children: [
      /* @__PURE__ */ k("label", { children: [
        "机台 Excel",
        /* @__PURE__ */ f(
          "input",
          {
            type: "file",
            accept: ".xlsx",
            "aria-label": "机台 Excel 文件",
            onChange: (y) => {
              var S;
              return void Mr("machines", (S = y.target.files) == null ? void 0 : S[0]);
            }
          }
        )
      ] }),
      /* @__PURE__ */ k("label", { children: [
        "文件配置 Excel",
        /* @__PURE__ */ f(
          "input",
          {
            type: "file",
            accept: ".xlsx",
            "aria-label": "文件配置 Excel 文件",
            onChange: (y) => {
              var S;
              return void Mr("profiles", (S = y.target.files) == null ? void 0 : S[0]);
            }
          }
        )
      ] }),
      /* @__PURE__ */ k("label", { children: [
        "采集绑定 Excel",
        /* @__PURE__ */ f(
          "input",
          {
            type: "file",
            accept: ".xlsx",
            "aria-label": "绑定 Excel 文件",
            onChange: (y) => {
              var S;
              return void Mr("bindings", (S = y.target.files) == null ? void 0 : S[0]);
            }
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ f(U.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
    /* @__PURE__ */ k(Y, { wrap: !0, children: [
      /* @__PURE__ */ f(F, { onClick: () => void Gt(), children: "导出配置" }),
      /* @__PURE__ */ f(F, { loading: Pe, onClick: () => void nt(), children: "导入配置" }),
      /* @__PURE__ */ k("label", { children: [
        "上传配置文件",
        /* @__PURE__ */ f(
          "input",
          {
            type: "file",
            accept: ".json,application/json",
            "aria-label": "上传配置文件",
            onChange: (y) => {
              var S;
              return void Bt((S = y.target.files) == null ? void 0 : S[0]);
            }
          }
        )
      ] })
    ] }),
    Te && /* @__PURE__ */ f(
      Ee,
      {
        type: "warning",
        showIcon: !0,
        "data-testid": "config-import-report",
        message: `配置导入：工作流 ${Te.workflows ?? 0} · 机台 ${Te.machines ?? 0} · 资源 ${Te.resources ?? 0} · 绑定 ${Te.bindings ?? 0}`,
        description: Te.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : Te.message
      }
    ),
    (B == null ? void 0 : B.dependencies) && /* @__PURE__ */ f(
      Ee,
      {
        type: "info",
        showIcon: !0,
        "data-testid": "package-dependencies",
        message: `配置包 v${B.formatVersion ?? 1} · ${B.dependencies.length} 项依赖`,
        description: B.dependencies.map((y, S) => /* @__PURE__ */ k("div", { children: [
          y.kind,
          ": ",
          y.id,
          y.version ? ` @ ${y.version}` : ""
        ] }, S))
      }
    ),
    /* @__PURE__ */ f(
      V,
      {
        "aria-label": "资源 ID 映射",
        placeholder: "旧资源ID=新资源ID，逗号或换行分隔",
        value: z,
        onChange: (y) => H(y.target.value)
      }
    ),
    /* @__PURE__ */ f(
      V,
      {
        "aria-label": "凭证别名映射",
        placeholder: "旧凭证ID=新凭证ID",
        value: ue,
        onChange: (y) => ge(y.target.value)
      }
    ),
    /* @__PURE__ */ f(
      V.TextArea,
      {
        "aria-label": "配置包",
        rows: 5,
        value: L,
        placeholder: "导出后可跨环境导入；资源 ID 需自行映射",
        onChange: (y) => G(y.target.value)
      }
    ),
    /* @__PURE__ */ f(
      V,
      {
        "aria-label": "绑定筛选",
        placeholder: "按绑定名称/ID筛选",
        value: ye,
        onChange: (y) => $e(y.target.value)
      }
    ),
    /* @__PURE__ */ f(
      De,
      {
        rowKey: "id",
        dataSource: t.filter((y) => {
          const S = ye.trim().toLocaleLowerCase();
          return S ? [
            y.id,
            y.name,
            y.machineId,
            y.fileProfileId,
            y.workflowId,
            y.workflowVersion,
            y.sourceResourceId,
            ...y.targetResourceIds ?? [],
            ...Object.entries(y.parameters ?? {}).flatMap(([j, oe]) => [j, String(oe)]),
            y.enabled ? "恢复" : "暂停"
          ].some((j) => String(j ?? "").toLocaleLowerCase().includes(S)) : !0;
        }),
        pagination: { pageSize: 20 },
        columns: [
          { title: "绑定", dataIndex: "name" },
          { title: "机台", dataIndex: "machineId" },
          { title: "文件配置", dataIndex: "fileProfileId" },
          { title: "模板版本", dataIndex: "workflowVersion" },
          { title: "运行参数", key: "parameters", render: (y, S) => /* @__PURE__ */ f("span", { "data-testid": `binding-parameters-${S.id}`, children: Object.entries(S.parameters ?? {}).map(([j, oe]) => `${j}=${oe}`).join(";") || "—" }) },
          { title: "状态", dataIndex: "enabled", render: (y, S) => /* @__PURE__ */ k(Y, { children: [
            /* @__PURE__ */ f(F, { size: "small", onClick: () => void xr(S, !S.enabled), children: S.enabled ? "暂停" : "恢复" }),
            /* @__PURE__ */ f(F, { size: "small", onClick: () => void Oe(S, 7), children: "补采 7 天" }),
            /* @__PURE__ */ f(F, { size: "small", onClick: () => void Oe(S, 1), children: "运行" })
          ] }) },
          { title: "排障", key: "diagnostics", render: (y, S) => {
            const j = ((Q == null ? void 0 : Q.runs) ?? []).filter((Z) => Z.workflowId === S.workflowId), oe = ((Q == null ? void 0 : Q.deliveries) ?? []).filter((Z) => Z.status === "Failed");
            return /* @__PURE__ */ k(U.Text, { style: { fontSize: 11 }, children: [
              j.length ? `最近运行 ${j[0].status}` : "暂无运行",
              " · 失败交付 ",
              oe.length
            ] });
          } }
        ]
      }
    )
  ] });
}
const R1 = `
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
function x1(e) {
  mv(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = R1, document.head.appendChild(r));
  const t = ({ ctx: i }) => Ho(l1, { ctx: i });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (i, s) => {
    const o = ({ block: u, ctx: c }) => Ho(s, { block: u, ctx: c });
    return o.displayName = i, e.blocks.register(i, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", c1),
    n("industrial-resource-console", h1),
    n("industrial-credential-console", p1),
    n("industrial-execution-center", v1),
    n("industrial-file-details", g1),
    n("industrial-machine-console", m1),
    n("industrial-collection-wizard", w1),
    n("industrial-file-profiles", C1),
    n("industrial-binding-console", S1)
  ];
  return () => {
    for (const i of a) i == null || i();
    r == null || r.remove();
  };
}
export {
  lg as g,
  x1 as r
};
