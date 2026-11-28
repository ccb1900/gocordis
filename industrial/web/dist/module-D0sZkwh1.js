let jr = null;
function bv(e) {
  jr = e;
}
function Le() {
  if (!jr && typeof globalThis < "u" && (jr = globalThis.__CORDIS_CONSOLE ?? null), !jr)
    throw new Error("[industrial-designer] console facade is not available");
  return jr;
}
const f = (...e) => Le().jsxRuntime.jsx(...e), k = (...e) => Le().jsxRuntime.jsxs(...e), fr = (e) => Le().jsxRuntime.jsx(Le().jsxRuntime.Fragment, e), Ho = (...e) => Le().React.createElement(...e), z = (...e) => Le().React.useCallback(...e), we = (...e) => Le().React.useEffect(...e), ru = (...e) => Le().React.useMemo(...e), xe = (...e) => Le().React.useRef(...e), C = (...e) => Le().React.useState(...e), ge = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, i) => a == null ? void 0 : a[i], Le().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return Ho(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, Ee = ge("Alert"), G = ge("Button"), Eu = ge("Divider"), _v = ge("Drawer"), Gh = ge("Empty"), Wo = Object.assign(ge("Form"), {
  Item: ge("Form.Item"),
  useForm: (...e) => Le().antd.Form.useForm(...e)
}), H = Object.assign(ge("Input"), {
  Number: ge("InputNumber"),
  TextArea: ge("Input.TextArea"),
  Password: ge("Input.Password")
}), dt = ge("InputNumber"), wv = Object.assign(ge("Layout"), {
  Header: ge("Layout.Header"),
  Content: ge("Layout.Content")
}), _r = ge("Modal"), Ue = ge("Select"), X = ge("Space"), Bh = ge("Spin"), Hr = ge("Switch"), De = ge("Table"), Ge = ge("Tag"), W = Object.assign(ge("Typography"), {
  Title: ge("Typography.Title"),
  Text: ge("Typography.Text"),
  Paragraph: ge("Typography.Paragraph")
}), Iv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = Le().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), Uh = 148, Kh = 46, Su = {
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
}, xu = (e) => Su[e] ?? Su[e.split(".")[0]] ?? "#4d6bfe";
function Vh(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function qv(e, r = /* @__PURE__ */ new Map(), t) {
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
          fill: xu(s),
          stroke: o ? "#111111" : xu(s),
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
      id: Vh(a),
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
function Hh(e, r) {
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
function Cv(e, r) {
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
        size: [Uh, Kh],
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
    behaviors: Wh()
  };
}
const Ev = "__industrial_drag_target__", Sv = "__industrial_connect_source__", Ut = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, Ru = (e, r) => {
  var l, d;
  if (r.targetType !== "node" || !((l = r.target) != null && l.id)) return !1;
  const t = ((d = e.gestureOrigin) == null ? void 0 : d.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((h) => String(h.id) === n), i = a == null ? void 0 : a.style;
  if (typeof (i == null ? void 0 : i.x) != "number" || typeof i.y != "number") return !1;
  const [s, o] = e.graph.getCanvasByClient([t.x, t.y]), u = Math.abs(s - i.x), c = Math.abs(o - i.y);
  return Math.abs(u - Uh / 2) <= 14 && c <= Kh / 2 + 10;
};
function Wh(e = {}) {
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
    (d = e.onAlign) == null || d.call(e, Hh(u, i));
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
      state: Ev,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !Ru(e, n) && !Ut(e, n),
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
      state: Sv,
      enable: (n) => Ut(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : Ru(e, n) ? (r.armed = !0, !0) : !1,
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
  } = e, p = xe(null), m = xe(null), T = xe(!1), P = xe(!1), w = xe({ armed: !1 }), O = xe(null), [L, b] = C(null), [S, M] = C([]), B = xe({ onSelect: i, onDropNode: s, onCreateEdge: o, onPositions: u });
  B.current = { onSelect: i, onDropNode: s, onCreateEdge: o, onPositions: u, onSelectIds: c, onSelectEdge: d };
  const U = a.length ? a : n ? [n] : [], _ = ru(
    () => qv(r, t, U),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n]
  ), j = xe(_);
  j.current = _;
  const F = xe(/* @__PURE__ */ new Set());
  F.current = new Set(r.nodes.map((Y) => Y.id)), we(() => {
    const Y = (ee) => {
      ee.code === "Space" && !ee.repeat && (P.current = !0);
    }, ie = (ee) => {
      ee.code === "Space" && (P.current = !1);
    }, V = () => {
      P.current = !1;
    };
    return window.addEventListener("keydown", Y), window.addEventListener("keyup", ie), window.addEventListener("blur", V), () => {
      window.removeEventListener("keydown", Y), window.removeEventListener("keyup", ie), window.removeEventListener("blur", V);
    };
  }, []), we(() => {
    const Y = p.current;
    if (!Y || T.current) return;
    let ie = !1;
    return import("./esm-i8iKK0d7.js").then(({ Graph: V }) => {
      if (ie || !p.current || T.current) return;
      const ee = Cv(j.current, Y), A = new V({
        ...ee,
        behaviors: Wh({
          graph: {
            getNodeData: () => {
              var E;
              return ((E = m.current) == null ? void 0 : E.getNodeData()) ?? [];
            },
            getCanvasByClient: (E) => {
              var de;
              const N = ((de = m.current) == null ? void 0 : de.getCanvasByClient(E)) ?? E;
              return [N[0], N[1]];
            }
          },
          isPanModifier: () => P.current,
          gestureOrigin: () => O.current,
          connectionState: w.current,
          allowedIds: () => F.current,
          onPositions: (E) => B.current.onPositions(E),
          onAlign: (E) => M((N) => E.length > 0 ? E : N),
          onSelectIds: (E) => c == null ? void 0 : c(E),
          onCreateEdge: (E, N) => B.current.onCreateEdge(E, N)
        })
      });
      A.on("node:click", (E) => {
        const N = xv(E);
        N && B.current.onSelect(N);
      }), A.on("edge:click", (E) => {
        var de, fe, Re;
        const N = E;
        (Re = (fe = B.current).onSelectEdge) == null || Re.call(fe, ((de = N.target) == null ? void 0 : de.id) ?? null);
      }), A.on("node:contextmenu", (E) => {
        var de, fe, Re;
        const N = E;
        (de = N.target) != null && de.id && b({
          x: ((fe = N.client) == null ? void 0 : fe.x) ?? 0,
          y: ((Re = N.client) == null ? void 0 : Re.y) ?? 0,
          type: "node",
          id: N.target.id
        });
      }), A.on("edge:contextmenu", (E) => {
        var de, fe, Re;
        const N = E;
        (de = N.target) != null && de.id && b({
          x: ((fe = N.client) == null ? void 0 : fe.x) ?? 0,
          y: ((Re = N.client) == null ? void 0 : Re.y) ?? 0,
          type: "edge",
          id: N.target.id
        });
      }), A.on("canvas:click", () => B.current.onSelect(null)), A.on("pointerdown", (E) => {
        const N = E;
        O.current = N.client ? { x: N.client.x, y: N.client.y } : null;
      }), A.on("pointerup", () => {
        queueMicrotask(() => {
          w.current.armed = !1, O.current = null;
        });
      }), m.current = A, Y.__industrialGraph = A, l == null || l(A), T.current = !0, A.render();
    }), () => {
      ie = !0;
    };
  }, []), we(() => {
    const Y = m.current;
    !Y || !T.current || (Y.setData(_), Y.draw());
  }, [_]), we(() => () => {
    var Y;
    (Y = m.current) == null || Y.destroy(), m.current = null, T.current = !1;
  }, []);
  const Z = () => {
    const Y = m.current;
    if (!Y) return;
    const ie = Y.getNodeData().map((A) => ({
      id: String(A.id),
      data: A.data ?? {},
      style: A.style ?? {}
    })), V = Yo({ nodes: ie }, F.current);
    B.current.onPositions(V);
    const ee = Hh(V);
    M(ee.length > 0 ? ee : ["已对齐到网格"]);
  };
  return /* @__PURE__ */ f("div", { className: "industrial-canvas-wrap", children: /* @__PURE__ */ k("div", { className: "industrial-graph", children: [
    /* @__PURE__ */ f(
      "div",
      {
        ref: p,
        className: "industrial-graph-host",
        onDragOver: (Y) => Y.preventDefault(),
        onDrop: (Y) => {
          Y.preventDefault();
          const ie = Y.dataTransfer.getData("application/x-industrial-node") || Y.dataTransfer.getData("text/plain");
          if (!ie) return;
          const V = m.current, ee = p.current;
          if (!V || !ee) return;
          const A = ee.getBoundingClientRect(), E = V.getCanvasByViewport([
            Y.clientX - A.left,
            Y.clientY - A.top
          ]);
          B.current.onDropNode(ie, E[0], E[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    L && /* @__PURE__ */ f("div", { className: "industrial-context-menu", style: { left: L.x, top: L.y }, children: L.type === "node" ? /* @__PURE__ */ k(fr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        v == null || v(L.id), b(null);
      }, children: "复制节点" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        h == null || h(L.id), b(null);
      }, children: "删除节点" })
    ] }) : /* @__PURE__ */ k(fr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        d == null || d(L.id), b(null);
      }, children: "编辑连线" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        g == null || g(L.id), b(null);
      }, children: "删除连线" })
    ] }) }),
    S.length > 0 && /* @__PURE__ */ k("div", { className: "industrial-align-guide", "data-testid": "align-guide", children: [
      "已对齐 ",
      S.join(" · ")
    ] }),
    /* @__PURE__ */ k("div", { className: "industrial-graph-hint", children: [
      "Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ f("button", { type: "button", "data-testid": "designer-snap", onClick: Z, children: "对齐到网格" })
    ] })
  ] }) });
}
function Tv({ descriptors: e, loading: r, error: t, onAdd: n }) {
  const a = /* @__PURE__ */ new Map();
  for (const s of e) {
    const o = s.category.split(".")[0] || "General", u = a.get(o) ?? [];
    u.push(s), a.set(o, u);
  }
  const i = (s, o) => {
    s.dataTransfer.setData("application/x-industrial-node", o.nodeTypeId), s.dataTransfer.setData("text/plain", o.nodeTypeId), s.dataTransfer.effectAllowed = "copy";
  };
  return /* @__PURE__ */ k("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ f(W.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ f(W.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ f(Bh, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ f(W.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ f(Gh, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([s, o]) => /* @__PURE__ */ k("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ f(W.Text, { strong: !0, style: { fontSize: 12 }, children: s }),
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
              /* @__PURE__ */ f(W.Text, { type: "secondary", style: { fontSize: 11 }, children: u.nodeTypeId })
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
function kv(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function Kt(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: kv(e), x: t, y: n };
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
function Yh(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function Av(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((l) => l.id === r.source), i = e.nodes.find((l) => l.id === r.target);
  if (!a || !i)
    return { definition: e, issue: Ne(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((l) => Yh(l, r)))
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
function Pv(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function Ov(e, r, t) {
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
function Nv(e) {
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
  const s = Nv(e);
  return s && n.push(Ne(`nodes.${s[0]}`, "GRAPH_CYCLE", `cycle: ${s.join(" → ")}`)), n;
}
const Qo = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function Dv(e) {
  const r = Qo(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function Qh(e) {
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
function Mv(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const [n, a] of Object.entries(e))
    if (Qh(a) === "key-value")
      for (const i of Jo(r[n]))
        i.key.trim() && t.add(i.key.trim());
  return [...t];
}
function Lv({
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
        H,
        {
          "aria-label": `${n} ${g + 1}`,
          value: v.key,
          placeholder: n,
          onChange: (p) => d(o.map((m, T) => T === g ? { ...m, key: p.target.value } : m))
        }
      ),
      t && t.length > 0 ? /* @__PURE__ */ f(
        Ue,
        {
          "aria-label": `${a} ${g + 1}`,
          value: v.value || void 0,
          placeholder: a,
          options: t.map((p) => ({ label: p, value: p })),
          onChange: (p) => d(o.map((m, T) => T === g ? { ...m, value: p ?? "" } : m))
        }
      ) : /* @__PURE__ */ f(
        H,
        {
          "aria-label": `${a} ${g + 1}`,
          value: v.value,
          placeholder: a,
          onChange: (p) => d(o.map((m, T) => T === g ? { ...m, value: p.target.value } : m))
        }
      ),
      /* @__PURE__ */ f(
        G,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除 ${g + 1}`,
          onClick: () => d(o.filter((p, m) => m !== g)),
          children: "删"
        }
      )
    ] }, g)),
    /* @__PURE__ */ f(
      G,
      {
        size: "small",
        type: "dashed",
        block: !0,
        onClick: () => d([...o, { key: "", value: "" }]),
        children: "添加字段"
      }
    ),
    h.length > 0 && /* @__PURE__ */ k(W.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      h.join("、")
    ] })
  ] });
}
function $v({ value: e, onChange: r, suggestions: t = [], testId: n }) {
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
        H,
        {
          "aria-label": `字段 ${d + 1}`,
          value: l,
          list: `${n ?? "list"}-suggestions`,
          onChange: (h) => c(i.map((v, g) => g === d ? h.target.value : v))
        }
      ),
      /* @__PURE__ */ f(
        G,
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
    /* @__PURE__ */ f(G, { size: "small", type: "dashed", block: !0, onClick: () => c([...i, ""]), children: "添加字段" }),
    i.length === 0 && /* @__PURE__ */ f(W.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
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
    /* @__PURE__ */ f(H.TextArea, { rows: 5, value: n, onChange: (u) => o(u.target.value) }),
    i && /* @__PURE__ */ f(W.Text, { type: "danger", style: { fontSize: 11 }, children: i })
  ] });
}
function Fv({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: i }) {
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
      W.Text,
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
    /* @__PURE__ */ f(G, { type: "link", size: "small", "data-testid": "resource-picker-create", onClick: i, children: "新建资源" })
  ] });
}
function zv({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: i, config: s, onCreateResource: o }) {
  let u, c = "value";
  switch (Qh(r)) {
    case "resource":
      u = /* @__PURE__ */ f(
        Fv,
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
        Lv,
        {
          testId: `field-${e}`,
          valueOptions: Dv(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      u = /* @__PURE__ */ f($v, { testId: `field-${e}`, suggestions: Mv(i, s) });
      break;
    case "json":
      u = /* @__PURE__ */ f(jv, {});
      break;
    default:
      u = /* @__PURE__ */ f(H, { placeholder: r.description });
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
function Gv(e) {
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
    sampleLines: m
  } = e, [T] = Wo.useForm(), [P, w] = C("{}"), [O, L] = C(null), [b, S] = C(), [M, B] = C(), [U, _] = C(!1), [j, F] = C(!1);
  we(() => {
    T.setFieldsValue((r == null ? void 0 : r.config) ?? {}), w(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), L(null);
  }, [T, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const Z = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), K = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), Y = () => {
    if (K.length > 0) {
      T.validateFields().then((A) => u(Pv((r == null ? void 0 : r.config) ?? {}, A)));
      return;
    }
    try {
      const A = JSON.parse(P);
      if (A === null || typeof A != "object" || Array.isArray(A))
        throw new Error("配置必须是 JSON 对象");
      L(null), u(A);
    } catch (A) {
      L(A.message);
    }
  }, V = (r && !U ? a.map((A, E) => ({ edge: A, index: E })).filter(({ edge: A }) => A.source === r.id || A.target === r.id) : a.map((A, E) => ({ edge: A, index: E }))).map(({ edge: A, index: E }) => ({
    ...A,
    index: E,
    key: `${E}:${A.source}->${A.target}`
  })), ee = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (A, E) => /* @__PURE__ */ f(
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
      render: (A, E) => /* @__PURE__ */ f(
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
      render: (A, E) => {
        const N = i.get(E.source), de = i.get(E.target);
        return /* @__PURE__ */ k("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ f(
            Ue,
            {
              size: "small",
              value: E.sourcePort,
              style: { width: 110 },
              onChange: (fe) => h(E.index, { ...E, sourcePort: fe }),
              options: ((N == null ? void 0 : N.outputs) ?? []).map((fe) => ({ label: `${fe.name} (${fe.type})`, value: fe.name }))
            }
          ),
          /* @__PURE__ */ f(
            Ue,
            {
              size: "small",
              value: E.targetPort,
              style: { width: 110 },
              onChange: (fe) => h(E.index, { ...E, targetPort: fe }),
              options: ((de == null ? void 0 : de.inputs) ?? []).map((fe) => ({ label: `${fe.name} (${fe.type})`, value: fe.name }))
            }
          )
        ] });
      }
    },
    {
      title: "",
      key: "actions",
      width: 44,
      render: (A, E) => /* @__PURE__ */ f(G, { danger: !0, size: "small", type: "text", onClick: () => l(E.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ k("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ f(Gh, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ k(fr, { children: [
      /* @__PURE__ */ f(W.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ f(W.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ f(W.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ k(X, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ f(Ge, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ k(Ge, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((A) => /* @__PURE__ */ k(Ge, { color: A.required ? "red" : "default", children: [
          "输入 ",
          A.name,
          " · ",
          A.type
        ] }, `in-${A.name}`)),
        t == null ? void 0 : t.outputs.map((A) => /* @__PURE__ */ k(Ge, { color: "green", children: [
          "输出 ",
          A.name,
          " · ",
          A.type
        ] }, `out-${A.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && m && m.length > 0 && /* @__PURE__ */ k(fr, { children: [
        /* @__PURE__ */ f(W.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ f("pre", { className: "industrial-sample-preview", children: m.join(`
`) })
      ] }),
      /* @__PURE__ */ f(Wo, { form: T, layout: "vertical", size: "small", style: { marginTop: 12 }, children: K.map(([A, E]) => /* @__PURE__ */ f(
        zv,
        {
          name: A,
          schema: E,
          required: Z.has(A),
          resources: s,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: g
        },
        A
      )) }),
      K.length === 0 && /* @__PURE__ */ f(W.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ f(G, { type: "link", size: "small", onClick: () => F((A) => !A), children: j ? "收起高级配置" : "高级配置" }),
      j && /* @__PURE__ */ k(fr, { children: [
        /* @__PURE__ */ f(W.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ f(
          H.TextArea,
          {
            rows: 8,
            value: P,
            style: { marginTop: 6 },
            onChange: (A) => w(A.target.value)
          }
        ),
        O && /* @__PURE__ */ f(W.Text, { type: "danger", style: { fontSize: 12 }, children: O }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ k(W.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ f(G, { type: "primary", block: !0, onClick: Y, children: "应用配置" }),
      /* @__PURE__ */ f(G, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: c, children: "删除节点" })
    ] }),
    p && (() => {
      const A = a.findIndex((N) => `e:${N.source}:${N.sourcePort}>${N.target}:${N.targetPort}` === p);
      if (A < 0) return null;
      const E = a[A];
      return /* @__PURE__ */ f(
        Ee,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${E.source}.${E.sourcePort} → ${E.target}.${E.targetPort}`,
          description: /* @__PURE__ */ f(G, { size: "small", danger: !0, onClick: () => l(A), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ k(Eu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      V.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ f(G, { type: "link", size: "small", onClick: () => _((A) => !A), children: U ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ k(X, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ k(
        "select",
        {
          "aria-label": "连线起点",
          value: b ?? "",
          onChange: (A) => S(A.target.value || void 0),
          children: [
            /* @__PURE__ */ f("option", { value: "", children: "起点节点" }),
            n.map((A) => /* @__PURE__ */ f("option", { value: A.id, children: A.id }, A.id))
          ]
        }
      ),
      /* @__PURE__ */ k(
        "select",
        {
          "aria-label": "连线终点",
          value: M ?? "",
          onChange: (A) => B(A.target.value || void 0),
          children: [
            /* @__PURE__ */ f("option", { value: "", children: "终点节点" }),
            n.map((A) => /* @__PURE__ */ f("option", { value: A.id, children: A.id }, A.id))
          ]
        }
      ),
      /* @__PURE__ */ f(
        G,
        {
          size: "small",
          disabled: !b || !M || b === M,
          onClick: () => {
            b && M && d(b, M);
          },
          children: "添加连线"
        }
      )
    ] }),
    a.length === 0 ? /* @__PURE__ */ f(W.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ f(De, { size: "small", columns: ee, dataSource: V, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ k(fr, { children: [
      /* @__PURE__ */ k(Eu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((A, E) => /* @__PURE__ */ k("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ f(Ge, { color: "red", children: A.code }),
        /* @__PURE__ */ k(
          W.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const N = /^nodes\.([^.]+)/.exec(A.path);
              N && v(N[1]);
            },
            children: [
              A.path,
              ": ",
              A.message
            ]
          }
        )
      ] }, `${A.path}-${E}`))
    ] })
  ] });
}
const Bv = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class Uv extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const ue = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, qe = (e) => Array.isArray(e) ? e : [], D = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", me = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, I = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function ke(e) {
  const r = ue(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new Uv(`${r.code}: ${r.message}`);
  return e;
}
function Kv(e) {
  const r = D(e).trim().toLowerCase();
  return Bv.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function Vv(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = ue(e), t = D(I(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: Kv(I(r, "type", "portType", "dataType")),
    required: I(r, "required", "isRequired") === !0
  } : null;
}
function Au(e) {
  const r = qe(e).map(Vv).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const Hv = (e) => {
  const r = ue(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function Wv(e) {
  const r = ue(e), t = D(I(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: D(I(r, "name", "title"), t),
    description: D(I(r, "description", "desc")),
    category: D(I(r, "category", "group"), "General"),
    icon: D(I(r, "icon"), "AppstoreOutlined"),
    version: D(I(r, "version"), "1.0.0"),
    inputs: Au(I(r, "inputs", "inputPorts", "input_ports")),
    outputs: Au(I(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: Hv(I(r, "configurationSchema", "configSchema", "schema")),
    activityType: D(I(r, "activityType", "activity_type")),
    dependencies: qe(I(r, "dependencies")).map((n) => D(n)).filter(Boolean)
  } : null;
}
function Jh(e) {
  const r = ke(e), t = Array.isArray(r) ? r : qe(I(ue(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(Wv).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function Xh(e) {
  const r = ke(e), t = Array.isArray(r) ? r : qe(I(ue(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const i = ue(a), s = D(I(i, "id")).trim();
    return !s || n.has(s) ? null : (n.add(s), {
      id: s,
      name: D(I(i, "name"), s),
      type: D(I(i, "type"), "unknown"),
      enabled: i.enabled !== !1,
      credentialId: typeof i.credentialId == "string" ? i.credentialId : null,
      credentialName: typeof i.credentialName == "string" ? i.credentialName : null
    });
  }).filter((a) => a !== null);
}
function Zh(e) {
  const r = ue(e), t = D(I(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: D(I(r, "name", "title"), t),
    version: me(I(r, "version"), 1)
  } : null;
}
function ep(e) {
  const r = ke(e);
  return (Array.isArray(r) ? r : qe(I(ue(r), "workflows", "items"))).map(Zh).filter((n) => n !== null);
}
function pt(e) {
  const r = ue(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function Yv(e) {
  const r = ue(e), t = D(I(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = ue(I(r, "position", "layout"));
  return {
    id: t,
    type: D(I(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: pt(I(r, "config", "configuration")),
    x: me(I(r, "x") ?? I(n, "x"), 0),
    y: me(I(r, "y") ?? I(n, "y"), 0)
  };
}
function Qv(e) {
  const r = ue(e), t = D(I(r, "source", "from", "sourceId")).trim(), n = D(I(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: D(I(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: D(I(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function Pu(e) {
  const r = ke(e), t = ue(r), n = Zh(t) ?? { workflowId: "", name: "", version: 1 }, a = qe(I(t, "nodes")).map(Yv).filter((u) => u !== null), i = qe(I(t, "edges")).map(Qv).filter((u) => u !== null), s = ue(I(t, "trigger")), o = {
    kind: D(I(s, "kind", "type"), "manual"),
    cron: I(s, "cron") === void 0 ? null : D(s.cron),
    eventName: I(s, "eventName", "event_name") === void 0 ? null : D(I(s, "eventName", "event_name")),
    config: pt(I(s, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: i,
    trigger: o,
    resourceReferences: qe(I(t, "resourceReferences", "resource_references")).map((u) => D(u)).filter(Boolean),
    layout: pt(I(t, "layout"))
  };
}
const Tr = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function Jv(e) {
  const r = ke(e);
  return (Array.isArray(r) ? r : qe(I(ue(r), "resources", "items"))).map((n) => {
    const a = ue(n), i = I(a, "credentialId", "credential_id");
    return {
      id: D(I(a, "id"), "—"),
      name: D(I(a, "name"), "—"),
      type: D(I(a, "type"), "—"),
      provider: D(I(a, "provider"), "—"),
      enabled: Tr(I(a, "enabled")),
      credentialId: i == null ? null : D(i),
      credentialName: I(a, "credentialName") == null ? null : D(I(a, "credentialName")),
      config: pt(I(a, "config", "configuration"))
    };
  });
}
function rp(e) {
  const r = ke(e);
  return (Array.isArray(r) ? r : qe(I(ue(r), "credentials", "items"))).map((n) => {
    const a = ue(n);
    return {
      id: D(I(a, "id"), "—"),
      name: D(I(a, "name"), "—"),
      kind: D(I(a, "kind"), "—"),
      version: me(I(a, "version"))
    };
  });
}
function Xv(e) {
  const r = ke(e);
  return (Array.isArray(r) ? r : qe(I(ue(r), "tests", "items"))).map((n) => {
    const a = ue(n);
    return {
      resourceId: D(I(a, "resourceId", "resource_id"), "—"),
      ok: Tr(I(a, "ok")),
      detail: D(I(a, "detail"), "")
    };
  });
}
const tp = (e) => {
  if (e == null) return null;
  const r = ue(e);
  return Object.keys(r).length === 0 ? null : {
    code: D(I(r, "code"), "OTHER"),
    message: D(I(r, "message"), ""),
    action: D(I(r, "action"), "")
  };
};
function Zv(e) {
  const r = ke(e);
  return qe(I(ue(r), "triggers", "items")).map((n) => {
    const a = ue(n), i = (s) => I(a, s) == null ? null : D(I(a, s));
    return {
      workflowId: D(I(a, "workflowId", "workflow_id"), "—"),
      version: me(I(a, "version")),
      kind: D(I(a, "kind"), "manual"),
      cron: i("cron"),
      eventName: i("eventName"),
      timezone: i("timezone"),
      resourceId: i("resourceId"),
      nextRun: i("nextRun"),
      lastStatus: i("lastStatus"),
      lastStartedAt: i("lastStartedAt"),
      lastFireStatus: i("lastFireStatus"),
      lastFireDueAt: i("lastFireDueAt"),
      lastFireAttempts: I(a, "lastFireAttempts") == null ? null : me(I(a, "lastFireAttempts")),
      skippedFires: I(a, "skippedFires") == null ? null : me(I(a, "skippedFires")),
      backlogTruncated: I(a, "backlogTruncated") == null ? null : I(a, "backlogTruncated") === !0,
      lastError: i("lastError")
    };
  });
}
function eg(e) {
  if (e == null) return null;
  const r = ke(e), t = ue(r);
  if (Object.keys(t).length === 0) return null;
  const n = qe(I(t, "files")).map((i) => {
    const s = ue(i);
    return {
      path: D(I(s, "path"), "—"),
      sourceDate: D(I(s, "sourceDate"), ""),
      inLedger: Tr(I(s, "inLedger")),
      expectedTargets: me(I(s, "expectedTargets")),
      succeededTargets: me(I(s, "succeededTargets")),
      incompleteTargets: me(I(s, "incompleteTargets")),
      missingTargets: D(I(s, "missingTargets"), ""),
      wouldSkip: Tr(I(s, "wouldSkip")),
      wouldCollect: Tr(I(s, "wouldCollect")),
      duplicateRisk: Tr(I(s, "duplicateRisk"))
    };
  }), a = ue(I(t, "summary"));
  return {
    resourceId: D(I(t, "resourceId"), "—"),
    from: D(I(t, "from"), ""),
    to: D(I(t, "to"), ""),
    files: n,
    summary: {
      discovered: me(I(a, "discovered")),
      alreadyComplete: me(I(a, "alreadyComplete")),
      needsCollection: me(I(a, "needsCollection")),
      duplicateRisk: me(I(a, "duplicateRisk"))
    }
  };
}
function rg(e) {
  const r = ke(e);
  return (Array.isArray(r) ? r : qe(I(ue(r), "files", "items"))).map((n) => {
    const a = ue(n);
    return {
      id: D(I(a, "id"), "—"),
      path: D(I(a, "path"), "—"),
      identityKey: D(I(a, "identityKey"), ""),
      sourceResourceId: D(I(a, "sourceResourceId"), ""),
      length: me(I(a, "length")),
      sourceDate: D(I(a, "sourceDate"), ""),
      collectedAt: D(I(a, "collectedAt"), ""),
      status: D(I(a, "status"), "—"),
      deliveries: qe(I(a, "deliveries")).map((i) => {
        const s = ue(i);
        return {
          id: D(I(s, "id"), "—"),
          collectionFileId: D(I(s, "collectionFileId"), ""),
          targetId: D(I(s, "targetId"), "—"),
          targetKind: D(I(s, "targetKind"), "record"),
          status: D(I(s, "status"), "—"),
          attempts: me(I(s, "attempts")),
          records: me(I(s, "records")),
          error: I(s, "error") == null ? null : D(I(s, "error")),
          accepted: me(I(s, "accepted")),
          rejected: me(I(s, "rejected")),
          warnings: me(I(s, "warnings")),
          diagnosis: tp(I(s, "diagnosis"))
        };
      })
    };
  });
}
function tg(e) {
  const r = ke(e), t = ue(r), n = qe(I(t, "runs")).map((i) => {
    const s = ue(i);
    return {
      id: D(I(s, "id"), "—"),
      workflowId: D(I(s, "workflowId", "workflow_id"), "—"),
      status: D(I(s, "status"), "—"),
      startedAt: D(I(s, "startedAt", "started_at"), ""),
      finishedAt: I(s, "finishedAt", "finished_at") == null ? null : D(I(s, "finishedAt", "finished_at")),
      error: I(s, "error") == null ? null : D(I(s, "error"))
    };
  }), a = qe(I(t, "deliveries")).map((i) => {
    const s = ue(i);
    return {
      id: D(I(s, "id"), "—"),
      collectionFileId: D(I(s, "collectionFileId", "collection_file_id"), ""),
      targetId: D(I(s, "targetId", "target_id"), "—"),
      targetKind: D(I(s, "targetKind", "target_kind"), "record"),
      status: D(I(s, "status"), "—"),
      attempts: me(I(s, "attempts")),
      records: me(I(s, "records")),
      error: I(s, "error") == null ? null : D(I(s, "error")),
      diagnosis: tp(I(s, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function ng(e) {
  if (e == null) return null;
  const r = ke(e), t = ue(r);
  if (Object.keys(t).length === 0) return null;
  const n = qe(I(t, "nodes")).slice(0, 64).map((a) => {
    const i = ue(a);
    return {
      nodeId: D(I(i, "nodeId", "node_id"), "—"),
      status: D(I(i, "status"), "—"),
      records: me(I(i, "records")),
      files: me(I(i, "files")),
      error: I(i, "error") == null ? null : D(I(i, "error"), void 0),
      samples: qe(I(i, "samples")).slice(0, 3).map((s) => D(s))
    };
  });
  return {
    status: D(I(t, "status"), "—"),
    error: I(t, "error") == null ? null : D(I(t, "error"), void 0),
    executed: qe(I(t, "executed")).map((a) => D(a)),
    instanceId: I(t, "instanceId") == null ? null : D(I(t, "instanceId"), void 0),
    definitionId: I(t, "definitionId") == null ? null : D(I(t, "definitionId"), void 0),
    nodes: n
  };
}
const ag = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], ig = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function sg({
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
    e && i.hubQuery("industrial/trigger-status").then((p) => l(Zv(p))).catch((p) => h(p instanceof Error ? p.message : String(p)));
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
        var p, m;
        if (o.kind === "schedule" && !((p = o.cron) != null && p.trim())) {
          h("定时运行需要填写 cron 表达式");
          return;
        }
        if (o.kind === "event" && !((m = o.eventName) != null && m.trim())) {
          h("事件触发需要填写事件名称");
          return;
        }
        if (o.kind === "file" && !Ou(o)) {
          h("监听单个文件需要选择运行资源");
          return;
        }
        h(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ k(X, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ k(X, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(W.Text, { children: "触发方式" }),
          /* @__PURE__ */ f(X, { wrap: !0, children: ag.map((p) => /* @__PURE__ */ f(
            G,
            {
              type: o.kind === p.value ? "primary" : "default",
              onClick: () => u({ ...o, kind: p.value }),
              children: p.label
            },
            p.value
          )) })
        ] }),
        /* @__PURE__ */ f(X, { wrap: !0, children: /* @__PURE__ */ f(
          Ue,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: Ou(o),
            options: n.map((p) => ({ value: p, label: p })),
            onChange: (p) => u({
              ...o,
              config: { ...o.config, resourceId: p ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ k(X, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(W.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ k(X, { wrap: !0, children: [
            /* @__PURE__ */ f(W.Text, { children: "常用" }),
            ig.map((p) => /* @__PURE__ */ f(
              G,
              {
                size: "small",
                onClick: () => u({ ...o, cron: p.cron }),
                children: p.label
              },
              p.cron
            ))
          ] }),
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "Cron 表达式",
              placeholder: "分 时 日 月 周，例如 0 2 * * *",
              value: o.cron ?? "",
              onChange: (p) => u({ ...o, cron: p.target.value })
            }
          ),
          /* @__PURE__ */ f(
            H,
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
            H,
            {
              "aria-label": "事件名称",
              placeholder: "事件名称",
              value: o.eventName ?? "",
              onChange: (p) => u({ ...o, eventName: p.target.value })
            }
          ),
          /* @__PURE__ */ k(W.Text, { type: "secondary", children: [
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
                render: (p, m) => m.lastFireStatus ? `${m.lastFireStatus} · ${m.lastFireDueAt ?? "—"} · ${m.lastFireAttempts ?? 0} 次` + (m.skippedFires ? ` · 跳过≥${m.skippedFires}` : "") + (m.backlogTruncated ? " · 积压扫描截断" : "") : "—"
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
function Ou(e) {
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
  const [s, o] = C(null), [u, c] = C(null), [l, d] = C(!1), h = z(async () => {
    d(!0), c(null);
    try {
      await t.hubCommand("industrial/preview-backfill", {
        workflowId: n,
        resourceId: a,
        lookbackDays: i
      }), o(eg(await t.hubQuery("industrial/backfill-preview")));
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
        /* @__PURE__ */ f(G, { loading: l, onClick: () => void h(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ f(G, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ k(X, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ k(X, { children: [
          /* @__PURE__ */ k(G, { type: "primary", loading: l, onClick: () => void h(), children: [
            "扫描最近 ",
            i,
            " 天"
          ] }),
          /* @__PURE__ */ k(W.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        u && /* @__PURE__ */ f(Ee, { type: "error", showIcon: !0, message: u }),
        s && /* @__PURE__ */ k(fr, { children: [
          /* @__PURE__ */ k(W.Text, { children: [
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
var Yt, Nu;
function cg() {
  if (Nu) return Yt;
  Nu = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return Yt = e, Yt;
}
var Qt, Du;
function kr() {
  if (Du) return Qt;
  Du = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return Qt = e, Qt;
}
var Jt, Mu;
function bt() {
  if (Mu) return Jt;
  Mu = 1;
  var e = kr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return Jt = r, Jt;
}
var Xt, Lu;
function dg() {
  if (Lu) return Xt;
  Lu = 1;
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
var Zt, $u;
function fg() {
  if ($u) return Zt;
  $u = 1;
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
var rn, Fu;
function pg() {
  if (Fu) return rn;
  Fu = 1;
  var e = bt();
  function r(t, n) {
    var a = this.__data__, i = e(a, t);
    return i < 0 ? (++this.size, a.push([t, n])) : a[i][1] = n, this;
  }
  return rn = r, rn;
}
var tn, zu;
function _t() {
  if (zu) return tn;
  zu = 1;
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
var nn, Gu;
function vg() {
  if (Gu) return nn;
  Gu = 1;
  var e = _t();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return nn = r, nn;
}
var an, Bu;
function gg() {
  if (Bu) return an;
  Bu = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return an = e, an;
}
var sn, Uu;
function yg() {
  if (Uu) return sn;
  Uu = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return sn = e, sn;
}
var on, Ku;
function mg() {
  if (Ku) return on;
  Ku = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return on = e, on;
}
var un, Vu;
function np() {
  if (Vu) return un;
  Vu = 1;
  var e = typeof st == "object" && st && st.Object === Object && st;
  return un = e, un;
}
var ln, Hu;
function Qe() {
  if (Hu) return ln;
  Hu = 1;
  var e = np(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return ln = t, ln;
}
var cn, Wu;
function Ar() {
  if (Wu) return cn;
  Wu = 1;
  var e = Qe(), r = e.Symbol;
  return cn = r, cn;
}
var dn, Yu;
function bg() {
  if (Yu) return dn;
  Yu = 1;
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
var fn, Qu;
function _g() {
  if (Qu) return fn;
  Qu = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return fn = t, fn;
}
var hn, Ju;
function wr() {
  if (Ju) return hn;
  Ju = 1;
  var e = Ar(), r = bg(), t = _g(), n = "[object Null]", a = "[object Undefined]", i = e ? e.toStringTag : void 0;
  function s(o) {
    return o == null ? o === void 0 ? a : n : i && i in Object(o) ? r(o) : t(o);
  }
  return hn = s, hn;
}
var pn, Xu;
function Ke() {
  if (Xu) return pn;
  Xu = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return pn = e, pn;
}
var vn, Zu;
function Qr() {
  if (Zu) return vn;
  Zu = 1;
  var e = wr(), r = Ke(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", i = "[object Proxy]";
  function s(o) {
    if (!r(o))
      return !1;
    var u = e(o);
    return u == n || u == a || u == t || u == i;
  }
  return vn = s, vn;
}
var gn, el;
function wg() {
  if (el) return gn;
  el = 1;
  var e = Qe(), r = e["__core-js_shared__"];
  return gn = r, gn;
}
var yn, rl;
function Ig() {
  if (rl) return yn;
  rl = 1;
  var e = wg(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return yn = t, yn;
}
var mn, tl;
function ap() {
  if (tl) return mn;
  tl = 1;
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
var bn, nl;
function qg() {
  if (nl) return bn;
  nl = 1;
  var e = Qr(), r = Ig(), t = Ke(), n = ap(), a = /[\\^$.*+?()[\]{}|]/g, i = /^\[object .+?Constructor\]$/, s = Function.prototype, o = Object.prototype, u = s.toString, c = o.hasOwnProperty, l = RegExp(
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
var _n, al;
function Cg() {
  if (al) return _n;
  al = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return _n = e, _n;
}
var wn, il;
function Ir() {
  if (il) return wn;
  il = 1;
  var e = qg(), r = Cg();
  function t(n, a) {
    var i = r(n, a);
    return e(i) ? i : void 0;
  }
  return wn = t, wn;
}
var In, sl;
function au() {
  if (sl) return In;
  sl = 1;
  var e = Ir(), r = Qe(), t = e(r, "Map");
  return In = t, In;
}
var qn, ol;
function wt() {
  if (ol) return qn;
  ol = 1;
  var e = Ir(), r = e(Object, "create");
  return qn = r, qn;
}
var Cn, ul;
function Eg() {
  if (ul) return Cn;
  ul = 1;
  var e = wt();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Cn = r, Cn;
}
var En, ll;
function Sg() {
  if (ll) return En;
  ll = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return En = e, En;
}
var Sn, cl;
function xg() {
  if (cl) return Sn;
  cl = 1;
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
var xn, dl;
function Rg() {
  if (dl) return xn;
  dl = 1;
  var e = wt(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var i = this.__data__;
    return e ? i[a] !== void 0 : t.call(i, a);
  }
  return xn = n, xn;
}
var Rn, fl;
function Tg() {
  if (fl) return Rn;
  fl = 1;
  var e = wt(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var i = this.__data__;
    return this.size += this.has(n) ? 0 : 1, i[n] = e && a === void 0 ? r : a, this;
  }
  return Rn = t, Rn;
}
var Tn, hl;
function kg() {
  if (hl) return Tn;
  hl = 1;
  var e = Eg(), r = Sg(), t = xg(), n = Rg(), a = Tg();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, Tn = i, Tn;
}
var kn, pl;
function Ag() {
  if (pl) return kn;
  pl = 1;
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
var An, vl;
function Pg() {
  if (vl) return An;
  vl = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return An = e, An;
}
var Pn, gl;
function It() {
  if (gl) return Pn;
  gl = 1;
  var e = Pg();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Pn = r, Pn;
}
var On, yl;
function Og() {
  if (yl) return On;
  yl = 1;
  var e = It();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return On = r, On;
}
var Nn, ml;
function Ng() {
  if (ml) return Nn;
  ml = 1;
  var e = It();
  function r(t) {
    return e(this, t).get(t);
  }
  return Nn = r, Nn;
}
var Dn, bl;
function Dg() {
  if (bl) return Dn;
  bl = 1;
  var e = It();
  function r(t) {
    return e(this, t).has(t);
  }
  return Dn = r, Dn;
}
var Mn, _l;
function Mg() {
  if (_l) return Mn;
  _l = 1;
  var e = It();
  function r(t, n) {
    var a = e(this, t), i = a.size;
    return a.set(t, n), this.size += a.size == i ? 0 : 1, this;
  }
  return Mn = r, Mn;
}
var Ln, wl;
function iu() {
  if (wl) return Ln;
  wl = 1;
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
var $n, Il;
function Lg() {
  if (Il) return $n;
  Il = 1;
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
  return $n = a, $n;
}
var jn, ql;
function qt() {
  if (ql) return jn;
  ql = 1;
  var e = _t(), r = vg(), t = gg(), n = yg(), a = mg(), i = Lg();
  function s(o) {
    var u = this.__data__ = new e(o);
    this.size = u.size;
  }
  return s.prototype.clear = r, s.prototype.delete = t, s.prototype.get = n, s.prototype.has = a, s.prototype.set = i, jn = s, jn;
}
var Fn, Cl;
function su() {
  if (Cl) return Fn;
  Cl = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return Fn = e, Fn;
}
var zn, El;
function ip() {
  if (El) return zn;
  El = 1;
  var e = Ir(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return zn = r, zn;
}
var Gn, Sl;
function Ct() {
  if (Sl) return Gn;
  Sl = 1;
  var e = ip();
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
var Bn, xl;
function Et() {
  if (xl) return Bn;
  xl = 1;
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
var Kn, Tl;
function $g() {
  if (Tl) return Kn;
  Tl = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return Kn = e, Kn;
}
var Vn, kl;
function nr() {
  if (kl) return Vn;
  kl = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return Vn = e, Vn;
}
var Hn, Al;
function jg() {
  if (Al) return Hn;
  Al = 1;
  var e = wr(), r = nr(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return Hn = n, Hn;
}
var Wn, Pl;
function Xr() {
  if (Pl) return Wn;
  Pl = 1;
  var e = jg(), r = nr(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, i = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(s) {
    return r(s) && n.call(s, "callee") && !a.call(s, "callee");
  };
  return Wn = i, Wn;
}
var Yn, Ol;
function Ce() {
  if (Ol) return Yn;
  Ol = 1;
  var e = Array.isArray;
  return Yn = e, Yn;
}
var zr = { exports: {} }, Qn, Nl;
function Fg() {
  if (Nl) return Qn;
  Nl = 1;
  function e() {
    return !1;
  }
  return Qn = e, Qn;
}
zr.exports;
var Dl;
function Pr() {
  return Dl || (Dl = 1, function(e, r) {
    var t = Qe(), n = Fg(), a = r && !r.nodeType && r, i = a && !0 && e && !e.nodeType && e, s = i && i.exports === a, o = s ? t.Buffer : void 0, u = o ? o.isBuffer : void 0, c = u || n;
    e.exports = c;
  }(zr, zr.exports)), zr.exports;
}
var Jn, Ml;
function St() {
  if (Ml) return Jn;
  Ml = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var i = typeof n;
    return a = a ?? e, !!a && (i == "number" || i != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return Jn = t, Jn;
}
var Xn, Ll;
function ou() {
  if (Ll) return Xn;
  Ll = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return Xn = r, Xn;
}
var Zn, $l;
function zg() {
  if ($l) return Zn;
  $l = 1;
  var e = wr(), r = ou(), t = nr(), n = "[object Arguments]", a = "[object Array]", i = "[object Boolean]", s = "[object Date]", o = "[object Error]", u = "[object Function]", c = "[object Map]", l = "[object Number]", d = "[object Object]", h = "[object RegExp]", v = "[object Set]", g = "[object String]", p = "[object WeakMap]", m = "[object ArrayBuffer]", T = "[object DataView]", P = "[object Float32Array]", w = "[object Float64Array]", O = "[object Int8Array]", L = "[object Int16Array]", b = "[object Int32Array]", S = "[object Uint8Array]", M = "[object Uint8ClampedArray]", B = "[object Uint16Array]", U = "[object Uint32Array]", _ = {};
  _[P] = _[w] = _[O] = _[L] = _[b] = _[S] = _[M] = _[B] = _[U] = !0, _[n] = _[a] = _[m] = _[i] = _[T] = _[s] = _[o] = _[u] = _[c] = _[l] = _[d] = _[h] = _[v] = _[g] = _[p] = !1;
  function j(F) {
    return t(F) && r(F.length) && !!_[e(F)];
  }
  return Zn = j, Zn;
}
var ea, jl;
function xt() {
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
var Fl;
function uu() {
  return Fl || (Fl = 1, function(e, r) {
    var t = np(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, i = a && a.exports === n, s = i && t.process, o = function() {
      try {
        var u = a && a.require && a.require("util").types;
        return u || s && s.binding && s.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(Gr, Gr.exports)), Gr.exports;
}
var ra, zl;
function Zr() {
  if (zl) return ra;
  zl = 1;
  var e = zg(), r = xt(), t = uu(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return ra = a, ra;
}
var ta, Gl;
function sp() {
  if (Gl) return ta;
  Gl = 1;
  var e = $g(), r = Xr(), t = Ce(), n = Pr(), a = St(), i = Zr(), s = Object.prototype, o = s.hasOwnProperty;
  function u(c, l) {
    var d = t(c), h = !d && r(c), v = !d && !h && n(c), g = !d && !h && !v && i(c), p = d || h || v || g, m = p ? e(c.length, String) : [], T = m.length;
    for (var P in c)
      (l || o.call(c, P)) && !(p && // Safari 9 has enumerable `arguments.length` in strict mode.
      (P == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      v && (P == "offset" || P == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      g && (P == "buffer" || P == "byteLength" || P == "byteOffset") || // Skip index properties.
      a(P, T))) && m.push(P);
    return m;
  }
  return ta = u, ta;
}
var na, Bl;
function Rt() {
  if (Bl) return na;
  Bl = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return na = r, na;
}
var aa, Ul;
function op() {
  if (Ul) return aa;
  Ul = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return aa = e, aa;
}
var ia, Kl;
function Gg() {
  if (Kl) return ia;
  Kl = 1;
  var e = op(), r = e(Object.keys, Object);
  return ia = r, ia;
}
var sa, Vl;
function lu() {
  if (Vl) return sa;
  Vl = 1;
  var e = Rt(), r = Gg(), t = Object.prototype, n = t.hasOwnProperty;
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
var oa, Hl;
function ur() {
  if (Hl) return oa;
  Hl = 1;
  var e = Qr(), r = ou();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return oa = t, oa;
}
var ua, Wl;
function vr() {
  if (Wl) return ua;
  Wl = 1;
  var e = sp(), r = lu(), t = ur();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return ua = n, ua;
}
var la, Yl;
function Bg() {
  if (Yl) return la;
  Yl = 1;
  var e = Jr(), r = vr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return la = t, la;
}
var ca, Ql;
function Ug() {
  if (Ql) return ca;
  Ql = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return ca = e, ca;
}
var da, Jl;
function Kg() {
  if (Jl) return da;
  Jl = 1;
  var e = Ke(), r = Rt(), t = Ug(), n = Object.prototype, a = n.hasOwnProperty;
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
var fa, Xl;
function qr() {
  if (Xl) return fa;
  Xl = 1;
  var e = sp(), r = Kg(), t = ur();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return fa = n, fa;
}
var ha, Zl;
function Vg() {
  if (Zl) return ha;
  Zl = 1;
  var e = Jr(), r = qr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return ha = t, ha;
}
var Br = { exports: {} };
Br.exports;
var ec;
function up() {
  return ec || (ec = 1, function(e, r) {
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
var pa, rc;
function lp() {
  if (rc) return pa;
  rc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return pa = e, pa;
}
var va, tc;
function cp() {
  if (tc) return va;
  tc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, i = 0, s = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (s[i++] = o);
    }
    return s;
  }
  return va = e, va;
}
var ga, nc;
function dp() {
  if (nc) return ga;
  nc = 1;
  function e() {
    return [];
  }
  return ga = e, ga;
}
var ya, ac;
function cu() {
  if (ac) return ya;
  ac = 1;
  var e = cp(), r = dp(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, i = a ? function(s) {
    return s == null ? [] : (s = Object(s), e(a(s), function(o) {
      return n.call(s, o);
    }));
  } : r;
  return ya = i, ya;
}
var ma, ic;
function Hg() {
  if (ic) return ma;
  ic = 1;
  var e = Jr(), r = cu();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return ma = t, ma;
}
var ba, sc;
function du() {
  if (sc) return ba;
  sc = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, i = r.length; ++n < a; )
      r[i + n] = t[n];
    return r;
  }
  return ba = e, ba;
}
var _a, oc;
function Tt() {
  if (oc) return _a;
  oc = 1;
  var e = op(), r = e(Object.getPrototypeOf, Object);
  return _a = r, _a;
}
var wa, uc;
function fp() {
  if (uc) return wa;
  uc = 1;
  var e = du(), r = Tt(), t = cu(), n = dp(), a = Object.getOwnPropertySymbols, i = a ? function(s) {
    for (var o = []; s; )
      e(o, t(s)), s = r(s);
    return o;
  } : n;
  return wa = i, wa;
}
var Ia, lc;
function Wg() {
  if (lc) return Ia;
  lc = 1;
  var e = Jr(), r = fp();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Ia = t, Ia;
}
var qa, cc;
function hp() {
  if (cc) return qa;
  cc = 1;
  var e = du(), r = Ce();
  function t(n, a, i) {
    var s = a(n);
    return r(n) ? s : e(s, i(n));
  }
  return qa = t, qa;
}
var Ca, dc;
function pp() {
  if (dc) return Ca;
  dc = 1;
  var e = hp(), r = cu(), t = vr();
  function n(a) {
    return e(a, t, r);
  }
  return Ca = n, Ca;
}
var Ea, fc;
function Yg() {
  if (fc) return Ea;
  fc = 1;
  var e = hp(), r = fp(), t = qr();
  function n(a) {
    return e(a, t, r);
  }
  return Ea = n, Ea;
}
var Sa, hc;
function Qg() {
  if (hc) return Sa;
  hc = 1;
  var e = Ir(), r = Qe(), t = e(r, "DataView");
  return Sa = t, Sa;
}
var xa, pc;
function Jg() {
  if (pc) return xa;
  pc = 1;
  var e = Ir(), r = Qe(), t = e(r, "Promise");
  return xa = t, xa;
}
var Ra, vc;
function vp() {
  if (vc) return Ra;
  vc = 1;
  var e = Ir(), r = Qe(), t = e(r, "Set");
  return Ra = t, Ra;
}
var Ta, gc;
function Xg() {
  if (gc) return Ta;
  gc = 1;
  var e = Ir(), r = Qe(), t = e(r, "WeakMap");
  return Ta = t, Ta;
}
var ka, yc;
function Or() {
  if (yc) return ka;
  yc = 1;
  var e = Qg(), r = au(), t = Jg(), n = vp(), a = Xg(), i = wr(), s = ap(), o = "[object Map]", u = "[object Object]", c = "[object Promise]", l = "[object Set]", d = "[object WeakMap]", h = "[object DataView]", v = s(e), g = s(r), p = s(t), m = s(n), T = s(a), P = i;
  return (e && P(new e(new ArrayBuffer(1))) != h || r && P(new r()) != o || t && P(t.resolve()) != c || n && P(new n()) != l || a && P(new a()) != d) && (P = function(w) {
    var O = i(w), L = O == u ? w.constructor : void 0, b = L ? s(L) : "";
    if (b)
      switch (b) {
        case v:
          return h;
        case g:
          return o;
        case p:
          return c;
        case m:
          return l;
        case T:
          return d;
      }
    return O;
  }), ka = P, ka;
}
var Aa, mc;
function Zg() {
  if (mc) return Aa;
  mc = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, i = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (i.index = n.index, i.input = n.input), i;
  }
  return Aa = t, Aa;
}
var Pa, bc;
function gp() {
  if (bc) return Pa;
  bc = 1;
  var e = Qe(), r = e.Uint8Array;
  return Pa = r, Pa;
}
var Oa, _c;
function fu() {
  if (_c) return Oa;
  _c = 1;
  var e = gp();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Oa = r, Oa;
}
var Na, wc;
function ey() {
  if (wc) return Na;
  wc = 1;
  var e = fu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return Na = r, Na;
}
var Da, Ic;
function ry() {
  if (Ic) return Da;
  Ic = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Da = r, Da;
}
var Ma, qc;
function ty() {
  if (qc) return Ma;
  qc = 1;
  var e = Ar(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return Ma = n, Ma;
}
var La, Cc;
function yp() {
  if (Cc) return La;
  Cc = 1;
  var e = fu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return La = r, La;
}
var $a, Ec;
function ny() {
  if (Ec) return $a;
  Ec = 1;
  var e = fu(), r = ey(), t = ry(), n = ty(), a = yp(), i = "[object Boolean]", s = "[object Date]", o = "[object Map]", u = "[object Number]", c = "[object RegExp]", l = "[object Set]", d = "[object String]", h = "[object Symbol]", v = "[object ArrayBuffer]", g = "[object DataView]", p = "[object Float32Array]", m = "[object Float64Array]", T = "[object Int8Array]", P = "[object Int16Array]", w = "[object Int32Array]", O = "[object Uint8Array]", L = "[object Uint8ClampedArray]", b = "[object Uint16Array]", S = "[object Uint32Array]";
  function M(B, U, _) {
    var j = B.constructor;
    switch (U) {
      case v:
        return e(B);
      case i:
      case s:
        return new j(+B);
      case g:
        return r(B, _);
      case p:
      case m:
      case T:
      case P:
      case w:
      case O:
      case L:
      case b:
      case S:
        return a(B, _);
      case o:
        return new j();
      case u:
      case d:
        return new j(B);
      case c:
        return t(B);
      case l:
        return new j();
      case h:
        return n(B);
    }
  }
  return $a = M, $a;
}
var ja, Sc;
function mp() {
  if (Sc) return ja;
  Sc = 1;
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
  return ja = t, ja;
}
var Fa, xc;
function bp() {
  if (xc) return Fa;
  xc = 1;
  var e = mp(), r = Tt(), t = Rt();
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
var Ga, Tc;
function iy() {
  if (Tc) return Ga;
  Tc = 1;
  var e = ay(), r = xt(), t = uu(), n = t && t.isMap, a = n ? r(n) : e;
  return Ga = a, Ga;
}
var Ba, kc;
function sy() {
  if (kc) return Ba;
  kc = 1;
  var e = Or(), r = nr(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return Ba = n, Ba;
}
var Ua, Ac;
function oy() {
  if (Ac) return Ua;
  Ac = 1;
  var e = sy(), r = xt(), t = uu(), n = t && t.isSet, a = n ? r(n) : e;
  return Ua = a, Ua;
}
var Ka, Pc;
function _p() {
  if (Pc) return Ka;
  Pc = 1;
  var e = qt(), r = su(), t = Et(), n = Bg(), a = Vg(), i = up(), s = lp(), o = Hg(), u = Wg(), c = pp(), l = Yg(), d = Or(), h = Zg(), v = ny(), g = bp(), p = Ce(), m = Pr(), T = iy(), P = Ke(), w = oy(), O = vr(), L = qr(), b = 1, S = 2, M = 4, B = "[object Arguments]", U = "[object Array]", _ = "[object Boolean]", j = "[object Date]", F = "[object Error]", Z = "[object Function]", K = "[object GeneratorFunction]", Y = "[object Map]", ie = "[object Number]", V = "[object Object]", ee = "[object RegExp]", A = "[object Set]", E = "[object String]", N = "[object Symbol]", de = "[object WeakMap]", fe = "[object ArrayBuffer]", Re = "[object DataView]", Xe = "[object Float32Array]", Se = "[object Float64Array]", gr = "[object Int8Array]", Dr = "[object Int16Array]", yr = "[object Int32Array]", Sr = "[object Uint8Array]", He = "[object Uint8ClampedArray]", xr = "[object Uint16Array]", Ze = "[object Uint32Array]", le = {};
  le[B] = le[U] = le[fe] = le[Re] = le[_] = le[j] = le[Xe] = le[Se] = le[gr] = le[Dr] = le[yr] = le[Y] = le[ie] = le[V] = le[ee] = le[A] = le[E] = le[N] = le[Sr] = le[He] = le[xr] = le[Ze] = !0, le[F] = le[Z] = le[de] = !1;
  function Te(se, he, Ae, ye, je, Me) {
    var J, Pe = he & b, ve = he & S, Ie = he & M;
    if (Ae && (J = je ? Ae(se, ye, je, Me) : Ae(se)), J !== void 0)
      return J;
    if (!P(se))
      return se;
    var oe = p(se);
    if (oe) {
      if (J = h(se), !Pe)
        return s(se, J);
    } else {
      var Fe = d(se), Be = Fe == Z || Fe == K;
      if (m(se))
        return i(se, Pe);
      if (Fe == V || Fe == B || Be && !je) {
        if (J = ve || Be ? {} : g(se), !Pe)
          return ve ? u(se, a(J, se)) : o(se, n(J, se));
      } else {
        if (!le[Fe])
          return je ? se : {};
        J = v(se, Fe, Pe);
      }
    }
    Me || (Me = new e());
    var er = Me.get(se);
    if (er)
      return er;
    Me.set(se, J), w(se) ? se.forEach(function(Oe) {
      J.add(Te(Oe, he, Ae, Oe, se, Me));
    }) : T(se) && se.forEach(function(Oe, We) {
      J.set(We, Te(Oe, he, Ae, We, se, Me));
    });
    var mr = Ie ? ve ? l : c : ve ? L : O, Rr = oe ? void 0 : mr(se);
    return r(Rr || se, function(Oe, We) {
      Rr && (We = Oe, Oe = se[We]), t(J, We, Te(Oe, he, Ae, We, se, Me));
    }), J;
  }
  return Ka = Te, Ka;
}
var Va, Oc;
function uy() {
  if (Oc) return Va;
  Oc = 1;
  var e = _p(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return Va = t, Va;
}
var Ha, Nc;
function hu() {
  if (Nc) return Ha;
  Nc = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return Ha = e, Ha;
}
var Wa, Dc;
function ly() {
  if (Dc) return Wa;
  Dc = 1;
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
var Ya, Mc;
function pu() {
  if (Mc) return Ya;
  Mc = 1;
  var e = ly(), r = e();
  return Ya = r, Ya;
}
var Qa, Lc;
function vu() {
  if (Lc) return Qa;
  Lc = 1;
  var e = pu(), r = vr();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return Qa = t, Qa;
}
var Ja, $c;
function cy() {
  if ($c) return Ja;
  $c = 1;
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
var Za, Fc;
function Cr() {
  if (Fc) return Za;
  Fc = 1;
  function e(r) {
    return r;
  }
  return Za = e, Za;
}
var ei, zc;
function wp() {
  if (zc) return ei;
  zc = 1;
  var e = Cr();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return ei = r, ei;
}
var ri, Gc;
function Ip() {
  if (Gc) return ri;
  Gc = 1;
  var e = su(), r = kt(), t = wp(), n = Ce();
  function a(i, s) {
    var o = n(i) ? e : r;
    return o(i, t(s));
  }
  return ri = a, ri;
}
var ti, Bc;
function qp() {
  return Bc || (Bc = 1, ti = Ip()), ti;
}
var ni, Uc;
function dy() {
  if (Uc) return ni;
  Uc = 1;
  var e = kt();
  function r(t, n) {
    var a = [];
    return e(t, function(i, s, o) {
      n(i, s, o) && a.push(i);
    }), a;
  }
  return ni = r, ni;
}
var ai, Kc;
function fy() {
  if (Kc) return ai;
  Kc = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return ai = r, ai;
}
var ii, Vc;
function hy() {
  if (Vc) return ii;
  Vc = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return ii = e, ii;
}
var si, Hc;
function Cp() {
  if (Hc) return si;
  Hc = 1;
  var e = iu(), r = fy(), t = hy();
  function n(a) {
    var i = -1, s = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++i < s; )
      this.add(a[i]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, si = n, si;
}
var oi, Wc;
function py() {
  if (Wc) return oi;
  Wc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return oi = e, oi;
}
var ui, Yc;
function Ep() {
  if (Yc) return ui;
  Yc = 1;
  function e(r, t) {
    return r.has(t);
  }
  return ui = e, ui;
}
var li, Qc;
function Sp() {
  if (Qc) return li;
  Qc = 1;
  var e = Cp(), r = py(), t = Ep(), n = 1, a = 2;
  function i(s, o, u, c, l, d) {
    var h = u & n, v = s.length, g = o.length;
    if (v != g && !(h && g > v))
      return !1;
    var p = d.get(s), m = d.get(o);
    if (p && m)
      return p == o && m == s;
    var T = -1, P = !0, w = u & a ? new e() : void 0;
    for (d.set(s, o), d.set(o, s); ++T < v; ) {
      var O = s[T], L = o[T];
      if (c)
        var b = h ? c(L, O, T, o, s, d) : c(O, L, T, s, o, d);
      if (b !== void 0) {
        if (b)
          continue;
        P = !1;
        break;
      }
      if (w) {
        if (!r(o, function(S, M) {
          if (!t(w, M) && (O === S || l(O, S, u, c, d)))
            return w.push(M);
        })) {
          P = !1;
          break;
        }
      } else if (!(O === L || l(O, L, u, c, d))) {
        P = !1;
        break;
      }
    }
    return d.delete(s), d.delete(o), P;
  }
  return li = i, li;
}
var ci, Jc;
function vy() {
  if (Jc) return ci;
  Jc = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, i) {
      n[++t] = [i, a];
    }), n;
  }
  return ci = e, ci;
}
var di, Xc;
function gu() {
  if (Xc) return di;
  Xc = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return di = e, di;
}
var fi, Zc;
function gy() {
  if (Zc) return fi;
  Zc = 1;
  var e = Ar(), r = gp(), t = kr(), n = Sp(), a = vy(), i = gu(), s = 1, o = 2, u = "[object Boolean]", c = "[object Date]", l = "[object Error]", d = "[object Map]", h = "[object Number]", v = "[object RegExp]", g = "[object Set]", p = "[object String]", m = "[object Symbol]", T = "[object ArrayBuffer]", P = "[object DataView]", w = e ? e.prototype : void 0, O = w ? w.valueOf : void 0;
  function L(b, S, M, B, U, _, j) {
    switch (M) {
      case P:
        if (b.byteLength != S.byteLength || b.byteOffset != S.byteOffset)
          return !1;
        b = b.buffer, S = S.buffer;
      case T:
        return !(b.byteLength != S.byteLength || !_(new r(b), new r(S)));
      case u:
      case c:
      case h:
        return t(+b, +S);
      case l:
        return b.name == S.name && b.message == S.message;
      case v:
      case p:
        return b == S + "";
      case d:
        var F = a;
      case g:
        var Z = B & s;
        if (F || (F = i), b.size != S.size && !Z)
          return !1;
        var K = j.get(b);
        if (K)
          return K == S;
        B |= o, j.set(b, S);
        var Y = n(F(b), F(S), B, U, _, j);
        return j.delete(b), Y;
      case m:
        if (O)
          return O.call(b) == O.call(S);
    }
    return !1;
  }
  return fi = L, fi;
}
var hi, ed;
function yy() {
  if (ed) return hi;
  ed = 1;
  var e = pp(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(i, s, o, u, c, l) {
    var d = o & r, h = e(i), v = h.length, g = e(s), p = g.length;
    if (v != p && !d)
      return !1;
    for (var m = v; m--; ) {
      var T = h[m];
      if (!(d ? T in s : n.call(s, T)))
        return !1;
    }
    var P = l.get(i), w = l.get(s);
    if (P && w)
      return P == s && w == i;
    var O = !0;
    l.set(i, s), l.set(s, i);
    for (var L = d; ++m < v; ) {
      T = h[m];
      var b = i[T], S = s[T];
      if (u)
        var M = d ? u(S, b, T, s, i, l) : u(b, S, T, i, s, l);
      if (!(M === void 0 ? b === S || c(b, S, o, u, l) : M)) {
        O = !1;
        break;
      }
      L || (L = T == "constructor");
    }
    if (O && !L) {
      var B = i.constructor, U = s.constructor;
      B != U && "constructor" in i && "constructor" in s && !(typeof B == "function" && B instanceof B && typeof U == "function" && U instanceof U) && (O = !1);
    }
    return l.delete(i), l.delete(s), O;
  }
  return hi = a, hi;
}
var pi, rd;
function my() {
  if (rd) return pi;
  rd = 1;
  var e = qt(), r = Sp(), t = gy(), n = yy(), a = Or(), i = Ce(), s = Pr(), o = Zr(), u = 1, c = "[object Arguments]", l = "[object Array]", d = "[object Object]", h = Object.prototype, v = h.hasOwnProperty;
  function g(p, m, T, P, w, O) {
    var L = i(p), b = i(m), S = L ? l : a(p), M = b ? l : a(m);
    S = S == c ? d : S, M = M == c ? d : M;
    var B = S == d, U = M == d, _ = S == M;
    if (_ && s(p)) {
      if (!s(m))
        return !1;
      L = !0, B = !1;
    }
    if (_ && !B)
      return O || (O = new e()), L || o(p) ? r(p, m, T, P, w, O) : t(p, m, S, T, P, w, O);
    if (!(T & u)) {
      var j = B && v.call(p, "__wrapped__"), F = U && v.call(m, "__wrapped__");
      if (j || F) {
        var Z = j ? p.value() : p, K = F ? m.value() : m;
        return O || (O = new e()), w(Z, K, T, P, O);
      }
    }
    return _ ? (O || (O = new e()), n(p, m, T, P, w, O)) : !1;
  }
  return pi = g, pi;
}
var vi, td;
function xp() {
  if (td) return vi;
  td = 1;
  var e = my(), r = nr();
  function t(n, a, i, s, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, i, s, t, o);
  }
  return vi = t, vi;
}
var gi, nd;
function by() {
  if (nd) return gi;
  nd = 1;
  var e = qt(), r = xp(), t = 1, n = 2;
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
        var m = new e();
        if (u)
          var T = u(g, p, v, i, s, m);
        if (!(T === void 0 ? r(p, g, t | n, u, m) : T))
          return !1;
      }
    }
    return !0;
  }
  return gi = a, gi;
}
var yi, ad;
function Rp() {
  if (ad) return yi;
  ad = 1;
  var e = Ke();
  function r(t) {
    return t === t && !e(t);
  }
  return yi = r, yi;
}
var mi, id;
function _y() {
  if (id) return mi;
  id = 1;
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
var bi, sd;
function Tp() {
  if (sd) return bi;
  sd = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return bi = e, bi;
}
var _i, od;
function wy() {
  if (od) return _i;
  od = 1;
  var e = by(), r = _y(), t = Tp();
  function n(a) {
    var i = r(a);
    return i.length == 1 && i[0][2] ? t(i[0][0], i[0][1]) : function(s) {
      return s === a || e(s, a, i);
    };
  }
  return _i = n, _i;
}
var wi, ud;
function Nr() {
  if (ud) return wi;
  ud = 1;
  var e = wr(), r = nr(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return wi = n, wi;
}
var Ii, ld;
function yu() {
  if (ld) return Ii;
  ld = 1;
  var e = Ce(), r = Nr(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(i, s) {
    if (e(i))
      return !1;
    var o = typeof i;
    return o == "number" || o == "symbol" || o == "boolean" || i == null || r(i) ? !0 : n.test(i) || !t.test(i) || s != null && i in Object(s);
  }
  return Ii = a, Ii;
}
var qi, cd;
function Iy() {
  if (cd) return qi;
  cd = 1;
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
var Ci, dd;
function qy() {
  if (dd) return Ci;
  dd = 1;
  var e = Iy(), r = 500;
  function t(n) {
    var a = e(n, function(s) {
      return i.size === r && i.clear(), s;
    }), i = a.cache;
    return a;
  }
  return Ci = t, Ci;
}
var Ei, fd;
function Cy() {
  if (fd) return Ei;
  fd = 1;
  var e = qy(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var i = [];
    return a.charCodeAt(0) === 46 && i.push(""), a.replace(r, function(s, o, u, c) {
      i.push(u ? c.replace(t, "$1") : o || s);
    }), i;
  });
  return Ei = n, Ei;
}
var Si, hd;
function At() {
  if (hd) return Si;
  hd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, i = Array(a); ++n < a; )
      i[n] = t(r[n], n, r);
    return i;
  }
  return Si = e, Si;
}
var xi, pd;
function Ey() {
  if (pd) return xi;
  pd = 1;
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
  return xi = s, xi;
}
var Ri, vd;
function kp() {
  if (vd) return Ri;
  vd = 1;
  var e = Ey();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return Ri = r, Ri;
}
var Ti, gd;
function Pt() {
  if (gd) return Ti;
  gd = 1;
  var e = Ce(), r = yu(), t = Cy(), n = kp();
  function a(i, s) {
    return e(i) ? i : r(i, s) ? [i] : t(n(i));
  }
  return Ti = a, Ti;
}
var ki, yd;
function et() {
  if (yd) return ki;
  yd = 1;
  var e = Nr();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return ki = r, ki;
}
var Ai, md;
function Ot() {
  if (md) return Ai;
  md = 1;
  var e = Pt(), r = et();
  function t(n, a) {
    a = e(a, n);
    for (var i = 0, s = a.length; n != null && i < s; )
      n = n[r(a[i++])];
    return i && i == s ? n : void 0;
  }
  return Ai = t, Ai;
}
var Pi, bd;
function Sy() {
  if (bd) return Pi;
  bd = 1;
  var e = Ot();
  function r(t, n, a) {
    var i = t == null ? void 0 : e(t, n);
    return i === void 0 ? a : i;
  }
  return Pi = r, Pi;
}
var Oi, _d;
function xy() {
  if (_d) return Oi;
  _d = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Oi = e, Oi;
}
var Ni, wd;
function Ap() {
  if (wd) return Ni;
  wd = 1;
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
var Di, Id;
function Pp() {
  if (Id) return Di;
  Id = 1;
  var e = xy(), r = Ap();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Di = t, Di;
}
var Mi, qd;
function Ry() {
  if (qd) return Mi;
  qd = 1;
  var e = xp(), r = Sy(), t = Pp(), n = yu(), a = Rp(), i = Tp(), s = et(), o = 1, u = 2;
  function c(l, d) {
    return n(l) && a(d) ? i(s(l), d) : function(h) {
      var v = r(h, l);
      return v === void 0 && v === d ? t(h, l) : e(d, v, o | u);
    };
  }
  return Mi = c, Mi;
}
var Li, Cd;
function Op() {
  if (Cd) return Li;
  Cd = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Li = e, Li;
}
var $i, Ed;
function Ty() {
  if (Ed) return $i;
  Ed = 1;
  var e = Ot();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return $i = r, $i;
}
var ji, Sd;
function ky() {
  if (Sd) return ji;
  Sd = 1;
  var e = Op(), r = Ty(), t = yu(), n = et();
  function a(i) {
    return t(i) ? e(n(i)) : r(i);
  }
  return ji = a, ji;
}
var Fi, xd;
function lr() {
  if (xd) return Fi;
  xd = 1;
  var e = wy(), r = Ry(), t = Cr(), n = Ce(), a = ky();
  function i(s) {
    return typeof s == "function" ? s : s == null ? t : typeof s == "object" ? n(s) ? r(s[0], s[1]) : e(s) : a(s);
  }
  return Fi = i, Fi;
}
var zi, Rd;
function Np() {
  if (Rd) return zi;
  Rd = 1;
  var e = cp(), r = dy(), t = lr(), n = Ce();
  function a(i, s) {
    var o = n(i) ? e : r;
    return o(i, t(s, 3));
  }
  return zi = a, zi;
}
var Gi, Td;
function Ay() {
  if (Td) return Gi;
  Td = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return Gi = t, Gi;
}
var Bi, kd;
function Dp() {
  if (kd) return Bi;
  kd = 1;
  var e = Ay(), r = Ap();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Bi = t, Bi;
}
var Ui, Ad;
function Py() {
  if (Ad) return Ui;
  Ad = 1;
  var e = lu(), r = Or(), t = Xr(), n = Ce(), a = ur(), i = Pr(), s = Rt(), o = Zr(), u = "[object Map]", c = "[object Set]", l = Object.prototype, d = l.hasOwnProperty;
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
var Ki, Pd;
function Mp() {
  if (Pd) return Ki;
  Pd = 1;
  function e(r) {
    return r === void 0;
  }
  return Ki = e, Ki;
}
var Vi, Od;
function Lp() {
  if (Od) return Vi;
  Od = 1;
  var e = kt(), r = ur();
  function t(n, a) {
    var i = -1, s = r(n) ? Array(n.length) : [];
    return e(n, function(o, u, c) {
      s[++i] = a(o, u, c);
    }), s;
  }
  return Vi = t, Vi;
}
var Hi, Nd;
function $p() {
  if (Nd) return Hi;
  Nd = 1;
  var e = At(), r = lr(), t = Lp(), n = Ce();
  function a(i, s) {
    var o = n(i) ? e : t;
    return o(i, r(s, 3));
  }
  return Hi = a, Hi;
}
var Wi, Dd;
function Oy() {
  if (Dd) return Wi;
  Dd = 1;
  function e(r, t, n, a) {
    var i = -1, s = r == null ? 0 : r.length;
    for (a && s && (n = r[++i]); ++i < s; )
      n = t(n, r[i], i, r);
    return n;
  }
  return Wi = e, Wi;
}
var Yi, Md;
function Ny() {
  if (Md) return Yi;
  Md = 1;
  function e(r, t, n, a, i) {
    return i(r, function(s, o, u) {
      n = a ? (a = !1, s) : t(n, s, o, u);
    }), n;
  }
  return Yi = e, Yi;
}
var Qi, Ld;
function jp() {
  if (Ld) return Qi;
  Ld = 1;
  var e = Oy(), r = kt(), t = lr(), n = Ny(), a = Ce();
  function i(s, o, u) {
    var c = a(s) ? e : n, l = arguments.length < 3;
    return c(s, t(o, 4), u, l, r);
  }
  return Qi = i, Qi;
}
var Ji, $d;
function Dy() {
  if ($d) return Ji;
  $d = 1;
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
  var e = Op(), r = e("length");
  return Xi = r, Xi;
}
var Zi, Fd;
function Ly() {
  if (Fd) return Zi;
  Fd = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, i = "\\ufe0e\\ufe0f", s = "\\u200d", o = RegExp("[" + s + e + a + i + "]");
  function u(c) {
    return o.test(c);
  }
  return Zi = u, Zi;
}
var es, zd;
function $y() {
  if (zd) return es;
  zd = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, i = "\\ufe0e\\ufe0f", s = "[" + e + "]", o = "[" + a + "]", u = "\\ud83c[\\udffb-\\udfff]", c = "(?:" + o + "|" + u + ")", l = "[^" + e + "]", d = "(?:\\ud83c[\\udde6-\\uddff]){2}", h = "[\\ud800-\\udbff][\\udc00-\\udfff]", v = "\\u200d", g = c + "?", p = "[" + i + "]?", m = "(?:" + v + "(?:" + [l, d, h].join("|") + ")" + p + g + ")*", T = p + g + m, P = "(?:" + [l + o + "?", o, d, h, s].join("|") + ")", w = RegExp(u + "(?=" + u + ")|" + P + T, "g");
  function O(L) {
    for (var b = w.lastIndex = 0; w.test(L); )
      ++b;
    return b;
  }
  return es = O, es;
}
var rs, Gd;
function jy() {
  if (Gd) return rs;
  Gd = 1;
  var e = My(), r = Ly(), t = $y();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return rs = n, rs;
}
var ts, Bd;
function Fy() {
  if (Bd) return ts;
  Bd = 1;
  var e = lu(), r = Or(), t = ur(), n = Dy(), a = jy(), i = "[object Map]", s = "[object Set]";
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
var ns, Ud;
function zy() {
  if (Ud) return ns;
  Ud = 1;
  var e = su(), r = mp(), t = vu(), n = lr(), a = Tt(), i = Ce(), s = Pr(), o = Qr(), u = Ke(), c = Zr();
  function l(d, h, v) {
    var g = i(d), p = g || s(d) || c(d);
    if (h = n(h, 4), v == null) {
      var m = d && d.constructor;
      p ? v = g ? new m() : [] : u(d) ? v = o(m) ? r(a(d)) : {} : v = {};
    }
    return (p ? e : t)(d, function(T, P, w) {
      return h(v, T, P, w);
    }), v;
  }
  return ns = l, ns;
}
var as, Kd;
function Gy() {
  if (Kd) return as;
  Kd = 1;
  var e = Ar(), r = Xr(), t = Ce(), n = e ? e.isConcatSpreadable : void 0;
  function a(i) {
    return t(i) || r(i) || !!(n && i && i[n]);
  }
  return as = a, as;
}
var is, Vd;
function mu() {
  if (Vd) return is;
  Vd = 1;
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
var ss, Hd;
function By() {
  if (Hd) return ss;
  Hd = 1;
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
var os, Wd;
function Fp() {
  if (Wd) return os;
  Wd = 1;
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
var us, Yd;
function Uy() {
  if (Yd) return us;
  Yd = 1;
  var e = hu(), r = ip(), t = Cr(), n = r ? function(a, i) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(i),
      writable: !0
    });
  } : t;
  return us = n, us;
}
var ls, Qd;
function Ky() {
  if (Qd) return ls;
  Qd = 1;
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
var cs, Jd;
function zp() {
  if (Jd) return cs;
  Jd = 1;
  var e = Uy(), r = Ky(), t = r(e);
  return cs = t, cs;
}
var ds, Xd;
function Nt() {
  if (Xd) return ds;
  Xd = 1;
  var e = Cr(), r = Fp(), t = zp();
  function n(a, i) {
    return t(r(a, i, e), a + "");
  }
  return ds = n, ds;
}
var fs, Zd;
function Gp() {
  if (Zd) return fs;
  Zd = 1;
  function e(r, t, n, a) {
    for (var i = r.length, s = n + (a ? 1 : -1); a ? s-- : ++s < i; )
      if (t(r[s], s, r))
        return s;
    return -1;
  }
  return fs = e, fs;
}
var hs, ef;
function Vy() {
  if (ef) return hs;
  ef = 1;
  function e(r) {
    return r !== r;
  }
  return hs = e, hs;
}
var ps, rf;
function Hy() {
  if (rf) return ps;
  rf = 1;
  function e(r, t, n) {
    for (var a = n - 1, i = r.length; ++a < i; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return ps = e, ps;
}
var vs, tf;
function Wy() {
  if (tf) return vs;
  tf = 1;
  var e = Gp(), r = Vy(), t = Hy();
  function n(a, i, s) {
    return i === i ? t(a, i, s) : e(a, r, s);
  }
  return vs = n, vs;
}
var gs, nf;
function Yy() {
  if (nf) return gs;
  nf = 1;
  var e = Wy();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return gs = r, gs;
}
var ys, af;
function Qy() {
  if (af) return ys;
  af = 1;
  function e(r, t, n) {
    for (var a = -1, i = r == null ? 0 : r.length; ++a < i; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return ys = e, ys;
}
var ms, sf;
function Jy() {
  if (sf) return ms;
  sf = 1;
  function e() {
  }
  return ms = e, ms;
}
var bs, of;
function Xy() {
  if (of) return bs;
  of = 1;
  var e = vp(), r = Jy(), t = gu(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(i) {
    return new e(i);
  } : r;
  return bs = a, bs;
}
var _s, uf;
function Zy() {
  if (uf) return _s;
  uf = 1;
  var e = Cp(), r = Yy(), t = Qy(), n = Ep(), a = Xy(), i = gu(), s = 200;
  function o(u, c, l) {
    var d = -1, h = r, v = u.length, g = !0, p = [], m = p;
    if (l)
      g = !1, h = t;
    else if (v >= s) {
      var T = c ? null : a(u);
      if (T)
        return i(T);
      g = !1, h = n, m = new e();
    } else
      m = c ? [] : p;
    e:
      for (; ++d < v; ) {
        var P = u[d], w = c ? c(P) : P;
        if (P = l || P !== 0 ? P : 0, g && w === w) {
          for (var O = m.length; O--; )
            if (m[O] === w)
              continue e;
          c && m.push(w), p.push(P);
        } else h(m, w, l) || (m !== p && m.push(w), p.push(P));
      }
    return p;
  }
  return _s = o, _s;
}
var ws, lf;
function Bp() {
  if (lf) return ws;
  lf = 1;
  var e = ur(), r = nr();
  function t(n) {
    return r(n) && e(n);
  }
  return ws = t, ws;
}
var Is, cf;
function em() {
  if (cf) return Is;
  cf = 1;
  var e = mu(), r = Nt(), t = Zy(), n = Bp(), a = r(function(i) {
    return t(e(i, 1, n, !0));
  });
  return Is = a, Is;
}
var qs, df;
function rm() {
  if (df) return qs;
  df = 1;
  var e = At();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return qs = r, qs;
}
var Cs, ff;
function Up() {
  if (ff) return Cs;
  ff = 1;
  var e = rm(), r = vr();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Cs = t, Cs;
}
var Es, hf;
function Ve() {
  if (hf) return Es;
  hf = 1;
  var e;
  if (typeof nu == "function")
    try {
      e = {
        clone: uy(),
        constant: hu(),
        each: qp(),
        filter: Np(),
        has: Dp(),
        isArray: Ce(),
        isEmpty: Py(),
        isFunction: Qr(),
        isUndefined: Mp(),
        keys: vr(),
        map: $p(),
        reduce: jp(),
        size: Fy(),
        transform: zy(),
        union: em(),
        values: Up()
      };
    } catch {
    }
  return e || (e = window._), Es = e, Es;
}
var Ss, pf;
function bu() {
  if (pf) return Ss;
  pf = 1;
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
    e.each(this._nodes, function(p, m) {
      l(m) && d.setNode(m, p);
    }), e.each(this._edgeObjs, function(p) {
      d.hasNode(p.v) && d.hasNode(p.w) && d.setEdge(p, h.edge(p));
    });
    var v = {};
    function g(p) {
      var m = h.parent(p);
      return m === void 0 || d.hasNode(m) ? (v[p] = m, m) : m in v ? v[m] : g(m);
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
    var m = o(this._isDirected, l, d, h);
    if (e.has(this._edgeLabels, m))
      return g && (this._edgeLabels[m] = v), this;
    if (!e.isUndefined(h) && !this._isMultigraph)
      throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(l), this.setNode(d), this._edgeLabels[m] = g ? v : this._defaultEdgeLabelFn(l, d, h);
    var T = u(this._isDirected, l, d, h);
    return l = T.v, d = T.w, Object.freeze(T), this._edgeObjs[m] = T, i(this._preds[d], l), i(this._sucs[l], d), this._in[d][m] = T, this._out[l][m] = T, this._edgeCount++, this;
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
      var m = g;
      g = p, p = m;
    }
    return g + n + p + n + (e.isUndefined(v) ? r : v);
  }
  function u(l, d, h, v) {
    var g = "" + d, p = "" + h;
    if (!l && g > p) {
      var m = g;
      g = p, p = m;
    }
    var T = { v: g, w: p };
    return v && (T.name = v), T;
  }
  function c(l, d) {
    return o(l, d.v, d.w, d.name);
  }
  return Ss;
}
var xs, vf;
function tm() {
  return vf || (vf = 1, xs = "2.1.8"), xs;
}
var Rs, gf;
function nm() {
  return gf || (gf = 1, Rs = {
    Graph: bu(),
    version: tm()
  }), Rs;
}
var Ts, yf;
function am() {
  if (yf) return Ts;
  yf = 1;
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
var ks, mf;
function im() {
  if (mf) return ks;
  mf = 1;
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
var As, bf;
function Kp() {
  if (bf) return As;
  bf = 1;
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
var Ps, _f;
function Vp() {
  if (_f) return Ps;
  _f = 1;
  var e = Ve(), r = Kp();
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
      var p = g.v !== d ? g.v : g.w, m = c[p], T = o(g), P = h.distance + T;
      if (T < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + g + " Weight: " + T);
      P < m.distance && (m.distance = P, m.predecessor = d, l.decrease(p, P));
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
var Os, wf;
function sm() {
  if (wf) return Os;
  wf = 1;
  var e = Vp(), r = Ve();
  Os = t;
  function t(n, a, i) {
    return r.transform(n.nodes(), function(s, o) {
      s[o] = e(n, o, a, i);
    }, {});
  }
  return Os;
}
var Ns, If;
function Hp() {
  if (If) return Ns;
  If = 1;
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
var Ds, qf;
function om() {
  if (qf) return Ds;
  qf = 1;
  var e = Ve(), r = Hp();
  Ds = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return Ds;
}
var Ms, Cf;
function um() {
  if (Cf) return Ms;
  Cf = 1;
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
          var g = h[c], p = l[v], m = h[v], T = g.distance + p.distance;
          T < m.distance && (m.distance = T, m.predecessor = p.predecessor);
        });
      });
    }), o;
  }
  return Ms;
}
var Ls, Ef;
function Wp() {
  if (Ef) return Ls;
  Ef = 1;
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
var $s, Sf;
function lm() {
  if (Sf) return $s;
  Sf = 1;
  var e = Wp();
  $s = r;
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
  return $s;
}
var js, xf;
function Yp() {
  if (xf) return js;
  xf = 1;
  var e = Ve();
  js = r;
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
  return js;
}
var Fs, Rf;
function cm() {
  if (Rf) return Fs;
  Rf = 1;
  var e = Yp();
  Fs = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return Fs;
}
var zs, Tf;
function dm() {
  if (Tf) return zs;
  Tf = 1;
  var e = Yp();
  zs = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return zs;
}
var Gs, kf;
function fm() {
  if (kf) return Gs;
  kf = 1;
  var e = Ve(), r = bu(), t = Kp();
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
var Bs, Af;
function hm() {
  return Af || (Af = 1, Bs = {
    components: im(),
    dijkstra: Vp(),
    dijkstraAll: sm(),
    findCycles: om(),
    floydWarshall: um(),
    isAcyclic: lm(),
    postorder: cm(),
    preorder: dm(),
    prim: fm(),
    tarjan: Hp(),
    topsort: Wp()
  }), Bs;
}
var Us, Pf;
function pm() {
  if (Pf) return Us;
  Pf = 1;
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
var Je = vt, Ks, Of;
function vm() {
  if (Of) return Ks;
  Of = 1;
  var e = _p(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return Ks = n, Ks;
}
var Vs, Nf;
function Dt() {
  if (Nf) return Vs;
  Nf = 1;
  var e = kr(), r = ur(), t = St(), n = Ke();
  function a(i, s, o) {
    if (!n(o))
      return !1;
    var u = typeof s;
    return (u == "number" ? r(o) && t(s, o.length) : u == "string" && s in o) ? e(o[s], i) : !1;
  }
  return Vs = a, Vs;
}
var Hs, Df;
function gm() {
  if (Df) return Hs;
  Df = 1;
  var e = Nt(), r = kr(), t = Dt(), n = qr(), a = Object.prototype, i = a.hasOwnProperty, s = e(function(o, u) {
    o = Object(o);
    var c = -1, l = u.length, d = l > 2 ? u[2] : void 0;
    for (d && t(u[0], u[1], d) && (l = 1); ++c < l; )
      for (var h = u[c], v = n(h), g = -1, p = v.length; ++g < p; ) {
        var m = v[g], T = o[m];
        (T === void 0 || r(T, a[m]) && !i.call(o, m)) && (o[m] = h[m]);
      }
    return o;
  });
  return Hs = s, Hs;
}
var Ws, Mf;
function ym() {
  if (Mf) return Ws;
  Mf = 1;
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
var Ys, Lf;
function mm() {
  if (Lf) return Ys;
  Lf = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return Ys = r, Ys;
}
var Qs, $f;
function bm() {
  if ($f) return Qs;
  $f = 1;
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
var Xs, Ff;
function Qp() {
  if (Ff) return Xs;
  Ff = 1;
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
var Zs, zf;
function wm() {
  if (zf) return Zs;
  zf = 1;
  var e = Qp();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return Zs = r, Zs;
}
var eo, Gf;
function Im() {
  if (Gf) return eo;
  Gf = 1;
  var e = Gp(), r = lr(), t = wm(), n = Math.max;
  function a(i, s, o) {
    var u = i == null ? 0 : i.length;
    if (!u)
      return -1;
    var c = o == null ? 0 : t(o);
    return c < 0 && (c = n(u + c, 0)), e(i, r(s, 3), c);
  }
  return eo = a, eo;
}
var ro, Bf;
function qm() {
  if (Bf) return ro;
  Bf = 1;
  var e = ym(), r = Im(), t = e(r);
  return ro = t, ro;
}
var to, Uf;
function Jp() {
  if (Uf) return to;
  Uf = 1;
  var e = mu();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return to = r, to;
}
var no, Kf;
function Cm() {
  if (Kf) return no;
  Kf = 1;
  var e = pu(), r = wp(), t = qr();
  function n(a, i) {
    return a == null ? a : e(a, r(i), t);
  }
  return no = n, no;
}
var ao, Vf;
function Em() {
  if (Vf) return ao;
  Vf = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return ao = e, ao;
}
var io, Hf;
function Sm() {
  if (Hf) return io;
  Hf = 1;
  var e = Ct(), r = vu(), t = lr();
  function n(a, i) {
    var s = {};
    return i = t(i, 3), r(a, function(o, u, c) {
      e(s, u, i(o, u, c));
    }), s;
  }
  return io = n, io;
}
var so, Wf;
function _u() {
  if (Wf) return so;
  Wf = 1;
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
var oo, Yf;
function xm() {
  if (Yf) return oo;
  Yf = 1;
  function e(r, t) {
    return r > t;
  }
  return oo = e, oo;
}
var uo, Qf;
function Rm() {
  if (Qf) return uo;
  Qf = 1;
  var e = _u(), r = xm(), t = Cr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return uo = n, uo;
}
var lo, Jf;
function Xp() {
  if (Jf) return lo;
  Jf = 1;
  var e = Ct(), r = kr();
  function t(n, a, i) {
    (i !== void 0 && !r(n[a], i) || i === void 0 && !(a in n)) && e(n, a, i);
  }
  return lo = t, lo;
}
var co, Xf;
function Tm() {
  if (Xf) return co;
  Xf = 1;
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
var fo, Zf;
function Zp() {
  if (Zf) return fo;
  Zf = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return fo = e, fo;
}
var ho, eh;
function km() {
  if (eh) return ho;
  eh = 1;
  var e = Jr(), r = qr();
  function t(n) {
    return e(n, r(n));
  }
  return ho = t, ho;
}
var po, rh;
function Am() {
  if (rh) return po;
  rh = 1;
  var e = Xp(), r = up(), t = yp(), n = lp(), a = bp(), i = Xr(), s = Ce(), o = Bp(), u = Pr(), c = Qr(), l = Ke(), d = Tm(), h = Zr(), v = Zp(), g = km();
  function p(m, T, P, w, O, L, b) {
    var S = v(m, P), M = v(T, P), B = b.get(M);
    if (B) {
      e(m, P, B);
      return;
    }
    var U = L ? L(S, M, P + "", m, T, b) : void 0, _ = U === void 0;
    if (_) {
      var j = s(M), F = !j && u(M), Z = !j && !F && h(M);
      U = M, j || F || Z ? s(S) ? U = S : o(S) ? U = n(S) : F ? (_ = !1, U = r(M, !0)) : Z ? (_ = !1, U = t(M, !0)) : U = [] : d(M) || i(M) ? (U = S, i(S) ? U = g(S) : (!l(S) || c(S)) && (U = a(M))) : _ = !1;
    }
    _ && (b.set(M, U), O(U, M, w, L, b), b.delete(M)), e(m, P, U);
  }
  return po = p, po;
}
var vo, th;
function Pm() {
  if (th) return vo;
  th = 1;
  var e = qt(), r = Xp(), t = pu(), n = Am(), a = Ke(), i = qr(), s = Zp();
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
var go, nh;
function Om() {
  if (nh) return go;
  nh = 1;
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
var yo, ah;
function Nm() {
  if (ah) return yo;
  ah = 1;
  var e = Pm(), r = Om(), t = r(function(n, a, i) {
    e(n, a, i);
  });
  return yo = t, yo;
}
var mo, ih;
function ev() {
  if (ih) return mo;
  ih = 1;
  function e(r, t) {
    return r < t;
  }
  return mo = e, mo;
}
var bo, sh;
function Dm() {
  if (sh) return bo;
  sh = 1;
  var e = _u(), r = ev(), t = Cr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return bo = n, bo;
}
var _o, oh;
function Mm() {
  if (oh) return _o;
  oh = 1;
  var e = _u(), r = lr(), t = ev();
  function n(a, i) {
    return a && a.length ? e(a, r(i, 2), t) : void 0;
  }
  return _o = n, _o;
}
var wo, uh;
function Lm() {
  if (uh) return wo;
  uh = 1;
  var e = Qe(), r = function() {
    return e.Date.now();
  };
  return wo = r, wo;
}
var Io, lh;
function $m() {
  if (lh) return Io;
  lh = 1;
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
        var m = v[g];
        p = c ? c(m, g, v) : void 0, p === void 0 && (p = n(m) ? m : t(o[l + 1]) ? [] : {});
      }
      e(v, g, p), v = v[g];
    }
    return s;
  }
  return Io = i, Io;
}
var qo, ch;
function jm() {
  if (ch) return qo;
  ch = 1;
  var e = Ot(), r = $m(), t = Pt();
  function n(a, i, s) {
    for (var o = -1, u = i.length, c = {}; ++o < u; ) {
      var l = i[o], d = e(a, l);
      s(d, l) && r(c, t(l, a), d);
    }
    return c;
  }
  return qo = n, qo;
}
var Co, dh;
function Fm() {
  if (dh) return Co;
  dh = 1;
  var e = jm(), r = Pp();
  function t(n, a) {
    return e(n, a, function(i, s) {
      return r(n, s);
    });
  }
  return Co = t, Co;
}
var Eo, fh;
function zm() {
  if (fh) return Eo;
  fh = 1;
  var e = Jp(), r = Fp(), t = zp();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return Eo = n, Eo;
}
var So, hh;
function Gm() {
  if (hh) return So;
  hh = 1;
  var e = Fm(), r = zm(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return So = t, So;
}
var xo, ph;
function Bm() {
  if (ph) return xo;
  ph = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, i, s) {
    for (var o = -1, u = r(e((a - n) / (i || 1)), 0), c = Array(u); u--; )
      c[s ? u : ++o] = n, n += i;
    return c;
  }
  return xo = t, xo;
}
var Ro, vh;
function Um() {
  if (vh) return Ro;
  vh = 1;
  var e = Bm(), r = Dt(), t = Qp();
  function n(a) {
    return function(i, s, o) {
      return o && typeof o != "number" && r(i, s, o) && (s = o = void 0), i = t(i), s === void 0 ? (s = i, i = 0) : s = t(s), o = o === void 0 ? i < s ? 1 : -1 : t(o), e(i, s, o, a);
    };
  }
  return Ro = n, Ro;
}
var To, gh;
function Km() {
  if (gh) return To;
  gh = 1;
  var e = Um(), r = e();
  return To = r, To;
}
var ko, yh;
function Vm() {
  if (yh) return ko;
  yh = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return ko = e, ko;
}
var Ao, mh;
function Hm() {
  if (mh) return Ao;
  mh = 1;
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
var Po, bh;
function Wm() {
  if (bh) return Po;
  bh = 1;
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
var Oo, _h;
function Ym() {
  if (_h) return Oo;
  _h = 1;
  var e = At(), r = Ot(), t = lr(), n = Lp(), a = Vm(), i = xt(), s = Wm(), o = Cr(), u = Ce();
  function c(l, d, h) {
    d.length ? d = e(d, function(p) {
      return u(p) ? function(m) {
        return r(m, p.length === 1 ? p[0] : p);
      } : p;
    }) : d = [o];
    var v = -1;
    d = e(d, i(t));
    var g = n(l, function(p, m, T) {
      var P = e(d, function(w) {
        return w(p);
      });
      return { criteria: P, index: ++v, value: p };
    });
    return a(g, function(p, m) {
      return s(p, m, h);
    });
  }
  return Oo = c, Oo;
}
var No, wh;
function Qm() {
  if (wh) return No;
  wh = 1;
  var e = mu(), r = Ym(), t = Nt(), n = Dt(), a = t(function(i, s) {
    if (i == null)
      return [];
    var o = s.length;
    return o > 1 && n(i, s[0], s[1]) ? s = [] : o > 2 && n(s[0], s[1], s[2]) && (s = [s[0]]), r(i, e(s, 1), []);
  });
  return No = a, No;
}
var Do, Ih;
function Jm() {
  if (Ih) return Do;
  Ih = 1;
  var e = kp(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return Do = t, Do;
}
var Mo, qh;
function Xm() {
  if (qh) return Mo;
  qh = 1;
  function e(r, t, n) {
    for (var a = -1, i = r.length, s = t.length, o = {}; ++a < i; ) {
      var u = a < s ? t[a] : void 0;
      n(o, r[a], u);
    }
    return o;
  }
  return Mo = e, Mo;
}
var Lo, Ch;
function Zm() {
  if (Ch) return Lo;
  Ch = 1;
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
      each: qp(),
      filter: Np(),
      find: qm(),
      flatten: Jp(),
      forEach: Ip(),
      forIn: Cm(),
      has: Dp(),
      isUndefined: Mp(),
      last: Em(),
      map: $p(),
      mapValues: Sm(),
      max: Rm(),
      merge: Nm(),
      min: Dm(),
      minBy: Mm(),
      now: Lm(),
      pick: Gm(),
      range: Km(),
      reduce: jp(),
      sortBy: Qm(),
      uniqueId: Jm(),
      values: Up(),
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
    return rv(r), r;
};
Mt.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && rv(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Mt.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, rb)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function rv(e) {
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
      $o(e, r, t, s);
    for (; s = a.dequeue(); )
      $o(e, r, t, s);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (s = r[o].dequeue(), s) {
          n = n.concat($o(e, r, t, s, !0));
          break;
        }
    }
  }
  return n;
}
function $o(e, r, t, n, a) {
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
var pe = be, tv = Je.Graph, $e = {
  addDummyNode: nv,
  simplify: pb,
  asNonCompoundGraph: vb,
  successorWeights: gb,
  predecessorWeights: yb,
  intersectRect: mb,
  buildLayerMatrix: bb,
  normalizeRanks: _b,
  removeEmptyRanks: wb,
  addBorderNode: Ib,
  maxRank: av,
  partition: qb,
  time: Cb,
  notime: Eb
};
function nv(e, r, t, n) {
  var a;
  do
    a = pe.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function pb(e) {
  var r = new tv().setGraph(e.graph());
  return pe.forEach(e.nodes(), function(t) {
    r.setNode(t, e.node(t));
  }), pe.forEach(e.edges(), function(t) {
    var n = r.edge(t.v, t.w) || { weight: 0, minlen: 1 }, a = e.edge(t);
    r.setEdge(t.v, t.w, {
      weight: n.weight + a.weight,
      minlen: Math.max(n.minlen, a.minlen)
    });
  }), r;
}
function vb(e) {
  var r = new tv({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return pe.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), pe.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function gb(e) {
  var r = pe.map(e.nodes(), function(t) {
    var n = {};
    return pe.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return pe.zipObject(e.nodes(), r);
}
function yb(e) {
  var r = pe.map(e.nodes(), function(t) {
    var n = {};
    return pe.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return pe.zipObject(e.nodes(), r);
}
function mb(e, r) {
  var t = e.x, n = e.y, a = r.x - t, i = r.y - n, s = e.width / 2, o = e.height / 2;
  if (!a && !i)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var u, c;
  return Math.abs(i) * s > Math.abs(a) * o ? (i < 0 && (o = -o), u = o * a / i, c = o) : (a < 0 && (s = -s), u = s, c = s * i / a), { x: t + u, y: n + c };
}
function bb(e) {
  var r = pe.map(pe.range(av(e) + 1), function() {
    return [];
  });
  return pe.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    pe.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function _b(e) {
  var r = pe.min(pe.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  pe.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    pe.has(n, "rank") && (n.rank -= r);
  });
}
function wb(e) {
  var r = pe.min(pe.map(e.nodes(), function(i) {
    return e.node(i).rank;
  })), t = [];
  pe.forEach(e.nodes(), function(i) {
    var s = e.node(i).rank - r;
    t[s] || (t[s] = []), t[s].push(i);
  });
  var n = 0, a = e.graph().nodeRankFactor;
  pe.forEach(t, function(i, s) {
    pe.isUndefined(i) && s % a !== 0 ? --n : n && pe.forEach(i, function(o) {
      e.node(o).rank += n;
    });
  });
}
function Ib(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), nv(e, "border", a, r);
}
function av(e) {
  return pe.max(pe.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!pe.isUndefined(t))
      return t;
  }));
}
function qb(e, r) {
  var t = { lhs: [], rhs: [] };
  return pe.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function Cb(e, r) {
  var t = pe.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (pe.now() - t) + "ms");
  }
}
function Eb(e, r) {
  return r();
}
var iv = be, Sb = $e, xb = {
  run: Rb,
  undo: kb
};
function Rb(e) {
  e.graph().dummyChains = [], iv.forEach(e.edges(), function(r) {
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
  iv.forEach(e.graph().dummyChains, function(r) {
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
var yt = be, Ob = Je.Graph, mt = Lt.slack, sv = Nb;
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
var or = be, $b = sv, jb = Lt.slack, Fb = Lt.longestPath, zb = Je.alg.preorder, Gb = Je.alg.postorder, Bb = $e.simplify, Ub = Er;
Er.initLowLimValues = Iu;
Er.initCutValues = wu;
Er.calcCutValue = ov;
Er.leaveEdge = lv;
Er.enterEdge = cv;
Er.exchangeEdges = dv;
function Er(e) {
  e = Bb(e), Fb(e);
  var r = $b(e);
  Iu(r), wu(r, e);
  for (var t, n; t = lv(r); )
    n = cv(r, e, t), dv(r, e, t, n);
}
function wu(e, r) {
  var t = Gb(e, e.nodes());
  t = t.slice(0, t.length - 1), or.forEach(t, function(n) {
    Kb(e, r, n);
  });
}
function Kb(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = ov(e, r, t);
}
function ov(e, r, t) {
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
  arguments.length < 2 && (r = e.nodes()[0]), uv(e, {}, 1, r);
}
function uv(e, r, t, n, a) {
  var i = t, s = e.node(n);
  return r[n] = !0, or.forEach(e.neighbors(n), function(o) {
    or.has(r, o) || (t = uv(e, r, t, o, n));
  }), s.low = i, s.lim = t++, a ? s.parent = a : delete s.parent, t;
}
function lv(e) {
  return or.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function cv(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var i = e.node(n), s = e.node(a), o = i, u = !1;
  i.lim > s.lim && (o = s, u = !0);
  var c = or.filter(r.edges(), function(l) {
    return u === Eh(e, e.node(l.v), o) && u !== Eh(e, e.node(l.w), o);
  });
  return or.minBy(c, function(l) {
    return jb(r, l);
  });
}
function dv(e, r, t, n) {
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
function Eh(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var Wb = Lt, fv = Wb.longestPath, Yb = sv, Qb = Ub, Jb = Xb;
function Xb(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      Sh(e);
      break;
    case "tight-tree":
      e_(e);
      break;
    case "longest-path":
      Zb(e);
      break;
    default:
      Sh(e);
  }
}
var Zb = fv;
function e_(e) {
  fv(e), Yb(e);
}
function Sh(e) {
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
var sr = be, eu = $e, i_ = {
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
    hv(e, r, a, i, n, t, s);
  }), e.graph().nodeRankFactor = a;
}
function hv(e, r, t, n, a, i, s) {
  var o = e.children(s);
  if (!o.length) {
    s !== r && e.setEdge(r, s, { weight: 0, minlen: t });
    return;
  }
  var u = eu.addBorderNode(e, "_bt"), c = eu.addBorderNode(e, "_bb"), l = e.node(s);
  e.setParent(u, s), l.borderTop = u, e.setParent(c, s), l.borderBottom = c, sr.forEach(o, function(d) {
    hv(e, r, t, n, a, i, d);
    var h = e.node(d), v = h.borderTop ? h.borderTop : d, g = h.borderBottom ? h.borderBottom : d, p = h.borderTop ? n : 2 * n, m = v !== g ? 1 : a - i[s] + 1;
    e.setEdge(u, v, {
      weight: p,
      minlen: m,
      nestingEdge: !0
    }), e.setEdge(g, c, {
      weight: p,
      minlen: m,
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
var jo = be, c_ = $e, d_ = f_;
function f_(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && jo.forEach(n, r), jo.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var i = a.minRank, s = a.maxRank + 1; i < s; ++i)
        xh(e, "borderLeft", "_bl", t, a, i), xh(e, "borderRight", "_br", t, a, i);
    }
  }
  jo.forEach(e.children(), r);
}
function xh(e, r, t, n, a, i) {
  var s = { width: 0, height: 0, rank: i, borderType: r }, o = a[r][i - 1], u = c_.addDummyNode(e, "border", s, t);
  a[r][i] = u, e.setParent(u, n), o && e.setEdge(o, u, { weight: 1 });
}
var tr = be, h_ = {
  adjust: p_,
  undo: v_
};
function p_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && pv(e);
}
function v_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && g_(e), (r === "lr" || r === "rl") && (y_(e), pv(e));
}
function pv(e) {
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
var Th = be, q_ = C_;
function C_(e, r) {
  return Th.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = Th.reduce(n, function(i, s) {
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
  return x_(n);
}
function x_(e) {
  var r = [];
  function t(i) {
    return function(s) {
      s.merged || (ze.isUndefined(s.barycenter) || ze.isUndefined(i.barycenter) || s.barycenter >= i.barycenter) && R_(i, s);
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
function R_(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var Ur = be, T_ = $e, k_ = A_;
function A_(e, r) {
  var t = T_.partition(e, function(l) {
    return Ur.has(l, "barycenter");
  }), n = t.lhs, a = Ur.sortBy(t.rhs, function(l) {
    return -l.i;
  }), i = [], s = 0, o = 0, u = 0;
  n.sort(P_(!!r)), u = kh(i, a, u), Ur.forEach(n, function(l) {
    u += l.vs.length, i.push(l.vs), s += l.barycenter * l.weight, o += l.weight, u = kh(i, a, u);
  });
  var c = { vs: Ur.flatten(i, !0) };
  return o && (c.barycenter = s / o, c.weight = o), c;
}
function kh(e, r, t) {
  for (var n; r.length && (n = Ur.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function P_(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var dr = be, O_ = q_, N_ = E_, D_ = k_, M_ = vv;
function vv(e, r, t, n) {
  var a = e.children(r), i = e.node(r), s = i ? i.borderLeft : void 0, o = i ? i.borderRight : void 0, u = {};
  s && (a = dr.filter(a, function(g) {
    return g !== s && g !== o;
  }));
  var c = O_(e, a);
  dr.forEach(c, function(g) {
    if (e.children(g.v).length) {
      var p = vv(e, g.v, t, n);
      u[g.v] = p, dr.has(p, "barycenter") && $_(g, p);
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
function $_(e, r) {
  dr.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var Kr = be, j_ = Je.Graph, F_ = z_;
function z_(e, r, t) {
  var n = G_(e), a = new j_({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(i) {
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
var hr = be, V_ = m_, H_ = __, W_ = M_, Y_ = F_, Q_ = U_, J_ = Je.Graph, Ah = $e, X_ = Z_;
function Z_(e) {
  var r = Ah.maxRank(e), t = Ph(e, hr.range(1, r + 1), "inEdges"), n = Ph(e, hr.range(r - 1, -1, -1), "outEdges"), a = V_(e);
  Oh(e, a);
  for (var i = Number.POSITIVE_INFINITY, s, o = 0, u = 0; u < 4; ++o, ++u) {
    ew(o % 2 ? t : n, o % 4 >= 2), a = Ah.buildLayerMatrix(e);
    var c = H_(e, a);
    c < i && (u = 0, s = hr.cloneDeep(a), i = c);
  }
  Oh(e, s);
}
function Ph(e, r, t) {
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
function Oh(e, r) {
  hr.forEach(r, function(t) {
    hr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var ne = be, rw = Je.Graph, tw = $e, nw = {
  positionX: pw
};
function aw(e, r) {
  var t = {};
  function n(a, i) {
    var s = 0, o = 0, u = a.length, c = ne.last(i);
    return ne.forEach(i, function(l, d) {
      var h = sw(e, l), v = h ? e.node(h).order : u;
      (h || l === c) && (ne.forEach(i.slice(o, d + 1), function(g) {
        ne.forEach(e.predecessors(g), function(p) {
          var m = e.node(p), T = m.order;
          (T < s || v < T) && !(m.dummy && e.node(g).dummy) && gv(t, p, g);
        });
      }), o = d + 1, s = v);
    }), i;
  }
  return ne.reduce(r, n), t;
}
function iw(e, r) {
  var t = {};
  function n(i, s, o, u, c) {
    var l;
    ne.forEach(ne.range(s, o), function(d) {
      l = i[d], e.node(l).dummy && ne.forEach(e.predecessors(l), function(h) {
        var v = e.node(h);
        v.dummy && (v.order < u || v.order > c) && gv(t, h, l);
      });
    });
  }
  function a(i, s) {
    var o = -1, u, c = 0;
    return ne.forEach(s, function(l, d) {
      if (e.node(l).dummy === "border") {
        var h = e.predecessors(l);
        h.length && (u = e.node(h[0]).order, n(s, c, d, o, u), c = d, o = u);
      }
      n(s, c, s.length, u, i.length);
    }), s;
  }
  return ne.reduce(r, a), t;
}
function sw(e, r) {
  if (e.node(r).dummy)
    return ne.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function gv(e, r, t) {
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
  return ne.has(e[r], t);
}
function uw(e, r, t, n) {
  var a = {}, i = {}, s = {};
  return ne.forEach(r, function(o) {
    ne.forEach(o, function(u, c) {
      a[u] = u, i[u] = u, s[u] = c;
    });
  }), ne.forEach(r, function(o) {
    var u = -1;
    ne.forEach(o, function(c) {
      var l = n(c);
      if (l.length) {
        l = ne.sortBy(l, function(p) {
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
  return u(c, s.predecessors.bind(s)), u(l, s.successors.bind(s)), ne.forEach(n, function(d) {
    i[d] = i[t[d]];
  }), i;
}
function cw(e, r, t, n) {
  var a = new rw(), i = e.graph(), s = vw(i.nodesep, i.edgesep, n);
  return ne.forEach(r, function(o) {
    var u;
    ne.forEach(o, function(c) {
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
  return ne.minBy(ne.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return ne.forIn(t, function(i, s) {
      var o = gw(e, s) / 2;
      n = Math.max(i + o, n), a = Math.min(i - o, a);
    }), n - a;
  });
}
function fw(e, r) {
  var t = ne.values(r), n = ne.min(t), a = ne.max(t);
  ne.forEach(["u", "d"], function(i) {
    ne.forEach(["l", "r"], function(s) {
      var o = i + s, u = e[o], c;
      if (u !== r) {
        var l = ne.values(u);
        c = s === "l" ? n - ne.min(l) : a - ne.max(l), c && (e[o] = ne.mapValues(u, function(d) {
          return d + c;
        }));
      }
    });
  });
}
function hw(e, r) {
  return ne.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = ne.sortBy(ne.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function pw(e) {
  var r = tw.buildLayerMatrix(e), t = ne.merge(
    aw(e, r),
    iw(e, r)
  ), n = {}, a;
  ne.forEach(["u", "d"], function(s) {
    a = s === "u" ? r : ne.values(r).reverse(), ne.forEach(["l", "r"], function(o) {
      o === "r" && (a = ne.map(a, function(d) {
        return ne.values(d).reverse();
      }));
      var u = (s === "u" ? e.predecessors : e.successors).bind(e), c = uw(e, a, t, u), l = lw(
        e,
        a,
        c.root,
        c.align,
        o === "r"
      );
      o === "r" && (l = ne.mapValues(l, function(d) {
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
    if (u += s.width / 2, ne.has(s, "labelpos"))
      switch (s.labelpos.toLowerCase()) {
        case "l":
          c = -s.width / 2;
          break;
        case "r":
          c = s.width / 2;
          break;
      }
    if (c && (u += t ? c : -c), c = 0, u += (s.dummy ? r : e) / 2, u += (o.dummy ? r : e) / 2, u += o.width / 2, ne.has(o, "labelpos"))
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
var Vr = be, yv = $e, yw = nw.positionX, mw = bw;
function bw(e) {
  e = yv.asNonCompoundGraph(e), _w(e), Vr.forEach(yw(e), function(r, t) {
    e.node(t).x = r;
  });
}
function _w(e) {
  var r = yv.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  Vr.forEach(r, function(a) {
    var i = Vr.max(Vr.map(a, function(s) {
      return e.node(s).height;
    }));
    Vr.forEach(a, function(s) {
      e.node(s).y = n + i / 2;
    }), n += i + t;
  });
}
var ae = be, Nh = cb, Dh = xb, ww = Jb, Iw = $e.normalizeRanks, qw = r_, Cw = $e.removeEmptyRanks, Mh = i_, Ew = d_, Lh = h_, Sw = X_, xw = mw, pr = $e, Rw = Je.Graph, Tw = kw;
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
    Nh.run(e);
  }), r("    nestingGraph.run", function() {
    Mh.run(e);
  }), r("    rank", function() {
    ww(pr.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    Bw(e);
  }), r("    removeEmptyRanks", function() {
    Cw(e);
  }), r("    nestingGraph.cleanup", function() {
    Mh.cleanup(e);
  }), r("    normalizeRanks", function() {
    Iw(e);
  }), r("    assignRankMinMax", function() {
    Uw(e);
  }), r("    removeEdgeLabelProxies", function() {
    Kw(e);
  }), r("    normalize.run", function() {
    Dh.run(e);
  }), r("    parentDummyChains", function() {
    qw(e);
  }), r("    addBorderSegments", function() {
    Ew(e);
  }), r("    order", function() {
    Sw(e);
  }), r("    insertSelfEdges", function() {
    Xw(e);
  }), r("    adjustCoordinateSystem", function() {
    Lh.adjust(e);
  }), r("    position", function() {
    xw(e);
  }), r("    positionSelfEdges", function() {
    Zw(e);
  }), r("    removeBorderNodes", function() {
    Qw(e);
  }), r("    normalize.undo", function() {
    Dh.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    Ww(e);
  }), r("    undoCoordinateSystem", function() {
    Lh.undo(e);
  }), r("    translateGraph", function() {
    Vw(e);
  }), r("    assignNodeIntersects", function() {
    Hw(e);
  }), r("    reversePoints", function() {
    Yw(e);
  }), r("    acyclic.undo", function() {
    Nh.undo(e);
  });
}
function Pw(e, r) {
  ae.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), ae.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, ae.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var Ow = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], Nw = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, Dw = ["acyclicer", "ranker", "rankdir", "align"], Mw = ["width", "height"], Lw = { width: 0, height: 0 }, $w = ["minlen", "weight", "width", "height", "labeloffset"], jw = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, Fw = ["labelpos"];
function zw(e) {
  var r = new Rw({ multigraph: !0, compound: !0 }), t = Bo(e.graph());
  return r.setGraph(ae.merge(
    {},
    Nw,
    Go(t, Ow),
    ae.pick(t, Dw)
  )), ae.forEach(e.nodes(), function(n) {
    var a = Bo(e.node(n));
    r.setNode(n, ae.defaults(Go(a, Mw), Lw)), r.setParent(n, e.parent(n));
  }), ae.forEach(e.edges(), function(n) {
    var a = Bo(e.edge(n));
    r.setEdge(n, ae.merge(
      {},
      jw,
      Go(a, $w),
      ae.pick(a, Fw)
    ));
  }), r;
}
function Gw(e) {
  var r = e.graph();
  r.ranksep /= 2, ae.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function Bw(e) {
  ae.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), i = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      pr.addDummyNode(e, "edge-proxy", i, "_ep");
    }
  });
}
function Uw(e) {
  var r = 0;
  ae.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = ae.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function Kw(e) {
  ae.forEach(e.nodes(), function(r) {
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
  ae.forEach(e.nodes(), function(c) {
    u(e.node(c));
  }), ae.forEach(e.edges(), function(c) {
    var l = e.edge(c);
    ae.has(l, "x") && u(l);
  }), r -= s, n -= o, ae.forEach(e.nodes(), function(c) {
    var l = e.node(c);
    l.x -= r, l.y -= n;
  }), ae.forEach(e.edges(), function(c) {
    var l = e.edge(c);
    ae.forEach(l.points, function(d) {
      d.x -= r, d.y -= n;
    }), ae.has(l, "x") && (l.x -= r), ae.has(l, "y") && (l.y -= n);
  }), i.width = t - r + s, i.height = a - n + o;
}
function Hw(e) {
  ae.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), i, s;
    t.points ? (i = t.points[0], s = t.points[t.points.length - 1]) : (t.points = [], i = a, s = n), t.points.unshift(pr.intersectRect(n, i)), t.points.push(pr.intersectRect(a, s));
  });
}
function Ww(e) {
  ae.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (ae.has(t, "x"))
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
  ae.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function Qw(e) {
  ae.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), i = e.node(ae.last(t.borderLeft)), s = e.node(ae.last(t.borderRight));
      t.width = Math.abs(s.x - i.x), t.height = Math.abs(a.y - n.y), t.x = i.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), ae.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function Jw(e) {
  ae.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function Xw(e) {
  var r = pr.buildLayerMatrix(e);
  ae.forEach(r, function(t) {
    var n = 0;
    ae.forEach(t, function(a, i) {
      var s = e.node(a);
      s.order = i + n, ae.forEach(s.selfEdges, function(o) {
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
  ae.forEach(e.nodes(), function(r) {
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
  return ae.mapValues(ae.pick(e, r), Number);
}
function Bo(e) {
  var r = {};
  return ae.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var ut = be, e1 = $e, r1 = Je.Graph, t1 = {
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
    time: $e.time,
    notime: $e.notime
  },
  version: a1
};
const $h = /* @__PURE__ */ lg(i1), Wr = 148, Yr = 46, qu = 80, Cu = 44;
function s1(e) {
  if (e.nodes.length === 0) return e;
  const r = new $h.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: Wr, height: Yr });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  $h.layout(r);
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
const mv = (e, r) => Math.abs(e.x - r.x) < Wr + qu && Math.abs(e.y - r.y) < Yr + Cu;
function jh(e) {
  const r = [], t = e.nodes.map((a) => {
    let i = Number.isFinite(a.x) ? a.x : 0, s = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((u) => mv({ x: i, y: s }, u)) && o++ < 200; )
      i += Wr + qu, i > 2400 && (i = 80, s += Yr + Cu);
    return r.push({ x: i, y: s }), { ...a, x: i, y: s };
  });
  if (t.every((a, i) => a.x === e.nodes[i].x && a.y === e.nodes[i].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function Uo(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((i) => mv(n, i)) && a++ < 200; )
    n = { x: n.x + Wr + qu, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + Yr + Cu });
  return n;
}
const { Header: o1, Content: u1 } = wv;
function l1({ ctx: e }) {
  var nt, Lr;
  const [r, t] = Iv.useMessage(), [n, a] = C([]), [i, s] = C([]), [o, u] = C([]), [c, l] = C([]), [d, h] = C(""), [v, g] = C(1), [p, m] = C(!0), [T, P] = C([]), [w, O] = C(() => ft()), [L, b] = C([]), S = L[0] ?? null, [M, B] = C(null), [U, _] = C([]), [j, F] = C(!1), [Z, K] = C(!0), [Y, ie] = C(!1), [V, ee] = C(!1), [A, E] = C(0), N = xe([]), de = xe([]), fe = xe(null), Re = xe([]), Xe = xe(null), [Se, gr] = C(null), [Dr, yr] = C({}), [Sr, He] = C(!1), [xr, Ze] = C(!1), le = xe(1), Te = xe(e);
  Te.current = e;
  const se = xe(w.trigger);
  we(() => {
    se.current = w.trigger;
  }, [w.trigger]), we(() => {
    let q = !0;
    const R = Te.current.hubQuery;
    return Promise.allSettled([
      R("industrial/nodes"),
      R("industrial/workflows"),
      R("industrial/resources")
    ]).then(async ([re, y, x]) => {
      var ce;
      if (!q) return;
      const $ = [];
      if (re.status === "fulfilled" ? a(Jh(re.value)) : $.push(`节点描述: ${String(re.reason)}`), y.status === "fulfilled") {
        const te = ep(y.value);
        s(te);
        const Q = new URLSearchParams(window.location.search).get("workflowId"), _e = Q && te.some((rr) => rr.workflowId === Q) ? Q : (ce = te[0]) == null ? void 0 : ce.workflowId;
        _e && Me(_e);
      } else $.push(`工作流: ${String(y.reason)}`);
      if (x.status === "fulfilled") {
        const te = Xh(x.value);
        l(te);
        const Q = te.map((_e) => _e.id);
        u(Q), h((_e) => _e || Q[0] || "");
      } else $.push(`资源: ${String(x.reason)}`);
      P($);
      try {
        const te = await Te.current.hubQuery("industrial/file-samples");
        q && yr((te == null ? void 0 : te.data) ?? te ?? {});
      } catch {
      }
    }).finally(() => {
      q && m(!1);
    }), () => {
      q = !1;
    };
  }, []);
  const he = ru(
    () => new Map(n.map((q) => [q.nodeTypeId, q])),
    [n]
  ), Ae = w.nodes.find((q) => q.id === S) ?? null, ye = z((q) => {
    const R = q.filter(Boolean);
    b(R), B(null), R.length && ie(!0);
  }, []), je = z(async (q, R, re) => {
    F(!0);
    try {
      return await Le().api.hubCommand(q, R), r.success(re), !0;
    } catch (y) {
      return r.error(`${q} failed: ${y instanceof Error ? y.message : String(y)}`), !1;
    } finally {
      F(!1);
    }
  }, [r]), Me = z(async (q) => {
    try {
      const R = await e.hubQuery("industrial/workflow-definitions"), y = (ke(R) ?? []).find((te) => {
        const Q = te;
        return String((Q == null ? void 0 : Q.workflowId) ?? "") === q;
      }), x = y === void 0 ? { ...ft(q), name: q } : Pu(y), $ = jh(x);
      O($), N.current = [], de.current = [], E((te) => te + 1), g(Number($.layout.lookbackDays ?? 1) || 1);
      const ce = x.nodes.map((te) => /^n(\d+)$/.exec(te.id)).filter(Boolean).reduce((te, Q) => Math.max(te, Number(Q[1])), 0);
      le.current = ce + 1, b([]), B(null), ie(!1), _([]), ee(!1);
    } catch (R) {
      r.error(`加载工作流失败: ${R instanceof Error ? R.message : String(R)}`);
    }
  }, [e, r]);
  we(() => {
    w.workflowId && _(Tu(w, he, new Set(c.map((q) => q.id))));
  }, [he, w, c]);
  const J = z(async () => {
    try {
      const q = ng(await e.hubQuery("industrial/execution"));
      if (q === null) return;
      gr(q);
    } catch {
    }
  }, [e]), Pe = z(async () => {
    var re;
    const q = new Set(w.resourceReferences ?? []);
    for (const y of w.nodes)
      for (const x of ["resourceId", "targetResourceId"]) {
        const $ = (re = y.config) == null ? void 0 : re[x];
        typeof $ == "string" && $.trim() && q.add($.trim());
      }
    const R = {
      ...w,
      trigger: se.current,
      resourceReferences: [...q],
      layout: { ...w.layout, lookbackDays: v }
    };
    await je("industrial/save-workflow", R, "已保存") && (O(R), ee(!1));
  }, [je, w, v]), ve = z(async () => {
    if (V) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await je("industrial/publish-workflow", { workflowId: w.workflowId }, "已发布") && await J();
  }, [je, w.workflowId, V, r, J]), Ie = z(async () => {
    if (V) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await je(
      "industrial/run-workflow",
      { workflowId: w.workflowId, resourceId: d },
      "采集已启动"
    ) && await J();
  }, [je, w.workflowId, V, r, J, d]), oe = z((q) => {
    q !== w && (N.current.length >= 50 && N.current.shift(), N.current.push(w), de.current = [], E((R) => R + 1), O(q), ee(!0));
  }, [w]), Fe = z(() => {
    const q = N.current.pop();
    q && (de.current.push(w), O(q), ee(!0), E((R) => R + 1));
  }, [w]), Be = z(() => {
    const q = de.current.pop();
    q && (N.current.push(w), O(q), ee(!0), E((R) => R + 1));
  }, [w]), er = z(() => {
    if (M) {
      const q = w.edges.findIndex((R) => Vh(R) === M);
      q >= 0 && oe(Ht(w, q)), B(null);
      return;
    }
    L.length && (oe(L.reduce((q, R) => Vt(q, R), w)), ye([]));
  }, [oe, w, ye, M, L]), mr = z((q) => {
    const R = q === "duplicate" ? w.nodes.filter((x) => L.includes(x.id)) : Re.current;
    if (!R.length) return;
    let re = w;
    const y = [];
    for (const x of R) {
      const $ = Ye(he, x.type);
      if (!$) continue;
      const ce = `n${le.current++}`, te = Uo(re, x.x + 40, x.y + 40);
      re = { ...re, nodes: [
        ...re.nodes,
        { ...Kt($, ce, te.x, te.y), config: { ...x.config } }
      ] }, y.push(ce);
    }
    y.length && (oe(re), ye(y));
  }, [he, oe, w, ye, L]);
  we(() => {
    const q = (R) => {
      const re = R.target;
      if (re && /INPUT|TEXTAREA|SELECT/.test(re.tagName)) return;
      const y = R.key.toLowerCase(), x = R.ctrlKey || R.metaKey;
      if (x && y === "z") {
        R.preventDefault(), R.shiftKey ? Be() : Fe();
        return;
      }
      if (x && y === "y") {
        R.preventDefault(), Be();
        return;
      }
      if (R.key === "Escape") {
        ye([]), B(null);
        return;
      }
      if (R.key === "Delete" || R.key === "Backspace") {
        R.preventDefault(), er();
        return;
      }
      if (x && y === "a") {
        R.preventDefault(), ye(w.nodes.map(($) => $.id));
        return;
      }
      if (x && y === "c") {
        Re.current = w.nodes.filter(($) => L.includes($.id));
        return;
      }
      if (x && y === "d") {
        R.preventDefault(), mr("duplicate");
        return;
      }
      if (x && y === "v") {
        R.preventDefault(), mr("paste");
        return;
      }
      if (L.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(R.key)) {
        R.preventDefault();
        const $ = x ? 10 : 1, ce = R.key === "ArrowLeft" ? -$ : R.key === "ArrowRight" ? $ : 0, te = R.key === "ArrowUp" ? -$ : R.key === "ArrowDown" ? $ : 0, Q = Object.fromEntries(w.nodes.filter((_e) => L.includes(_e.id)).map((_e) => [_e.id, { x: _e.x + ce, y: _e.y + te }]));
        oe(Wt(w, Q));
      }
    };
    return window.addEventListener("keydown", q), () => window.removeEventListener("keydown", q);
  }, [mr, oe, w, er, Be, ye, L, Fe]);
  const Rr = z(() => {
    oe(s1(w)), requestAnimationFrame(() => {
      var q, R;
      return (R = (q = fe.current) == null ? void 0 : q.fitView) == null ? void 0 : R.call(q, { when: "always" });
    });
  }, [oe, w]), Oe = z((q, R, re) => {
    const y = Ye(he, q);
    if (!y) return;
    const x = `n${le.current++}`, $ = Uo(w, R, re);
    oe({ ...w, nodes: [...w.nodes, Kt(y, x, $.x, $.y)] }), ye([x]), _([]);
  }, [he, oe, w, ye]), We = z((q) => {
    const R = le.current - 1;
    Oe(q, 80 + R % 3 * 190, 80 + Math.floor(R / 3) * 130);
  }, [Oe]), rt = z((q, R) => {
    const re = w.nodes.find((rr) => rr.id === q), y = w.nodes.find((rr) => rr.id === R);
    if (!re || !y)
      return r.warning("连线失败：端点不在画布上"), null;
    const x = Ye(he, re.type), $ = Ye(he, y.type);
    if (!x || !$) return null;
    let ce = re, te = y, Q = at(x, $);
    if (!Q) {
      const rr = at($, x);
      if (!rr)
        return r.warning(`端口类型不兼容：${x.name} → ${$.name}`), null;
      ce = y, te = re, Q = rr;
    }
    const _e = Av(w, {
      source: ce.id,
      sourcePort: Q.sourcePort,
      target: te.id,
      targetPort: Q.targetPort
    }, he);
    return _e.issue ? (r.warning(`${_e.issue.code}: ${_e.issue.message}`), _((rr) => [...rr, _e.issue]), null) : _e.definition === w ? (r.info("这条连线已经存在"), null) : (oe(_e.definition), Q);
  }, [he, oe, w, r]), Mr = z(() => {
    const q = Tu(w, he, new Set(o));
    _(q), q.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${q.length} 个问题，见属性抽屉定位列表`), ie(!0));
  }, [w, he, o, r]), $t = z((q) => {
    oe(Vt(w, q)), L.includes(q) && ye(L.filter((R) => R !== q));
  }, [oe, w, ye, L]), jt = z((q) => {
    const R = w.nodes.find(($) => $.id === q);
    if (!R) return;
    const re = Ye(he, R.type);
    if (!re) return;
    const y = `n${le.current++}`, x = Uo(w, R.x + 40, R.y + 40);
    oe({ ...w, nodes: [
      ...w.nodes,
      { ...Kt(re, y, x.x, x.y), config: { ...R.config } }
    ] }), ye([y]);
  }, [he, oe, w, ye]), Ft = z((q) => {
    const R = w.edges.findIndex((re) => `e:${re.source}:${re.sourcePort}>${re.target}:${re.targetPort}` === q);
    R >= 0 && oe(Ht(w, R));
  }, [oe, w]), zt = z((q, R) => {
    const re = w.nodes.find((Q) => Q.id === R.source), y = w.nodes.find((Q) => Q.id === R.target), x = re && Ye(he, re.type), $ = y && Ye(he, y.type);
    if (!x || !$) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let ce = R;
    const te = at(x, $);
    if (te)
      ce = { ...R, sourcePort: te.sourcePort, targetPort: te.targetPort };
    else {
      const Q = at($, x);
      if (!Q) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      ce = {
        source: R.target,
        sourcePort: Q.sourcePort,
        target: R.source,
        targetPort: Q.targetPort
      };
    }
    if (w.edges.some((Q, _e) => _e !== q && Yh(Q, ce))) {
      r.info("这条连线已经存在");
      return;
    }
    oe({
      ...w,
      edges: w.edges.map((Q, _e) => _e === q ? ce : Q)
    });
  }, [he, oe, w, r]), Gt = z(() => {
    if (L.length < 2) return;
    const q = w.nodes.find((R) => R.id === S);
    q && oe(Wt(
      w,
      Object.fromEntries(L.map((R) => [R, { x: q.x, y: q.y }]))
    ));
  }, [oe, w, S, L]), tt = z(() => {
    const q = {
      ...w,
      trigger: se.current,
      resourceReferences: w.resourceReferences ?? [],
      layout: { ...w.layout, lookbackDays: v }
    }, R = URL.createObjectURL(new Blob(
      [JSON.stringify(q, null, 2)],
      { type: "application/json" }
    )), re = document.createElement("a");
    re.href = R, re.download = `${w.workflowId || "workflow"}.json`, re.click(), URL.revokeObjectURL(R), r.success("设计图 JSON 已导出");
  }, [v, w, r]), Bt = z(async (q) => {
    if (q)
      try {
        const R = jh(Pu(JSON.parse(await q.text())));
        se.current = R.trigger, O(R), N.current = [], de.current = [], E((re) => re + 1), g(Number(R.layout.lookbackDays ?? 1) || 1), ye([]), B(null), _([]), ee(!0), r.success("设计图已导入，请检查后保存");
      } catch (R) {
        r.error(`图导入失败: ${R instanceof Error ? R.message : String(R)}`);
      }
  }, [r, ye]);
  return p ? /* @__PURE__ */ f(Bh, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ k("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ k(o1, { className: "industrial-header", children: [
      /* @__PURE__ */ k("div", { className: "industrial-title", children: [
        /* @__PURE__ */ f(W.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ f(W.Text, { type: "secondary", children: w.name || w.workflowId }),
        V && /* @__PURE__ */ f(Ge, { color: "orange", children: "未保存" }),
        Se && /* @__PURE__ */ f(Ge, { color: Se.error ? "error" : "success", children: Se.status })
      ] }),
      /* @__PURE__ */ k("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ f(
          G,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": Z,
            onClick: () => K((q) => !q),
            children: Z ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => ie((q) => !q),
            children: "属性"
          }
        ),
        /* @__PURE__ */ f(G, { size: "small", "data-testid": "open-trigger", onClick: () => He(!0), children: "触发器" }),
        /* @__PURE__ */ f(
          G,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => Ze(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: N.current.length === 0,
            onClick: Fe,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: de.current.length === 0,
            onClick: Be,
            children: "重做"
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            size: "small",
            "data-testid": "designer-align",
            disabled: L.length < 2,
            title: "把选中节点的左边缘对齐到第一个选中节点",
            onClick: Gt,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ f(G, { size: "small", "data-testid": "designer-auto-layout", onClick: Rr, children: "自动布局" }),
        /* @__PURE__ */ f(G, { size: "small", "data-testid": "designer-export", onClick: tt, children: "导出图" }),
        /* @__PURE__ */ f(G, { size: "small", "data-testid": "designer-import", onClick: () => {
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
              var R;
              Bt((R = q.target.files) == null ? void 0 : R[0]), q.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            size: "small",
            "data-testid": "designer-fit",
            title: "缩放并容纳所有节点",
            onClick: () => {
              var q, R;
              return (R = (q = fe.current) == null ? void 0 : q.fitView) == null ? void 0 : R.call(q, { when: "always" });
            },
            children: "适应画布"
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            size: "small",
            "data-testid": "designer-center",
            title: "保持当前缩放并把画布居中",
            onClick: () => {
              var q, R;
              return (R = (q = fe.current) == null ? void 0 : q.fitCenter) == null ? void 0 : R.call(q);
            },
            children: "居中"
          }
        ),
        /* @__PURE__ */ f("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ k(X, { size: 4, children: [
          /* @__PURE__ */ f(G, { size: "small", loading: j, onClick: () => void Pe(), children: "保存" }),
          /* @__PURE__ */ f(G, { size: "small", onClick: Mr, children: "校验" }),
          /* @__PURE__ */ f(G, { size: "small", loading: j, onClick: () => void ve(), children: "发布" }),
          /* @__PURE__ */ f(G, { size: "small", type: "primary", loading: j, onClick: () => void Ie(), children: "运行" })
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
              g(Number(q) || 1), ee(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ k(u1, { className: `industrial-body${Z ? "" : " industrial-body--collapsed"}`, children: [
      Z ? /* @__PURE__ */ k("aside", { className: "industrial-palette", children: [
        i.length > 0 && /* @__PURE__ */ f(
          Ue,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: w.workflowId,
            placeholder: "选择工作流",
            onChange: (q) => void Me(q),
            options: i.map((q) => ({ value: q.workflowId, label: q.name }))
          }
        ),
        /* @__PURE__ */ f(Tv, { descriptors: n, loading: !1, onAdd: We })
      ] }) : /* @__PURE__ */ f("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ f(G, { type: "text", size: "small", onClick: () => K(!0), children: "节点库" }) }),
      /* @__PURE__ */ k("section", { className: "industrial-center", children: [
        T.length > 0 && /* @__PURE__ */ f(
          Ee,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: T.join("；")
          }
        ),
        /* @__PURE__ */ f(
          Rv,
          {
            definition: w,
            catalog: he,
            selectedId: S,
            selectedIds: L,
            onSelect: (q) => ye(q ? [q] : []),
            onDropNode: Oe,
            onCreateEdge: rt,
            onPositions: (q) => oe(Wt(w, q)),
            onSelectIds: (q) => ye(q),
            onGraphReady: (q) => {
              fe.current = q;
            },
            onSelectEdge: (q) => B(q),
            onDeleteNodeById: $t,
            onDuplicateNode: jt,
            onDeleteEdgeById: Ft
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ k(
      _v,
      {
        className: "industrial-properties-drawer",
        title: "节点属性",
        placement: "right",
        width: 420,
        open: Y,
        mask: !1,
        getContainer: !1,
        onClose: () => ie(!1),
        children: [
          Se && /* @__PURE__ */ f(
            Ee,
            {
              style: { marginBottom: 12 },
              type: Se.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${Se.status}`,
              description: /* @__PURE__ */ k(X, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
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
                        render: (q, R) => R.error ?? (R.samples.length > 0 ? R.samples.join(", ") : "—")
                      }
                    ]
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ f(
            Gv,
            {
              node: Ae,
              descriptor: Ae ? Ye(he, Ae.type) ?? null : null,
              nodes: w.nodes,
              edges: w.edges,
              catalog: he,
              resources: c,
              issues: U,
              onApplyConfig: (q) => {
                S && oe(Ov(w, S, q));
              },
              onDeleteNode: () => {
                S && oe(Vt(w, S)), ye([]);
              },
              onDeleteEdge: (q) => oe(Ht(w, q)),
              onCreateEdge: (q, R) => void rt(q, R),
              onUpdateEdge: zt,
              onCreateResource: () => {
                var q;
                return (q = e.navigate) == null ? void 0 : q.call(e, "/industrial/resources");
              },
              selectedEdgeId: M,
              sampleLines: Ae ? Dr[String(((nt = Ae.config) == null ? void 0 : nt.resourceId) ?? ((Lr = Ae.config) == null ? void 0 : Lr.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (q) => ye([q])
            }
          )
        ]
      }
    ),
    Sr && /* @__PURE__ */ f(
      sg,
      {
        open: Sr,
        onClose: () => He(!1),
        trigger: w.trigger,
        resourceIds: o,
        workflowId: w.workflowId,
        ctx: e,
        onSave: (q) => {
          se.current = q, oe({ ...w, trigger: q });
        }
      }
    ),
    xr && /* @__PURE__ */ f(
      ug,
      {
        open: xr,
        onClose: () => Ze(!1),
        ctx: e,
        workflowId: w.workflowId,
        resourceId: d,
        lookbackDays: v
      }
    )
  ] });
}
function c1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(!1), [s, o] = C(""), [u, c] = C(null), [l, d] = C(!1), h = z(async () => {
    try {
      n(ep(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (p) {
      c(p instanceof Error ? p.message : String(p));
    }
  }, [e == null ? void 0 : e.query, r]);
  we(() => {
    h();
  }, [h]);
  const v = z(async () => {
    var m;
    const p = s.trim();
    if (!p) {
      c("请输入工作流名称");
      return;
    }
    d(!0), c(null);
    try {
      const P = `workflow-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`;
      await r.hubCommand("industrial/save-workflow", {
        ...ft(P),
        name: p,
        layout: { lookbackDays: 1 }
      }), i(!1), o(""), await h(), (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(P)}`);
    } catch (T) {
      c(T instanceof Error ? T.message : String(T));
    } finally {
      d(!1);
    }
  }, [r, h, s]), g = z((p) => {
    var m;
    (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(p)}`);
  }, [r]);
  return /* @__PURE__ */ k(X, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ k(X, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(W.Title, { level: 4, style: { margin: 0 }, children: "采集工作流" }),
      /* @__PURE__ */ f(G, { type: "primary", onClick: () => i(!0), children: "新建工作流" })
    ] }),
    u && /* @__PURE__ */ f(W.Text, { type: "danger", children: u }),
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
            render: (p) => /* @__PURE__ */ f(G, { type: "link", style: { padding: 0 }, onClick: () => g(p), children: p })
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
        children: /* @__PURE__ */ k(X, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(W.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "工作流名称",
              placeholder: "例如：每日设备数据采集",
              value: s,
              onChange: (p) => o(p.target.value ?? "")
            }
          ),
          u && /* @__PURE__ */ f(W.Text, { type: "danger", children: u })
        ] })
      }
    )
  ] });
}
const $r = {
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
  { value: "ftp", label: "FTP 服务器" },
  { value: "sqlserver", label: "SQL Server" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "mysql", label: "MySQL" },
  { value: "sqlite", label: "SQLite" }
], lt = {
  "filesystem.local": "local",
  "filesystem.unc": "local",
  ftp: "local",
  sqlserver: "sqlserver",
  postgresql: "postgresql",
  mysql: "mysql",
  sqlite: "sqlite"
}, Fh = {
  sqlserver: { table: "IndustrialRecords" },
  ftp: { port: "21", root: "/" },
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
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C($r), [l, d] = C(!1), [h, v] = C(null), [g, p] = C(!1), m = z(async () => {
    try {
      const [b, S, M] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(Jv(b)), i(rp(S)), o(Xv(M));
    } catch (b) {
      v(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  we(() => {
    m();
  }, [m]);
  const T = z((b) => {
    const S = (...M) => {
      for (const B of M) {
        const U = b.config[B];
        if (U != null && String(U).trim()) return String(U);
      }
      return "";
    };
    c({
      id: b.id,
      name: b.name,
      type: b.type,
      provider: lt[b.type] ?? b.provider,
      root: S("root", "path"),
      host: S("server", "host", "dataSource", "data_source"),
      database: S("database", "initialCatalog", "initial_catalog", "path"),
      port: S("port"),
      table: S("table"),
      credentialId: b.credentialId ?? "",
      enabled: b.enabled,
      config: b.config
    }), d(!0);
  }, []), P = z(async () => {
    const b = u.id.trim();
    if (!b) {
      v("请输入资源 ID");
      return;
    }
    p(!0), v(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: b,
        name: u.name || b,
        type: u.type,
        provider: lt[u.type] ?? "manual",
        config: f1(u),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: u.credentialId || null,
        enabled: u.enabled
      }), o((S) => S.filter((M) => M.resourceId !== b)), d(!1), c($r), await m();
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    } finally {
      p(!1);
    }
  }, [r, u, m]), w = z(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/test-resource", { id: b });
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    }
    await m();
  }, [r, m]), O = z(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/delete-resource", { id: b }), await m();
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    }
  }, [r, m]), L = new Map(s.map((b) => [b.resourceId, b]));
  return /* @__PURE__ */ k(X, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ k(X, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(W.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ k(X, { children: [
        /* @__PURE__ */ f(G, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ f(G, { type: "primary", onClick: () => {
          const b = Fh[$r.type] ?? {};
          c({ ...$r, ...b, provider: lt[$r.type] ?? "manual" }), d(!0);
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
          { title: "凭证", dataIndex: "credentialName", render: (b) => b ?? "—" },
          {
            title: "连接测试",
            key: "test",
            render: (b, S) => {
              const M = L.get(S.id);
              return M ? /* @__PURE__ */ f(W.Text, { type: M.ok ? "success" : "danger", children: M.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (b, S) => /* @__PURE__ */ k(X, { size: 4, children: [
              /* @__PURE__ */ f(G, { size: "small", onClick: () => void w(S.id), children: "测试连接" }),
              /* @__PURE__ */ f(G, { size: "small", onClick: () => T(S), children: "编辑" }),
              /* @__PURE__ */ f(G, { size: "small", danger: !0, onClick: () => void O(S.id), children: "删除" })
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
        onOk: () => void P(),
        children: /* @__PURE__ */ k(X, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "资源 ID",
              placeholder: "资源 ID（唯一）",
              value: u.id,
              onChange: (b) => c({ ...u, id: b.target.value })
            }
          ),
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "资源名称",
              placeholder: "显示名称",
              value: u.name,
              onChange: (b) => c({ ...u, name: b.target.value })
            }
          ),
          /* @__PURE__ */ f(W.Text, { children: "资源类型" }),
          /* @__PURE__ */ f(X, { wrap: !0, children: d1.map((b) => /* @__PURE__ */ f(
            G,
            {
              size: "small",
              type: u.type === b.value ? "primary" : "default",
              onClick: () => {
                const S = Fh[b.value] ?? {};
                c({
                  ...u,
                  type: b.value,
                  provider: lt[b.value] ?? "manual",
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
            H,
            {
              "aria-label": "目录路径",
              placeholder: u.type === "filesystem.unc" ? "\\\\server\\share" : "/data/csv",
              value: u.root,
              onChange: (b) => c({ ...u, root: b.target.value })
            }
          ),
          (u.type === "sqlserver" || u.type === "postgresql" || u.type === "mysql") && /* @__PURE__ */ k(X, { children: [
            /* @__PURE__ */ f(
              H,
              {
                "aria-label": "主机或服务器",
                placeholder: "主机 / 服务器",
                value: u.host,
                onChange: (b) => c({ ...u, host: b.target.value })
              }
            ),
            /* @__PURE__ */ f(
              H,
              {
                "aria-label": "数据库",
                placeholder: "数据库",
                value: u.database,
                onChange: (b) => c({ ...u, database: b.target.value })
              }
            ),
            /* @__PURE__ */ f(
              H,
              {
                "aria-label": "端口",
                placeholder: u.type === "mysql" ? "默认 3306" : "默认 5432",
                value: u.port,
                onChange: (b) => c({ ...u, port: b.target.value })
              }
            )
          ] }),
          u.type === "sqlite" && /* @__PURE__ */ f(
            H,
            {
              "aria-label": "数据库文件",
              placeholder: "数据库文件路径",
              value: u.database,
              onChange: (b) => c({ ...u, database: b.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Ue,
            {
              "aria-label": "凭证",
              allowClear: !0,
              placeholder: "凭证（可选）",
              value: u.credentialId || void 0,
              options: a.map((b) => ({ value: b.id, label: b.name })),
              onChange: (b) => c({ ...u, credentialId: b ?? "" })
            }
          ),
          /* @__PURE__ */ k(X, { children: [
            /* @__PURE__ */ f(
              Hr,
              {
                "aria-label": "启用资源",
                checked: u.enabled,
                onChange: (b) => c({ ...u, enabled: b })
              }
            ),
            /* @__PURE__ */ f(W.Text, { children: "启用" })
          ] })
        ] })
      }
    )
  ] });
}
const Ko = ["username-password", "domain-account", "api-token"];
function p1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(Ko), [s, o] = C(!1), [u, c] = C(""), [l, d] = C(""), [h, v] = C(Ko[0]), [g, p] = C(""), [m, T] = C(""), [P, w] = C(""), [O, L] = C(""), [b, S] = C(""), [M, B] = C(!1), [U, _] = C(null), [j, F] = C(!1), Z = z(async () => {
    try {
      n(rp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const E = await r.hubQuery("industrial/credential-types"), N = Array.isArray(E) ? E : Array.isArray(E == null ? void 0 : E.data) ? E.data : [];
      N.length && i(N.map((de) => de.kind));
    } catch (E) {
      _(E instanceof Error ? E.message : String(E));
    }
  }, [e == null ? void 0 : e.query, r]);
  we(() => {
    Z();
  }, [Z]);
  const K = z(() => {
    c(""), d(""), v(Ko[0]), p(""), T(""), w(""), L(""), S(""), B(!1), _(null);
  }, []), Y = z(() => {
    K(), o(!0);
  }, [K]), ie = z((E) => {
    K(), c(E.id), d(E.name), a.includes(E.kind) && v(E.kind), B(!0), o(!0);
  }, [a, K]), V = z(() => b.trim() ? b.trim() : h === "api-token" ? O.trim() ? JSON.stringify({ token: O.trim() }) : null : !g.trim() || !m.trim() ? null : JSON.stringify(h === "domain-account" ? { username: g.trim(), password: m.trim(), domain: P.trim() } : { username: g.trim(), password: m.trim() }), [P, h, m, b, O, g]), ee = z(async () => {
    if (!u.trim()) {
      _("请输入凭证 ID");
      return;
    }
    const E = V();
    if (!E) {
      _("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    F(!0), _(null);
    try {
      M ? await r.hubCommand("industrial/rotate-credential", { id: u, secret: E }) : await r.hubCommand("industrial/save-credential", { id: u, name: l || u, kind: h, secret: E }), o(!1), await Z();
    } catch (N) {
      _(N instanceof Error ? N.message : String(N));
    } finally {
      F(!1);
    }
  }, [V, r, u, h, Z, l, M, b]), A = z(async (E) => {
    _(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: E.id }), await Z();
    } catch (N) {
      _(N instanceof Error ? N.message : String(N));
    }
  }, [r, Z]);
  return /* @__PURE__ */ k(X, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ k(X, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(W.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ f(G, { type: "primary", onClick: Y, children: "新建凭证" })
    ] }),
    U && /* @__PURE__ */ f(Ee, { type: "error", showIcon: !0, message: U }),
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
            render: (E, N) => /* @__PURE__ */ k(X, { children: [
              /* @__PURE__ */ f(G, { size: "small", onClick: () => ie(N), children: "轮换" }),
              /* @__PURE__ */ f(G, { size: "small", danger: !0, onClick: () => void A(N), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      _r,
      {
        open: s,
        title: M ? "轮换凭证" : "新建凭证",
        okText: M ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: j,
        onCancel: () => o(!1),
        onOk: () => void ee(),
        children: /* @__PURE__ */ k(X, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "凭证 ID",
              placeholder: "凭证 ID",
              value: u,
              disabled: M,
              onChange: (E) => c(E.target.value)
            }
          ),
          !M && /* @__PURE__ */ f(
            H,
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
            H.Password,
            {
              "aria-label": "令牌",
              placeholder: "令牌",
              value: O,
              onChange: (E) => L(E.target.value)
            }
          ) : /* @__PURE__ */ k(fr, { children: [
            /* @__PURE__ */ f(
              H,
              {
                "aria-label": "用户名",
                placeholder: "用户名",
                value: g,
                onChange: (E) => p(E.target.value)
              }
            ),
            /* @__PURE__ */ f(
              H.Password,
              {
                "aria-label": "密码",
                placeholder: "密码",
                value: m,
                onChange: (E) => T(E.target.value)
              }
            ),
            h === "domain-account" && /* @__PURE__ */ f(
              H,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: P,
                onChange: (E) => w(E.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ f(
            H.Password,
            {
              "aria-label": "凭证内容",
              placeholder: "高级：直接提供凭证内容（优先）",
              value: b,
              onChange: (E) => S(E.target.value)
            }
          ),
          U && /* @__PURE__ */ f(W.Text, { type: "danger", children: U })
        ] })
      }
    )
  ] });
}
const zh = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function v1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C(null), [u, c] = C(null), [l, d] = C(!1), h = z(async () => {
    try {
      const g = tg(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/execution-center"));
      n(g.runs), i(g.deliveries);
    } catch (g) {
      o(g instanceof Error ? g.message : String(g));
    }
  }, [e == null ? void 0 : e.query, r]);
  we(() => {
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
  return /* @__PURE__ */ k(X, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(W.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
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
          { title: "状态", dataIndex: "status", render: (g) => /* @__PURE__ */ f(Ge, { color: zh(g), children: g }) },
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
          { title: "状态", dataIndex: "status", render: (g) => /* @__PURE__ */ f(Ge, { color: zh(g), children: g }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (g, p) => p.diagnosis ? /* @__PURE__ */ k(X, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ f(W.Text, { children: p.diagnosis.message }),
              /* @__PURE__ */ f(W.Text, { type: "secondary", children: p.diagnosis.action })
            ] }) : p.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (g, p) => /* @__PURE__ */ f(
              G,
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
  const [t, n] = C([]), [a, i] = C(null), s = z(async () => {
    try {
      n(rg(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-details")));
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
          render: (c, l) => l.diagnosis ? /* @__PURE__ */ k(X, { direction: "vertical", size: 0, children: [
            /* @__PURE__ */ f(W.Text, { children: l.diagnosis.message }),
            /* @__PURE__ */ f(W.Text, { type: "secondary", children: l.diagnosis.action }),
            l.error && /* @__PURE__ */ f(W.Text, { type: "secondary", children: l.error })
          ] }) : l.error ?? "—"
        }
      ]
    }
  );
  return /* @__PURE__ */ k(X, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(W.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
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
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C(null), [l, d] = C(""), [h, v] = C(""), [g, p] = C(), [m, T] = C(!0), [P, w] = C(null), O = z(async () => {
    try {
      n(Vo(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), i(Vo(await r.hubQuery("industrial/resources"))), o(Vo(await r.hubQuery("industrial/credentials")));
    } catch (_) {
      w(_ instanceof Error ? _.message : String(_));
    }
  }, [e == null ? void 0 : e.query, r]);
  we(() => {
    O();
  }, [O]);
  const L = z(() => {
    c({ id: y1(), name: "", endpoint: "", credentialId: null, enabled: !0 }), d(""), v(""), p(void 0), T(!0), w(null);
  }, []), b = z((_) => {
    c(_), d(_.name), v(_.endpoint), p(_.credentialId ?? void 0), T(_.enabled), w(null);
  }, []), S = z(async () => {
    if (u) {
      if (!l.trim()) {
        w("请输入设备名称");
        return;
      }
      w(null);
      try {
        await r.hubCommand("industrial/save-machine", {
          id: u.id,
          name: l.trim(),
          endpoint: h.trim(),
          credentialId: g ?? null,
          enabled: m
        }), c(null), await O();
      } catch (_) {
        w(_ instanceof Error ? _.message : String(_));
      }
    }
  }, [r, g, u, h, m, O, l]), M = z(async (_) => {
    w(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: _.id }), await O();
    } catch (j) {
      w(j instanceof Error ? j.message : String(j));
    }
  }, [r, O]), B = z(async (_, j) => {
    w(null);
    try {
      await r.hubCommand("industrial/save-machine", {
        id: _.id,
        name: _.name,
        endpoint: _.endpoint,
        credentialId: _.credentialId,
        enabled: j
      }), await O();
    } catch (F) {
      w(F instanceof Error ? F.message : String(F));
    }
  }, [r, O]), U = z(async (_, j) => {
    w(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: _.id,
        machineId: j || null
      }), await O();
    } catch (F) {
      w(F instanceof Error ? F.message : String(F));
    }
  }, [r, O]);
  return /* @__PURE__ */ k(X, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ k(X, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(W.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ f(G, { type: "primary", onClick: L, children: "新增设备" })
    ] }),
    /* @__PURE__ */ f(W.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    P && /* @__PURE__ */ f(Ee, { type: "error", showIcon: !0, message: P }),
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
            render: (_) => {
              var j;
              return ((j = s.find((F) => F.id === _)) == null ? void 0 : j.name) ?? "—";
            }
          },
          {
            title: "启用",
            dataIndex: "enabled",
            render: (_, j) => /* @__PURE__ */ f(
              Hr,
              {
                "aria-label": `设备 ${j.name} 启用`,
                checked: _,
                onChange: (F) => void B(j, F)
              }
            )
          },
          { title: "操作", key: "actions", render: (_, j) => /* @__PURE__ */ k(X, { children: [
            /* @__PURE__ */ f(G, { size: "small", onClick: () => b(j), children: "编辑" }),
            /* @__PURE__ */ f(G, { size: "small", danger: !0, onClick: () => void M(j), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ f(W.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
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
            render: (_, j) => /* @__PURE__ */ f(
              Ue,
              {
                "aria-label": `资源 ${j.name} 的设备`,
                style: { width: 220 },
                value: j.machineId ?? void 0,
                allowClear: !0,
                onChange: (F) => void U(j, F ?? ""),
                options: t.map((F) => ({ value: F.id, label: F.name }))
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
        onOk: () => void S(),
        children: /* @__PURE__ */ k(X, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "设备名称",
              placeholder: "设备名称",
              value: l,
              onChange: (_) => d(_.target.value)
            }
          ),
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "设备地址",
              placeholder: "台账地址 / IP",
              value: h,
              onChange: (_) => v(_.target.value)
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
              onChange: (_) => p(_),
              options: s.map((_) => ({
                value: _.id,
                label: `${_.name} (${_.kind})`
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
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C(""), [u, c] = C(""), [l, d] = C("csv"), [h, v] = C([]), [g, p] = C(null), [m, T] = C(!1);
  we(() => {
    (async () => {
      try {
        n(Xh(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"))), i(Jh(await r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes")));
      } catch (b) {
        p(b instanceof Error ? b.message : String(b));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const P = t.filter((b) => b1.includes(b.type)), w = t.filter((b) => _1.some((S) => b.type === S.split(".")[1])), O = ru(
    () => new Map(a.map((b) => [b.nodeTypeId, b])),
    [a]
  ), L = z(async () => {
    var b;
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
    T(!0), p(null);
    try {
      const M = `quick-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`, U = `industrial.${t.find((V) => V.id === u).type}`, _ = `industrial.reader.${l}`, j = (V, ee, A, E, N) => ({ id: V, type: ee, config: N, x: A, y: E }), F = (V, ee) => {
        var N, de;
        const A = O.get(K[V]), E = O.get(K[ee]);
        return {
          source: V,
          sourcePort: ((N = A.outputs[0]) == null ? void 0 : N.name) ?? "output",
          target: ee,
          targetPort: ((de = E.inputs[0]) == null ? void 0 : de.name) ?? "input"
        };
      }, Z = [
        j("src", U, 80, 120, { resourceId: u }),
        j("read", _, 280, 120, {}),
        ...h.map((V, ee) => j(
          `sink${ee + 1}`,
          `industrial.sink.${t.find((A) => A.id === V).type}`,
          500,
          80 + ee * 120,
          { targetResourceId: V }
        ))
      ], K = Object.fromEntries(Z.map((V) => [V.id, V.type])), Y = [F("src", "read"), ...h.map((V, ee) => F("read", `sink${ee + 1}`))], ie = {
        ...ft(M),
        name: s.trim(),
        nodes: Z,
        edges: Y,
        resourceReferences: [u, ...h],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", ie), await r.hubCommand("industrial/publish-workflow", { workflowId: M }), (b = r.navigate) == null || b.call(r, `/industrial/designer?workflowId=${encodeURIComponent(M)}`);
    } catch (S) {
      p(S instanceof Error ? S.message : String(S));
    } finally {
      T(!1);
    }
  }, [r, l, O, s, t, u, h]);
  return /* @__PURE__ */ k(X, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(W.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ f(W.Text, { type: "secondary", children: "生成标准工作流，可在设计器中继续修改。" }),
    g && /* @__PURE__ */ f(Ee, { type: "error", showIcon: !0, message: g }),
    /* @__PURE__ */ f(
      H,
      {
        "aria-label": "任务名称",
        placeholder: "任务名称",
        value: s,
        onChange: (b) => o(b.target.value)
      }
    ),
    /* @__PURE__ */ k(X, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Ue,
        {
          "aria-label": "数据来源",
          style: { width: 260 },
          placeholder: "数据来源",
          value: u || void 0,
          onChange: (b) => c(b),
          options: P.map((b) => ({ value: b.id, label: `${b.name} (${b.type})` }))
        }
      ),
      /* @__PURE__ */ f(
        Ue,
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
        onChange: (b) => v(Array.from(b.target.selectedOptions).map((S) => S.value)),
        children: w.map((b) => /* @__PURE__ */ k("option", { value: b.id, children: [
          b.name,
          " (",
          b.type,
          ")"
        ] }, b.id))
      }
    ),
    /* @__PURE__ */ f(G, { type: "primary", loading: m, onClick: () => void L(), children: "创建并发布" })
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
  const [t, n] = C([]), [a, i] = C(null), [s, o] = C(""), [u, c] = C(""), [l, d] = C(""), [h, v] = C(""), [g, p] = C("0"), [m, T] = C(""), [P, w] = C(""), [O, L] = C(""), [b, S] = C(null), M = z(async () => {
    try {
      n(I1(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (_) {
      S(_ instanceof Error ? _.message : String(_));
    }
  }, [e == null ? void 0 : e.query, r]);
  we(() => {
    M();
  }, [M]);
  const B = z((_) => {
    const j = _ ? { ..._ } : q1();
    i(j), o(Object.entries(j.mapping ?? {}).map(([Z, K]) => `${Z}=${K}`).join(",")), c((j.requiredFields ?? []).join(",")), d((j.metadataRules ?? []).map((Z) => `${Z.from}|${Z.pattern}|${Z.key}|${Z.required}`).join(`
`));
    const F = j.readerOptions;
    v(((F == null ? void 0 : F.extensions) ?? []).join(",")), p(String((F == null ? void 0 : F.skipLines) ?? 0)), T((F == null ? void 0 : F.commentPrefix) ?? ""), w(Object.entries((F == null ? void 0 : F.columnMap) ?? {}).map(([Z, K]) => `${Z}=${K}`).join(",")), L(((F == null ? void 0 : F.contentMetadataRules) ?? []).map((Z) => `${Z.pattern}|${Z.key}|${Z.required}`).join(`
`)), S(null);
  }, []), U = z(async () => {
    if (a) {
      if (!a.name.trim()) {
        S("请输入配置名称");
        return;
      }
      S(null);
      try {
        const _ = {};
        for (const K of s.split(/[,;]/)) {
          const [Y, ie] = K.split("=").map((V) => V == null ? void 0 : V.trim());
          Y && ie && (_[Y] = ie);
        }
        const j = l.split(/\r?\n/).map((K) => K.split("|")).filter((K) => K.length >= 3 && K[0].trim() && K[1].trim() && K[2].trim()).map((K, Y) => {
          var V;
          const ie = K[1].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(ie);
          } catch (ee) {
            throw new Error(`元数据规则第 ${Y + 1} 行正则无效：${ee instanceof Error ? ee.message : String(ee)}`);
          }
          return {
            from: K[0].trim(),
            pattern: ie,
            key: K[2].trim(),
            required: ((V = K[3]) == null ? void 0 : V.trim()) !== "false"
          };
        }), F = {};
        for (const K of P.split(/[,;]/)) {
          const [Y, ie] = K.split("=").map((V) => V == null ? void 0 : V.trim());
          Y && ie && (F[Y] = ie);
        }
        const Z = O.split(/\r?\n/).map((K) => K.split("|")).filter((K) => K.length >= 2 && K[0].trim() && K[1].trim()).map((K, Y) => {
          var V;
          const ie = K[0].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(ie);
          } catch (ee) {
            throw new Error(`内容元数据规则第 ${Y + 1} 行正则无效：${ee instanceof Error ? ee.message : String(ee)}`);
          }
          return { pattern: ie, key: K[1].trim(), required: ((V = K[2]) == null ? void 0 : V.trim()) !== "false" };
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
          mapping: _,
          required: u.split(/[,;]/).map((K) => K.trim()).filter(Boolean),
          directoryPattern: a.directoryPattern,
          datePattern: a.datePattern,
          flat: a.flat,
          metadataRules: j,
          reader: {
            extensions: h.split(/[,;]/).map((K) => K.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(g, 10) || 0),
            commentPrefix: m,
            columnMap: F,
            contentMetadataRules: Z
          }
        }), i(null), await M();
      } catch (_) {
        S(_ instanceof Error ? _.message : String(_));
      }
    }
  }, [
    m,
    P,
    O,
    r,
    a,
    h,
    M,
    s,
    l,
    u,
    g
  ]);
  return /* @__PURE__ */ k(X, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ k(X, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(W.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ f(G, { type: "primary", onClick: () => B(), children: "新建文件配置" })
    ] }),
    b && /* @__PURE__ */ f(Ee, { type: "error", showIcon: !0, message: b }),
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
          { title: "操作", key: "actions", render: (_, j) => /* @__PURE__ */ f(G, { size: "small", onClick: () => B(j), children: "编辑" }) }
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
        onOk: () => void U(),
        children: a && /* @__PURE__ */ k(X, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "配置名称",
              placeholder: "配置名称",
              value: a.name,
              onChange: (_) => i({ ...a, name: _.target.value })
            }
          ),
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "文件匹配规则",
              placeholder: "文件匹配，例如 *.csv",
              value: a.fileNamePattern,
              onChange: (_) => i({ ...a, fileNamePattern: _.target.value })
            }
          ),
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "文件格式",
              placeholder: "csv / excel / json",
              value: a.format,
              onChange: (_) => i({ ...a, format: _.target.value })
            }
          ),
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "分隔符",
              placeholder: "分隔符",
              value: a.delimiter,
              onChange: (_) => i({ ...a, delimiter: _.target.value })
            }
          ),
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "编码",
              placeholder: "编码",
              value: a.encoding,
              onChange: (_) => i({ ...a, encoding: _.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Hr,
            {
              "aria-label": "首行为表头",
              checked: a.hasHeader,
              onChange: (_) => i({ ...a, hasHeader: _ })
            }
          ),
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "字段映射",
              placeholder: "目标字段=来源字段，逗号分隔",
              value: s,
              onChange: (_) => o(_.target.value)
            }
          ),
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "必填字段",
              placeholder: "必填字段，逗号分隔",
              value: u,
              onChange: (_) => c(_.target.value)
            }
          ),
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "日期目录模板",
              placeholder: "YYYY-MM-DD / 留空按递归扫描",
              value: a.directoryPattern,
              onChange: (_) => i({ ...a, directoryPattern: _.target.value })
            }
          ),
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "日期文件模板",
              placeholder: "yyyyMMdd-*.csv / 留空按文件名解析",
              value: a.datePattern,
              onChange: (_) => i({ ...a, datePattern: _.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Hr,
            {
              "aria-label": "单文件模式",
              checked: a.flat,
              onChange: (_) => i({ ...a, flat: _ })
            }
          ),
          /* @__PURE__ */ f(
            H.TextArea,
            {
              "aria-label": "元数据规则",
              rows: 3,
              placeholder: "每行：filename|正则(?P<value>...)|字段名|required",
              value: l,
              onChange: (_) => d(_.target.value)
            }
          ),
          /* @__PURE__ */ f(W.Text, { type: "secondary", children: "文件格式（可选）：.log/.txt 等扩展名、无表头列映射、工单元数据" }),
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "扩展名",
              placeholder: ".log,.txt（逗号分隔）",
              value: h,
              onChange: (_) => v(_.target.value)
            }
          ),
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "跳过行数",
              placeholder: "跳过文件头部行数",
              value: g,
              onChange: (_) => p(_.target.value)
            }
          ),
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "注释前缀",
              placeholder: "注释行前缀，例如 #",
              value: m,
              onChange: (_) => T(_.target.value)
            }
          ),
          /* @__PURE__ */ f(
            H,
            {
              "aria-label": "无表头列映射",
              placeholder: "目标字段=Column1,目标字段=Column2",
              value: P,
              onChange: (_) => w(_.target.value)
            }
          ),
          /* @__PURE__ */ f(
            H.TextArea,
            {
              "aria-label": "内容元数据规则",
              rows: 2,
              placeholder: "每行：正则(?P<value>...)|字段名|required，从原始数据行提取工单等字段",
              value: O,
              onChange: (_) => L(_.target.value)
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
  var Lr, q, R, re;
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C([]), [l, d] = C([]), [h, v] = C([]), [g, p] = C(), [m, T] = C(1), [P, w] = C("resource-{machine}"), [O, L] = C([]), [b, S] = C(""), [M, B] = C(""), [U, _] = C(null), [j, F] = C(""), [Z, K] = C(""), [Y, ie] = C(null), [V, ee] = C("manual"), [A, E] = C(""), [N, de] = C(""), [fe, Re] = C(""), [Xe, Se] = C(""), [gr, Dr] = C(""), [yr, Sr] = C(""), [He, xr] = C(null), [Ze, le] = C(null), [Te, se] = C(null), [he, Ae] = C(1), [ye, je] = C(""), [Me, J] = C(null), [Pe, ve] = C(!1), Ie = z(async () => {
    try {
      n(ct(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/bindings"))), i(ct(await r.hubQuery("industrial/machines"))), o(ct(await r.hubQuery("industrial/file-profiles"))), c(ct(await r.hubQuery("industrial/workflows")));
      try {
        ie(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (y) {
      J(y instanceof Error ? y.message : String(y));
    }
  }, [e == null ? void 0 : e.query, r]);
  we(() => {
    Ie();
  }, [Ie]);
  const oe = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, Fe = () => {
    if (V !== "schedule") return null;
    const y = A.trim().split(/\s+/).filter(Boolean);
    if (y.length < 5 || y.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      N.trim() && new Intl.DateTimeFormat("en-US", { timeZone: N.trim() });
    } catch {
      return `无效的时区：${N}`;
    }
    return null;
  }, Be = z(() => ({
    machineIds: l,
    fileProfileIds: h,
    workflowId: g,
    workflowVersion: m,
    sourceResourcePattern: P,
    targetResourceIds: O,
    triggerKind: V,
    cron: A || null,
    timezone: N || null,
    parameters: Object.fromEntries(gr.split(";").map((y) => y.split("=")).filter((y) => y.length === 2 && y[0].trim() && y[1].trim()).map((y) => [y[0].trim(), y[1].trim()])),
    exclusions: yr.split(/[,\n;]/).map((y) => y.trim()).filter(Boolean)
  }), [A, yr, l, h, gr, P, O, N, V, m, g]), er = z(async (y) => {
    const x = oe();
    await r.hubCommand("industrial/preview-bindings", { ...y, requestId: x });
    const $ = await r.hubQuery(`industrial/preview-result/${x}`);
    return xr($), $;
  }, [r]), mr = z(async () => {
    var $, ce, te;
    if (!g || l.length === 0 || h.length === 0 || O.length === 0) {
      J("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const y = Fe();
    if (y) {
      J(y);
      return;
    }
    const x = Be();
    ve(!0), J(null);
    try {
      const Q = await er(x);
      if (((($ = Q == null ? void 0 : Q.errors) == null ? void 0 : $.length) ?? 0) > 0 || (((ce = Q == null ? void 0 : Q.missing) == null ? void 0 : ce.length) ?? 0) > 0 || (((te = Q == null ? void 0 : Q.conflicts) == null ? void 0 : te.length) ?? 0) > 0) {
        J("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      await r.hubCommand("industrial/create-bindings", x), await Ie();
    } catch (Q) {
      J(Q instanceof Error ? Q.message : String(Q));
    } finally {
      ve(!1);
    }
  }, [Be, r, Ie, l, h, er, O, g]), Rr = z(async (y, x) => {
    ve(!0), J(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: y.id, enabled: x }), await Ie();
    } catch ($) {
      J($ instanceof Error ? $.message : String($));
    } finally {
      ve(!1);
    }
  }, [r, Ie]), Oe = z(async (y, x) => {
    ve(!0), J(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: y.id,
        lookbackDays: x
      }), ie(await r.hubQuery("industrial/binding-status"));
    } catch ($) {
      J($ instanceof Error ? $.message : String($));
    } finally {
      ve(!1);
    }
  }, [r]), We = z(async () => {
    ve(!0), J(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: fe }), Re(""), await Ie();
    } catch (y) {
      J(y instanceof Error ? y.message : String(y));
    } finally {
      ve(!1);
    }
  }, [r, Ie, fe]), rt = z(async () => {
    ve(!0), J(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: Xe }), Se(""), await Ie();
    } catch (y) {
      J(y instanceof Error ? y.message : String(y));
    } finally {
      ve(!1);
    }
  }, [r, Ie, Xe]), Mr = z(async (y, x) => {
    if (x) {
      ve(!0), J(null);
      try {
        const $ = y === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${y}`;
        await r.hubCommand($, { xlsx: await E1(x) }), await Ie();
      } catch ($) {
        J($ instanceof Error ? $.message : String($));
      } finally {
        ve(!1);
      }
    }
  }, [r, Ie]), $t = z(async () => {
    const y = Fe();
    if (y) {
      J(y);
      return;
    }
    ve(!0), J(null);
    try {
      await er(Be());
    } catch (x) {
      J(x instanceof Error ? x.message : String(x));
    } finally {
      ve(!1);
    }
  }, [Be, er]), jt = z(async () => {
    ve(!0), J(null);
    try {
      const y = oe();
      await r.hubCommand("industrial/preview-import", { csv: Xe, requestId: y }), le(await r.hubQuery(`industrial/preview-result/${y}`));
    } catch (y) {
      J(y instanceof Error ? y.message : String(y));
    } finally {
      ve(!1);
    }
  }, [r, Xe]), Ft = z(async () => {
    ve(!0), J(null);
    try {
      const y = t.filter((x) => x.workflowId === g).map((x) => x.id);
      await r.hubCommand("industrial/upgrade-binding-version", { ids: y, version: he }), await Ie();
    } catch (y) {
      J(y instanceof Error ? y.message : String(y));
    } finally {
      ve(!1);
    }
  }, [t, r, Ie, he, g]), zt = z(async () => {
    ve(!0), J(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: b }), S(""), await Ie();
    } catch (y) {
      J(y instanceof Error ? y.message : String(y));
    } finally {
      ve(!1);
    }
  }, [r, b, Ie]), Gt = z(async () => {
    J(null);
    try {
      const y = await r.hubQuery("industrial/export-config"), x = (y == null ? void 0 : y.data) ?? y, $ = JSON.stringify(x, null, 2);
      B($), _(x);
      const ce = new Blob([$], { type: "application/json" }), te = window.URL.createObjectURL(ce), Q = document.createElement("a");
      Q.href = te, Q.download = `gocordis-industrial-config-v${(x == null ? void 0 : x.formatVersion) ?? 1}.json`, Q.click(), window.URL.revokeObjectURL(te);
    } catch (y) {
      J(y instanceof Error ? y.message : String(y));
    }
  }, [r]), tt = (y) => {
    const x = {};
    for (const $ of y.split(/[\n,;]/)) {
      const [ce, te] = $.split("=").map((Q) => Q == null ? void 0 : Q.trim());
      ce && te && (x[ce] = te);
    }
    return x;
  }, Bt = z(async (y) => {
    if (y) {
      J(null);
      try {
        const x = await y.text();
        B(x), _(JSON.parse(x));
      } catch (x) {
        J(x instanceof Error ? x.message : String(x));
      }
    }
  }, []), nt = z(async () => {
    ve(!0), J(null), se(null);
    try {
      const y = JSON.parse(M), x = tt(j), $ = tt(Z);
      Object.keys(x).length > 0 && (y.resourceMap = { ...y.resourceMap ?? {}, ...x }), Object.keys($).length > 0 && (y.credentialMap = { ...y.credentialMap ?? {}, ...$ });
      const ce = oe();
      await r.hubCommand("industrial/import-config", { ...y, requestId: ce }), se(await r.hubQuery(`industrial/preview-result/${ce}`)), await Ie();
    } catch (y) {
      J(y instanceof Error ? y.message : String(y));
    } finally {
      ve(!1);
    }
  }, [r, Z, Ie, M, j]);
  return /* @__PURE__ */ k(X, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(W.Title, { level: 4, style: { margin: 0 }, children: "采集任务绑定" }),
    Me && /* @__PURE__ */ f(Ee, { type: "error", showIcon: !0, message: Me }),
    /* @__PURE__ */ k(X, { wrap: !0, children: [
      /* @__PURE__ */ f(
        H,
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
          value: m,
          onChange: (y) => T(Number(y) || 1)
        }
      ),
      /* @__PURE__ */ f(
        H,
        {
          "aria-label": "机台 ID 列表",
          placeholder: "机台 ID，逗号分隔",
          value: l.join(","),
          onChange: (y) => d(y.target.value.split(",").map((x) => x.trim()).filter(Boolean))
        }
      ),
      /* @__PURE__ */ f(
        H,
        {
          "aria-label": "文件配置 ID 列表",
          placeholder: "文件配置 ID，逗号分隔",
          value: h.join(","),
          onChange: (y) => v(y.target.value.split(",").map((x) => x.trim()).filter(Boolean))
        }
      ),
      /* @__PURE__ */ f(
        H,
        {
          "aria-label": "目标资源 ID 列表",
          placeholder: "目标资源 ID，逗号分隔",
          value: O.join(","),
          onChange: (y) => L(y.target.value.split(",").map((x) => x.trim()).filter(Boolean))
        }
      ),
      /* @__PURE__ */ k(
        "select",
        {
          "aria-label": "绑定触发策略",
          value: V,
          onChange: (y) => ee(y.target.value),
          children: [
            /* @__PURE__ */ f("option", { value: "manual", children: "手动" }),
            /* @__PURE__ */ f("option", { value: "schedule", children: "定时" })
          ]
        }
      ),
      /* @__PURE__ */ f(
        H,
        {
          "aria-label": "绑定 Cron",
          placeholder: "cron（定时策略）",
          value: A,
          onChange: (y) => E(y.target.value)
        }
      ),
      /* @__PURE__ */ f(
        H,
        {
          "aria-label": "绑定时区",
          placeholder: "时区（可选，如 Asia/Shanghai）",
          value: N,
          onChange: (y) => de(y.target.value)
        }
      ),
      /* @__PURE__ */ f(
        H,
        {
          "aria-label": "来源资源模板",
          placeholder: "来源资源模板，{machine} 占位符",
          value: P,
          onChange: (y) => w(y.target.value)
        }
      ),
      /* @__PURE__ */ f(
        H,
        {
          "aria-label": "运行参数",
          placeholder: "运行参数，如 lookbackDays=7;shift=day",
          value: gr,
          onChange: (y) => Dr(y.target.value)
        }
      ),
      /* @__PURE__ */ f(
        H,
        {
          "aria-label": "例外规则",
          placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
          value: yr,
          onChange: (y) => Sr(y.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ k(X, { wrap: !0, children: [
      /* @__PURE__ */ f(G, { size: "small", onClick: () => d(a.map((y) => y.id)), children: "全选机台" }),
      /* @__PURE__ */ f(G, { size: "small", onClick: () => v(s.map((y) => y.id)), children: "全选文件配置" }),
      /* @__PURE__ */ f(G, { size: "small", onClick: () => {
        d([]), v([]);
      }, children: "清空范围" })
    ] }),
    /* @__PURE__ */ k(X, { wrap: !0, children: [
      /* @__PURE__ */ f(G, { type: "primary", loading: Pe, onClick: () => void mr(), children: "生成绑定" }),
      /* @__PURE__ */ f(G, { loading: Pe, onClick: () => void $t(), children: "预览绑定" }),
      /* @__PURE__ */ f(G, { loading: Pe, onClick: () => void jt(), children: "预览导入" })
    ] }),
    He && /* @__PURE__ */ f(
      Ee,
      {
        type: "info",
        showIcon: !0,
        "data-testid": "binding-preview-report",
        message: `批量预览：${He.total} 组合，创建 ${He.create}`,
        description: `冲突 ${((Lr = He.conflicts) == null ? void 0 : Lr.length) ?? 0}；缺失 ${((q = He.missing) == null ? void 0 : q.length) ?? 0}；错误 ${((R = He.errors) == null ? void 0 : R.length) ?? 0}`
      }
    ),
    Ze && /* @__PURE__ */ f(
      Ee,
      {
        type: (re = Ze.errors) != null && re.length ? "warning" : "success",
        showIcon: !0,
        "data-testid": "import-preview-report",
        message: `导入预览：${Ze.valid ?? 0}/${Ze.total ?? 0} 行有效`,
        description: (Ze.errors ?? []).map((y, x) => /* @__PURE__ */ k("div", { "data-testid": `import-error-row-${y.row}`, children: [
          "第 ",
          y.row,
          " 行：",
          y.message
        ] }, x))
      }
    ),
    /* @__PURE__ */ k(X, { wrap: !0, children: [
      /* @__PURE__ */ f(
        dt,
        {
          "aria-label": "升级到模板版本",
          min: 1,
          value: he,
          onChange: (y) => Ae(Number(y) || 1)
        }
      ),
      /* @__PURE__ */ f(G, { loading: Pe, onClick: () => void Ft(), children: "升级当前工作流绑定版本" })
    ] }),
    /* @__PURE__ */ f(W.Title, { level: 5, style: { margin: 0 }, children: "批量导入机台（CSV）" }),
    /* @__PURE__ */ f(
      H.TextArea,
      {
        "aria-label": "机台 CSV",
        rows: 4,
        value: b,
        placeholder: "id,name,endpoint,credentialId",
        onChange: (y) => S(y.target.value)
      }
    ),
    /* @__PURE__ */ f(G, { loading: Pe, onClick: () => void zt(), children: "导入机台" }),
    /* @__PURE__ */ f(
      H.TextArea,
      {
        "aria-label": "文件配置 CSV",
        rows: 3,
        value: fe,
        placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
        onChange: (y) => Re(y.target.value)
      }
    ),
    /* @__PURE__ */ f(G, { loading: Pe, onClick: () => void We(), children: "导入文件配置" }),
    /* @__PURE__ */ f(
      H.TextArea,
      {
        "aria-label": "绑定 CSV",
        rows: 3,
        value: Xe,
        placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
        onChange: (y) => Se(y.target.value)
      }
    ),
    /* @__PURE__ */ f(G, { loading: Pe, onClick: () => void rt(), children: "导入采集绑定" }),
    /* @__PURE__ */ f(W.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
    /* @__PURE__ */ k(X, { wrap: !0, children: [
      /* @__PURE__ */ k("label", { children: [
        "机台 Excel",
        /* @__PURE__ */ f(
          "input",
          {
            type: "file",
            accept: ".xlsx",
            "aria-label": "机台 Excel 文件",
            onChange: (y) => {
              var x;
              return void Mr("machines", (x = y.target.files) == null ? void 0 : x[0]);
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
              var x;
              return void Mr("profiles", (x = y.target.files) == null ? void 0 : x[0]);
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
              var x;
              return void Mr("bindings", (x = y.target.files) == null ? void 0 : x[0]);
            }
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ f(W.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
    /* @__PURE__ */ k(X, { wrap: !0, children: [
      /* @__PURE__ */ f(G, { onClick: () => void Gt(), children: "导出配置" }),
      /* @__PURE__ */ f(G, { loading: Pe, onClick: () => void nt(), children: "导入配置" }),
      /* @__PURE__ */ k("label", { children: [
        "上传配置文件",
        /* @__PURE__ */ f(
          "input",
          {
            type: "file",
            accept: ".json,application/json",
            "aria-label": "上传配置文件",
            onChange: (y) => {
              var x;
              return void Bt((x = y.target.files) == null ? void 0 : x[0]);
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
    (U == null ? void 0 : U.dependencies) && /* @__PURE__ */ f(
      Ee,
      {
        type: "info",
        showIcon: !0,
        "data-testid": "package-dependencies",
        message: `配置包 v${U.formatVersion ?? 1} · ${U.dependencies.length} 项依赖`,
        description: U.dependencies.map((y, x) => /* @__PURE__ */ k("div", { children: [
          y.kind,
          ": ",
          y.id,
          y.version ? ` @ ${y.version}` : ""
        ] }, x))
      }
    ),
    /* @__PURE__ */ f(
      H,
      {
        "aria-label": "资源 ID 映射",
        placeholder: "旧资源ID=新资源ID，逗号或换行分隔",
        value: j,
        onChange: (y) => F(y.target.value)
      }
    ),
    /* @__PURE__ */ f(
      H,
      {
        "aria-label": "凭证别名映射",
        placeholder: "旧凭证ID=新凭证ID",
        value: Z,
        onChange: (y) => K(y.target.value)
      }
    ),
    /* @__PURE__ */ f(
      H.TextArea,
      {
        "aria-label": "配置包",
        rows: 5,
        value: M,
        placeholder: "导出后可跨环境导入；资源 ID 需自行映射",
        onChange: (y) => B(y.target.value)
      }
    ),
    /* @__PURE__ */ f(
      H,
      {
        "aria-label": "绑定筛选",
        placeholder: "按绑定名称/ID筛选",
        value: ye,
        onChange: (y) => je(y.target.value)
      }
    ),
    /* @__PURE__ */ f(
      De,
      {
        rowKey: "id",
        dataSource: t.filter((y) => {
          const x = ye.trim().toLocaleLowerCase();
          return x ? [
            y.id,
            y.name,
            y.machineId,
            y.fileProfileId,
            y.workflowId,
            y.workflowVersion,
            y.sourceResourceId,
            ...y.targetResourceIds ?? [],
            ...Object.entries(y.parameters ?? {}).flatMap(([$, ce]) => [$, String(ce)]),
            y.enabled ? "恢复" : "暂停"
          ].some(($) => String($ ?? "").toLocaleLowerCase().includes(x)) : !0;
        }),
        pagination: { pageSize: 20 },
        columns: [
          { title: "绑定", dataIndex: "name" },
          { title: "机台", dataIndex: "machineId" },
          { title: "文件配置", dataIndex: "fileProfileId" },
          { title: "模板版本", dataIndex: "workflowVersion" },
          { title: "运行参数", key: "parameters", render: (y, x) => /* @__PURE__ */ f("span", { "data-testid": `binding-parameters-${x.id}`, children: Object.entries(x.parameters ?? {}).map(([$, ce]) => `${$}=${ce}`).join(";") || "—" }) },
          { title: "状态", dataIndex: "enabled", render: (y, x) => /* @__PURE__ */ k(X, { children: [
            /* @__PURE__ */ f(G, { size: "small", onClick: () => void Rr(x, !x.enabled), children: x.enabled ? "暂停" : "恢复" }),
            /* @__PURE__ */ f(G, { size: "small", onClick: () => void Oe(x, 7), children: "补采 7 天" }),
            /* @__PURE__ */ f(G, { size: "small", onClick: () => void Oe(x, 1), children: "运行" })
          ] }) },
          { title: "排障", key: "diagnostics", render: (y, x) => {
            const $ = ((Y == null ? void 0 : Y.runs) ?? []).filter((te) => te.workflowId === x.workflowId), ce = ((Y == null ? void 0 : Y.deliveries) ?? []).filter((te) => te.status === "Failed");
            return /* @__PURE__ */ k(W.Text, { style: { fontSize: 11 }, children: [
              $.length ? `最近运行 ${$[0].status}` : "暂无运行",
              " · 失败交付 ",
              ce.length
            ] });
          } }
        ]
      }
    )
  ] });
}
const x1 = `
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
function R1(e) {
  bv(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = x1, document.head.appendChild(r));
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
  R1 as r
};
