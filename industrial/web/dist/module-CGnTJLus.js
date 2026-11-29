let Zr = null;
function cv(e) {
  Zr = e;
}
function Je() {
  if (!Zr && typeof globalThis < "u" && (Zr = globalThis.__CORDIS_CONSOLE ?? null), !Zr)
    throw new Error("[industrial-designer] console facade is not available");
  return Zr;
}
const f = (...e) => Je().jsxRuntime.jsx(...e), E = (...e) => Je().jsxRuntime.jsxs(...e), Rr = (e) => Je().jsxRuntime.jsx(Je().jsxRuntime.Fragment, e), au = (...e) => Je().React.createElement(...e), L = (...e) => Je().React.useCallback(...e), Pe = (...e) => Je().React.useEffect(...e), Sr = (...e) => Je().React.useMemo(...e), Fe = (...e) => Je().React.useRef(...e), C = (...e) => Je().React.useState(...e), Ee = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, i) => a == null ? void 0 : a[i], Je().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return au(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, Le = Ee("Alert"), D = Ee("Button"), tl = Ee("Divider"), dv = Ee("Drawer"), _p = Ee("Empty"), iu = Object.assign(Ee("Form"), {
  Item: Ee("Form.Item"),
  useForm: (...e) => Je().antd.Form.useForm(...e)
}), G = Object.assign(Ee("Input"), {
  Number: Ee("InputNumber"),
  TextArea: Ee("Input.TextArea"),
  Password: Ee("Input.Password")
}), ot = Ee("InputNumber"), fv = Object.assign(Ee("Layout"), {
  Header: Ee("Layout.Header"),
  Content: Ee("Layout.Content")
}), br = Ee("Modal"), qe = Ee("Select"), W = Ee("Space"), wp = Ee("Spin"), Ur = Ee("Switch"), je = Ee("Table"), rr = Ee("Tag"), z = Object.assign(Ee("Typography"), {
  Title: Ee("Typography.Title"),
  Text: Ee("Typography.Text"),
  Paragraph: Ee("Typography.Paragraph")
}), hv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = Je().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), Ip = 148, Cp = 46, nl = {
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
}, al = (e) => nl[e] ?? nl[e.split(".")[0]] ?? "#4d6bfe";
function qp(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function pv(e, r = /* @__PURE__ */ new Map(), t, n) {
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
          fill: al(u),
          stroke: i.has(s.id) ? "#ff4d4f" : c ? "#111111" : al(u),
          lineWidth: i.has(s.id) || c ? 3 : 1.5,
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
    edges: e.edges.map((s) => ({
      id: qp(s),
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
const et = 20;
function Ep(e, r) {
  const t = r != null && r.length ? new Set(r) : new Set(Object.keys(e)), n = /* @__PURE__ */ new Set(), a = Object.keys(e);
  for (let i = 0; i < a.length; i++)
    for (let s = i + 1; s < a.length; s++) {
      if (!t.has(a[i]) && !t.has(a[s])) continue;
      const o = e[a[i]], u = e[a[s]];
      o.x === u.x && n.add(`x=${o.x}`), o.y === u.y && n.add(`y=${o.y}`);
    }
  return [...n];
}
function su(e, r, t) {
  const n = t && t.length > 0 ? new Set(t) : null, a = {};
  for (const i of e.nodes) {
    if (!r.has(i.id) || n && !n.has(i.id)) continue;
    const s = i.style.x, o = i.style.y;
    typeof s == "number" && typeof o == "number" && (a[i.id] = {
      x: Math.round(s / et) * et,
      y: Math.round(o / et) * et
    });
  }
  return a;
}
function gv(e, r) {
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
        size: [Ip, Cp],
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
      { type: "grid-line", size: et, stroke: "#e8edf4" },
      { type: "minimap", size: [180, 110], position: "right-bottom" },
      { type: "snapline", lineWidth: 1, stroke: "#4d6bfe" }
    ],
    behaviors: Sp()
  };
}
const vv = "__industrial_drag_target__", yv = "__industrial_connect_source__", rn = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, il = (e, r) => {
  var l, d;
  if (r.targetType !== "node" || !((l = r.target) != null && l.id)) return !1;
  const t = ((d = e.gestureOrigin) == null ? void 0 : d.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((p) => String(p.id) === n), i = a == null ? void 0 : a.style;
  if (typeof (i == null ? void 0 : i.x) != "number" || typeof i.y != "number") return !1;
  const [s, o] = e.graph.getCanvasByClient([t.x, t.y]), u = Math.abs(s - i.x), c = Math.abs(o - i.y);
  return Math.abs(u - Ip / 2) <= 14 && c <= Cp / 2 + 10;
};
function Sp(e = {}) {
  const r = e.connectionState ?? { armed: !1 }, t = (n) => {
    var c, l, d;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const i = Array.isArray(n) ? n : n ? [String(n)] : void 0, s = a.getNodeData().map((p) => ({
      id: String(p.id),
      data: p.data ?? {},
      style: p.style ?? {}
    })), o = su(
      { nodes: s },
      ((c = e.allowedIds) == null ? void 0 : c.call(e)) ?? /* @__PURE__ */ new Set(),
      i
    );
    e.onPositions(o);
    const u = su(
      { nodes: s },
      ((l = e.allowedIds) == null ? void 0 : l.call(e)) ?? /* @__PURE__ */ new Set()
    );
    (d = e.onAlign) == null || d.call(e, Ep(u, i));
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
      enable: (n) => n.targetType === "canvas" || rn(e, n),
      range: 0.9
    },
    {
      type: "drag-element",
      state: vv,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !il(e, n) && !rn(e, n),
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
      state: yv,
      enable: (n) => rn(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : il(e, n) ? (r.armed = !0, !0) : !1,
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
const mv = (e) => {
  var t;
  const r = e;
  return (r == null ? void 0 : r.targetType) === "node" ? (t = r.target) == null ? void 0 : t.id : void 0;
};
function bv(e) {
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
    onSelectEdge: p,
    onDeleteNodeById: g,
    onDuplicateNode: y,
    onDeleteEdgeById: v
  } = e, m = Fe(null), S = Fe(null), O = Fe(!1), I = Fe(!1), $ = Fe({ armed: !1 }), B = Fe(null), [b, R] = C(null), [N, Y] = C([]), U = Fe({ onSelect: s, onDropNode: o, onCreateEdge: u, onPositions: c });
  U.current = { onSelect: s, onDropNode: o, onCreateEdge: u, onPositions: c, onSelectIds: l, onSelectEdge: p };
  const F = a.length ? a : n ? [n] : [], ee = Sr(
    () => pv(r, t, F, i),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, i]
  ), re = Fe(ee);
  re.current = ee;
  const ie = Fe(/* @__PURE__ */ new Set());
  ie.current = new Set(r.nodes.map((H) => H.id)), Pe(() => {
    const H = (A) => {
      A.code === "Space" && !A.repeat && (I.current = !0);
    }, P = (A) => {
      A.code === "Space" && (I.current = !1);
    }, J = () => {
      I.current = !1;
    };
    return window.addEventListener("keydown", H), window.addEventListener("keyup", P), window.addEventListener("blur", J), () => {
      window.removeEventListener("keydown", H), window.removeEventListener("keyup", P), window.removeEventListener("blur", J);
    };
  }, []), Pe(() => {
    const H = m.current;
    if (!H || O.current) return;
    let P = !1;
    return import("./esm-COoJv87Q.js").then(({ Graph: J }) => {
      if (P || !m.current || O.current) return;
      const A = gv(re.current, H), q = new J({
        ...A,
        behaviors: Sp({
          graph: {
            getNodeData: () => {
              var T;
              return ((T = S.current) == null ? void 0 : T.getNodeData()) ?? [];
            },
            getCanvasByClient: (T) => {
              var Q;
              const V = ((Q = S.current) == null ? void 0 : Q.getCanvasByClient(T)) ?? T;
              return [V[0], V[1]];
            }
          },
          isPanModifier: () => I.current,
          gestureOrigin: () => B.current,
          connectionState: $.current,
          allowedIds: () => ie.current,
          onPositions: (T) => U.current.onPositions(T),
          onAlign: (T) => Y((V) => T.length > 0 ? T : V),
          onSelectIds: (T) => l == null ? void 0 : l(T),
          onCreateEdge: (T, V) => U.current.onCreateEdge(T, V)
        })
      });
      q.on("node:click", (T) => {
        const V = mv(T);
        V && U.current.onSelect(V);
      }), q.on("edge:click", (T) => {
        var Q, we, Se;
        const V = T;
        (Se = (we = U.current).onSelectEdge) == null || Se.call(we, ((Q = V.target) == null ? void 0 : Q.id) ?? null);
      }), q.on("node:contextmenu", (T) => {
        var Q, we, Se;
        const V = T;
        (Q = V.target) != null && Q.id && R({
          x: ((we = V.client) == null ? void 0 : we.x) ?? 0,
          y: ((Se = V.client) == null ? void 0 : Se.y) ?? 0,
          type: "node",
          id: V.target.id
        });
      }), q.on("edge:contextmenu", (T) => {
        var Q, we, Se;
        const V = T;
        (Q = V.target) != null && Q.id && R({
          x: ((we = V.client) == null ? void 0 : we.x) ?? 0,
          y: ((Se = V.client) == null ? void 0 : Se.y) ?? 0,
          type: "edge",
          id: V.target.id
        });
      }), q.on("canvas:click", () => U.current.onSelect(null)), q.on("pointerdown", (T) => {
        const V = T;
        B.current = V.client ? { x: V.client.x, y: V.client.y } : null;
      }), q.on("pointerup", () => {
        queueMicrotask(() => {
          $.current.armed = !1, B.current = null;
        });
      }), S.current = q, H.__industrialGraph = q, d == null || d(q), O.current = !0, q.render();
    }), () => {
      P = !0;
    };
  }, []), Pe(() => {
    const H = S.current;
    !H || !O.current || (H.setData(ee), H.draw());
  }, [ee]), Pe(() => () => {
    var H;
    (H = S.current) == null || H.destroy(), S.current = null, O.current = !1;
  }, []);
  const j = () => {
    const H = S.current;
    if (!H) return;
    const P = H.getNodeData().map((q) => ({
      id: String(q.id),
      data: q.data ?? {},
      style: q.style ?? {}
    })), J = su({ nodes: P }, ie.current);
    U.current.onPositions(J);
    const A = Ep(J);
    Y(A.length > 0 ? A : ["已对齐到网格"]);
  };
  return /* @__PURE__ */ f("div", { className: "industrial-canvas-wrap", children: /* @__PURE__ */ E("div", { className: "industrial-graph", children: [
    /* @__PURE__ */ f(
      "div",
      {
        ref: m,
        className: "industrial-graph-host",
        onDragOver: (H) => H.preventDefault(),
        onDrop: (H) => {
          H.preventDefault();
          const P = H.dataTransfer.getData("application/x-industrial-node") || H.dataTransfer.getData("text/plain");
          if (!P) return;
          const J = S.current, A = m.current;
          if (!J || !A) return;
          const q = A.getBoundingClientRect(), T = J.getCanvasByViewport([
            H.clientX - q.left,
            H.clientY - q.top
          ]);
          U.current.onDropNode(P, T[0], T[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    b && /* @__PURE__ */ f("div", { className: "industrial-context-menu", style: { left: b.x, top: b.y }, children: b.type === "node" ? /* @__PURE__ */ E(Rr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        y == null || y(b.id), R(null);
      }, children: "复制节点" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        g == null || g(b.id), R(null);
      }, children: "删除节点" })
    ] }) : /* @__PURE__ */ E(Rr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        p == null || p(b.id), R(null);
      }, children: "编辑连线" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        v == null || v(b.id), R(null);
      }, children: "删除连线" })
    ] }) }),
    N.length > 0 && /* @__PURE__ */ E("div", { className: "industrial-align-guide", "data-testid": "align-guide", children: [
      "已对齐 ",
      N.join(" · ")
    ] }),
    /* @__PURE__ */ E("div", { className: "industrial-graph-hint", children: [
      "红色节点=最近运行失败 · Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ f("button", { type: "button", "data-testid": "designer-snap", onClick: j, children: "对齐到网格" })
    ] })
  ] }) });
}
function _v({ descriptors: e, loading: r, error: t, onAdd: n }) {
  const a = /* @__PURE__ */ new Map();
  for (const s of e) {
    const o = s.category.split(".")[0] || "General", u = a.get(o) ?? [];
    u.push(s), a.set(o, u);
  }
  const i = (s, o) => {
    s.dataTransfer.setData("application/x-industrial-node", o.nodeTypeId), s.dataTransfer.setData("text/plain", o.nodeTypeId), s.dataTransfer.effectAllowed = "copy";
  };
  return /* @__PURE__ */ E("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ f(z.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ f(wp, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ f(z.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ f(_p, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([s, o]) => /* @__PURE__ */ E("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ f(z.Text, { strong: !0, style: { fontSize: 12 }, children: s }),
      o.map((u) => /* @__PURE__ */ E(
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
            /* @__PURE__ */ E("div", { className: "industrial-palette-node-meta", children: [
              /* @__PURE__ */ f(rr, { bordered: !1, color: "blue", children: u.version }),
              /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 11 }, children: u.nodeTypeId })
            ] }),
            /* @__PURE__ */ E("div", { className: "industrial-palette-node-ports", children: [
              u.inputs.map((c) => /* @__PURE__ */ E(rr, { bordered: !1, color: "default", children: [
                "in ",
                c.name,
                ": ",
                c.type
              ] }, `in-${c.name}`)),
              u.outputs.map((c) => /* @__PURE__ */ E(rr, { bordered: !1, color: "green", children: [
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
const qt = (e = "daily-collection") => ({
  workflowId: e,
  name: e,
  version: 1,
  nodes: [],
  edges: [],
  trigger: { kind: "manual", cron: null, eventName: null, config: {} },
  resourceReferences: [],
  layout: {}
});
function wv(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function tn(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: wv(e), x: t, y: n };
}
function ur(e, r) {
  return e.get(r);
}
function Et(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function fu(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function mt(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (fu(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const Ke = (e, r, t) => ({ path: e, code: r, message: t });
function xp(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function Iv(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((l) => l.id === r.source), i = e.nodes.find((l) => l.id === r.target);
  if (!a || !i)
    return { definition: e, issue: Ke(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((l) => xp(l, r)))
    return { definition: e };
  const s = ur(t, a.type), o = ur(t, i.type);
  if (!s || !o)
    return { definition: e, issue: Ke(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const u = Et(s, r.sourcePort, "outputs"), c = Et(o, r.targetPort, "inputs");
  return !u || !c ? { definition: e, issue: Ke(n, "PORT_MISSING", "declared port does not exist") } : fu(u.type, c.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: Ke(
      n,
      "PORT_TYPE_INCOMPATIBLE",
      `${u.type} → ${c.type} is not a legal connection`
    )
  };
}
function nn(e, r) {
  return {
    ...e,
    nodes: e.nodes.filter((t) => t.id !== r),
    edges: e.edges.filter((t) => t.source !== r && t.target !== r)
  };
}
function an(e, r) {
  return { ...e, edges: e.edges.filter((t, n) => n !== r) };
}
function Cv(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function qv(e, r, t) {
  return {
    ...e,
    nodes: e.nodes.map((n) => n.id === r ? { ...n, config: t } : n)
  };
}
function sn(e, r) {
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
function Ev(e) {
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
function sl(e, r, t) {
  const n = [];
  e.workflowId.trim() || n.push(Ke("workflow", "INVALID_IDENTITY", "workflowId is required")), e.version < 1 && n.push(Ke("workflow", "INVALID_VERSION", "version must be positive"));
  const a = /* @__PURE__ */ new Map();
  for (const o of e.nodes)
    a.has(o.id) && n.push(Ke(`nodes.${o.id}`, "DUPLICATE_NODE_ID", `duplicate node '${o.id}'`)), a.set(o.id, o);
  const i = /* @__PURE__ */ new Map();
  for (const o of e.nodes) {
    const u = ur(r, o.type);
    if (!u) {
      n.push(Ke(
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
      (d == null || d === "") && n.push(Ke(
        `nodes.${o.id}.config.${l}`,
        "REQUIRED_CONFIG_MISSING",
        `required configuration '${l}' is missing`
      ));
    }
    t && typeof o.config.resourceId == "string" && (t.has(o.config.resourceId) || n.push(Ke(
      `nodes.${o.id}.config.resourceId`,
      "RESOURCE_MISSING",
      `resource '${o.config.resourceId}' does not exist`
    )));
  }
  e.edges.forEach((o, u) => {
    const c = a.get(o.source), l = a.get(o.target);
    if (!c || !l) {
      n.push(Ke(`edges.${u}`, "ENDPOINT_MISSING", "edge endpoint is missing"));
      return;
    }
    const d = i.get(o.source), p = i.get(o.target);
    if (!d || !p) return;
    const g = Et(d, o.sourcePort, "outputs"), y = Et(p, o.targetPort, "inputs");
    if (!g || !y) {
      n.push(Ke(`edges.${u}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    fu(g.type, y.type) || n.push(Ke(
      `edges.${u}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${g.type} → ${y.type} is not a legal connection`
    ));
  });
  for (const o of e.nodes) {
    const u = i.get(o.id);
    if (u)
      for (const c of u.inputs.filter((l) => l.required))
        e.edges.some((l) => l.target === o.id && l.targetPort === c.name && a.has(l.source)) || n.push(Ke(
          `nodes.${o.id}.inputs.${c.name}`,
          "MISSING_INPUT",
          `required input '${c.name}' is not connected`
        ));
  }
  const s = Ev(e);
  return s && n.push(Ke(`nodes.${s[0]}`, "GRAPH_CYCLE", `cycle: ${s.join(" → ")}`)), n;
}
const ou = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function Sv(e) {
  const r = ou(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function Rp(e) {
  return e.format === "resource" ? "resource" : Array.isArray(e.enum) && e.enum.length > 0 ? "enum" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "boolean" : e.type === "array" && ou(e.items).type === "string" ? "string-list" : e.type === "object" && ou(e.additionalProperties).type === "string" ? "key-value" : e.type === "object" || e.type === "array" ? "json" : "text";
}
function uu(e) {
  return e === null || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, r]) => r != null && typeof r != "object").map(([r, t]) => ({ key: r, value: String(t) }));
}
function ol(e) {
  const r = {}, t = [];
  for (const n of e) {
    const a = n.key.trim();
    a && (Object.prototype.hasOwnProperty.call(r, a) && t.push(a), r[a] = n.value);
  }
  return { record: r, duplicateKeys: t };
}
function bt(e) {
  if (!Array.isArray(e)) return [];
  const r = /* @__PURE__ */ new Set(), t = [];
  for (const n of e) {
    if (typeof n != "string") continue;
    const a = n.trim();
    !a || r.has(a) || (r.add(a), t.push(a));
  }
  return t;
}
function xv(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const [n, a] of Object.entries(e))
    if (Rp(a) === "key-value")
      for (const i of uu(r[n]))
        i.key.trim() && t.add(i.key.trim());
  return [...t];
}
function Rv({
  value: e,
  onChange: r,
  valueOptions: t,
  keyTitle: n = "目标字段",
  valueTitle: a = "来源字段",
  testId: i
}) {
  const s = JSON.stringify(e ?? {}), [o, u] = C(() => uu(e)), [c, l] = C(s);
  Pe(() => {
    s !== c && (u(uu(e)), l(s));
  }, [s, c, e]);
  const d = (g) => {
    u(g), r == null || r(ol(g).record);
  }, { duplicateKeys: p } = ol(o);
  return /* @__PURE__ */ E("div", { "data-testid": i, className: "industrial-kv-editor", children: [
    o.map((g, y) => /* @__PURE__ */ E("div", { className: "industrial-kv-row", children: [
      /* @__PURE__ */ f(
        G,
        {
          "aria-label": `${n} ${y + 1}`,
          value: g.key,
          placeholder: n,
          onChange: (v) => d(o.map((m, S) => S === y ? { ...m, key: v.target.value } : m))
        }
      ),
      t && t.length > 0 ? /* @__PURE__ */ f(
        qe,
        {
          "aria-label": `${a} ${y + 1}`,
          value: g.value || void 0,
          placeholder: a,
          options: t.map((v) => ({ label: v, value: v })),
          onChange: (v) => d(o.map((m, S) => S === y ? { ...m, value: v ?? "" } : m))
        }
      ) : /* @__PURE__ */ f(
        G,
        {
          "aria-label": `${a} ${y + 1}`,
          value: g.value,
          placeholder: a,
          onChange: (v) => d(o.map((m, S) => S === y ? { ...m, value: v.target.value } : m))
        }
      ),
      /* @__PURE__ */ f(
        D,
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
      D,
      {
        size: "small",
        type: "dashed",
        block: !0,
        onClick: () => d([...o, { key: "", value: "" }]),
        children: "添加字段"
      }
    ),
    p.length > 0 && /* @__PURE__ */ E(z.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      p.join("、")
    ] })
  ] });
}
function Tv({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(bt(e)), [i, s] = C(() => bt(e)), [o, u] = C(a);
  Pe(() => {
    a !== o && (s(bt(e)), u(a));
  }, [a, o, e]);
  const c = (l) => {
    s(l), r == null || r(bt(l));
  };
  return /* @__PURE__ */ E("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ f("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((l) => /* @__PURE__ */ f("option", { value: l }, l)) }),
    i.map((l, d) => /* @__PURE__ */ E("div", { className: "industrial-list-row", children: [
      /* @__PURE__ */ f(
        G,
        {
          "aria-label": `字段 ${d + 1}`,
          value: l,
          list: `${n ?? "list"}-suggestions`,
          onChange: (p) => c(i.map((g, y) => y === d ? p.target.value : g))
        }
      ),
      /* @__PURE__ */ f(
        D,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除 ${d + 1}`,
          onClick: () => c(i.filter((p, g) => g !== d)),
          children: "删"
        }
      )
    ] }, d)),
    /* @__PURE__ */ f(D, { size: "small", type: "dashed", block: !0, onClick: () => c([...i, ""]), children: "添加字段" }),
    i.length === 0 && /* @__PURE__ */ f(z.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function kv({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = C(t), [i, s] = C(null);
  Pe(() => {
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
  return /* @__PURE__ */ E("div", { children: [
    /* @__PURE__ */ f(G.TextArea, { rows: 5, value: n, onChange: (u) => o(u.target.value) }),
    i && /* @__PURE__ */ f(z.Text, { type: "danger", style: { fontSize: 11 }, children: i })
  ] });
}
function Pv({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: i }) {
  const s = t.filter((u) => u.enabled !== !1 && (!n || u.type === n)).map((u) => ({
    value: u.id,
    label: `${u.name} (${u.type})`
  })), o = t.find((u) => u.id === e);
  return /* @__PURE__ */ E("div", { children: [
    /* @__PURE__ */ E(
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
    o && /* @__PURE__ */ E(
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
    /* @__PURE__ */ f(D, { type: "link", size: "small", "data-testid": "resource-picker-create", onClick: i, children: "新建资源" })
  ] });
}
function Av({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: i, config: s, onCreateResource: o }) {
  let u, c = "value";
  switch (Rp(r)) {
    case "resource":
      u = /* @__PURE__ */ f(
        Pv,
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
        qe,
        {
          allowClear: !0,
          options: (r.enum ?? []).map((l) => ({ label: String(l), value: l }))
        }
      );
      break;
    case "number":
      u = /* @__PURE__ */ f(ot, { style: { width: "100%" } });
      break;
    case "boolean":
      u = /* @__PURE__ */ f(Ur, {}), c = "checked";
      break;
    case "key-value":
      u = /* @__PURE__ */ f(
        Rv,
        {
          testId: `field-${e}`,
          valueOptions: Sv(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      u = /* @__PURE__ */ f(Tv, { testId: `field-${e}`, suggestions: xv(i, s) });
      break;
    case "json":
      u = /* @__PURE__ */ f(kv, {});
      break;
    default:
      u = /* @__PURE__ */ f(G, { placeholder: r.description });
      break;
  }
  return /* @__PURE__ */ f(
    iu.Item,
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
function Ov(e) {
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
    onUpdateEdge: p,
    onSelectNode: g,
    onCreateResource: y,
    selectedEdgeId: v,
    sampleLines: m
  } = e, [S] = iu.useForm(), [O, I] = C("{}"), [$, B] = C(null), [b, R] = C(), [N, Y] = C(), [U, F] = C(!1), [ee, re] = C(!1);
  Pe(() => {
    S.setFieldsValue((r == null ? void 0 : r.config) ?? {}), I(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), B(null);
  }, [S, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const ie = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), j = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), se = () => {
    if (j.length > 0) {
      S.validateFields().then((A) => u(Cv((r == null ? void 0 : r.config) ?? {}, A)));
      return;
    }
    try {
      const A = JSON.parse(O);
      if (A === null || typeof A != "object" || Array.isArray(A))
        throw new Error("配置必须是 JSON 对象");
      B(null), u(A);
    } catch (A) {
      B(A.message);
    }
  }, P = (r && !U ? a.map((A, q) => ({ edge: A, index: q })).filter(({ edge: A }) => A.source === r.id || A.target === r.id) : a.map((A, q) => ({ edge: A, index: q }))).map(({ edge: A, index: q }) => ({
    ...A,
    index: q,
    key: `${q}:${A.source}->${A.target}`
  })), J = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (A, q) => /* @__PURE__ */ f(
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
      render: (A, q) => /* @__PURE__ */ f(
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
      render: (A, q) => {
        const T = i.get(q.source), V = i.get(q.target);
        return /* @__PURE__ */ E("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ f(
            qe,
            {
              size: "small",
              value: q.sourcePort,
              style: { width: 110 },
              onChange: (Q) => p(q.index, { ...q, sourcePort: Q }),
              options: ((T == null ? void 0 : T.outputs) ?? []).map((Q) => ({ label: `${Q.name} (${Q.type})`, value: Q.name }))
            }
          ),
          /* @__PURE__ */ f(
            qe,
            {
              size: "small",
              value: q.targetPort,
              style: { width: 110 },
              onChange: (Q) => p(q.index, { ...q, targetPort: Q }),
              options: ((V == null ? void 0 : V.inputs) ?? []).map((Q) => ({ label: `${Q.name} (${Q.type})`, value: Q.name }))
            }
          )
        ] });
      }
    },
    {
      title: "",
      key: "actions",
      width: 44,
      render: (A, q) => /* @__PURE__ */ f(D, { danger: !0, size: "small", type: "text", onClick: () => l(q.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ E("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ f(_p, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ E(Rr, { children: [
      /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ f(z.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ E(W, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ f(rr, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ E(rr, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((A) => /* @__PURE__ */ E(rr, { color: A.required ? "red" : "default", children: [
          "输入 ",
          A.name,
          " · ",
          A.type
        ] }, `in-${A.name}`)),
        t == null ? void 0 : t.outputs.map((A) => /* @__PURE__ */ E(rr, { color: "green", children: [
          "输出 ",
          A.name,
          " · ",
          A.type
        ] }, `out-${A.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && m && m.length > 0 && /* @__PURE__ */ E(Rr, { children: [
        /* @__PURE__ */ f(z.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ f("pre", { className: "industrial-sample-preview", children: m.join(`
`) })
      ] }),
      /* @__PURE__ */ f(iu, { form: S, layout: "vertical", size: "small", style: { marginTop: 12 }, children: j.map(([A, q]) => /* @__PURE__ */ f(
        Av,
        {
          name: A,
          schema: q,
          required: ie.has(A),
          resources: s,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: y
        },
        A
      )) }),
      j.length === 0 && /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ f(D, { type: "link", size: "small", onClick: () => re((A) => !A), children: ee ? "收起高级配置" : "高级配置" }),
      ee && /* @__PURE__ */ E(Rr, { children: [
        /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ f(
          G.TextArea,
          {
            rows: 8,
            value: O,
            style: { marginTop: 6 },
            onChange: (A) => I(A.target.value)
          }
        ),
        $ && /* @__PURE__ */ f(z.Text, { type: "danger", style: { fontSize: 12 }, children: $ }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ E(z.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ f(D, { type: "primary", block: !0, onClick: se, children: "应用配置" }),
      /* @__PURE__ */ f(D, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: c, children: "删除节点" })
    ] }),
    v && (() => {
      const A = a.findIndex((T) => `e:${T.source}:${T.sourcePort}>${T.target}:${T.targetPort}` === v);
      if (A < 0) return null;
      const q = a[A];
      return /* @__PURE__ */ f(
        Le,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${q.source}.${q.sourcePort} → ${q.target}.${q.targetPort}`,
          description: /* @__PURE__ */ f(D, { size: "small", danger: !0, onClick: () => l(A), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ E(tl, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      P.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ f(D, { type: "link", size: "small", onClick: () => F((A) => !A), children: U ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ E(W, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ E(
        "select",
        {
          "aria-label": "连线起点",
          value: b ?? "",
          onChange: (A) => R(A.target.value || void 0),
          children: [
            /* @__PURE__ */ f("option", { value: "", children: "起点节点" }),
            n.map((A) => /* @__PURE__ */ f("option", { value: A.id, children: A.id }, A.id))
          ]
        }
      ),
      /* @__PURE__ */ E(
        "select",
        {
          "aria-label": "连线终点",
          value: N ?? "",
          onChange: (A) => Y(A.target.value || void 0),
          children: [
            /* @__PURE__ */ f("option", { value: "", children: "终点节点" }),
            n.map((A) => /* @__PURE__ */ f("option", { value: A.id, children: A.id }, A.id))
          ]
        }
      ),
      /* @__PURE__ */ f(
        D,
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
    a.length === 0 ? /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ f(je, { size: "small", columns: J, dataSource: P, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ E(Rr, { children: [
      /* @__PURE__ */ E(tl, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((A, q) => /* @__PURE__ */ E("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ f(rr, { color: "red", children: A.code }),
        /* @__PURE__ */ E(
          z.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const T = /^nodes\.([^.]+)/.exec(A.path);
              T && g(T[1]);
            },
            children: [
              A.path,
              ": ",
              A.message
            ]
          }
        )
      ] }, `${A.path}-${q}`))
    ] })
  ] });
}
const Nv = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class Dv extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const pe = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, De = (e) => Array.isArray(e) ? e : [], M = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", ke = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, w = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function Be(e) {
  const r = pe(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new Dv(`${r.code}: ${r.message}`);
  return e;
}
function Mv(e) {
  const r = M(e).trim().toLowerCase();
  return Nv.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function $v(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = pe(e), t = M(w(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: Mv(w(r, "type", "portType", "dataType")),
    required: w(r, "required", "isRequired") === !0
  } : null;
}
function ul(e) {
  const r = De(e).map($v).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const Lv = (e) => {
  const r = pe(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function jv(e) {
  const r = pe(e), t = M(w(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: M(w(r, "name", "title"), t),
    description: M(w(r, "description", "desc")),
    category: M(w(r, "category", "group"), "General"),
    icon: M(w(r, "icon"), "AppstoreOutlined"),
    version: M(w(r, "version"), "1.0.0"),
    inputs: ul(w(r, "inputs", "inputPorts", "input_ports")),
    outputs: ul(w(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: Lv(w(r, "configurationSchema", "configSchema", "schema")),
    activityType: M(w(r, "activityType", "activity_type")),
    dependencies: De(w(r, "dependencies")).map((n) => M(n)).filter(Boolean)
  } : null;
}
function Tp(e) {
  const r = Be(e), t = Array.isArray(r) ? r : De(w(pe(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(jv).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function kp(e) {
  const r = Be(e), t = Array.isArray(r) ? r : De(w(pe(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const i = pe(a), s = M(w(i, "id")).trim();
    return !s || n.has(s) ? null : (n.add(s), {
      id: s,
      name: M(w(i, "name"), s),
      type: M(w(i, "type"), "unknown"),
      enabled: i.enabled !== !1,
      credentialId: typeof i.credentialId == "string" ? i.credentialId : null,
      credentialName: typeof i.credentialName == "string" ? i.credentialName : null
    });
  }).filter((a) => a !== null);
}
function Pp(e) {
  const r = pe(e), t = M(w(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: M(w(r, "name", "title"), t),
    version: ke(w(r, "version"), 1)
  } : null;
}
function Ap(e) {
  const r = Be(e);
  return (Array.isArray(r) ? r : De(w(pe(r), "workflows", "items"))).map(Pp).filter((n) => n !== null);
}
function St(e) {
  const r = pe(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function Fv(e) {
  const r = pe(e), t = M(w(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = pe(w(r, "position", "layout"));
  return {
    id: t,
    type: M(w(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: St(w(r, "config", "configuration")),
    x: ke(w(r, "x") ?? w(n, "x"), 0),
    y: ke(w(r, "y") ?? w(n, "y"), 0)
  };
}
function zv(e) {
  const r = pe(e), t = M(w(r, "source", "from", "sourceId")).trim(), n = M(w(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: M(w(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: M(w(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function ll(e) {
  const r = Be(e), t = pe(r), n = Pp(t) ?? { workflowId: "", name: "", version: 1 }, a = De(w(t, "nodes")).map(Fv).filter((u) => u !== null), i = De(w(t, "edges")).map(zv).filter((u) => u !== null), s = pe(w(t, "trigger")), o = {
    kind: M(w(s, "kind", "type"), "manual"),
    cron: w(s, "cron") === void 0 ? null : M(s.cron),
    eventName: w(s, "eventName", "event_name") === void 0 ? null : M(w(s, "eventName", "event_name")),
    config: St(w(s, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: i,
    trigger: o,
    resourceReferences: De(w(t, "resourceReferences", "resource_references")).map((u) => M(u)).filter(Boolean),
    layout: St(w(t, "layout"))
  };
}
const Gr = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function Bv(e) {
  const r = Be(e);
  return (Array.isArray(r) ? r : De(w(pe(r), "resources", "items"))).map((n) => {
    const a = pe(n), i = w(a, "credentialId", "credential_id");
    return {
      id: M(w(a, "id"), "—"),
      name: M(w(a, "name"), "—"),
      type: M(w(a, "type"), "—"),
      provider: M(w(a, "provider"), "—"),
      enabled: Gr(w(a, "enabled")),
      credentialId: i == null ? null : M(i),
      credentialName: w(a, "credentialName") == null ? null : M(w(a, "credentialName")),
      config: St(w(a, "config", "configuration"))
    };
  });
}
function Op(e) {
  const r = Be(e);
  return (Array.isArray(r) ? r : De(w(pe(r), "credentials", "items"))).map((n) => {
    const a = pe(n);
    return {
      id: M(w(a, "id"), "—"),
      name: M(w(a, "name"), "—"),
      kind: M(w(a, "kind"), "—"),
      version: ke(w(a, "version"))
    };
  });
}
function Gv(e) {
  const r = Be(e);
  return (Array.isArray(r) ? r : De(w(pe(r), "tests", "items"))).map((n) => {
    const a = pe(n);
    return {
      resourceId: M(w(a, "resourceId", "resource_id"), "—"),
      ok: Gr(w(a, "ok")),
      detail: M(w(a, "detail"), "")
    };
  });
}
const Np = (e) => {
  if (e == null) return null;
  const r = pe(e);
  return Object.keys(r).length === 0 ? null : {
    code: M(w(r, "code"), "OTHER"),
    message: M(w(r, "message"), ""),
    action: M(w(r, "action"), "")
  };
};
function Uv(e) {
  const r = Be(e);
  return De(w(pe(r), "triggers", "items")).map((n) => {
    const a = pe(n), i = (s) => w(a, s) == null ? null : M(w(a, s));
    return {
      workflowId: M(w(a, "workflowId", "workflow_id"), "—"),
      version: ke(w(a, "version")),
      kind: M(w(a, "kind"), "manual"),
      cron: i("cron"),
      eventName: i("eventName"),
      timezone: i("timezone"),
      resourceId: i("resourceId"),
      nextRun: i("nextRun"),
      lastStatus: i("lastStatus"),
      lastStartedAt: i("lastStartedAt"),
      lastFireStatus: i("lastFireStatus"),
      lastFireDueAt: i("lastFireDueAt"),
      lastFireAttempts: w(a, "lastFireAttempts") == null ? null : ke(w(a, "lastFireAttempts")),
      skippedFires: w(a, "skippedFires") == null ? null : ke(w(a, "skippedFires")),
      backlogTruncated: w(a, "backlogTruncated") == null ? null : w(a, "backlogTruncated") === !0,
      lastError: i("lastError")
    };
  });
}
function Kv(e) {
  if (e == null) return null;
  const r = Be(e), t = pe(r);
  if (Object.keys(t).length === 0) return null;
  const n = De(w(t, "files")).map((i) => {
    const s = pe(i);
    return {
      path: M(w(s, "path"), "—"),
      sourceDate: M(w(s, "sourceDate"), ""),
      inLedger: Gr(w(s, "inLedger")),
      expectedTargets: ke(w(s, "expectedTargets")),
      succeededTargets: ke(w(s, "succeededTargets")),
      incompleteTargets: ke(w(s, "incompleteTargets")),
      missingTargets: M(w(s, "missingTargets"), ""),
      wouldSkip: Gr(w(s, "wouldSkip")),
      wouldCollect: Gr(w(s, "wouldCollect")),
      duplicateRisk: Gr(w(s, "duplicateRisk"))
    };
  }), a = pe(w(t, "summary"));
  return {
    resourceId: M(w(t, "resourceId"), "—"),
    from: M(w(t, "from"), ""),
    to: M(w(t, "to"), ""),
    files: n,
    summary: {
      discovered: ke(w(a, "discovered")),
      alreadyComplete: ke(w(a, "alreadyComplete")),
      needsCollection: ke(w(a, "needsCollection")),
      duplicateRisk: ke(w(a, "duplicateRisk"))
    }
  };
}
function Vv(e) {
  const r = Be(e);
  return (Array.isArray(r) ? r : De(w(pe(r), "files", "items"))).map((n) => {
    const a = pe(n);
    return {
      id: M(w(a, "id"), "—"),
      path: M(w(a, "path"), "—"),
      identityKey: M(w(a, "identityKey"), ""),
      sourceResourceId: M(w(a, "sourceResourceId"), ""),
      length: ke(w(a, "length")),
      sourceDate: M(w(a, "sourceDate"), ""),
      collectedAt: M(w(a, "collectedAt"), ""),
      status: M(w(a, "status"), "—"),
      deliveries: De(w(a, "deliveries")).map((i) => {
        const s = pe(i);
        return {
          id: M(w(s, "id"), "—"),
          collectionFileId: M(w(s, "collectionFileId"), ""),
          targetId: M(w(s, "targetId"), "—"),
          targetKind: M(w(s, "targetKind"), "record"),
          status: M(w(s, "status"), "—"),
          attempts: ke(w(s, "attempts")),
          records: ke(w(s, "records")),
          error: w(s, "error") == null ? null : M(w(s, "error")),
          accepted: ke(w(s, "accepted")),
          rejected: ke(w(s, "rejected")),
          warnings: ke(w(s, "warnings")),
          diagnosis: Np(w(s, "diagnosis"))
        };
      })
    };
  });
}
function Hv(e) {
  const r = Be(e), t = pe(r), n = De(w(t, "runs")).map((i) => {
    const s = pe(i);
    return {
      id: M(w(s, "id"), "—"),
      workflowId: M(w(s, "workflowId", "workflow_id"), "—"),
      status: M(w(s, "status"), "—"),
      startedAt: M(w(s, "startedAt", "started_at"), ""),
      finishedAt: w(s, "finishedAt", "finished_at") == null ? null : M(w(s, "finishedAt", "finished_at")),
      error: w(s, "error") == null ? null : M(w(s, "error"))
    };
  }), a = De(w(t, "deliveries")).map((i) => {
    const s = pe(i);
    return {
      id: M(w(s, "id"), "—"),
      collectionFileId: M(w(s, "collectionFileId", "collection_file_id"), ""),
      targetId: M(w(s, "targetId", "target_id"), "—"),
      targetKind: M(w(s, "targetKind", "target_kind"), "record"),
      status: M(w(s, "status"), "—"),
      attempts: ke(w(s, "attempts")),
      records: ke(w(s, "records")),
      error: w(s, "error") == null ? null : M(w(s, "error")),
      diagnosis: Np(w(s, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function Wv(e) {
  if (e == null) return null;
  const r = Be(e), t = pe(r);
  if (Object.keys(t).length === 0) return null;
  const n = De(w(t, "nodes")).slice(0, 64).map((a) => {
    const i = pe(a);
    return {
      nodeId: M(w(i, "nodeId", "node_id"), "—"),
      status: M(w(i, "status"), "—"),
      records: ke(w(i, "records")),
      files: ke(w(i, "files")),
      error: w(i, "error") == null ? null : M(w(i, "error"), void 0),
      samples: De(w(i, "samples")).slice(0, 3).map((s) => M(s))
    };
  });
  return {
    status: M(w(t, "status"), "—"),
    error: w(t, "error") == null ? null : M(w(t, "error"), void 0),
    executed: De(w(t, "executed")).map((a) => M(a)),
    instanceId: w(t, "instanceId") == null ? null : M(w(t, "instanceId"), void 0),
    definitionId: w(t, "definitionId") == null ? null : M(w(t, "definitionId"), void 0),
    nodes: n
  };
}
const Qv = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], Yv = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function Jv({
  open: e,
  onClose: r,
  trigger: t,
  resourceIds: n,
  onSave: a,
  ctx: i,
  workflowId: s
}) {
  const [o, u] = C(t), [c, l] = C([]), [d, p] = C(null);
  Pe(() => {
    u(t);
  }, [t]), Pe(() => {
    e && i.hubQuery("industrial/trigger-status").then((v) => l(Uv(v))).catch((v) => p(v instanceof Error ? v.message : String(v)));
  }, [i, e]);
  const g = c.find((v) => v.workflowId === s);
  return /* @__PURE__ */ f(
    br,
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
        if (o.kind === "file" && !cl(o)) {
          p("监听单个文件需要选择运行资源");
          return;
        }
        p(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ E(W, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ E(W, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(z.Text, { children: "触发方式" }),
          /* @__PURE__ */ f(W, { wrap: !0, children: Qv.map((v) => /* @__PURE__ */ f(
            D,
            {
              type: o.kind === v.value ? "primary" : "default",
              onClick: () => u({ ...o, kind: v.value }),
              children: v.label
            },
            v.value
          )) })
        ] }),
        /* @__PURE__ */ f(W, { wrap: !0, children: /* @__PURE__ */ f(
          qe,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: cl(o),
            options: n.map((v) => ({ value: v, label: v })),
            onChange: (v) => u({
              ...o,
              config: { ...o.config, resourceId: v ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ E(W, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(z.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ E(W, { wrap: !0, children: [
            /* @__PURE__ */ f(z.Text, { children: "常用" }),
            Yv.map((v) => /* @__PURE__ */ f(
              D,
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
              value: Xv(o),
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
          /* @__PURE__ */ E(z.Text, { type: "secondary", children: [
            "下次运行：",
            (g == null ? void 0 : g.nextRun) ?? "尚未发布定时触发器"
          ] })
        ] }),
        g && /* @__PURE__ */ f(
          je,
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
        d && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: d })
      ] })
    }
  );
}
function cl(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function Xv(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function Zv({
  open: e,
  onClose: r,
  ctx: t,
  workflowId: n,
  resourceId: a,
  lookbackDays: i
}) {
  const [s, o] = C(null), [u, c] = C(null), [l, d] = C(!1), p = L(async () => {
    d(!0), c(null);
    try {
      await t.hubCommand("industrial/preview-backfill", {
        workflowId: n,
        resourceId: a,
        lookbackDays: i
      }), o(Kv(await t.hubQuery("industrial/backfill-preview")));
    } catch (g) {
      c(g instanceof Error ? g.message : String(g));
    } finally {
      d(!1);
    }
  }, [t, i, a, n]);
  return /* @__PURE__ */ f(
    br,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ f(D, { loading: l, onClick: () => void p(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ f(D, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ E(W, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ E(W, { children: [
          /* @__PURE__ */ E(D, { type: "primary", loading: l, onClick: () => void p(), children: [
            "扫描最近 ",
            i,
            " 天"
          ] }),
          /* @__PURE__ */ E(z.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        u && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: u }),
        s && /* @__PURE__ */ E(Rr, { children: [
          /* @__PURE__ */ E(z.Text, { children: [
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
            je,
            {
              rowKey: "path",
              dataSource: s.files,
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
var _t = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function ey(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function hu(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var on, dl;
function ry() {
  if (dl) return on;
  dl = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return on = e, on;
}
var un, fl;
function Kr() {
  if (fl) return un;
  fl = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return un = e, un;
}
var ln, hl;
function Pt() {
  if (hl) return ln;
  hl = 1;
  var e = Kr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return ln = r, ln;
}
var cn, pl;
function ty() {
  if (pl) return cn;
  pl = 1;
  var e = Pt(), r = Array.prototype, t = r.splice;
  function n(a) {
    var i = this.__data__, s = e(i, a);
    if (s < 0)
      return !1;
    var o = i.length - 1;
    return s == o ? i.pop() : t.call(i, s, 1), --this.size, !0;
  }
  return cn = n, cn;
}
var dn, gl;
function ny() {
  if (gl) return dn;
  gl = 1;
  var e = Pt();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return dn = r, dn;
}
var fn, vl;
function ay() {
  if (vl) return fn;
  vl = 1;
  var e = Pt();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return fn = r, fn;
}
var hn, yl;
function iy() {
  if (yl) return hn;
  yl = 1;
  var e = Pt();
  function r(t, n) {
    var a = this.__data__, i = e(a, t);
    return i < 0 ? (++this.size, a.push([t, n])) : a[i][1] = n, this;
  }
  return hn = r, hn;
}
var pn, ml;
function At() {
  if (ml) return pn;
  ml = 1;
  var e = ry(), r = ty(), t = ny(), n = ay(), a = iy();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, pn = i, pn;
}
var gn, bl;
function sy() {
  if (bl) return gn;
  bl = 1;
  var e = At();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return gn = r, gn;
}
var vn, _l;
function oy() {
  if (_l) return vn;
  _l = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return vn = e, vn;
}
var yn, wl;
function uy() {
  if (wl) return yn;
  wl = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return yn = e, yn;
}
var mn, Il;
function ly() {
  if (Il) return mn;
  Il = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return mn = e, mn;
}
var bn, Cl;
function Dp() {
  if (Cl) return bn;
  Cl = 1;
  var e = typeof _t == "object" && _t && _t.Object === Object && _t;
  return bn = e, bn;
}
var _n, ql;
function lr() {
  if (ql) return _n;
  ql = 1;
  var e = Dp(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return _n = t, _n;
}
var wn, El;
function Vr() {
  if (El) return wn;
  El = 1;
  var e = lr(), r = e.Symbol;
  return wn = r, wn;
}
var In, Sl;
function cy() {
  if (Sl) return In;
  Sl = 1;
  var e = Vr(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, a = e ? e.toStringTag : void 0;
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
  return In = i, In;
}
var Cn, xl;
function dy() {
  if (xl) return Cn;
  xl = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return Cn = t, Cn;
}
var qn, Rl;
function Dr() {
  if (Rl) return qn;
  Rl = 1;
  var e = Vr(), r = cy(), t = dy(), n = "[object Null]", a = "[object Undefined]", i = e ? e.toStringTag : void 0;
  function s(o) {
    return o == null ? o === void 0 ? a : n : i && i in Object(o) ? r(o) : t(o);
  }
  return qn = s, qn;
}
var En, Tl;
function ir() {
  if (Tl) return En;
  Tl = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return En = e, En;
}
var Sn, kl;
function ct() {
  if (kl) return Sn;
  kl = 1;
  var e = Dr(), r = ir(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", i = "[object Proxy]";
  function s(o) {
    if (!r(o))
      return !1;
    var u = e(o);
    return u == n || u == a || u == t || u == i;
  }
  return Sn = s, Sn;
}
var xn, Pl;
function fy() {
  if (Pl) return xn;
  Pl = 1;
  var e = lr(), r = e["__core-js_shared__"];
  return xn = r, xn;
}
var Rn, Al;
function hy() {
  if (Al) return Rn;
  Al = 1;
  var e = fy(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return Rn = t, Rn;
}
var Tn, Ol;
function Mp() {
  if (Ol) return Tn;
  Ol = 1;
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
  return Tn = t, Tn;
}
var kn, Nl;
function py() {
  if (Nl) return kn;
  Nl = 1;
  var e = ct(), r = hy(), t = ir(), n = Mp(), a = /[\\^$.*+?()[\]{}|]/g, i = /^\[object .+?Constructor\]$/, s = Function.prototype, o = Object.prototype, u = s.toString, c = o.hasOwnProperty, l = RegExp(
    "^" + u.call(c).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function d(p) {
    if (!t(p) || r(p))
      return !1;
    var g = e(p) ? l : i;
    return g.test(n(p));
  }
  return kn = d, kn;
}
var Pn, Dl;
function gy() {
  if (Dl) return Pn;
  Dl = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return Pn = e, Pn;
}
var An, Ml;
function Mr() {
  if (Ml) return An;
  Ml = 1;
  var e = py(), r = gy();
  function t(n, a) {
    var i = r(n, a);
    return e(i) ? i : void 0;
  }
  return An = t, An;
}
var On, $l;
function pu() {
  if ($l) return On;
  $l = 1;
  var e = Mr(), r = lr(), t = e(r, "Map");
  return On = t, On;
}
var Nn, Ll;
function Ot() {
  if (Ll) return Nn;
  Ll = 1;
  var e = Mr(), r = e(Object, "create");
  return Nn = r, Nn;
}
var Dn, jl;
function vy() {
  if (jl) return Dn;
  jl = 1;
  var e = Ot();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Dn = r, Dn;
}
var Mn, Fl;
function yy() {
  if (Fl) return Mn;
  Fl = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return Mn = e, Mn;
}
var $n, zl;
function my() {
  if (zl) return $n;
  zl = 1;
  var e = Ot(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function a(i) {
    var s = this.__data__;
    if (e) {
      var o = s[i];
      return o === r ? void 0 : o;
    }
    return n.call(s, i) ? s[i] : void 0;
  }
  return $n = a, $n;
}
var Ln, Bl;
function by() {
  if (Bl) return Ln;
  Bl = 1;
  var e = Ot(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var i = this.__data__;
    return e ? i[a] !== void 0 : t.call(i, a);
  }
  return Ln = n, Ln;
}
var jn, Gl;
function _y() {
  if (Gl) return jn;
  Gl = 1;
  var e = Ot(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var i = this.__data__;
    return this.size += this.has(n) ? 0 : 1, i[n] = e && a === void 0 ? r : a, this;
  }
  return jn = t, jn;
}
var Fn, Ul;
function wy() {
  if (Ul) return Fn;
  Ul = 1;
  var e = vy(), r = yy(), t = my(), n = by(), a = _y();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, Fn = i, Fn;
}
var zn, Kl;
function Iy() {
  if (Kl) return zn;
  Kl = 1;
  var e = wy(), r = At(), t = pu();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return zn = n, zn;
}
var Bn, Vl;
function Cy() {
  if (Vl) return Bn;
  Vl = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Bn = e, Bn;
}
var Gn, Hl;
function Nt() {
  if (Hl) return Gn;
  Hl = 1;
  var e = Cy();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Gn = r, Gn;
}
var Un, Wl;
function qy() {
  if (Wl) return Un;
  Wl = 1;
  var e = Nt();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return Un = r, Un;
}
var Kn, Ql;
function Ey() {
  if (Ql) return Kn;
  Ql = 1;
  var e = Nt();
  function r(t) {
    return e(this, t).get(t);
  }
  return Kn = r, Kn;
}
var Vn, Yl;
function Sy() {
  if (Yl) return Vn;
  Yl = 1;
  var e = Nt();
  function r(t) {
    return e(this, t).has(t);
  }
  return Vn = r, Vn;
}
var Hn, Jl;
function xy() {
  if (Jl) return Hn;
  Jl = 1;
  var e = Nt();
  function r(t, n) {
    var a = e(this, t), i = a.size;
    return a.set(t, n), this.size += a.size == i ? 0 : 1, this;
  }
  return Hn = r, Hn;
}
var Wn, Xl;
function gu() {
  if (Xl) return Wn;
  Xl = 1;
  var e = Iy(), r = qy(), t = Ey(), n = Sy(), a = xy();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, Wn = i, Wn;
}
var Qn, Zl;
function Ry() {
  if (Zl) return Qn;
  Zl = 1;
  var e = At(), r = pu(), t = gu(), n = 200;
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
  return Qn = a, Qn;
}
var Yn, ec;
function Dt() {
  if (ec) return Yn;
  ec = 1;
  var e = At(), r = sy(), t = oy(), n = uy(), a = ly(), i = Ry();
  function s(o) {
    var u = this.__data__ = new e(o);
    this.size = u.size;
  }
  return s.prototype.clear = r, s.prototype.delete = t, s.prototype.get = n, s.prototype.has = a, s.prototype.set = i, Yn = s, Yn;
}
var Jn, rc;
function vu() {
  if (rc) return Jn;
  rc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return Jn = e, Jn;
}
var Xn, tc;
function $p() {
  if (tc) return Xn;
  tc = 1;
  var e = Mr(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return Xn = r, Xn;
}
var Zn, nc;
function Mt() {
  if (nc) return Zn;
  nc = 1;
  var e = $p();
  function r(t, n, a) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: a,
      writable: !0
    }) : t[n] = a;
  }
  return Zn = r, Zn;
}
var ea, ac;
function $t() {
  if (ac) return ea;
  ac = 1;
  var e = Mt(), r = Kr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(i, s, o) {
    var u = i[s];
    (!(n.call(i, s) && r(u, o)) || o === void 0 && !(s in i)) && e(i, s, o);
  }
  return ea = a, ea;
}
var ra, ic;
function dt() {
  if (ic) return ra;
  ic = 1;
  var e = $t(), r = Mt();
  function t(n, a, i, s) {
    var o = !i;
    i || (i = {});
    for (var u = -1, c = a.length; ++u < c; ) {
      var l = a[u], d = s ? s(i[l], n[l], l, i, n) : void 0;
      d === void 0 && (d = n[l]), o ? r(i, l, d) : e(i, l, d);
    }
    return i;
  }
  return ra = t, ra;
}
var ta, sc;
function Ty() {
  if (sc) return ta;
  sc = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return ta = e, ta;
}
var na, oc;
function gr() {
  if (oc) return na;
  oc = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return na = e, na;
}
var aa, uc;
function ky() {
  if (uc) return aa;
  uc = 1;
  var e = Dr(), r = gr(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return aa = n, aa;
}
var ia, lc;
function ft() {
  if (lc) return ia;
  lc = 1;
  var e = ky(), r = gr(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, i = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(s) {
    return r(s) && n.call(s, "callee") && !a.call(s, "callee");
  };
  return ia = i, ia;
}
var sa, cc;
function Me() {
  if (cc) return sa;
  cc = 1;
  var e = Array.isArray;
  return sa = e, sa;
}
var rt = { exports: {} }, oa, dc;
function Py() {
  if (dc) return oa;
  dc = 1;
  function e() {
    return !1;
  }
  return oa = e, oa;
}
rt.exports;
var fc;
function Hr() {
  return fc || (fc = 1, function(e, r) {
    var t = lr(), n = Py(), a = r && !r.nodeType && r, i = a && !0 && e && !e.nodeType && e, s = i && i.exports === a, o = s ? t.Buffer : void 0, u = o ? o.isBuffer : void 0, c = u || n;
    e.exports = c;
  }(rt, rt.exports)), rt.exports;
}
var ua, hc;
function Lt() {
  if (hc) return ua;
  hc = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var i = typeof n;
    return a = a ?? e, !!a && (i == "number" || i != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return ua = t, ua;
}
var la, pc;
function yu() {
  if (pc) return la;
  pc = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return la = r, la;
}
var ca, gc;
function Ay() {
  if (gc) return ca;
  gc = 1;
  var e = Dr(), r = yu(), t = gr(), n = "[object Arguments]", a = "[object Array]", i = "[object Boolean]", s = "[object Date]", o = "[object Error]", u = "[object Function]", c = "[object Map]", l = "[object Number]", d = "[object Object]", p = "[object RegExp]", g = "[object Set]", y = "[object String]", v = "[object WeakMap]", m = "[object ArrayBuffer]", S = "[object DataView]", O = "[object Float32Array]", I = "[object Float64Array]", $ = "[object Int8Array]", B = "[object Int16Array]", b = "[object Int32Array]", R = "[object Uint8Array]", N = "[object Uint8ClampedArray]", Y = "[object Uint16Array]", U = "[object Uint32Array]", F = {};
  F[O] = F[I] = F[$] = F[B] = F[b] = F[R] = F[N] = F[Y] = F[U] = !0, F[n] = F[a] = F[m] = F[i] = F[S] = F[s] = F[o] = F[u] = F[c] = F[l] = F[d] = F[p] = F[g] = F[y] = F[v] = !1;
  function ee(re) {
    return t(re) && r(re.length) && !!F[e(re)];
  }
  return ca = ee, ca;
}
var da, vc;
function jt() {
  if (vc) return da;
  vc = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return da = e, da;
}
var tt = { exports: {} };
tt.exports;
var yc;
function mu() {
  return yc || (yc = 1, function(e, r) {
    var t = Dp(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, i = a && a.exports === n, s = i && t.process, o = function() {
      try {
        var u = a && a.require && a.require("util").types;
        return u || s && s.binding && s.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(tt, tt.exports)), tt.exports;
}
var fa, mc;
function ht() {
  if (mc) return fa;
  mc = 1;
  var e = Ay(), r = jt(), t = mu(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return fa = a, fa;
}
var ha, bc;
function Lp() {
  if (bc) return ha;
  bc = 1;
  var e = Ty(), r = ft(), t = Me(), n = Hr(), a = Lt(), i = ht(), s = Object.prototype, o = s.hasOwnProperty;
  function u(c, l) {
    var d = t(c), p = !d && r(c), g = !d && !p && n(c), y = !d && !p && !g && i(c), v = d || p || g || y, m = v ? e(c.length, String) : [], S = m.length;
    for (var O in c)
      (l || o.call(c, O)) && !(v && // Safari 9 has enumerable `arguments.length` in strict mode.
      (O == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      g && (O == "offset" || O == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      y && (O == "buffer" || O == "byteLength" || O == "byteOffset") || // Skip index properties.
      a(O, S))) && m.push(O);
    return m;
  }
  return ha = u, ha;
}
var pa, _c;
function Ft() {
  if (_c) return pa;
  _c = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return pa = r, pa;
}
var ga, wc;
function jp() {
  if (wc) return ga;
  wc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return ga = e, ga;
}
var va, Ic;
function Oy() {
  if (Ic) return va;
  Ic = 1;
  var e = jp(), r = e(Object.keys, Object);
  return va = r, va;
}
var ya, Cc;
function bu() {
  if (Cc) return ya;
  Cc = 1;
  var e = Ft(), r = Oy(), t = Object.prototype, n = t.hasOwnProperty;
  function a(i) {
    if (!e(i))
      return r(i);
    var s = [];
    for (var o in Object(i))
      n.call(i, o) && o != "constructor" && s.push(o);
    return s;
  }
  return ya = a, ya;
}
var ma, qc;
function wr() {
  if (qc) return ma;
  qc = 1;
  var e = ct(), r = yu();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return ma = t, ma;
}
var ba, Ec;
function Pr() {
  if (Ec) return ba;
  Ec = 1;
  var e = Lp(), r = bu(), t = wr();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return ba = n, ba;
}
var _a, Sc;
function Ny() {
  if (Sc) return _a;
  Sc = 1;
  var e = dt(), r = Pr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return _a = t, _a;
}
var wa, xc;
function Dy() {
  if (xc) return wa;
  xc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return wa = e, wa;
}
var Ia, Rc;
function My() {
  if (Rc) return Ia;
  Rc = 1;
  var e = ir(), r = Ft(), t = Dy(), n = Object.prototype, a = n.hasOwnProperty;
  function i(s) {
    if (!e(s))
      return t(s);
    var o = r(s), u = [];
    for (var c in s)
      c == "constructor" && (o || !a.call(s, c)) || u.push(c);
    return u;
  }
  return Ia = i, Ia;
}
var Ca, Tc;
function $r() {
  if (Tc) return Ca;
  Tc = 1;
  var e = Lp(), r = My(), t = wr();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return Ca = n, Ca;
}
var qa, kc;
function $y() {
  if (kc) return qa;
  kc = 1;
  var e = dt(), r = $r();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return qa = t, qa;
}
var nt = { exports: {} };
nt.exports;
var Pc;
function Fp() {
  return Pc || (Pc = 1, function(e, r) {
    var t = lr(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, i = a && a.exports === n, s = i ? t.Buffer : void 0, o = s ? s.allocUnsafe : void 0;
    function u(c, l) {
      if (l)
        return c.slice();
      var d = c.length, p = o ? o(d) : new c.constructor(d);
      return c.copy(p), p;
    }
    e.exports = u;
  }(nt, nt.exports)), nt.exports;
}
var Ea, Ac;
function zp() {
  if (Ac) return Ea;
  Ac = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return Ea = e, Ea;
}
var Sa, Oc;
function Bp() {
  if (Oc) return Sa;
  Oc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, i = 0, s = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (s[i++] = o);
    }
    return s;
  }
  return Sa = e, Sa;
}
var xa, Nc;
function Gp() {
  if (Nc) return xa;
  Nc = 1;
  function e() {
    return [];
  }
  return xa = e, xa;
}
var Ra, Dc;
function _u() {
  if (Dc) return Ra;
  Dc = 1;
  var e = Bp(), r = Gp(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, i = a ? function(s) {
    return s == null ? [] : (s = Object(s), e(a(s), function(o) {
      return n.call(s, o);
    }));
  } : r;
  return Ra = i, Ra;
}
var Ta, Mc;
function Ly() {
  if (Mc) return Ta;
  Mc = 1;
  var e = dt(), r = _u();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Ta = t, Ta;
}
var ka, $c;
function wu() {
  if ($c) return ka;
  $c = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, i = r.length; ++n < a; )
      r[i + n] = t[n];
    return r;
  }
  return ka = e, ka;
}
var Pa, Lc;
function zt() {
  if (Lc) return Pa;
  Lc = 1;
  var e = jp(), r = e(Object.getPrototypeOf, Object);
  return Pa = r, Pa;
}
var Aa, jc;
function Up() {
  if (jc) return Aa;
  jc = 1;
  var e = wu(), r = zt(), t = _u(), n = Gp(), a = Object.getOwnPropertySymbols, i = a ? function(s) {
    for (var o = []; s; )
      e(o, t(s)), s = r(s);
    return o;
  } : n;
  return Aa = i, Aa;
}
var Oa, Fc;
function jy() {
  if (Fc) return Oa;
  Fc = 1;
  var e = dt(), r = Up();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Oa = t, Oa;
}
var Na, zc;
function Kp() {
  if (zc) return Na;
  zc = 1;
  var e = wu(), r = Me();
  function t(n, a, i) {
    var s = a(n);
    return r(n) ? s : e(s, i(n));
  }
  return Na = t, Na;
}
var Da, Bc;
function Vp() {
  if (Bc) return Da;
  Bc = 1;
  var e = Kp(), r = _u(), t = Pr();
  function n(a) {
    return e(a, t, r);
  }
  return Da = n, Da;
}
var Ma, Gc;
function Fy() {
  if (Gc) return Ma;
  Gc = 1;
  var e = Kp(), r = Up(), t = $r();
  function n(a) {
    return e(a, t, r);
  }
  return Ma = n, Ma;
}
var $a, Uc;
function zy() {
  if (Uc) return $a;
  Uc = 1;
  var e = Mr(), r = lr(), t = e(r, "DataView");
  return $a = t, $a;
}
var La, Kc;
function By() {
  if (Kc) return La;
  Kc = 1;
  var e = Mr(), r = lr(), t = e(r, "Promise");
  return La = t, La;
}
var ja, Vc;
function Hp() {
  if (Vc) return ja;
  Vc = 1;
  var e = Mr(), r = lr(), t = e(r, "Set");
  return ja = t, ja;
}
var Fa, Hc;
function Gy() {
  if (Hc) return Fa;
  Hc = 1;
  var e = Mr(), r = lr(), t = e(r, "WeakMap");
  return Fa = t, Fa;
}
var za, Wc;
function Wr() {
  if (Wc) return za;
  Wc = 1;
  var e = zy(), r = pu(), t = By(), n = Hp(), a = Gy(), i = Dr(), s = Mp(), o = "[object Map]", u = "[object Object]", c = "[object Promise]", l = "[object Set]", d = "[object WeakMap]", p = "[object DataView]", g = s(e), y = s(r), v = s(t), m = s(n), S = s(a), O = i;
  return (e && O(new e(new ArrayBuffer(1))) != p || r && O(new r()) != o || t && O(t.resolve()) != c || n && O(new n()) != l || a && O(new a()) != d) && (O = function(I) {
    var $ = i(I), B = $ == u ? I.constructor : void 0, b = B ? s(B) : "";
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
        case S:
          return d;
      }
    return $;
  }), za = O, za;
}
var Ba, Qc;
function Uy() {
  if (Qc) return Ba;
  Qc = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, i = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (i.index = n.index, i.input = n.input), i;
  }
  return Ba = t, Ba;
}
var Ga, Yc;
function Wp() {
  if (Yc) return Ga;
  Yc = 1;
  var e = lr(), r = e.Uint8Array;
  return Ga = r, Ga;
}
var Ua, Jc;
function Iu() {
  if (Jc) return Ua;
  Jc = 1;
  var e = Wp();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Ua = r, Ua;
}
var Ka, Xc;
function Ky() {
  if (Xc) return Ka;
  Xc = 1;
  var e = Iu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return Ka = r, Ka;
}
var Va, Zc;
function Vy() {
  if (Zc) return Va;
  Zc = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Va = r, Va;
}
var Ha, ed;
function Hy() {
  if (ed) return Ha;
  ed = 1;
  var e = Vr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return Ha = n, Ha;
}
var Wa, rd;
function Qp() {
  if (rd) return Wa;
  rd = 1;
  var e = Iu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return Wa = r, Wa;
}
var Qa, td;
function Wy() {
  if (td) return Qa;
  td = 1;
  var e = Iu(), r = Ky(), t = Vy(), n = Hy(), a = Qp(), i = "[object Boolean]", s = "[object Date]", o = "[object Map]", u = "[object Number]", c = "[object RegExp]", l = "[object Set]", d = "[object String]", p = "[object Symbol]", g = "[object ArrayBuffer]", y = "[object DataView]", v = "[object Float32Array]", m = "[object Float64Array]", S = "[object Int8Array]", O = "[object Int16Array]", I = "[object Int32Array]", $ = "[object Uint8Array]", B = "[object Uint8ClampedArray]", b = "[object Uint16Array]", R = "[object Uint32Array]";
  function N(Y, U, F) {
    var ee = Y.constructor;
    switch (U) {
      case g:
        return e(Y);
      case i:
      case s:
        return new ee(+Y);
      case y:
        return r(Y, F);
      case v:
      case m:
      case S:
      case O:
      case I:
      case $:
      case B:
      case b:
      case R:
        return a(Y, F);
      case o:
        return new ee();
      case u:
      case d:
        return new ee(Y);
      case c:
        return t(Y);
      case l:
        return new ee();
      case p:
        return n(Y);
    }
  }
  return Qa = N, Qa;
}
var Ya, nd;
function Yp() {
  if (nd) return Ya;
  nd = 1;
  var e = ir(), r = Object.create, t = /* @__PURE__ */ function() {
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
  return Ya = t, Ya;
}
var Ja, ad;
function Jp() {
  if (ad) return Ja;
  ad = 1;
  var e = Yp(), r = zt(), t = Ft();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return Ja = n, Ja;
}
var Xa, id;
function Qy() {
  if (id) return Xa;
  id = 1;
  var e = Wr(), r = gr(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return Xa = n, Xa;
}
var Za, sd;
function Yy() {
  if (sd) return Za;
  sd = 1;
  var e = Qy(), r = jt(), t = mu(), n = t && t.isMap, a = n ? r(n) : e;
  return Za = a, Za;
}
var ei, od;
function Jy() {
  if (od) return ei;
  od = 1;
  var e = Wr(), r = gr(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ei = n, ei;
}
var ri, ud;
function Xy() {
  if (ud) return ri;
  ud = 1;
  var e = Jy(), r = jt(), t = mu(), n = t && t.isSet, a = n ? r(n) : e;
  return ri = a, ri;
}
var ti, ld;
function Xp() {
  if (ld) return ti;
  ld = 1;
  var e = Dt(), r = vu(), t = $t(), n = Ny(), a = $y(), i = Fp(), s = zp(), o = Ly(), u = jy(), c = Vp(), l = Fy(), d = Wr(), p = Uy(), g = Wy(), y = Jp(), v = Me(), m = Hr(), S = Yy(), O = ir(), I = Xy(), $ = Pr(), B = $r(), b = 1, R = 2, N = 4, Y = "[object Arguments]", U = "[object Array]", F = "[object Boolean]", ee = "[object Date]", re = "[object Error]", ie = "[object Function]", j = "[object GeneratorFunction]", se = "[object Map]", H = "[object Number]", P = "[object Object]", J = "[object RegExp]", A = "[object Set]", q = "[object String]", T = "[object Symbol]", V = "[object WeakMap]", Q = "[object ArrayBuffer]", we = "[object DataView]", Se = "[object Float32Array]", xe = "[object Float64Array]", dr = "[object Int8Array]", Fr = "[object Int16Array]", Ar = "[object Int32Array]", zr = "[object Uint8Array]", fr = "[object Uint8ClampedArray]", Cr = "[object Uint16Array]", Ge = "[object Uint32Array]", ge = {};
  ge[Y] = ge[U] = ge[Q] = ge[we] = ge[F] = ge[ee] = ge[Se] = ge[xe] = ge[dr] = ge[Fr] = ge[Ar] = ge[se] = ge[H] = ge[P] = ge[J] = ge[A] = ge[q] = ge[T] = ge[zr] = ge[fr] = ge[Cr] = ge[Ge] = !0, ge[re] = ge[ie] = ge[V] = !1;
  function Ve(de, fe, ze, Ie, Ze, He) {
    var Oe, te = fe & b, $e = fe & R, Ue = fe & N;
    if (ze && (Oe = Ze ? ze(de, Ie, Ze, He) : ze(de)), Oe !== void 0)
      return Oe;
    if (!O(de))
      return de;
    var he = v(de);
    if (he) {
      if (Oe = p(de), !te)
        return s(de, Oe);
    } else {
      var We = d(de), hr = We == ie || We == j;
      if (m(de))
        return i(de, te);
      if (We == P || We == Y || hr && !Ze) {
        if (Oe = $e || hr ? {} : y(de), !te)
          return $e ? u(de, a(Oe, de)) : o(de, n(Oe, de));
      } else {
        if (!ge[We])
          return Ze ? de : {};
        Oe = g(de, We, te);
      }
    }
    He || (He = new e());
    var or = He.get(de);
    if (or)
      return or;
    He.set(de, Oe), I(de) ? de.forEach(function(nr) {
      Oe.add(Ve(nr, fe, ze, nr, de, He));
    }) : S(de) && de.forEach(function(nr, Ne) {
      Oe.set(Ne, Ve(nr, fe, ze, Ne, de, He));
    });
    var qr = Ue ? $e ? l : c : $e ? B : $, tr = he ? void 0 : qr(de);
    return r(tr || de, function(nr, Ne) {
      tr && (Ne = nr, nr = de[Ne]), t(Oe, Ne, Ve(nr, fe, ze, Ne, de, He));
    }), Oe;
  }
  return ti = Ve, ti;
}
var ni, cd;
function Zy() {
  if (cd) return ni;
  cd = 1;
  var e = Xp(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return ni = t, ni;
}
var ai, dd;
function Cu() {
  if (dd) return ai;
  dd = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return ai = e, ai;
}
var ii, fd;
function em() {
  if (fd) return ii;
  fd = 1;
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
  return ii = e, ii;
}
var si, hd;
function qu() {
  if (hd) return si;
  hd = 1;
  var e = em(), r = e();
  return si = r, si;
}
var oi, pd;
function Eu() {
  if (pd) return oi;
  pd = 1;
  var e = qu(), r = Pr();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return oi = t, oi;
}
var ui, gd;
function rm() {
  if (gd) return ui;
  gd = 1;
  var e = wr();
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
  return ui = r, ui;
}
var li, vd;
function Bt() {
  if (vd) return li;
  vd = 1;
  var e = Eu(), r = rm(), t = r(e);
  return li = t, li;
}
var ci, yd;
function Lr() {
  if (yd) return ci;
  yd = 1;
  function e(r) {
    return r;
  }
  return ci = e, ci;
}
var di, md;
function Zp() {
  if (md) return di;
  md = 1;
  var e = Lr();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return di = r, di;
}
var fi, bd;
function eg() {
  if (bd) return fi;
  bd = 1;
  var e = vu(), r = Bt(), t = Zp(), n = Me();
  function a(i, s) {
    var o = n(i) ? e : r;
    return o(i, t(s));
  }
  return fi = a, fi;
}
var hi, _d;
function rg() {
  return _d || (_d = 1, hi = eg()), hi;
}
var pi, wd;
function tm() {
  if (wd) return pi;
  wd = 1;
  var e = Bt();
  function r(t, n) {
    var a = [];
    return e(t, function(i, s, o) {
      n(i, s, o) && a.push(i);
    }), a;
  }
  return pi = r, pi;
}
var gi, Id;
function nm() {
  if (Id) return gi;
  Id = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return gi = r, gi;
}
var vi, Cd;
function am() {
  if (Cd) return vi;
  Cd = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return vi = e, vi;
}
var yi, qd;
function tg() {
  if (qd) return yi;
  qd = 1;
  var e = gu(), r = nm(), t = am();
  function n(a) {
    var i = -1, s = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++i < s; )
      this.add(a[i]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, yi = n, yi;
}
var mi, Ed;
function im() {
  if (Ed) return mi;
  Ed = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return mi = e, mi;
}
var bi, Sd;
function ng() {
  if (Sd) return bi;
  Sd = 1;
  function e(r, t) {
    return r.has(t);
  }
  return bi = e, bi;
}
var _i, xd;
function ag() {
  if (xd) return _i;
  xd = 1;
  var e = tg(), r = im(), t = ng(), n = 1, a = 2;
  function i(s, o, u, c, l, d) {
    var p = u & n, g = s.length, y = o.length;
    if (g != y && !(p && y > g))
      return !1;
    var v = d.get(s), m = d.get(o);
    if (v && m)
      return v == o && m == s;
    var S = -1, O = !0, I = u & a ? new e() : void 0;
    for (d.set(s, o), d.set(o, s); ++S < g; ) {
      var $ = s[S], B = o[S];
      if (c)
        var b = p ? c(B, $, S, o, s, d) : c($, B, S, s, o, d);
      if (b !== void 0) {
        if (b)
          continue;
        O = !1;
        break;
      }
      if (I) {
        if (!r(o, function(R, N) {
          if (!t(I, N) && ($ === R || l($, R, u, c, d)))
            return I.push(N);
        })) {
          O = !1;
          break;
        }
      } else if (!($ === B || l($, B, u, c, d))) {
        O = !1;
        break;
      }
    }
    return d.delete(s), d.delete(o), O;
  }
  return _i = i, _i;
}
var wi, Rd;
function sm() {
  if (Rd) return wi;
  Rd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, i) {
      n[++t] = [i, a];
    }), n;
  }
  return wi = e, wi;
}
var Ii, Td;
function Su() {
  if (Td) return Ii;
  Td = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return Ii = e, Ii;
}
var Ci, kd;
function om() {
  if (kd) return Ci;
  kd = 1;
  var e = Vr(), r = Wp(), t = Kr(), n = ag(), a = sm(), i = Su(), s = 1, o = 2, u = "[object Boolean]", c = "[object Date]", l = "[object Error]", d = "[object Map]", p = "[object Number]", g = "[object RegExp]", y = "[object Set]", v = "[object String]", m = "[object Symbol]", S = "[object ArrayBuffer]", O = "[object DataView]", I = e ? e.prototype : void 0, $ = I ? I.valueOf : void 0;
  function B(b, R, N, Y, U, F, ee) {
    switch (N) {
      case O:
        if (b.byteLength != R.byteLength || b.byteOffset != R.byteOffset)
          return !1;
        b = b.buffer, R = R.buffer;
      case S:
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
        var re = a;
      case y:
        var ie = Y & s;
        if (re || (re = i), b.size != R.size && !ie)
          return !1;
        var j = ee.get(b);
        if (j)
          return j == R;
        Y |= o, ee.set(b, R);
        var se = n(re(b), re(R), Y, U, F, ee);
        return ee.delete(b), se;
      case m:
        if ($)
          return $.call(b) == $.call(R);
    }
    return !1;
  }
  return Ci = B, Ci;
}
var qi, Pd;
function um() {
  if (Pd) return qi;
  Pd = 1;
  var e = Vp(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(i, s, o, u, c, l) {
    var d = o & r, p = e(i), g = p.length, y = e(s), v = y.length;
    if (g != v && !d)
      return !1;
    for (var m = g; m--; ) {
      var S = p[m];
      if (!(d ? S in s : n.call(s, S)))
        return !1;
    }
    var O = l.get(i), I = l.get(s);
    if (O && I)
      return O == s && I == i;
    var $ = !0;
    l.set(i, s), l.set(s, i);
    for (var B = d; ++m < g; ) {
      S = p[m];
      var b = i[S], R = s[S];
      if (u)
        var N = d ? u(R, b, S, s, i, l) : u(b, R, S, i, s, l);
      if (!(N === void 0 ? b === R || c(b, R, o, u, l) : N)) {
        $ = !1;
        break;
      }
      B || (B = S == "constructor");
    }
    if ($ && !B) {
      var Y = i.constructor, U = s.constructor;
      Y != U && "constructor" in i && "constructor" in s && !(typeof Y == "function" && Y instanceof Y && typeof U == "function" && U instanceof U) && ($ = !1);
    }
    return l.delete(i), l.delete(s), $;
  }
  return qi = a, qi;
}
var Ei, Ad;
function lm() {
  if (Ad) return Ei;
  Ad = 1;
  var e = Dt(), r = ag(), t = om(), n = um(), a = Wr(), i = Me(), s = Hr(), o = ht(), u = 1, c = "[object Arguments]", l = "[object Array]", d = "[object Object]", p = Object.prototype, g = p.hasOwnProperty;
  function y(v, m, S, O, I, $) {
    var B = i(v), b = i(m), R = B ? l : a(v), N = b ? l : a(m);
    R = R == c ? d : R, N = N == c ? d : N;
    var Y = R == d, U = N == d, F = R == N;
    if (F && s(v)) {
      if (!s(m))
        return !1;
      B = !0, Y = !1;
    }
    if (F && !Y)
      return $ || ($ = new e()), B || o(v) ? r(v, m, S, O, I, $) : t(v, m, R, S, O, I, $);
    if (!(S & u)) {
      var ee = Y && g.call(v, "__wrapped__"), re = U && g.call(m, "__wrapped__");
      if (ee || re) {
        var ie = ee ? v.value() : v, j = re ? m.value() : m;
        return $ || ($ = new e()), I(ie, j, S, O, $);
      }
    }
    return F ? ($ || ($ = new e()), n(v, m, S, O, I, $)) : !1;
  }
  return Ei = y, Ei;
}
var Si, Od;
function ig() {
  if (Od) return Si;
  Od = 1;
  var e = lm(), r = gr();
  function t(n, a, i, s, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, i, s, t, o);
  }
  return Si = t, Si;
}
var xi, Nd;
function cm() {
  if (Nd) return xi;
  Nd = 1;
  var e = Dt(), r = ig(), t = 1, n = 2;
  function a(i, s, o, u) {
    var c = o.length, l = c, d = !u;
    if (i == null)
      return !l;
    for (i = Object(i); c--; ) {
      var p = o[c];
      if (d && p[2] ? p[1] !== i[p[0]] : !(p[0] in i))
        return !1;
    }
    for (; ++c < l; ) {
      p = o[c];
      var g = p[0], y = i[g], v = p[1];
      if (d && p[2]) {
        if (y === void 0 && !(g in i))
          return !1;
      } else {
        var m = new e();
        if (u)
          var S = u(y, v, g, i, s, m);
        if (!(S === void 0 ? r(v, y, t | n, u, m) : S))
          return !1;
      }
    }
    return !0;
  }
  return xi = a, xi;
}
var Ri, Dd;
function sg() {
  if (Dd) return Ri;
  Dd = 1;
  var e = ir();
  function r(t) {
    return t === t && !e(t);
  }
  return Ri = r, Ri;
}
var Ti, Md;
function dm() {
  if (Md) return Ti;
  Md = 1;
  var e = sg(), r = Pr();
  function t(n) {
    for (var a = r(n), i = a.length; i--; ) {
      var s = a[i], o = n[s];
      a[i] = [s, o, e(o)];
    }
    return a;
  }
  return Ti = t, Ti;
}
var ki, $d;
function og() {
  if ($d) return ki;
  $d = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return ki = e, ki;
}
var Pi, Ld;
function fm() {
  if (Ld) return Pi;
  Ld = 1;
  var e = cm(), r = dm(), t = og();
  function n(a) {
    var i = r(a);
    return i.length == 1 && i[0][2] ? t(i[0][0], i[0][1]) : function(s) {
      return s === a || e(s, a, i);
    };
  }
  return Pi = n, Pi;
}
var Ai, jd;
function Qr() {
  if (jd) return Ai;
  jd = 1;
  var e = Dr(), r = gr(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return Ai = n, Ai;
}
var Oi, Fd;
function xu() {
  if (Fd) return Oi;
  Fd = 1;
  var e = Me(), r = Qr(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(i, s) {
    if (e(i))
      return !1;
    var o = typeof i;
    return o == "number" || o == "symbol" || o == "boolean" || i == null || r(i) ? !0 : n.test(i) || !t.test(i) || s != null && i in Object(s);
  }
  return Oi = a, Oi;
}
var Ni, zd;
function hm() {
  if (zd) return Ni;
  zd = 1;
  var e = gu(), r = "Expected a function";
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
  return t.Cache = e, Ni = t, Ni;
}
var Di, Bd;
function pm() {
  if (Bd) return Di;
  Bd = 1;
  var e = hm(), r = 500;
  function t(n) {
    var a = e(n, function(s) {
      return i.size === r && i.clear(), s;
    }), i = a.cache;
    return a;
  }
  return Di = t, Di;
}
var Mi, Gd;
function gm() {
  if (Gd) return Mi;
  Gd = 1;
  var e = pm(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var i = [];
    return a.charCodeAt(0) === 46 && i.push(""), a.replace(r, function(s, o, u, c) {
      i.push(u ? c.replace(t, "$1") : o || s);
    }), i;
  });
  return Mi = n, Mi;
}
var $i, Ud;
function Gt() {
  if (Ud) return $i;
  Ud = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, i = Array(a); ++n < a; )
      i[n] = t(r[n], n, r);
    return i;
  }
  return $i = e, $i;
}
var Li, Kd;
function vm() {
  if (Kd) return Li;
  Kd = 1;
  var e = Vr(), r = Gt(), t = Me(), n = Qr(), a = e ? e.prototype : void 0, i = a ? a.toString : void 0;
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
  return Li = s, Li;
}
var ji, Vd;
function ug() {
  if (Vd) return ji;
  Vd = 1;
  var e = vm();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return ji = r, ji;
}
var Fi, Hd;
function Ut() {
  if (Hd) return Fi;
  Hd = 1;
  var e = Me(), r = xu(), t = gm(), n = ug();
  function a(i, s) {
    return e(i) ? i : r(i, s) ? [i] : t(n(i));
  }
  return Fi = a, Fi;
}
var zi, Wd;
function pt() {
  if (Wd) return zi;
  Wd = 1;
  var e = Qr();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return zi = r, zi;
}
var Bi, Qd;
function Kt() {
  if (Qd) return Bi;
  Qd = 1;
  var e = Ut(), r = pt();
  function t(n, a) {
    a = e(a, n);
    for (var i = 0, s = a.length; n != null && i < s; )
      n = n[r(a[i++])];
    return i && i == s ? n : void 0;
  }
  return Bi = t, Bi;
}
var Gi, Yd;
function ym() {
  if (Yd) return Gi;
  Yd = 1;
  var e = Kt();
  function r(t, n, a) {
    var i = t == null ? void 0 : e(t, n);
    return i === void 0 ? a : i;
  }
  return Gi = r, Gi;
}
var Ui, Jd;
function mm() {
  if (Jd) return Ui;
  Jd = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Ui = e, Ui;
}
var Ki, Xd;
function lg() {
  if (Xd) return Ki;
  Xd = 1;
  var e = Ut(), r = ft(), t = Me(), n = Lt(), a = yu(), i = pt();
  function s(o, u, c) {
    u = e(u, o);
    for (var l = -1, d = u.length, p = !1; ++l < d; ) {
      var g = i(u[l]);
      if (!(p = o != null && c(o, g)))
        break;
      o = o[g];
    }
    return p || ++l != d ? p : (d = o == null ? 0 : o.length, !!d && a(d) && n(g, d) && (t(o) || r(o)));
  }
  return Ki = s, Ki;
}
var Vi, Zd;
function cg() {
  if (Zd) return Vi;
  Zd = 1;
  var e = mm(), r = lg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Vi = t, Vi;
}
var Hi, ef;
function bm() {
  if (ef) return Hi;
  ef = 1;
  var e = ig(), r = ym(), t = cg(), n = xu(), a = sg(), i = og(), s = pt(), o = 1, u = 2;
  function c(l, d) {
    return n(l) && a(d) ? i(s(l), d) : function(p) {
      var g = r(p, l);
      return g === void 0 && g === d ? t(p, l) : e(d, g, o | u);
    };
  }
  return Hi = c, Hi;
}
var Wi, rf;
function dg() {
  if (rf) return Wi;
  rf = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Wi = e, Wi;
}
var Qi, tf;
function _m() {
  if (tf) return Qi;
  tf = 1;
  var e = Kt();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return Qi = r, Qi;
}
var Yi, nf;
function wm() {
  if (nf) return Yi;
  nf = 1;
  var e = dg(), r = _m(), t = xu(), n = pt();
  function a(i) {
    return t(i) ? e(n(i)) : r(i);
  }
  return Yi = a, Yi;
}
var Ji, af;
function Ir() {
  if (af) return Ji;
  af = 1;
  var e = fm(), r = bm(), t = Lr(), n = Me(), a = wm();
  function i(s) {
    return typeof s == "function" ? s : s == null ? t : typeof s == "object" ? n(s) ? r(s[0], s[1]) : e(s) : a(s);
  }
  return Ji = i, Ji;
}
var Xi, sf;
function fg() {
  if (sf) return Xi;
  sf = 1;
  var e = Bp(), r = tm(), t = Ir(), n = Me();
  function a(i, s) {
    var o = n(i) ? e : r;
    return o(i, t(s, 3));
  }
  return Xi = a, Xi;
}
var Zi, of;
function Im() {
  if (of) return Zi;
  of = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return Zi = t, Zi;
}
var es, uf;
function hg() {
  if (uf) return es;
  uf = 1;
  var e = Im(), r = lg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return es = t, es;
}
var rs, lf;
function Cm() {
  if (lf) return rs;
  lf = 1;
  var e = bu(), r = Wr(), t = ft(), n = Me(), a = wr(), i = Hr(), s = Ft(), o = ht(), u = "[object Map]", c = "[object Set]", l = Object.prototype, d = l.hasOwnProperty;
  function p(g) {
    if (g == null)
      return !0;
    if (a(g) && (n(g) || typeof g == "string" || typeof g.splice == "function" || i(g) || o(g) || t(g)))
      return !g.length;
    var y = r(g);
    if (y == u || y == c)
      return !g.size;
    if (s(g))
      return !e(g).length;
    for (var v in g)
      if (d.call(g, v))
        return !1;
    return !0;
  }
  return rs = p, rs;
}
var ts, cf;
function pg() {
  if (cf) return ts;
  cf = 1;
  function e(r) {
    return r === void 0;
  }
  return ts = e, ts;
}
var ns, df;
function gg() {
  if (df) return ns;
  df = 1;
  var e = Bt(), r = wr();
  function t(n, a) {
    var i = -1, s = r(n) ? Array(n.length) : [];
    return e(n, function(o, u, c) {
      s[++i] = a(o, u, c);
    }), s;
  }
  return ns = t, ns;
}
var as, ff;
function vg() {
  if (ff) return as;
  ff = 1;
  var e = Gt(), r = Ir(), t = gg(), n = Me();
  function a(i, s) {
    var o = n(i) ? e : t;
    return o(i, r(s, 3));
  }
  return as = a, as;
}
var is, hf;
function qm() {
  if (hf) return is;
  hf = 1;
  function e(r, t, n, a) {
    var i = -1, s = r == null ? 0 : r.length;
    for (a && s && (n = r[++i]); ++i < s; )
      n = t(n, r[i], i, r);
    return n;
  }
  return is = e, is;
}
var ss, pf;
function Em() {
  if (pf) return ss;
  pf = 1;
  function e(r, t, n, a, i) {
    return i(r, function(s, o, u) {
      n = a ? (a = !1, s) : t(n, s, o, u);
    }), n;
  }
  return ss = e, ss;
}
var os, gf;
function yg() {
  if (gf) return os;
  gf = 1;
  var e = qm(), r = Bt(), t = Ir(), n = Em(), a = Me();
  function i(s, o, u) {
    var c = a(s) ? e : n, l = arguments.length < 3;
    return c(s, t(o, 4), u, l, r);
  }
  return os = i, os;
}
var us, vf;
function Sm() {
  if (vf) return us;
  vf = 1;
  var e = Dr(), r = Me(), t = gr(), n = "[object String]";
  function a(i) {
    return typeof i == "string" || !r(i) && t(i) && e(i) == n;
  }
  return us = a, us;
}
var ls, yf;
function xm() {
  if (yf) return ls;
  yf = 1;
  var e = dg(), r = e("length");
  return ls = r, ls;
}
var cs, mf;
function Rm() {
  if (mf) return cs;
  mf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, i = "\\ufe0e\\ufe0f", s = "\\u200d", o = RegExp("[" + s + e + a + i + "]");
  function u(c) {
    return o.test(c);
  }
  return cs = u, cs;
}
var ds, bf;
function Tm() {
  if (bf) return ds;
  bf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, i = "\\ufe0e\\ufe0f", s = "[" + e + "]", o = "[" + a + "]", u = "\\ud83c[\\udffb-\\udfff]", c = "(?:" + o + "|" + u + ")", l = "[^" + e + "]", d = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", g = "\\u200d", y = c + "?", v = "[" + i + "]?", m = "(?:" + g + "(?:" + [l, d, p].join("|") + ")" + v + y + ")*", S = v + y + m, O = "(?:" + [l + o + "?", o, d, p, s].join("|") + ")", I = RegExp(u + "(?=" + u + ")|" + O + S, "g");
  function $(B) {
    for (var b = I.lastIndex = 0; I.test(B); )
      ++b;
    return b;
  }
  return ds = $, ds;
}
var fs, _f;
function km() {
  if (_f) return fs;
  _f = 1;
  var e = xm(), r = Rm(), t = Tm();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return fs = n, fs;
}
var hs, wf;
function Pm() {
  if (wf) return hs;
  wf = 1;
  var e = bu(), r = Wr(), t = wr(), n = Sm(), a = km(), i = "[object Map]", s = "[object Set]";
  function o(u) {
    if (u == null)
      return 0;
    if (t(u))
      return n(u) ? a(u) : u.length;
    var c = r(u);
    return c == i || c == s ? u.size : e(u).length;
  }
  return hs = o, hs;
}
var ps, If;
function Am() {
  if (If) return ps;
  If = 1;
  var e = vu(), r = Yp(), t = Eu(), n = Ir(), a = zt(), i = Me(), s = Hr(), o = ct(), u = ir(), c = ht();
  function l(d, p, g) {
    var y = i(d), v = y || s(d) || c(d);
    if (p = n(p, 4), g == null) {
      var m = d && d.constructor;
      v ? g = y ? new m() : [] : u(d) ? g = o(m) ? r(a(d)) : {} : g = {};
    }
    return (v ? e : t)(d, function(S, O, I) {
      return p(g, S, O, I);
    }), g;
  }
  return ps = l, ps;
}
var gs, Cf;
function Om() {
  if (Cf) return gs;
  Cf = 1;
  var e = Vr(), r = ft(), t = Me(), n = e ? e.isConcatSpreadable : void 0;
  function a(i) {
    return t(i) || r(i) || !!(n && i && i[n]);
  }
  return gs = a, gs;
}
var vs, qf;
function Ru() {
  if (qf) return vs;
  qf = 1;
  var e = wu(), r = Om();
  function t(n, a, i, s, o) {
    var u = -1, c = n.length;
    for (i || (i = r), o || (o = []); ++u < c; ) {
      var l = n[u];
      a > 0 && i(l) ? a > 1 ? t(l, a - 1, i, s, o) : e(o, l) : s || (o[o.length] = l);
    }
    return o;
  }
  return vs = t, vs;
}
var ys, Ef;
function Nm() {
  if (Ef) return ys;
  Ef = 1;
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
  return ys = e, ys;
}
var ms, Sf;
function mg() {
  if (Sf) return ms;
  Sf = 1;
  var e = Nm(), r = Math.max;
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
  return ms = t, ms;
}
var bs, xf;
function Dm() {
  if (xf) return bs;
  xf = 1;
  var e = Cu(), r = $p(), t = Lr(), n = r ? function(a, i) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(i),
      writable: !0
    });
  } : t;
  return bs = n, bs;
}
var _s, Rf;
function Mm() {
  if (Rf) return _s;
  Rf = 1;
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
  return _s = n, _s;
}
var ws, Tf;
function bg() {
  if (Tf) return ws;
  Tf = 1;
  var e = Dm(), r = Mm(), t = r(e);
  return ws = t, ws;
}
var Is, kf;
function Vt() {
  if (kf) return Is;
  kf = 1;
  var e = Lr(), r = mg(), t = bg();
  function n(a, i) {
    return t(r(a, i, e), a + "");
  }
  return Is = n, Is;
}
var Cs, Pf;
function _g() {
  if (Pf) return Cs;
  Pf = 1;
  function e(r, t, n, a) {
    for (var i = r.length, s = n + (a ? 1 : -1); a ? s-- : ++s < i; )
      if (t(r[s], s, r))
        return s;
    return -1;
  }
  return Cs = e, Cs;
}
var qs, Af;
function $m() {
  if (Af) return qs;
  Af = 1;
  function e(r) {
    return r !== r;
  }
  return qs = e, qs;
}
var Es, Of;
function Lm() {
  if (Of) return Es;
  Of = 1;
  function e(r, t, n) {
    for (var a = n - 1, i = r.length; ++a < i; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return Es = e, Es;
}
var Ss, Nf;
function jm() {
  if (Nf) return Ss;
  Nf = 1;
  var e = _g(), r = $m(), t = Lm();
  function n(a, i, s) {
    return i === i ? t(a, i, s) : e(a, r, s);
  }
  return Ss = n, Ss;
}
var xs, Df;
function Fm() {
  if (Df) return xs;
  Df = 1;
  var e = jm();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return xs = r, xs;
}
var Rs, Mf;
function zm() {
  if (Mf) return Rs;
  Mf = 1;
  function e(r, t, n) {
    for (var a = -1, i = r == null ? 0 : r.length; ++a < i; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return Rs = e, Rs;
}
var Ts, $f;
function Bm() {
  if ($f) return Ts;
  $f = 1;
  function e() {
  }
  return Ts = e, Ts;
}
var ks, Lf;
function Gm() {
  if (Lf) return ks;
  Lf = 1;
  var e = Hp(), r = Bm(), t = Su(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(i) {
    return new e(i);
  } : r;
  return ks = a, ks;
}
var Ps, jf;
function Um() {
  if (jf) return Ps;
  jf = 1;
  var e = tg(), r = Fm(), t = zm(), n = ng(), a = Gm(), i = Su(), s = 200;
  function o(u, c, l) {
    var d = -1, p = r, g = u.length, y = !0, v = [], m = v;
    if (l)
      y = !1, p = t;
    else if (g >= s) {
      var S = c ? null : a(u);
      if (S)
        return i(S);
      y = !1, p = n, m = new e();
    } else
      m = c ? [] : v;
    e:
      for (; ++d < g; ) {
        var O = u[d], I = c ? c(O) : O;
        if (O = l || O !== 0 ? O : 0, y && I === I) {
          for (var $ = m.length; $--; )
            if (m[$] === I)
              continue e;
          c && m.push(I), v.push(O);
        } else p(m, I, l) || (m !== v && m.push(I), v.push(O));
      }
    return v;
  }
  return Ps = o, Ps;
}
var As, Ff;
function wg() {
  if (Ff) return As;
  Ff = 1;
  var e = wr(), r = gr();
  function t(n) {
    return r(n) && e(n);
  }
  return As = t, As;
}
var Os, zf;
function Km() {
  if (zf) return Os;
  zf = 1;
  var e = Ru(), r = Vt(), t = Um(), n = wg(), a = r(function(i) {
    return t(e(i, 1, n, !0));
  });
  return Os = a, Os;
}
var Ns, Bf;
function Vm() {
  if (Bf) return Ns;
  Bf = 1;
  var e = Gt();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return Ns = r, Ns;
}
var Ds, Gf;
function Ig() {
  if (Gf) return Ds;
  Gf = 1;
  var e = Vm(), r = Pr();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Ds = t, Ds;
}
var Ms, Uf;
function sr() {
  if (Uf) return Ms;
  Uf = 1;
  var e;
  if (typeof hu == "function")
    try {
      e = {
        clone: Zy(),
        constant: Cu(),
        each: rg(),
        filter: fg(),
        has: hg(),
        isArray: Me(),
        isEmpty: Cm(),
        isFunction: ct(),
        isUndefined: pg(),
        keys: Pr(),
        map: vg(),
        reduce: yg(),
        size: Pm(),
        transform: Am(),
        union: Km(),
        values: Ig()
      };
    } catch {
    }
  return e || (e = window._), Ms = e, Ms;
}
var $s, Kf;
function Tu() {
  if (Kf) return $s;
  Kf = 1;
  var e = sr();
  $s = a;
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
    var S = u(this._isDirected, l, d, p);
    return l = S.v, d = S.w, Object.freeze(S), this._edgeObjs[m] = S, i(this._preds[d], l), i(this._sucs[l], d), this._in[d][m] = S, this._out[l][m] = S, this._edgeCount++, this;
  }, a.prototype.edge = function(l, d, p) {
    var g = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, d, p);
    return this._edgeLabels[g];
  }, a.prototype.hasEdge = function(l, d, p) {
    var g = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, d, p);
    return e.has(this._edgeLabels, g);
  }, a.prototype.removeEdge = function(l, d, p) {
    var g = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, d, p), y = this._edgeObjs[g];
    return y && (l = y.v, d = y.w, delete this._edgeLabels[g], delete this._edgeObjs[g], s(this._preds[d], l), s(this._sucs[l], d), delete this._in[d][g], delete this._out[l][g], this._edgeCount--), this;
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
  function i(l, d) {
    l[d] ? l[d]++ : l[d] = 1;
  }
  function s(l, d) {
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
    var S = { v: y, w: v };
    return g && (S.name = g), S;
  }
  function c(l, d) {
    return o(l, d.v, d.w, d.name);
  }
  return $s;
}
var Ls, Vf;
function Hm() {
  return Vf || (Vf = 1, Ls = "2.1.8"), Ls;
}
var js, Hf;
function Wm() {
  return Hf || (Hf = 1, js = {
    Graph: Tu(),
    version: Hm()
  }), js;
}
var Fs, Wf;
function Qm() {
  if (Wf) return Fs;
  Wf = 1;
  var e = sr(), r = Tu();
  Fs = {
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
  return Fs;
}
var zs, Qf;
function Ym() {
  if (Qf) return zs;
  Qf = 1;
  var e = sr();
  zs = r;
  function r(t) {
    var n = {}, a = [], i;
    function s(o) {
      e.has(n, o) || (n[o] = !0, i.push(o), e.each(t.successors(o), s), e.each(t.predecessors(o), s));
    }
    return e.each(t.nodes(), function(o) {
      i = [], s(o), i.length && a.push(i);
    }), a;
  }
  return zs;
}
var Bs, Yf;
function Cg() {
  if (Yf) return Bs;
  Yf = 1;
  var e = sr();
  Bs = r;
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
  }, Bs;
}
var Gs, Jf;
function qg() {
  if (Jf) return Gs;
  Jf = 1;
  var e = sr(), r = Cg();
  Gs = n;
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
    var c = {}, l = new r(), d, p, g = function(y) {
      var v = y.v !== d ? y.v : y.w, m = c[v], S = o(y), O = p.distance + S;
      if (S < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + y + " Weight: " + S);
      O < m.distance && (m.distance = O, m.predecessor = d, l.decrease(v, O));
    };
    for (i.nodes().forEach(function(y) {
      var v = y === s ? 0 : Number.POSITIVE_INFINITY;
      c[y] = { distance: v }, l.add(y, v);
    }); l.size() > 0 && (d = l.removeMin(), p = c[d], p.distance !== Number.POSITIVE_INFINITY); )
      u(d).forEach(g);
    return c;
  }
  return Gs;
}
var Us, Xf;
function Jm() {
  if (Xf) return Us;
  Xf = 1;
  var e = qg(), r = sr();
  Us = t;
  function t(n, a, i) {
    return r.transform(n.nodes(), function(s, o) {
      s[o] = e(n, o, a, i);
    }, {});
  }
  return Us;
}
var Ks, Zf;
function Eg() {
  if (Zf) return Ks;
  Zf = 1;
  var e = sr();
  Ks = r;
  function r(t) {
    var n = 0, a = [], i = {}, s = [];
    function o(u) {
      var c = i[u] = {
        onStack: !0,
        lowlink: n,
        index: n++
      };
      if (a.push(u), t.successors(u).forEach(function(p) {
        e.has(i, p) ? i[p].onStack && (c.lowlink = Math.min(c.lowlink, i[p].index)) : (o(p), c.lowlink = Math.min(c.lowlink, i[p].lowlink));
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
  return Ks;
}
var Vs, eh;
function Xm() {
  if (eh) return Vs;
  eh = 1;
  var e = sr(), r = Eg();
  Vs = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return Vs;
}
var Hs, rh;
function Zm() {
  if (rh) return Hs;
  rh = 1;
  var e = sr();
  Hs = t;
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
        var d = l.v === c ? l.w : l.v, p = i(l);
        o[c][d] = { distance: p, predecessor: c };
      });
    }), u.forEach(function(c) {
      var l = o[c];
      u.forEach(function(d) {
        var p = o[d];
        u.forEach(function(g) {
          var y = p[c], v = l[g], m = p[g], S = y.distance + v.distance;
          S < m.distance && (m.distance = S, m.predecessor = v.predecessor);
        });
      });
    }), o;
  }
  return Hs;
}
var Ws, th;
function Sg() {
  if (th) return Ws;
  th = 1;
  var e = sr();
  Ws = r, r.CycleException = t;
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
  return t.prototype = new Error(), Ws;
}
var Qs, nh;
function eb() {
  if (nh) return Qs;
  nh = 1;
  var e = Sg();
  Qs = r;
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
  return Qs;
}
var Ys, ah;
function xg() {
  if (ah) return Ys;
  ah = 1;
  var e = sr();
  Ys = r;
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
  return Ys;
}
var Js, ih;
function rb() {
  if (ih) return Js;
  ih = 1;
  var e = xg();
  Js = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return Js;
}
var Xs, sh;
function tb() {
  if (sh) return Xs;
  sh = 1;
  var e = xg();
  Xs = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return Xs;
}
var Zs, oh;
function nb() {
  if (oh) return Zs;
  oh = 1;
  var e = sr(), r = Tu(), t = Cg();
  Zs = n;
  function n(a, i) {
    var s = new r(), o = {}, u = new t(), c;
    function l(p) {
      var g = p.v === c ? p.w : p.v, y = u.priority(g);
      if (y !== void 0) {
        var v = i(p);
        v < y && (o[g] = c, u.decrease(g, v));
      }
    }
    if (a.nodeCount() === 0)
      return s;
    e.each(a.nodes(), function(p) {
      u.add(p, Number.POSITIVE_INFINITY), s.setNode(p);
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
  return Zs;
}
var eo, uh;
function ab() {
  return uh || (uh = 1, eo = {
    components: Ym(),
    dijkstra: qg(),
    dijkstraAll: Jm(),
    findCycles: Xm(),
    floydWarshall: Zm(),
    isAcyclic: eb(),
    postorder: rb(),
    preorder: tb(),
    prim: nb(),
    tarjan: Eg(),
    topsort: Sg()
  }), eo;
}
var ro, lh;
function ib() {
  if (lh) return ro;
  lh = 1;
  var e = Wm();
  return ro = {
    Graph: e.Graph,
    json: Qm(),
    alg: ab(),
    version: e.version
  }, ro;
}
var xt;
if (typeof hu == "function")
  try {
    xt = ib();
  } catch {
  }
xt || (xt = window.graphlib);
var cr = xt, to, ch;
function sb() {
  if (ch) return to;
  ch = 1;
  var e = Xp(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return to = n, to;
}
var no, dh;
function Ht() {
  if (dh) return no;
  dh = 1;
  var e = Kr(), r = wr(), t = Lt(), n = ir();
  function a(i, s, o) {
    if (!n(o))
      return !1;
    var u = typeof s;
    return (u == "number" ? r(o) && t(s, o.length) : u == "string" && s in o) ? e(o[s], i) : !1;
  }
  return no = a, no;
}
var ao, fh;
function ob() {
  if (fh) return ao;
  fh = 1;
  var e = Vt(), r = Kr(), t = Ht(), n = $r(), a = Object.prototype, i = a.hasOwnProperty, s = e(function(o, u) {
    o = Object(o);
    var c = -1, l = u.length, d = l > 2 ? u[2] : void 0;
    for (d && t(u[0], u[1], d) && (l = 1); ++c < l; )
      for (var p = u[c], g = n(p), y = -1, v = g.length; ++y < v; ) {
        var m = g[y], S = o[m];
        (S === void 0 || r(S, a[m]) && !i.call(o, m)) && (o[m] = p[m]);
      }
    return o;
  });
  return ao = s, ao;
}
var io, hh;
function ub() {
  if (hh) return io;
  hh = 1;
  var e = Ir(), r = wr(), t = Pr();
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
  return io = n, io;
}
var so, ph;
function lb() {
  if (ph) return so;
  ph = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return so = r, so;
}
var oo, gh;
function cb() {
  if (gh) return oo;
  gh = 1;
  var e = lb(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return oo = t, oo;
}
var uo, vh;
function db() {
  if (vh) return uo;
  vh = 1;
  var e = cb(), r = ir(), t = Qr(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, i = /^0b[01]+$/i, s = /^0o[0-7]+$/i, o = parseInt;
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
  return uo = u, uo;
}
var lo, yh;
function Rg() {
  if (yh) return lo;
  yh = 1;
  var e = db(), r = 1 / 0, t = 17976931348623157e292;
  function n(a) {
    if (!a)
      return a === 0 ? a : 0;
    if (a = e(a), a === r || a === -r) {
      var i = a < 0 ? -1 : 1;
      return i * t;
    }
    return a === a ? a : 0;
  }
  return lo = n, lo;
}
var co, mh;
function fb() {
  if (mh) return co;
  mh = 1;
  var e = Rg();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return co = r, co;
}
var fo, bh;
function hb() {
  if (bh) return fo;
  bh = 1;
  var e = _g(), r = Ir(), t = fb(), n = Math.max;
  function a(i, s, o) {
    var u = i == null ? 0 : i.length;
    if (!u)
      return -1;
    var c = o == null ? 0 : t(o);
    return c < 0 && (c = n(u + c, 0)), e(i, r(s, 3), c);
  }
  return fo = a, fo;
}
var ho, _h;
function pb() {
  if (_h) return ho;
  _h = 1;
  var e = ub(), r = hb(), t = e(r);
  return ho = t, ho;
}
var po, wh;
function Tg() {
  if (wh) return po;
  wh = 1;
  var e = Ru();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return po = r, po;
}
var go, Ih;
function gb() {
  if (Ih) return go;
  Ih = 1;
  var e = qu(), r = Zp(), t = $r();
  function n(a, i) {
    return a == null ? a : e(a, r(i), t);
  }
  return go = n, go;
}
var vo, Ch;
function vb() {
  if (Ch) return vo;
  Ch = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return vo = e, vo;
}
var yo, qh;
function yb() {
  if (qh) return yo;
  qh = 1;
  var e = Mt(), r = Eu(), t = Ir();
  function n(a, i) {
    var s = {};
    return i = t(i, 3), r(a, function(o, u, c) {
      e(s, u, i(o, u, c));
    }), s;
  }
  return yo = n, yo;
}
var mo, Eh;
function ku() {
  if (Eh) return mo;
  Eh = 1;
  var e = Qr();
  function r(t, n, a) {
    for (var i = -1, s = t.length; ++i < s; ) {
      var o = t[i], u = n(o);
      if (u != null && (c === void 0 ? u === u && !e(u) : a(u, c)))
        var c = u, l = o;
    }
    return l;
  }
  return mo = r, mo;
}
var bo, Sh;
function mb() {
  if (Sh) return bo;
  Sh = 1;
  function e(r, t) {
    return r > t;
  }
  return bo = e, bo;
}
var _o, xh;
function bb() {
  if (xh) return _o;
  xh = 1;
  var e = ku(), r = mb(), t = Lr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return _o = n, _o;
}
var wo, Rh;
function kg() {
  if (Rh) return wo;
  Rh = 1;
  var e = Mt(), r = Kr();
  function t(n, a, i) {
    (i !== void 0 && !r(n[a], i) || i === void 0 && !(a in n)) && e(n, a, i);
  }
  return wo = t, wo;
}
var Io, Th;
function _b() {
  if (Th) return Io;
  Th = 1;
  var e = Dr(), r = zt(), t = gr(), n = "[object Object]", a = Function.prototype, i = Object.prototype, s = a.toString, o = i.hasOwnProperty, u = s.call(Object);
  function c(l) {
    if (!t(l) || e(l) != n)
      return !1;
    var d = r(l);
    if (d === null)
      return !0;
    var p = o.call(d, "constructor") && d.constructor;
    return typeof p == "function" && p instanceof p && s.call(p) == u;
  }
  return Io = c, Io;
}
var Co, kh;
function Pg() {
  if (kh) return Co;
  kh = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return Co = e, Co;
}
var qo, Ph;
function wb() {
  if (Ph) return qo;
  Ph = 1;
  var e = dt(), r = $r();
  function t(n) {
    return e(n, r(n));
  }
  return qo = t, qo;
}
var Eo, Ah;
function Ib() {
  if (Ah) return Eo;
  Ah = 1;
  var e = kg(), r = Fp(), t = Qp(), n = zp(), a = Jp(), i = ft(), s = Me(), o = wg(), u = Hr(), c = ct(), l = ir(), d = _b(), p = ht(), g = Pg(), y = wb();
  function v(m, S, O, I, $, B, b) {
    var R = g(m, O), N = g(S, O), Y = b.get(N);
    if (Y) {
      e(m, O, Y);
      return;
    }
    var U = B ? B(R, N, O + "", m, S, b) : void 0, F = U === void 0;
    if (F) {
      var ee = s(N), re = !ee && u(N), ie = !ee && !re && p(N);
      U = N, ee || re || ie ? s(R) ? U = R : o(R) ? U = n(R) : re ? (F = !1, U = r(N, !0)) : ie ? (F = !1, U = t(N, !0)) : U = [] : d(N) || i(N) ? (U = R, i(R) ? U = y(R) : (!l(R) || c(R)) && (U = a(N))) : F = !1;
    }
    F && (b.set(N, U), $(U, N, I, B, b), b.delete(N)), e(m, O, U);
  }
  return Eo = v, Eo;
}
var So, Oh;
function Cb() {
  if (Oh) return So;
  Oh = 1;
  var e = Dt(), r = kg(), t = qu(), n = Ib(), a = ir(), i = $r(), s = Pg();
  function o(u, c, l, d, p) {
    u !== c && t(c, function(g, y) {
      if (p || (p = new e()), a(g))
        n(u, c, y, l, o, d, p);
      else {
        var v = d ? d(s(u, y), g, y + "", u, c, p) : void 0;
        v === void 0 && (v = g), r(u, y, v);
      }
    }, i);
  }
  return So = o, So;
}
var xo, Nh;
function qb() {
  if (Nh) return xo;
  Nh = 1;
  var e = Vt(), r = Ht();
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
  return xo = t, xo;
}
var Ro, Dh;
function Eb() {
  if (Dh) return Ro;
  Dh = 1;
  var e = Cb(), r = qb(), t = r(function(n, a, i) {
    e(n, a, i);
  });
  return Ro = t, Ro;
}
var To, Mh;
function Ag() {
  if (Mh) return To;
  Mh = 1;
  function e(r, t) {
    return r < t;
  }
  return To = e, To;
}
var ko, $h;
function Sb() {
  if ($h) return ko;
  $h = 1;
  var e = ku(), r = Ag(), t = Lr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return ko = n, ko;
}
var Po, Lh;
function xb() {
  if (Lh) return Po;
  Lh = 1;
  var e = ku(), r = Ir(), t = Ag();
  function n(a, i) {
    return a && a.length ? e(a, r(i, 2), t) : void 0;
  }
  return Po = n, Po;
}
var Ao, jh;
function Rb() {
  if (jh) return Ao;
  jh = 1;
  var e = lr(), r = function() {
    return e.Date.now();
  };
  return Ao = r, Ao;
}
var Oo, Fh;
function Tb() {
  if (Fh) return Oo;
  Fh = 1;
  var e = $t(), r = Ut(), t = Lt(), n = ir(), a = pt();
  function i(s, o, u, c) {
    if (!n(s))
      return s;
    o = r(o, s);
    for (var l = -1, d = o.length, p = d - 1, g = s; g != null && ++l < d; ) {
      var y = a(o[l]), v = u;
      if (y === "__proto__" || y === "constructor" || y === "prototype")
        return s;
      if (l != p) {
        var m = g[y];
        v = c ? c(m, y, g) : void 0, v === void 0 && (v = n(m) ? m : t(o[l + 1]) ? [] : {});
      }
      e(g, y, v), g = g[y];
    }
    return s;
  }
  return Oo = i, Oo;
}
var No, zh;
function kb() {
  if (zh) return No;
  zh = 1;
  var e = Kt(), r = Tb(), t = Ut();
  function n(a, i, s) {
    for (var o = -1, u = i.length, c = {}; ++o < u; ) {
      var l = i[o], d = e(a, l);
      s(d, l) && r(c, t(l, a), d);
    }
    return c;
  }
  return No = n, No;
}
var Do, Bh;
function Pb() {
  if (Bh) return Do;
  Bh = 1;
  var e = kb(), r = cg();
  function t(n, a) {
    return e(n, a, function(i, s) {
      return r(n, s);
    });
  }
  return Do = t, Do;
}
var Mo, Gh;
function Ab() {
  if (Gh) return Mo;
  Gh = 1;
  var e = Tg(), r = mg(), t = bg();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return Mo = n, Mo;
}
var $o, Uh;
function Ob() {
  if (Uh) return $o;
  Uh = 1;
  var e = Pb(), r = Ab(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return $o = t, $o;
}
var Lo, Kh;
function Nb() {
  if (Kh) return Lo;
  Kh = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, i, s) {
    for (var o = -1, u = r(e((a - n) / (i || 1)), 0), c = Array(u); u--; )
      c[s ? u : ++o] = n, n += i;
    return c;
  }
  return Lo = t, Lo;
}
var jo, Vh;
function Db() {
  if (Vh) return jo;
  Vh = 1;
  var e = Nb(), r = Ht(), t = Rg();
  function n(a) {
    return function(i, s, o) {
      return o && typeof o != "number" && r(i, s, o) && (s = o = void 0), i = t(i), s === void 0 ? (s = i, i = 0) : s = t(s), o = o === void 0 ? i < s ? 1 : -1 : t(o), e(i, s, o, a);
    };
  }
  return jo = n, jo;
}
var Fo, Hh;
function Mb() {
  if (Hh) return Fo;
  Hh = 1;
  var e = Db(), r = e();
  return Fo = r, Fo;
}
var zo, Wh;
function $b() {
  if (Wh) return zo;
  Wh = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return zo = e, zo;
}
var Bo, Qh;
function Lb() {
  if (Qh) return Bo;
  Qh = 1;
  var e = Qr();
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
  return Bo = r, Bo;
}
var Go, Yh;
function jb() {
  if (Yh) return Go;
  Yh = 1;
  var e = Lb();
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
  return Go = r, Go;
}
var Uo, Jh;
function Fb() {
  if (Jh) return Uo;
  Jh = 1;
  var e = Gt(), r = Kt(), t = Ir(), n = gg(), a = $b(), i = jt(), s = jb(), o = Lr(), u = Me();
  function c(l, d, p) {
    d.length ? d = e(d, function(v) {
      return u(v) ? function(m) {
        return r(m, v.length === 1 ? v[0] : v);
      } : v;
    }) : d = [o];
    var g = -1;
    d = e(d, i(t));
    var y = n(l, function(v, m, S) {
      var O = e(d, function(I) {
        return I(v);
      });
      return { criteria: O, index: ++g, value: v };
    });
    return a(y, function(v, m) {
      return s(v, m, p);
    });
  }
  return Uo = c, Uo;
}
var Ko, Xh;
function zb() {
  if (Xh) return Ko;
  Xh = 1;
  var e = Ru(), r = Fb(), t = Vt(), n = Ht(), a = t(function(i, s) {
    if (i == null)
      return [];
    var o = s.length;
    return o > 1 && n(i, s[0], s[1]) ? s = [] : o > 2 && n(s[0], s[1], s[2]) && (s = [s[0]]), r(i, e(s, 1), []);
  });
  return Ko = a, Ko;
}
var Vo, Zh;
function Bb() {
  if (Zh) return Vo;
  Zh = 1;
  var e = ug(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return Vo = t, Vo;
}
var Ho, ep;
function Gb() {
  if (ep) return Ho;
  ep = 1;
  function e(r, t, n) {
    for (var a = -1, i = r.length, s = t.length, o = {}; ++a < i; ) {
      var u = a < s ? t[a] : void 0;
      n(o, r[a], u);
    }
    return o;
  }
  return Ho = e, Ho;
}
var Wo, rp;
function Ub() {
  if (rp) return Wo;
  rp = 1;
  var e = $t(), r = Gb();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return Wo = t, Wo;
}
var Rt;
if (typeof hu == "function")
  try {
    Rt = {
      cloneDeep: sb(),
      constant: Cu(),
      defaults: ob(),
      each: rg(),
      filter: fg(),
      find: pb(),
      flatten: Tg(),
      forEach: eg(),
      forIn: gb(),
      has: hg(),
      isUndefined: pg(),
      last: vb(),
      map: vg(),
      mapValues: yb(),
      max: bb(),
      merge: Eb(),
      min: Sb(),
      minBy: xb(),
      now: Rb(),
      pick: Ob(),
      range: Mb(),
      reduce: yg(),
      sortBy: zb(),
      uniqueId: Bb(),
      values: Ig(),
      zipObject: Ub()
    };
  } catch {
  }
Rt || (Rt = window._);
var Ae = Rt, Kb = Wt;
function Wt() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
Wt.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return Og(r), r;
};
Wt.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && Og(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Wt.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, Vb)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function Og(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function Vb(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var yr = Ae, Hb = cr.Graph, Wb = Kb, Qb = Jb, Yb = yr.constant(1);
function Jb(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = Zb(e, r || Yb), n = Xb(t.graph, t.buckets, t.zeroIdx);
  return yr.flatten(yr.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function Xb(e, r, t) {
  for (var n = [], a = r[r.length - 1], i = r[0], s; e.nodeCount(); ) {
    for (; s = i.dequeue(); )
      Qo(e, r, t, s);
    for (; s = a.dequeue(); )
      Qo(e, r, t, s);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (s = r[o].dequeue(), s) {
          n = n.concat(Qo(e, r, t, s, !0));
          break;
        }
    }
  }
  return n;
}
function Qo(e, r, t, n, a) {
  var i = a ? [] : void 0;
  return yr.forEach(e.inEdges(n.v), function(s) {
    var o = e.edge(s), u = e.node(s.v);
    a && i.push({ v: s.v, w: s.w }), u.out -= o, lu(r, t, u);
  }), yr.forEach(e.outEdges(n.v), function(s) {
    var o = e.edge(s), u = s.w, c = e.node(u);
    c.in -= o, lu(r, t, c);
  }), e.removeNode(n.v), i;
}
function Zb(e, r) {
  var t = new Hb(), n = 0, a = 0;
  yr.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), yr.forEach(e.edges(), function(o) {
    var u = t.edge(o.v, o.w) || 0, c = r(o), l = u + c;
    t.setEdge(o.v, o.w, l), a = Math.max(a, t.node(o.v).out += c), n = Math.max(n, t.node(o.w).in += c);
  });
  var i = yr.range(a + n + 3).map(function() {
    return new Wb();
  }), s = n + 1;
  return yr.forEach(t.nodes(), function(o) {
    lu(i, s, t.node(o));
  }), { graph: t, buckets: i, zeroIdx: s };
}
function lu(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var Nr = Ae, e_ = Qb, r_ = {
  run: t_,
  undo: a_
};
function t_(e) {
  var r = e.graph().acyclicer === "greedy" ? e_(e, t(e)) : n_(e);
  Nr.forEach(r, function(n) {
    var a = e.edge(n);
    e.removeEdge(n), a.forwardName = n.name, a.reversed = !0, e.setEdge(n.w, n.v, a, Nr.uniqueId("rev"));
  });
  function t(n) {
    return function(a) {
      return n.edge(a).weight;
    };
  }
}
function n_(e) {
  var r = [], t = {}, n = {};
  function a(i) {
    Nr.has(n, i) || (n[i] = !0, t[i] = !0, Nr.forEach(e.outEdges(i), function(s) {
      Nr.has(t, s.w) ? r.push(s) : a(s.w);
    }), delete t[i]);
  }
  return Nr.forEach(e.nodes(), a), r;
}
function a_(e) {
  Nr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var _e = Ae, Ng = cr.Graph, Xe = {
  addDummyNode: Dg,
  simplify: i_,
  asNonCompoundGraph: s_,
  successorWeights: o_,
  predecessorWeights: u_,
  intersectRect: l_,
  buildLayerMatrix: c_,
  normalizeRanks: d_,
  removeEmptyRanks: f_,
  addBorderNode: h_,
  maxRank: Mg,
  partition: p_,
  time: g_,
  notime: v_
};
function Dg(e, r, t, n) {
  var a;
  do
    a = _e.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function i_(e) {
  var r = new Ng().setGraph(e.graph());
  return _e.forEach(e.nodes(), function(t) {
    r.setNode(t, e.node(t));
  }), _e.forEach(e.edges(), function(t) {
    var n = r.edge(t.v, t.w) || { weight: 0, minlen: 1 }, a = e.edge(t);
    r.setEdge(t.v, t.w, {
      weight: n.weight + a.weight,
      minlen: Math.max(n.minlen, a.minlen)
    });
  }), r;
}
function s_(e) {
  var r = new Ng({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return _e.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), _e.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function o_(e) {
  var r = _e.map(e.nodes(), function(t) {
    var n = {};
    return _e.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return _e.zipObject(e.nodes(), r);
}
function u_(e) {
  var r = _e.map(e.nodes(), function(t) {
    var n = {};
    return _e.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return _e.zipObject(e.nodes(), r);
}
function l_(e, r) {
  var t = e.x, n = e.y, a = r.x - t, i = r.y - n, s = e.width / 2, o = e.height / 2;
  if (!a && !i)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var u, c;
  return Math.abs(i) * s > Math.abs(a) * o ? (i < 0 && (o = -o), u = o * a / i, c = o) : (a < 0 && (s = -s), u = s, c = s * i / a), { x: t + u, y: n + c };
}
function c_(e) {
  var r = _e.map(_e.range(Mg(e) + 1), function() {
    return [];
  });
  return _e.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    _e.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function d_(e) {
  var r = _e.min(_e.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  _e.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    _e.has(n, "rank") && (n.rank -= r);
  });
}
function f_(e) {
  var r = _e.min(_e.map(e.nodes(), function(i) {
    return e.node(i).rank;
  })), t = [];
  _e.forEach(e.nodes(), function(i) {
    var s = e.node(i).rank - r;
    t[s] || (t[s] = []), t[s].push(i);
  });
  var n = 0, a = e.graph().nodeRankFactor;
  _e.forEach(t, function(i, s) {
    _e.isUndefined(i) && s % a !== 0 ? --n : n && _e.forEach(i, function(o) {
      e.node(o).rank += n;
    });
  });
}
function h_(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), Dg(e, "border", a, r);
}
function Mg(e) {
  return _e.max(_e.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!_e.isUndefined(t))
      return t;
  }));
}
function p_(e, r) {
  var t = { lhs: [], rhs: [] };
  return _e.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function g_(e, r) {
  var t = _e.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (_e.now() - t) + "ms");
  }
}
function v_(e, r) {
  return r();
}
var $g = Ae, y_ = Xe, m_ = {
  run: b_,
  undo: w_
};
function b_(e) {
  e.graph().dummyChains = [], $g.forEach(e.edges(), function(r) {
    __(e, r);
  });
}
function __(e, r) {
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
      }, c = y_.addDummyNode(e, "edge", l, "_d"), n === u && (l.width = o.width, l.height = o.height, l.dummy = "edge-label", l.labelpos = o.labelpos), e.setEdge(t, c, { weight: o.weight }, s), d === 0 && e.graph().dummyChains.push(c), t = c;
    e.setEdge(t, a, { weight: o.weight }, s);
  }
}
function w_(e) {
  $g.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var wt = Ae, Qt = {
  longestPath: I_,
  slack: C_
};
function I_(e) {
  var r = {};
  function t(n) {
    var a = e.node(n);
    if (wt.has(r, n))
      return a.rank;
    r[n] = !0;
    var i = wt.min(wt.map(e.outEdges(n), function(s) {
      return t(s.w) - e.edge(s).minlen;
    }));
    return (i === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    i === void 0 || // return value of _.map([]) for Lodash 4
    i === null) && (i = 0), a.rank = i;
  }
  wt.forEach(e.sources(), t);
}
function C_(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var Tt = Ae, q_ = cr.Graph, kt = Qt.slack, Lg = E_;
function E_(e) {
  var r = new q_({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, i; S_(r, e) < n; )
    a = x_(r, e), i = r.hasNode(a.v) ? kt(e, a) : -kt(e, a), R_(r, e, i);
  return r;
}
function S_(e, r) {
  function t(n) {
    Tt.forEach(r.nodeEdges(n), function(a) {
      var i = a.v, s = n === i ? a.w : i;
      !e.hasNode(s) && !kt(r, a) && (e.setNode(s, {}), e.setEdge(n, s, {}), t(s));
    });
  }
  return Tt.forEach(e.nodes(), t), e.nodeCount();
}
function x_(e, r) {
  return Tt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return kt(r, t);
  });
}
function R_(e, r, t) {
  Tt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var _r = Ae, T_ = Lg, k_ = Qt.slack, P_ = Qt.longestPath, A_ = cr.alg.preorder, O_ = cr.alg.postorder, N_ = Xe.simplify, D_ = jr;
jr.initLowLimValues = Au;
jr.initCutValues = Pu;
jr.calcCutValue = jg;
jr.leaveEdge = zg;
jr.enterEdge = Bg;
jr.exchangeEdges = Gg;
function jr(e) {
  e = N_(e), P_(e);
  var r = T_(e);
  Au(r), Pu(r, e);
  for (var t, n; t = zg(r); )
    n = Bg(r, e, t), Gg(r, e, t, n);
}
function Pu(e, r) {
  var t = O_(e, e.nodes());
  t = t.slice(0, t.length - 1), _r.forEach(t, function(n) {
    M_(e, r, n);
  });
}
function M_(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = jg(e, r, t);
}
function jg(e, r, t) {
  var n = e.node(t), a = n.parent, i = !0, s = r.edge(t, a), o = 0;
  return s || (i = !1, s = r.edge(a, t)), o = s.weight, _r.forEach(r.nodeEdges(t), function(u) {
    var c = u.v === t, l = c ? u.w : u.v;
    if (l !== a) {
      var d = c === i, p = r.edge(u).weight;
      if (o += d ? p : -p, L_(e, t, l)) {
        var g = e.edge(t, l).cutvalue;
        o += d ? -g : g;
      }
    }
  }), o;
}
function Au(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), Fg(e, {}, 1, r);
}
function Fg(e, r, t, n, a) {
  var i = t, s = e.node(n);
  return r[n] = !0, _r.forEach(e.neighbors(n), function(o) {
    _r.has(r, o) || (t = Fg(e, r, t, o, n));
  }), s.low = i, s.lim = t++, a ? s.parent = a : delete s.parent, t;
}
function zg(e) {
  return _r.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function Bg(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var i = e.node(n), s = e.node(a), o = i, u = !1;
  i.lim > s.lim && (o = s, u = !0);
  var c = _r.filter(r.edges(), function(l) {
    return u === tp(e, e.node(l.v), o) && u !== tp(e, e.node(l.w), o);
  });
  return _r.minBy(c, function(l) {
    return k_(r, l);
  });
}
function Gg(e, r, t, n) {
  var a = t.v, i = t.w;
  e.removeEdge(a, i), e.setEdge(n.v, n.w, {}), Au(e), Pu(e, r), $_(e, r);
}
function $_(e, r) {
  var t = _r.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = A_(e, t);
  n = n.slice(1), _r.forEach(n, function(a) {
    var i = e.node(a).parent, s = r.edge(a, i), o = !1;
    s || (s = r.edge(i, a), o = !0), r.node(a).rank = r.node(i).rank + (o ? s.minlen : -s.minlen);
  });
}
function L_(e, r, t) {
  return e.hasEdge(r, t);
}
function tp(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var j_ = Qt, Ug = j_.longestPath, F_ = Lg, z_ = D_, B_ = G_;
function G_(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      np(e);
      break;
    case "tight-tree":
      K_(e);
      break;
    case "longest-path":
      U_(e);
      break;
    default:
      np(e);
  }
}
var U_ = Ug;
function K_(e) {
  Ug(e), F_(e);
}
function np(e) {
  z_(e);
}
var cu = Ae, V_ = H_;
function H_(e) {
  var r = Q_(e);
  cu.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, i = W_(e, r, a.v, a.w), s = i.path, o = i.lca, u = 0, c = s[u], l = !0; t !== a.w; ) {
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
function W_(e, r, t, n) {
  var a = [], i = [], s = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), u, c;
  u = t;
  do
    u = e.parent(u), a.push(u);
  while (u && (r[u].low > s || o > r[u].lim));
  for (c = u, u = n; (u = e.parent(u)) !== c; )
    i.push(u);
  return { path: a.concat(i.reverse()), lca: c };
}
function Q_(e) {
  var r = {}, t = 0;
  function n(a) {
    var i = t;
    cu.forEach(e.children(a), n), r[a] = { low: i, lim: t++ };
  }
  return cu.forEach(e.children(), n), r;
}
var mr = Ae, du = Xe, Y_ = {
  run: J_,
  cleanup: ew
};
function J_(e) {
  var r = du.addDummyNode(e, "root", {}, "_root"), t = X_(e), n = mr.max(mr.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, mr.forEach(e.edges(), function(s) {
    e.edge(s).minlen *= a;
  });
  var i = Z_(e) + 1;
  mr.forEach(e.children(), function(s) {
    Kg(e, r, a, i, n, t, s);
  }), e.graph().nodeRankFactor = a;
}
function Kg(e, r, t, n, a, i, s) {
  var o = e.children(s);
  if (!o.length) {
    s !== r && e.setEdge(r, s, { weight: 0, minlen: t });
    return;
  }
  var u = du.addBorderNode(e, "_bt"), c = du.addBorderNode(e, "_bb"), l = e.node(s);
  e.setParent(u, s), l.borderTop = u, e.setParent(c, s), l.borderBottom = c, mr.forEach(o, function(d) {
    Kg(e, r, t, n, a, i, d);
    var p = e.node(d), g = p.borderTop ? p.borderTop : d, y = p.borderBottom ? p.borderBottom : d, v = p.borderTop ? n : 2 * n, m = g !== y ? 1 : a - i[s] + 1;
    e.setEdge(u, g, {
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
function X_(e) {
  var r = {};
  function t(n, a) {
    var i = e.children(n);
    i && i.length && mr.forEach(i, function(s) {
      t(s, a + 1);
    }), r[n] = a;
  }
  return mr.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function Z_(e) {
  return mr.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function ew(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, mr.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var Yo = Ae, rw = Xe, tw = nw;
function nw(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && Yo.forEach(n, r), Yo.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var i = a.minRank, s = a.maxRank + 1; i < s; ++i)
        ap(e, "borderLeft", "_bl", t, a, i), ap(e, "borderRight", "_br", t, a, i);
    }
  }
  Yo.forEach(e.children(), r);
}
function ap(e, r, t, n, a, i) {
  var s = { width: 0, height: 0, rank: i, borderType: r }, o = a[r][i - 1], u = rw.addDummyNode(e, "border", s, t);
  a[r][i] = u, e.setParent(u, n), o && e.setEdge(o, u, { weight: 1 });
}
var pr = Ae, aw = {
  adjust: iw,
  undo: sw
};
function iw(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && Vg(e);
}
function sw(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && ow(e), (r === "lr" || r === "rl") && (uw(e), Vg(e));
}
function Vg(e) {
  pr.forEach(e.nodes(), function(r) {
    ip(e.node(r));
  }), pr.forEach(e.edges(), function(r) {
    ip(e.edge(r));
  });
}
function ip(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function ow(e) {
  pr.forEach(e.nodes(), function(r) {
    Jo(e.node(r));
  }), pr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    pr.forEach(t.points, Jo), pr.has(t, "y") && Jo(t);
  });
}
function Jo(e) {
  e.y = -e.y;
}
function uw(e) {
  pr.forEach(e.nodes(), function(r) {
    Xo(e.node(r));
  }), pr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    pr.forEach(t.points, Xo), pr.has(t, "x") && Xo(t);
  });
}
function Xo(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var vr = Ae, lw = cw;
function cw(e) {
  var r = {}, t = vr.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = vr.max(vr.map(t, function(o) {
    return e.node(o).rank;
  })), a = vr.map(vr.range(n + 1), function() {
    return [];
  });
  function i(o) {
    if (!vr.has(r, o)) {
      r[o] = !0;
      var u = e.node(o);
      a[u.rank].push(o), vr.forEach(e.successors(o), i);
    }
  }
  var s = vr.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return vr.forEach(s, i), a;
}
var Er = Ae, dw = fw;
function fw(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += hw(e, r[n - 1], r[n]);
  return t;
}
function hw(e, r, t) {
  for (var n = Er.zipObject(
    t,
    Er.map(t, function(c, l) {
      return l;
    })
  ), a = Er.flatten(Er.map(r, function(c) {
    return Er.sortBy(Er.map(e.outEdges(c), function(l) {
      return { pos: n[l.w], weight: e.edge(l).weight };
    }), "pos");
  }), !0), i = 1; i < t.length; ) i <<= 1;
  var s = 2 * i - 1;
  i -= 1;
  var o = Er.map(new Array(s), function() {
    return 0;
  }), u = 0;
  return Er.forEach(a.forEach(function(c) {
    var l = c.pos + i;
    o[l] += c.weight;
    for (var d = 0; l > 0; )
      l % 2 && (d += o[l + 1]), l = l - 1 >> 1, o[l] += c.weight;
    u += c.weight * d;
  })), u;
}
var sp = Ae, pw = gw;
function gw(e, r) {
  return sp.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = sp.reduce(n, function(i, s) {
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
var er = Ae, vw = yw;
function yw(e, r) {
  var t = {};
  er.forEach(e, function(a, i) {
    var s = t[a.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [a.v],
      i
    };
    er.isUndefined(a.barycenter) || (s.barycenter = a.barycenter, s.weight = a.weight);
  }), er.forEach(r.edges(), function(a) {
    var i = t[a.v], s = t[a.w];
    !er.isUndefined(i) && !er.isUndefined(s) && (s.indegree++, i.out.push(t[a.w]));
  });
  var n = er.filter(t, function(a) {
    return !a.indegree;
  });
  return mw(n);
}
function mw(e) {
  var r = [];
  function t(i) {
    return function(s) {
      s.merged || (er.isUndefined(s.barycenter) || er.isUndefined(i.barycenter) || s.barycenter >= i.barycenter) && bw(i, s);
    };
  }
  function n(i) {
    return function(s) {
      s.in.push(i), --s.indegree === 0 && e.push(s);
    };
  }
  for (; e.length; ) {
    var a = e.pop();
    r.push(a), er.forEach(a.in.reverse(), t(a)), er.forEach(a.out, n(a));
  }
  return er.map(
    er.filter(r, function(i) {
      return !i.merged;
    }),
    function(i) {
      return er.pick(i, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function bw(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var at = Ae, _w = Xe, ww = Iw;
function Iw(e, r) {
  var t = _w.partition(e, function(l) {
    return at.has(l, "barycenter");
  }), n = t.lhs, a = at.sortBy(t.rhs, function(l) {
    return -l.i;
  }), i = [], s = 0, o = 0, u = 0;
  n.sort(Cw(!!r)), u = op(i, a, u), at.forEach(n, function(l) {
    u += l.vs.length, i.push(l.vs), s += l.barycenter * l.weight, o += l.weight, u = op(i, a, u);
  });
  var c = { vs: at.flatten(i, !0) };
  return o && (c.barycenter = s / o, c.weight = o), c;
}
function op(e, r, t) {
  for (var n; r.length && (n = at.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function Cw(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var xr = Ae, qw = pw, Ew = vw, Sw = ww, xw = Hg;
function Hg(e, r, t, n) {
  var a = e.children(r), i = e.node(r), s = i ? i.borderLeft : void 0, o = i ? i.borderRight : void 0, u = {};
  s && (a = xr.filter(a, function(y) {
    return y !== s && y !== o;
  }));
  var c = qw(e, a);
  xr.forEach(c, function(y) {
    if (e.children(y.v).length) {
      var v = Hg(e, y.v, t, n);
      u[y.v] = v, xr.has(v, "barycenter") && Tw(y, v);
    }
  });
  var l = Ew(c, t);
  Rw(l, u);
  var d = Sw(l, n);
  if (s && (d.vs = xr.flatten([s, d.vs, o], !0), e.predecessors(s).length)) {
    var p = e.node(e.predecessors(s)[0]), g = e.node(e.predecessors(o)[0]);
    xr.has(d, "barycenter") || (d.barycenter = 0, d.weight = 0), d.barycenter = (d.barycenter * d.weight + p.order + g.order) / (d.weight + 2), d.weight += 2;
  }
  return d;
}
function Rw(e, r) {
  xr.forEach(e, function(t) {
    t.vs = xr.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function Tw(e, r) {
  xr.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var it = Ae, kw = cr.Graph, Pw = Aw;
function Aw(e, r, t) {
  var n = Ow(e), a = new kw({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(i) {
    return e.node(i);
  });
  return it.forEach(e.nodes(), function(i) {
    var s = e.node(i), o = e.parent(i);
    (s.rank === r || s.minRank <= r && r <= s.maxRank) && (a.setNode(i), a.setParent(i, o || n), it.forEach(e[t](i), function(u) {
      var c = u.v === i ? u.w : u.v, l = a.edge(c, i), d = it.isUndefined(l) ? 0 : l.weight;
      a.setEdge(c, i, { weight: e.edge(u).weight + d });
    }), it.has(s, "minRank") && a.setNode(i, {
      borderLeft: s.borderLeft[r],
      borderRight: s.borderRight[r]
    }));
  }), a;
}
function Ow(e) {
  for (var r; e.hasNode(r = it.uniqueId("_root")); ) ;
  return r;
}
var Nw = Ae, Dw = Mw;
function Mw(e, r, t) {
  var n = {}, a;
  Nw.forEach(t, function(i) {
    for (var s = e.parent(i), o, u; s; ) {
      if (o = e.parent(s), o ? (u = n[o], n[o] = s) : (u = a, a = s), u && u !== s) {
        r.setEdge(u, s);
        return;
      }
      s = o;
    }
  });
}
var Tr = Ae, $w = lw, Lw = dw, jw = xw, Fw = Pw, zw = Dw, Bw = cr.Graph, up = Xe, Gw = Uw;
function Uw(e) {
  var r = up.maxRank(e), t = lp(e, Tr.range(1, r + 1), "inEdges"), n = lp(e, Tr.range(r - 1, -1, -1), "outEdges"), a = $w(e);
  cp(e, a);
  for (var i = Number.POSITIVE_INFINITY, s, o = 0, u = 0; u < 4; ++o, ++u) {
    Kw(o % 2 ? t : n, o % 4 >= 2), a = up.buildLayerMatrix(e);
    var c = Lw(e, a);
    c < i && (u = 0, s = Tr.cloneDeep(a), i = c);
  }
  cp(e, s);
}
function lp(e, r, t) {
  return Tr.map(r, function(n) {
    return Fw(e, n, t);
  });
}
function Kw(e, r) {
  var t = new Bw();
  Tr.forEach(e, function(n) {
    var a = n.graph().root, i = jw(n, a, t, r);
    Tr.forEach(i.vs, function(s, o) {
      n.node(s).order = o;
    }), zw(n, t, i.vs);
  });
}
function cp(e, r) {
  Tr.forEach(r, function(t) {
    Tr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var ne = Ae, Vw = cr.Graph, Hw = Xe, Ww = {
  positionX: i1
};
function Qw(e, r) {
  var t = {};
  function n(a, i) {
    var s = 0, o = 0, u = a.length, c = ne.last(i);
    return ne.forEach(i, function(l, d) {
      var p = Jw(e, l), g = p ? e.node(p).order : u;
      (p || l === c) && (ne.forEach(i.slice(o, d + 1), function(y) {
        ne.forEach(e.predecessors(y), function(v) {
          var m = e.node(v), S = m.order;
          (S < s || g < S) && !(m.dummy && e.node(y).dummy) && Wg(t, v, y);
        });
      }), o = d + 1, s = g);
    }), i;
  }
  return ne.reduce(r, n), t;
}
function Yw(e, r) {
  var t = {};
  function n(i, s, o, u, c) {
    var l;
    ne.forEach(ne.range(s, o), function(d) {
      l = i[d], e.node(l).dummy && ne.forEach(e.predecessors(l), function(p) {
        var g = e.node(p);
        g.dummy && (g.order < u || g.order > c) && Wg(t, p, l);
      });
    });
  }
  function a(i, s) {
    var o = -1, u, c = 0;
    return ne.forEach(s, function(l, d) {
      if (e.node(l).dummy === "border") {
        var p = e.predecessors(l);
        p.length && (u = e.node(p[0]).order, n(s, c, d, o, u), c = d, o = u);
      }
      n(s, c, s.length, u, i.length);
    }), s;
  }
  return ne.reduce(r, a), t;
}
function Jw(e, r) {
  if (e.node(r).dummy)
    return ne.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function Wg(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var a = e[r];
  a || (e[r] = a = {}), a[t] = !0;
}
function Xw(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return ne.has(e[r], t);
}
function Zw(e, r, t, n) {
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
        l = ne.sortBy(l, function(v) {
          return s[v];
        });
        for (var d = (l.length - 1) / 2, p = Math.floor(d), g = Math.ceil(d); p <= g; ++p) {
          var y = l[p];
          i[c] === c && u < s[y] && !Xw(t, c, y) && (i[y] = c, i[c] = a[c] = a[y], u = s[y]);
        }
      }
    });
  }), { root: a, align: i };
}
function e1(e, r, t, n, a) {
  var i = {}, s = r1(e, r, t, a), o = a ? "borderLeft" : "borderRight";
  function u(d, p) {
    for (var g = s.nodes(), y = g.pop(), v = {}; y; )
      v[y] ? d(y) : (v[y] = !0, g.push(y), g = g.concat(p(y))), y = g.pop();
  }
  function c(d) {
    i[d] = s.inEdges(d).reduce(function(p, g) {
      return Math.max(p, i[g.v] + s.edge(g));
    }, 0);
  }
  function l(d) {
    var p = s.outEdges(d).reduce(function(y, v) {
      return Math.min(y, i[v.w] - s.edge(v));
    }, Number.POSITIVE_INFINITY), g = e.node(d);
    p !== Number.POSITIVE_INFINITY && g.borderType !== o && (i[d] = Math.max(i[d], p));
  }
  return u(c, s.predecessors.bind(s)), u(l, s.successors.bind(s)), ne.forEach(n, function(d) {
    i[d] = i[t[d]];
  }), i;
}
function r1(e, r, t, n) {
  var a = new Vw(), i = e.graph(), s = s1(i.nodesep, i.edgesep, n);
  return ne.forEach(r, function(o) {
    var u;
    ne.forEach(o, function(c) {
      var l = t[c];
      if (a.setNode(l), u) {
        var d = t[u], p = a.edge(d, l);
        a.setEdge(d, l, Math.max(s(e, c, u), p || 0));
      }
      u = c;
    });
  }), a;
}
function t1(e, r) {
  return ne.minBy(ne.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return ne.forIn(t, function(i, s) {
      var o = o1(e, s) / 2;
      n = Math.max(i + o, n), a = Math.min(i - o, a);
    }), n - a;
  });
}
function n1(e, r) {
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
function a1(e, r) {
  return ne.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = ne.sortBy(ne.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function i1(e) {
  var r = Hw.buildLayerMatrix(e), t = ne.merge(
    Qw(e, r),
    Yw(e, r)
  ), n = {}, a;
  ne.forEach(["u", "d"], function(s) {
    a = s === "u" ? r : ne.values(r).reverse(), ne.forEach(["l", "r"], function(o) {
      o === "r" && (a = ne.map(a, function(d) {
        return ne.values(d).reverse();
      }));
      var u = (s === "u" ? e.predecessors : e.successors).bind(e), c = Zw(e, a, t, u), l = e1(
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
  var i = t1(e, n);
  return n1(n, i), a1(n, e.graph().align);
}
function s1(e, r, t) {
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
function o1(e, r) {
  return e.node(r).width;
}
var st = Ae, Qg = Xe, u1 = Ww.positionX, l1 = c1;
function c1(e) {
  e = Qg.asNonCompoundGraph(e), d1(e), st.forEach(u1(e), function(r, t) {
    e.node(t).x = r;
  });
}
function d1(e) {
  var r = Qg.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  st.forEach(r, function(a) {
    var i = st.max(st.map(a, function(s) {
      return e.node(s).height;
    }));
    st.forEach(a, function(s) {
      e.node(s).y = n + i / 2;
    }), n += i + t;
  });
}
var ce = Ae, dp = r_, fp = m_, f1 = B_, h1 = Xe.normalizeRanks, p1 = V_, g1 = Xe.removeEmptyRanks, hp = Y_, v1 = tw, pp = aw, y1 = Gw, m1 = l1, kr = Xe, b1 = cr.Graph, _1 = w1;
function w1(e, r) {
  var t = r && r.debugTiming ? kr.time : kr.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return A1(e);
    });
    t("  runLayout", function() {
      I1(n, t);
    }), t("  updateInputGraph", function() {
      C1(e, n);
    });
  });
}
function I1(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    O1(e);
  }), r("    removeSelfEdges", function() {
    B1(e);
  }), r("    acyclic", function() {
    dp.run(e);
  }), r("    nestingGraph.run", function() {
    hp.run(e);
  }), r("    rank", function() {
    f1(kr.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    N1(e);
  }), r("    removeEmptyRanks", function() {
    g1(e);
  }), r("    nestingGraph.cleanup", function() {
    hp.cleanup(e);
  }), r("    normalizeRanks", function() {
    h1(e);
  }), r("    assignRankMinMax", function() {
    D1(e);
  }), r("    removeEdgeLabelProxies", function() {
    M1(e);
  }), r("    normalize.run", function() {
    fp.run(e);
  }), r("    parentDummyChains", function() {
    p1(e);
  }), r("    addBorderSegments", function() {
    v1(e);
  }), r("    order", function() {
    y1(e);
  }), r("    insertSelfEdges", function() {
    G1(e);
  }), r("    adjustCoordinateSystem", function() {
    pp.adjust(e);
  }), r("    position", function() {
    m1(e);
  }), r("    positionSelfEdges", function() {
    U1(e);
  }), r("    removeBorderNodes", function() {
    z1(e);
  }), r("    normalize.undo", function() {
    fp.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    j1(e);
  }), r("    undoCoordinateSystem", function() {
    pp.undo(e);
  }), r("    translateGraph", function() {
    $1(e);
  }), r("    assignNodeIntersects", function() {
    L1(e);
  }), r("    reversePoints", function() {
    F1(e);
  }), r("    acyclic.undo", function() {
    dp.undo(e);
  });
}
function C1(e, r) {
  ce.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), ce.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, ce.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var q1 = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], E1 = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, S1 = ["acyclicer", "ranker", "rankdir", "align"], x1 = ["width", "height"], R1 = { width: 0, height: 0 }, T1 = ["minlen", "weight", "width", "height", "labeloffset"], k1 = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, P1 = ["labelpos"];
function A1(e) {
  var r = new b1({ multigraph: !0, compound: !0 }), t = eu(e.graph());
  return r.setGraph(ce.merge(
    {},
    E1,
    Zo(t, q1),
    ce.pick(t, S1)
  )), ce.forEach(e.nodes(), function(n) {
    var a = eu(e.node(n));
    r.setNode(n, ce.defaults(Zo(a, x1), R1)), r.setParent(n, e.parent(n));
  }), ce.forEach(e.edges(), function(n) {
    var a = eu(e.edge(n));
    r.setEdge(n, ce.merge(
      {},
      k1,
      Zo(a, T1),
      ce.pick(a, P1)
    ));
  }), r;
}
function O1(e) {
  var r = e.graph();
  r.ranksep /= 2, ce.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function N1(e) {
  ce.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), i = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      kr.addDummyNode(e, "edge-proxy", i, "_ep");
    }
  });
}
function D1(e) {
  var r = 0;
  ce.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = ce.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function M1(e) {
  ce.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function $1(e) {
  var r = Number.POSITIVE_INFINITY, t = 0, n = Number.POSITIVE_INFINITY, a = 0, i = e.graph(), s = i.marginx || 0, o = i.marginy || 0;
  function u(c) {
    var l = c.x, d = c.y, p = c.width, g = c.height;
    r = Math.min(r, l - p / 2), t = Math.max(t, l + p / 2), n = Math.min(n, d - g / 2), a = Math.max(a, d + g / 2);
  }
  ce.forEach(e.nodes(), function(c) {
    u(e.node(c));
  }), ce.forEach(e.edges(), function(c) {
    var l = e.edge(c);
    ce.has(l, "x") && u(l);
  }), r -= s, n -= o, ce.forEach(e.nodes(), function(c) {
    var l = e.node(c);
    l.x -= r, l.y -= n;
  }), ce.forEach(e.edges(), function(c) {
    var l = e.edge(c);
    ce.forEach(l.points, function(d) {
      d.x -= r, d.y -= n;
    }), ce.has(l, "x") && (l.x -= r), ce.has(l, "y") && (l.y -= n);
  }), i.width = t - r + s, i.height = a - n + o;
}
function L1(e) {
  ce.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), i, s;
    t.points ? (i = t.points[0], s = t.points[t.points.length - 1]) : (t.points = [], i = a, s = n), t.points.unshift(kr.intersectRect(n, i)), t.points.push(kr.intersectRect(a, s));
  });
}
function j1(e) {
  ce.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (ce.has(t, "x"))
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
function F1(e) {
  ce.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function z1(e) {
  ce.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), i = e.node(ce.last(t.borderLeft)), s = e.node(ce.last(t.borderRight));
      t.width = Math.abs(s.x - i.x), t.height = Math.abs(a.y - n.y), t.x = i.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), ce.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function B1(e) {
  ce.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function G1(e) {
  var r = kr.buildLayerMatrix(e);
  ce.forEach(r, function(t) {
    var n = 0;
    ce.forEach(t, function(a, i) {
      var s = e.node(a);
      s.order = i + n, ce.forEach(s.selfEdges, function(o) {
        kr.addDummyNode(e, "selfedge", {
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
function U1(e) {
  ce.forEach(e.nodes(), function(r) {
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
function Zo(e, r) {
  return ce.mapValues(ce.pick(e, r), Number);
}
function eu(e) {
  var r = {};
  return ce.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var It = Ae, K1 = Xe, V1 = cr.Graph, H1 = {
  debugOrdering: W1
};
function W1(e) {
  var r = K1.buildLayerMatrix(e), t = new V1({ compound: !0, multigraph: !0 }).setGraph({});
  return It.forEach(e.nodes(), function(n) {
    t.setNode(n, { label: n }), t.setParent(n, "layer" + e.node(n).rank);
  }), It.forEach(e.edges(), function(n) {
    t.setEdge(n.v, n.w, {}, n.name);
  }), It.forEach(r, function(n, a) {
    var i = "layer" + a;
    t.setNode(i, { rank: "same" }), It.reduce(n, function(s, o) {
      return t.setEdge(s, o, { style: "invis" }), o;
    });
  }), t;
}
var Q1 = "0.8.5", Y1 = {
  graphlib: cr,
  layout: _1,
  debug: H1,
  util: {
    time: Xe.time,
    notime: Xe.notime
  },
  version: Q1
};
const gp = /* @__PURE__ */ ey(Y1), ut = 148, lt = 46, Ou = 80, Nu = 44;
function J1(e) {
  if (e.nodes.length === 0) return e;
  const r = new gp.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: ut, height: lt });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  gp.layout(r);
  const t = {};
  for (const n of e.nodes) {
    const a = r.node(n.id);
    t[n.id] = a ? { x: Math.round(a.x - ut / 2), y: Math.round(a.y - lt / 2) } : { x: n.x, y: n.y };
  }
  return {
    ...e,
    nodes: e.nodes.map((n) => ({ ...n, ...t[n.id] })),
    layout: { ...e.layout, positions: t }
  };
}
const Yg = (e, r) => Math.abs(e.x - r.x) < ut + Ou && Math.abs(e.y - r.y) < lt + Nu;
function vp(e) {
  const r = [], t = e.nodes.map((a) => {
    let i = Number.isFinite(a.x) ? a.x : 0, s = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((u) => Yg({ x: i, y: s }, u)) && o++ < 200; )
      i += ut + Ou, i > 2400 && (i = 80, s += lt + Nu);
    return r.push({ x: i, y: s }), { ...a, x: i, y: s };
  });
  if (t.every((a, i) => a.x === e.nodes[i].x && a.y === e.nodes[i].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function ru(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((i) => Yg(n, i)) && a++ < 200; )
    n = { x: n.x + ut + Ou, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + lt + Nu });
  return n;
}
const { Header: X1, Content: Z1 } = fv;
function eI({ ctx: e }) {
  var me, Re;
  const [r, t] = hv.useMessage(), [n, a] = C([]), [i, s] = C([]), [o, u] = C([]), [c, l] = C([]), [d, p] = C(""), [g, y] = C(1), [v, m] = C(!0), [S, O] = C([]), [I, $] = C(() => qt()), [B, b] = C([]), R = B[0] ?? null, [N, Y] = C(null), [U, F] = C([]), [ee, re] = C(!1), [ie, j] = C(!0), [se, H] = C(!1), [P, J] = C(!1), [A, q] = C(0), T = Fe([]), V = Fe([]), Q = Fe(null), we = Fe([]), Se = Fe(null), [xe, dr] = C(null), [Fr, Ar] = C({}), [zr, fr] = C(!1), [Cr, Ge] = C(!1), ge = Fe(1), Ve = Fe(e);
  Ve.current = e;
  const de = Fe(I.trigger);
  Pe(() => {
    de.current = I.trigger;
  }, [I.trigger]), Pe(() => {
    let _ = !0;
    const k = Ve.current.hubQuery;
    return Promise.allSettled([
      k("industrial/nodes"),
      k("industrial/workflows"),
      k("industrial/resources")
    ]).then(async ([X, Z, oe]) => {
      var Te;
      if (!_) return;
      const le = [];
      if (X.status === "fulfilled" ? a(Tp(X.value)) : le.push(`节点描述: ${String(X.reason)}`), Z.status === "fulfilled") {
        const ye = Ap(Z.value);
        s(ye);
        const ve = new URLSearchParams(window.location.search).get("workflowId"), Ce = ve && ye.some((ar) => ar.workflowId === ve) ? ve : (Te = ye[0]) == null ? void 0 : Te.workflowId;
        Ce && He(Ce);
      } else le.push(`工作流: ${String(Z.reason)}`);
      if (oe.status === "fulfilled") {
        const ye = kp(oe.value);
        l(ye);
        const ve = ye.map((Ce) => Ce.id);
        u(ve), p((Ce) => Ce || ve[0] || "");
      } else le.push(`资源: ${String(oe.reason)}`);
      O(le);
      try {
        const ye = await Ve.current.hubQuery("industrial/file-samples");
        _ && Ar((ye == null ? void 0 : ye.data) ?? ye ?? {});
      } catch {
      }
    }).finally(() => {
      _ && m(!1);
    }), () => {
      _ = !1;
    };
  }, []);
  const fe = Sr(
    () => new Map(n.map((_) => [_.nodeTypeId, _])),
    [n]
  ), ze = I.nodes.find((_) => _.id === R) ?? null, Ie = L((_) => {
    const k = _.filter(Boolean);
    b(k), Y(null), k.length && H(!0);
  }, []), Ze = L(async (_, k, X) => {
    re(!0);
    try {
      return await Je().api.hubCommand(_, k), r.success(X), !0;
    } catch (Z) {
      return r.error(`${_} failed: ${Z instanceof Error ? Z.message : String(Z)}`), !1;
    } finally {
      re(!1);
    }
  }, [r]), He = L(async (_) => {
    try {
      const k = await e.hubQuery("industrial/workflow-definitions"), Z = (Be(k) ?? []).find((ye) => {
        const ve = ye;
        return String((ve == null ? void 0 : ve.workflowId) ?? "") === _;
      }), oe = Z === void 0 ? { ...qt(_), name: _ } : ll(Z), le = vp(oe);
      $(le), T.current = [], V.current = [], q((ye) => ye + 1), y(Number(le.layout.lookbackDays ?? 1) || 1);
      const Te = oe.nodes.map((ye) => /^n(\d+)$/.exec(ye.id)).filter(Boolean).reduce((ye, ve) => Math.max(ye, Number(ve[1])), 0);
      ge.current = Te + 1, b([]), Y(null), dr(null), H(!1), F([]), J(!1);
    } catch (k) {
      r.error(`加载工作流失败: ${k instanceof Error ? k.message : String(k)}`);
    }
  }, [e, r]);
  Pe(() => {
    I.workflowId && F(sl(I, fe, new Set(c.map((_) => _.id))));
  }, [fe, I, c]);
  const Oe = L(async () => {
    try {
      const _ = Wv(await e.hubQuery("industrial/execution"));
      if (_ === null) return;
      dr(_);
    } catch {
    }
  }, [e]), te = L(async () => {
    var X;
    const _ = new Set(I.resourceReferences ?? []);
    for (const Z of I.nodes)
      for (const oe of ["resourceId", "targetResourceId"]) {
        const le = (X = Z.config) == null ? void 0 : X[oe];
        typeof le == "string" && le.trim() && _.add(le.trim());
      }
    const k = {
      ...I,
      trigger: de.current,
      resourceReferences: [..._],
      layout: { ...I.layout, lookbackDays: g }
    };
    await Ze("industrial/save-workflow", k, "已保存") && ($(k), J(!1));
  }, [Ze, I, g]), $e = L(async () => {
    if (P) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await Ze("industrial/publish-workflow", { workflowId: I.workflowId }, "已发布") && await Oe();
  }, [Ze, I.workflowId, P, r, Oe]), Ue = L(async () => {
    if (P) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await Ze(
      "industrial/run-workflow",
      { workflowId: I.workflowId, resourceId: d },
      "采集已启动"
    ) && await Oe();
  }, [Ze, I.workflowId, P, r, Oe, d]), he = L((_) => {
    _ !== I && (T.current.length >= 50 && T.current.shift(), T.current.push(I), V.current = [], q((k) => k + 1), $(_), J(!0));
  }, [I]), We = L(() => {
    const _ = T.current.pop();
    _ && (V.current.push(I), $(_), J(!0), q((k) => k + 1));
  }, [I]), hr = L(() => {
    const _ = V.current.pop();
    _ && (T.current.push(I), $(_), J(!0), q((k) => k + 1));
  }, [I]), or = L(() => {
    if (N) {
      const _ = I.edges.findIndex((k) => qp(k) === N);
      _ >= 0 && he(an(I, _)), Y(null);
      return;
    }
    B.length && (he(B.reduce((_, k) => nn(_, k), I)), Ie([]));
  }, [he, I, Ie, N, B]), qr = L((_) => {
    const k = _ === "duplicate" ? I.nodes.filter((oe) => B.includes(oe.id)) : we.current;
    if (!k.length) return;
    let X = I;
    const Z = [];
    for (const oe of k) {
      const le = ur(fe, oe.type);
      if (!le) continue;
      const Te = `n${ge.current++}`, ye = ru(X, oe.x + 40, oe.y + 40);
      X = { ...X, nodes: [
        ...X.nodes,
        { ...tn(le, Te, ye.x, ye.y), config: { ...oe.config } }
      ] }, Z.push(Te);
    }
    Z.length && (he(X), Ie(Z));
  }, [fe, he, I, Ie, B]);
  Pe(() => {
    const _ = (k) => {
      const X = k.target;
      if (X && /INPUT|TEXTAREA|SELECT/.test(X.tagName)) return;
      const Z = k.key.toLowerCase(), oe = k.ctrlKey || k.metaKey;
      if (oe && Z === "z") {
        k.preventDefault(), k.shiftKey ? hr() : We();
        return;
      }
      if (oe && Z === "y") {
        k.preventDefault(), hr();
        return;
      }
      if (k.key === "Escape") {
        Ie([]), Y(null);
        return;
      }
      if (k.key === "Delete" || k.key === "Backspace") {
        k.preventDefault(), or();
        return;
      }
      if (oe && Z === "a") {
        k.preventDefault(), Ie(I.nodes.map((le) => le.id));
        return;
      }
      if (oe && Z === "c") {
        we.current = I.nodes.filter((le) => B.includes(le.id));
        return;
      }
      if (oe && Z === "d") {
        k.preventDefault(), qr("duplicate");
        return;
      }
      if (oe && Z === "v") {
        k.preventDefault(), qr("paste");
        return;
      }
      if (B.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(k.key)) {
        k.preventDefault();
        const le = oe ? 10 : 1, Te = k.key === "ArrowLeft" ? -le : k.key === "ArrowRight" ? le : 0, ye = k.key === "ArrowUp" ? -le : k.key === "ArrowDown" ? le : 0, ve = Object.fromEntries(I.nodes.filter((Ce) => B.includes(Ce.id)).map((Ce) => [Ce.id, { x: Ce.x + Te, y: Ce.y + ye }]));
        he(sn(I, ve));
      }
    };
    return window.addEventListener("keydown", _), () => window.removeEventListener("keydown", _);
  }, [qr, he, I, or, hr, Ie, B, We]);
  const tr = L(() => {
    var k, X;
    const _ = xe == null ? void 0 : xe.nodes.find((Z) => !!Z.error || /fail|error|interrupted/i.test(Z.status ?? ""));
    if (!_) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!I.nodes.some((Z) => Z.id === _.nodeId)) {
      r.warning(`失败节点 ${_.nodeId} 不在当前工作流中`);
      return;
    }
    (X = (k = Q.current) == null ? void 0 : k.focusElement) == null || X.call(k, _.nodeId), Ie([_.nodeId]), r.warning(_.error || `节点 ${_.nodeId} 运行失败`);
  }, [I.nodes, xe, r, Ie]), nr = L(() => {
    he(J1(I)), requestAnimationFrame(() => {
      var _, k;
      return (k = (_ = Q.current) == null ? void 0 : _.fitView) == null ? void 0 : k.call(_, { when: "always" });
    });
  }, [he, I]), Ne = L((_, k, X) => {
    const Z = ur(fe, _);
    if (!Z) return;
    const oe = `n${ge.current++}`, le = ru(I, k, X);
    he({ ...I, nodes: [...I.nodes, tn(Z, oe, le.x, le.y)] }), Ie([oe]), F([]);
  }, [fe, he, I, Ie]), Yt = L((_) => {
    const k = ge.current - 1;
    Ne(_, 80 + k % 3 * 190, 80 + Math.floor(k / 3) * 130);
  }, [Ne]), Or = L((_, k) => {
    const X = I.nodes.find((ar) => ar.id === _), Z = I.nodes.find((ar) => ar.id === k);
    if (!X || !Z)
      return r.warning("连线失败：端点不在画布上"), null;
    const oe = ur(fe, X.type), le = ur(fe, Z.type);
    if (!oe || !le) return null;
    let Te = X, ye = Z, ve = mt(oe, le);
    if (!ve) {
      const ar = mt(le, oe);
      if (!ar)
        return r.warning(`端口类型不兼容：${oe.name} → ${le.name}`), null;
      Te = Z, ye = X, ve = ar;
    }
    const Ce = Iv(I, {
      source: Te.id,
      sourcePort: ve.sourcePort,
      target: ye.id,
      targetPort: ve.targetPort
    }, fe);
    return Ce.issue ? (r.warning(`${Ce.issue.code}: ${Ce.issue.message}`), F((ar) => [...ar, Ce.issue]), null) : Ce.definition === I ? (r.info("这条连线已经存在"), null) : (he(Ce.definition), ve);
  }, [fe, he, I, r]), Jt = L(() => {
    const _ = sl(I, fe, new Set(o));
    F(_), _.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${_.length} 个问题，见属性抽屉定位列表`), H(!0));
  }, [I, fe, o, r]), Br = L((_) => {
    he(nn(I, _)), B.includes(_) && Ie(B.filter((k) => k !== _));
  }, [he, I, Ie, B]), Xt = L((_) => {
    const k = I.nodes.find((le) => le.id === _);
    if (!k) return;
    const X = ur(fe, k.type);
    if (!X) return;
    const Z = `n${ge.current++}`, oe = ru(I, k.x + 40, k.y + 40);
    he({ ...I, nodes: [
      ...I.nodes,
      { ...tn(X, Z, oe.x, oe.y), config: { ...k.config } }
    ] }), Ie([Z]);
  }, [fe, he, I, Ie]), Yr = L((_) => {
    const k = I.edges.findIndex((X) => `e:${X.source}:${X.sourcePort}>${X.target}:${X.targetPort}` === _);
    k >= 0 && he(an(I, k));
  }, [he, I]), Zt = L((_, k) => {
    const X = I.nodes.find((ve) => ve.id === k.source), Z = I.nodes.find((ve) => ve.id === k.target), oe = X && ur(fe, X.type), le = Z && ur(fe, Z.type);
    if (!oe || !le) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let Te = k;
    const ye = mt(oe, le);
    if (ye)
      Te = { ...k, sourcePort: ye.sourcePort, targetPort: ye.targetPort };
    else {
      const ve = mt(le, oe);
      if (!ve) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      Te = {
        source: k.target,
        sourcePort: ve.sourcePort,
        target: k.source,
        targetPort: ve.targetPort
      };
    }
    if (I.edges.some((ve, Ce) => Ce !== _ && xp(ve, Te))) {
      r.info("这条连线已经存在");
      return;
    }
    he({
      ...I,
      edges: I.edges.map((ve, Ce) => Ce === _ ? Te : ve)
    });
  }, [fe, he, I, r]), gt = L(() => {
    if (B.length < 2) return;
    const _ = I.nodes.find((k) => k.id === R);
    _ && he(sn(
      I,
      Object.fromEntries(B.map((k) => [k, { x: _.x, y: _.y }]))
    ));
  }, [he, I, R, B]), ae = L(() => {
    const _ = {
      ...I,
      trigger: de.current,
      resourceReferences: I.resourceReferences ?? [],
      layout: { ...I.layout, lookbackDays: g }
    }, k = URL.createObjectURL(new Blob(
      [JSON.stringify(_, null, 2)],
      { type: "application/json" }
    )), X = document.createElement("a");
    X.href = k, X.download = `${I.workflowId || "workflow"}.json`, X.click(), URL.revokeObjectURL(k), r.success("设计图 JSON 已导出");
  }, [g, I, r]), Qe = L(async (_) => {
    if (_)
      try {
        const k = vp(ll(JSON.parse(await _.text())));
        de.current = k.trigger, $(k), T.current = [], V.current = [], q((X) => X + 1), y(Number(k.layout.lookbackDays ?? 1) || 1), Ie([]), Y(null), F([]), J(!0), r.success("设计图已导入，请检查后保存");
      } catch (k) {
        r.error(`图导入失败: ${k instanceof Error ? k.message : String(k)}`);
      }
  }, [r, Ie]);
  return v ? /* @__PURE__ */ f(wp, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ E("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ E(X1, { className: "industrial-header", children: [
      /* @__PURE__ */ E("div", { className: "industrial-title", children: [
        /* @__PURE__ */ f(z.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ f(z.Text, { type: "secondary", children: I.name || I.workflowId }),
        P && /* @__PURE__ */ f(rr, { color: "orange", children: "未保存" }),
        xe && /* @__PURE__ */ f(rr, { color: xe.error ? "error" : "success", children: xe.status })
      ] }),
      /* @__PURE__ */ E("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": ie,
            onClick: () => j((_) => !_),
            children: ie ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => H((_) => !_),
            children: "属性"
          }
        ),
        /* @__PURE__ */ f(D, { size: "small", "data-testid": "open-trigger", onClick: () => fr(!0), children: "触发器" }),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => Ge(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: T.current.length === 0,
            onClick: We,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: V.current.length === 0,
            onClick: hr,
            children: "重做"
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "designer-align",
            disabled: B.length < 2,
            title: "把选中节点的左边缘对齐到第一个选中节点",
            onClick: gt,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(xe != null && xe.nodes.some((_) => !!_.error || /fail|error|interrupted/i.test(_.status ?? ""))),
            onClick: tr,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ f(D, { size: "small", "data-testid": "designer-auto-layout", onClick: nr, children: "自动布局" }),
        /* @__PURE__ */ f(D, { size: "small", "data-testid": "designer-export", onClick: ae, children: "导出图" }),
        /* @__PURE__ */ f(D, { size: "small", "data-testid": "designer-import", onClick: () => {
          var _;
          return (_ = Se.current) == null ? void 0 : _.click();
        }, children: "导入图" }),
        /* @__PURE__ */ f(
          "input",
          {
            ref: Se,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (_) => {
              var k;
              Qe((k = _.target.files) == null ? void 0 : k[0]), _.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "designer-fit",
            title: "缩放并容纳所有节点",
            onClick: () => {
              var _, k;
              return (k = (_ = Q.current) == null ? void 0 : _.fitView) == null ? void 0 : k.call(_, { when: "always" });
            },
            children: "适应画布"
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "designer-center",
            title: "保持当前缩放并把画布居中",
            onClick: () => {
              var _, k;
              return (k = (_ = Q.current) == null ? void 0 : _.fitCenter) == null ? void 0 : k.call(_);
            },
            children: "居中"
          }
        ),
        /* @__PURE__ */ f("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ E(W, { size: 4, children: [
          /* @__PURE__ */ f(D, { size: "small", loading: ee, onClick: () => void te(), children: "保存" }),
          /* @__PURE__ */ f(D, { size: "small", onClick: Jt, children: "校验" }),
          /* @__PURE__ */ f(D, { size: "small", loading: ee, onClick: () => void $e(), children: "发布" }),
          /* @__PURE__ */ f(D, { size: "small", type: "primary", loading: ee, onClick: () => void Ue(), children: "运行" })
        ] }),
        /* @__PURE__ */ E(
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
          ot,
          {
            className: "industrial-backfill-input",
            size: "small",
            min: 1,
            max: 365,
            value: g,
            onChange: (_) => {
              y(Number(_) || 1), J(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ E(Z1, { className: `industrial-body${ie ? "" : " industrial-body--collapsed"}`, children: [
      ie ? /* @__PURE__ */ E("aside", { className: "industrial-palette", children: [
        i.length > 0 && /* @__PURE__ */ f(
          qe,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: I.workflowId,
            placeholder: "选择工作流",
            onChange: (_) => void He(_),
            options: i.map((_) => ({ value: _.workflowId, label: _.name }))
          }
        ),
        /* @__PURE__ */ f(_v, { descriptors: n, loading: !1, onAdd: Yt })
      ] }) : /* @__PURE__ */ f("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ f(D, { type: "text", size: "small", onClick: () => j(!0), children: "节点库" }) }),
      /* @__PURE__ */ E("section", { className: "industrial-center", children: [
        S.length > 0 && /* @__PURE__ */ f(
          Le,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: S.join("；")
          }
        ),
        /* @__PURE__ */ f(
          bv,
          {
            definition: I,
            catalog: fe,
            selectedId: R,
            selectedIds: B,
            execution: xe,
            onSelect: (_) => Ie(_ ? [_] : []),
            onDropNode: Ne,
            onCreateEdge: Or,
            onPositions: (_) => he(sn(I, _)),
            onSelectIds: (_) => Ie(_),
            onGraphReady: (_) => {
              Q.current = _;
            },
            onSelectEdge: (_) => Y(_),
            onDeleteNodeById: Br,
            onDuplicateNode: Xt,
            onDeleteEdgeById: Yr
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ E(
      dv,
      {
        className: "industrial-properties-drawer",
        title: "节点属性",
        placement: "right",
        width: 420,
        open: se,
        mask: !1,
        getContainer: !1,
        onClose: () => H(!1),
        children: [
          xe && /* @__PURE__ */ f(
            Le,
            {
              style: { marginBottom: 12 },
              type: xe.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${xe.status}`,
              description: /* @__PURE__ */ E(W, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                xe.error && /* @__PURE__ */ f("span", { children: xe.error }),
                xe.executed.length > 0 && /* @__PURE__ */ E("span", { children: [
                  "已执行节点: ",
                  xe.executed.join(", ")
                ] }),
                xe.nodes.length > 0 && /* @__PURE__ */ f(
                  je,
                  {
                    size: "small",
                    pagination: !1,
                    rowKey: "nodeId",
                    dataSource: xe.nodes,
                    columns: [
                      { title: "节点", dataIndex: "nodeId", key: "nodeId" },
                      { title: "状态", dataIndex: "status", key: "status" },
                      { title: "记录", dataIndex: "records", key: "records" },
                      { title: "文件", dataIndex: "files", key: "files" },
                      {
                        title: "错误 / 样本",
                        key: "detail",
                        render: (_, k) => k.error ?? (k.samples.length > 0 ? k.samples.join(", ") : "—")
                      }
                    ]
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ f(
            Ov,
            {
              node: ze,
              descriptor: ze ? ur(fe, ze.type) ?? null : null,
              nodes: I.nodes,
              edges: I.edges,
              catalog: fe,
              resources: c,
              issues: U,
              onApplyConfig: (_) => {
                R && he(qv(I, R, _));
              },
              onDeleteNode: () => {
                R && he(nn(I, R)), Ie([]);
              },
              onDeleteEdge: (_) => he(an(I, _)),
              onCreateEdge: (_, k) => void Or(_, k),
              onUpdateEdge: Zt,
              onCreateResource: () => {
                var _;
                return (_ = e.navigate) == null ? void 0 : _.call(e, "/industrial/resources");
              },
              selectedEdgeId: N,
              sampleLines: ze ? Fr[String(((me = ze.config) == null ? void 0 : me.resourceId) ?? ((Re = ze.config) == null ? void 0 : Re.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (_) => Ie([_])
            }
          )
        ]
      }
    ),
    zr && /* @__PURE__ */ f(
      Jv,
      {
        open: zr,
        onClose: () => fr(!1),
        trigger: I.trigger,
        resourceIds: o,
        workflowId: I.workflowId,
        ctx: e,
        onSave: (_) => {
          de.current = _, he({ ...I, trigger: _ });
        }
      }
    ),
    Cr && /* @__PURE__ */ f(
      Zv,
      {
        open: Cr,
        onClose: () => Ge(!1),
        ctx: e,
        workflowId: I.workflowId,
        resourceId: d,
        lookbackDays: g
      }
    )
  ] });
}
function rI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(!1), [s, o] = C(""), [u, c] = C(null), [l, d] = C(!1), p = L(async () => {
    try {
      n(Ap(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (v) {
      c(v instanceof Error ? v.message : String(v));
    }
  }, [e == null ? void 0 : e.query, r]);
  Pe(() => {
    p();
  }, [p]);
  const g = L(async () => {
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
        ...qt(O),
        name: v,
        layout: { lookbackDays: 1 }
      }), i(!1), o(""), await p(), (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(O)}`);
    } catch (S) {
      c(S instanceof Error ? S.message : String(S));
    } finally {
      d(!1);
    }
  }, [r, p, s]), y = L((v) => {
    var m;
    (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(v)}`);
  }, [r]);
  return /* @__PURE__ */ E(W, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(W, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "采集工作流" }),
      /* @__PURE__ */ f(D, { type: "primary", onClick: () => i(!0), children: "新建工作流" })
    ] }),
    u && /* @__PURE__ */ f(z.Text, { type: "danger", children: u }),
    /* @__PURE__ */ f(
      je,
      {
        rowKey: "workflowId",
        dataSource: t,
        pagination: !1,
        columns: [
          {
            title: "ID",
            dataIndex: "workflowId",
            render: (v) => /* @__PURE__ */ f(D, { type: "link", style: { padding: 0 }, onClick: () => y(v), children: v })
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
        onCancel: () => i(!1),
        onOk: () => void g(),
        children: /* @__PURE__ */ E(W, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(z.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "工作流名称",
              placeholder: "例如：每日设备数据采集",
              value: s,
              onChange: (v) => o(v.target.value ?? "")
            }
          ),
          u && /* @__PURE__ */ f(z.Text, { type: "danger", children: u })
        ] })
      }
    )
  ] });
}
const Jr = {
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
}, tI = [
  { value: "filesystem.local", label: "本地目录" },
  { value: "filesystem.unc", label: "Windows UNC 共享" },
  { value: "ftp", label: "FTP 服务器" },
  { value: "sqlserver", label: "SQL Server" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "mysql", label: "MySQL" },
  { value: "sqlite", label: "SQLite" }
], Ct = {
  "filesystem.local": "local",
  "filesystem.unc": "local",
  ftp: "local",
  sqlserver: "sqlserver",
  postgresql: "postgresql",
  mysql: "mysql",
  sqlite: "sqlite"
}, yp = {
  sqlserver: { table: "IndustrialRecords" },
  ftp: { port: "21", root: "/" },
  postgresql: { port: "5432" },
  mysql: { port: "3306" }
};
function nI(e) {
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
function aI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C(Jr), [l, d] = C(!1), [p, g] = C(null), [y, v] = C(!1), m = L(async () => {
    try {
      const [b, R, N] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(Bv(b)), i(Op(R)), o(Gv(N));
    } catch (b) {
      g(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  Pe(() => {
    m();
  }, [m]);
  const S = L((b) => {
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
      provider: Ct[b.type] ?? b.provider,
      root: R("root", "path"),
      host: R("server", "host", "dataSource", "data_source"),
      database: R("database", "initialCatalog", "initial_catalog", "path"),
      port: R("port"),
      table: R("table"),
      credentialId: b.credentialId ?? "",
      enabled: b.enabled,
      config: b.config
    }), d(!0);
  }, []), O = L(async () => {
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
        provider: Ct[u.type] ?? "manual",
        config: nI(u),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: u.credentialId || null,
        enabled: u.enabled
      }), o((R) => R.filter((N) => N.resourceId !== b)), d(!1), c(Jr), await m();
    } catch (R) {
      g(R instanceof Error ? R.message : String(R));
    } finally {
      v(!1);
    }
  }, [r, u, m]), I = L(async (b) => {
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
  }, [r, m]), B = new Map(s.map((b) => [b.resourceId, b]));
  return /* @__PURE__ */ E(W, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(W, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ E(W, { children: [
        /* @__PURE__ */ f(D, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ f(D, { type: "primary", onClick: () => {
          const b = yp[Jr.type] ?? {};
          c({ ...Jr, ...b, provider: Ct[Jr.type] ?? "manual" }), d(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    p && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: p }),
    /* @__PURE__ */ f(
      je,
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
            render: (b, R) => /* @__PURE__ */ E(W, { size: 4, children: [
              /* @__PURE__ */ f(D, { size: "small", onClick: () => void I(R.id), children: "测试连接" }),
              /* @__PURE__ */ f(D, { size: "small", onClick: () => S(R), children: "编辑" }),
              /* @__PURE__ */ f(D, { size: "small", danger: !0, onClick: () => void $(R.id), children: "删除" })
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
        onOk: () => void O(),
        children: /* @__PURE__ */ E(W, { direction: "vertical", style: { width: "100%" }, children: [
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
          /* @__PURE__ */ f(W, { wrap: !0, children: tI.map((b) => /* @__PURE__ */ f(
            D,
            {
              size: "small",
              type: u.type === b.value ? "primary" : "default",
              onClick: () => {
                const R = yp[b.value] ?? {};
                c({
                  ...u,
                  type: b.value,
                  provider: Ct[b.value] ?? "manual",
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
          u.type === "ftp" && /* @__PURE__ */ E(W, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ f(
              G,
              {
                "aria-label": "FTP 主机",
                placeholder: "FTP 服务器地址",
                value: u.host,
                onChange: (b) => c({ ...u, host: b.target.value })
              }
            ),
            /* @__PURE__ */ E(W, { children: [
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
              qe,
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
              Ur,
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
          (u.type === "sqlserver" || u.type === "postgresql" || u.type === "mysql") && /* @__PURE__ */ E(W, { children: [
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
            qe,
            {
              "aria-label": "凭证",
              allowClear: !0,
              placeholder: "凭证（可选）",
              value: u.credentialId || void 0,
              options: a.map((b) => ({ value: b.id, label: b.name })),
              onChange: (b) => c({ ...u, credentialId: b ?? "" })
            }
          ),
          /* @__PURE__ */ E(W, { children: [
            /* @__PURE__ */ f(
              Ur,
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
const tu = ["username-password", "domain-account", "api-token"];
function iI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(tu), [s, o] = C(!1), [u, c] = C(""), [l, d] = C(""), [p, g] = C(tu[0]), [y, v] = C(""), [m, S] = C(""), [O, I] = C(""), [$, B] = C(""), [b, R] = C(""), [N, Y] = C(!1), [U, F] = C(null), [ee, re] = C(!1), ie = L(async () => {
    try {
      n(Op(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const q = await r.hubQuery("industrial/credential-types"), T = Array.isArray(q) ? q : Array.isArray(q == null ? void 0 : q.data) ? q.data : [];
      T.length && i(T.map((V) => V.kind));
    } catch (q) {
      F(q instanceof Error ? q.message : String(q));
    }
  }, [e == null ? void 0 : e.query, r]);
  Pe(() => {
    ie();
  }, [ie]);
  const j = L(() => {
    c(""), d(""), g(tu[0]), v(""), S(""), I(""), B(""), R(""), Y(!1), F(null);
  }, []), se = L(() => {
    j(), o(!0);
  }, [j]), H = L((q) => {
    j(), c(q.id), d(q.name), a.includes(q.kind) && g(q.kind), Y(!0), o(!0);
  }, [a, j]), P = L(() => b.trim() ? b.trim() : p === "api-token" ? $.trim() ? JSON.stringify({ token: $.trim() }) : null : !y.trim() || !m.trim() ? null : JSON.stringify(p === "domain-account" ? { username: y.trim(), password: m.trim(), domain: O.trim() } : { username: y.trim(), password: m.trim() }), [O, p, m, b, $, y]), J = L(async () => {
    if (!u.trim()) {
      F("请输入凭证 ID");
      return;
    }
    const q = P();
    if (!q) {
      F("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    re(!0), F(null);
    try {
      N ? await r.hubCommand("industrial/rotate-credential", { id: u, secret: q }) : await r.hubCommand("industrial/save-credential", { id: u, name: l || u, kind: p, secret: q }), o(!1), await ie();
    } catch (T) {
      F(T instanceof Error ? T.message : String(T));
    } finally {
      re(!1);
    }
  }, [P, r, u, p, ie, l, N, b]), A = L(async (q) => {
    F(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: q.id }), await ie();
    } catch (T) {
      F(T instanceof Error ? T.message : String(T));
    }
  }, [r, ie]);
  return /* @__PURE__ */ E(W, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(W, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ f(D, { type: "primary", onClick: se, children: "新建凭证" })
    ] }),
    U && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: U }),
    /* @__PURE__ */ f(
      je,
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
            render: (q, T) => /* @__PURE__ */ E(W, { children: [
              /* @__PURE__ */ f(D, { size: "small", onClick: () => H(T), children: "轮换" }),
              /* @__PURE__ */ f(D, { size: "small", danger: !0, onClick: () => void A(T), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      br,
      {
        open: s,
        title: N ? "轮换凭证" : "新建凭证",
        okText: N ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: ee,
        onCancel: () => o(!1),
        onOk: () => void J(),
        children: /* @__PURE__ */ E(W, { direction: "vertical", style: { width: "100%" }, children: [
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
            qe,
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
          ) : /* @__PURE__ */ E(Rr, { children: [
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
                onChange: (q) => S(q.target.value)
              }
            ),
            p === "domain-account" && /* @__PURE__ */ f(
              G,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: O,
                onChange: (q) => I(q.target.value)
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
const mp = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function sI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [u, c] = C(null), [l, d] = C(null), [p, g] = C(!1), y = L(async () => {
    try {
      const m = Hv(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/execution-center"));
      n(m.runs), i(m.deliveries);
    } catch (m) {
      c(m instanceof Error ? m.message : String(m));
    }
  }, [e == null ? void 0 : e.query, r]);
  Pe(() => {
    y();
  }, [y]);
  const v = L(async (m) => {
    g(!0), c(null), d(null);
    try {
      await r.hubCommand("industrial/retry-failed", {
        deliveryId: m.id,
        targetId: m.targetId
      }), d(`已提交目标 ${m.targetId} 的重试`), await y();
    } catch (S) {
      c(S instanceof Error ? S.message : String(S));
    } finally {
      g(!1);
    }
  }, [r, y]);
  return /* @__PURE__ */ E(W, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    u && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: u }),
    l && /* @__PURE__ */ f(Le, { type: "success", showIcon: !0, message: l }),
    s && /* @__PURE__ */ E(W, { children: [
      /* @__PURE__ */ E(z.Text, { type: "secondary", children: [
        "来自采集配置：仅显示工作流 ",
        s,
        " 的运行"
      ] }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => o(""), children: "显示全部运行" })
    ] }),
    /* @__PURE__ */ f(
      je,
      {
        rowKey: "id",
        dataSource: s ? t.filter((m) => m.workflowId === s) : t,
        pagination: !1,
        title: () => "采集运行",
        columns: [
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", render: (m) => /* @__PURE__ */ f(rr, { color: mp(m), children: m }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (m) => m ?? "—" },
          { title: "错误", dataIndex: "error", render: (m) => m ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ f(
      je,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        title: () => "交付目标",
        columns: [
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (m) => /* @__PURE__ */ f(rr, { color: mp(m), children: m }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (m, S) => S.diagnosis ? /* @__PURE__ */ E(W, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ f(z.Text, { children: S.diagnosis.message }),
              /* @__PURE__ */ f(z.Text, { type: "secondary", children: S.diagnosis.action })
            ] }) : S.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (m, S) => /* @__PURE__ */ f(
              D,
              {
                size: "small",
                disabled: p || S.status !== "Failed" && S.status !== "Interrupted",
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
function oI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(null), s = L(async () => {
    try {
      n(Vv(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-details")));
    } catch (u) {
      i(u instanceof Error ? u.message : String(u));
    }
  }, [e == null ? void 0 : e.query, r]);
  Pe(() => {
    s();
  }, [s]);
  const o = (u) => /* @__PURE__ */ f(
    je,
    {
      rowKey: "id",
      dataSource: u.deliveries,
      pagination: !1,
      size: "small",
      columns: [
        { title: "目标", dataIndex: "targetId" },
        { title: "状态", dataIndex: "status", render: (c) => /* @__PURE__ */ f(rr, { children: c }) },
        { title: "记录", dataIndex: "records" },
        {
          title: "接受/拒绝/警告",
          key: "counts",
          render: (c, l) => `${l.accepted} / ${l.rejected} / ${l.warnings}`
        },
        {
          title: "原因与下一步",
          key: "diagnosis",
          render: (c, l) => l.diagnosis ? /* @__PURE__ */ E(W, { direction: "vertical", size: 0, children: [
            /* @__PURE__ */ f(z.Text, { children: l.diagnosis.message }),
            /* @__PURE__ */ f(z.Text, { type: "secondary", children: l.diagnosis.action }),
            l.error && /* @__PURE__ */ f(z.Text, { type: "secondary", children: l.error })
          ] }) : l.error ?? "—"
        }
      ]
    }
  );
  return /* @__PURE__ */ E(W, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    a && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: a }),
    /* @__PURE__ */ f(
      je,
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
const nu = (e) => {
  const r = Be(e);
  return Array.isArray(r) ? r : [];
}, uI = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function lI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C(null), [l, d] = C(""), [p, g] = C(""), [y, v] = C(), [m, S] = C(""), [O, I] = C(!0), [$, B] = C(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [b, R] = C(null), N = L(async () => {
    try {
      n(nu(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), i(nu(await r.hubQuery("industrial/resources"))), o(nu(await r.hubQuery("industrial/credentials")));
    } catch (j) {
      R(j instanceof Error ? j.message : String(j));
    }
  }, [e == null ? void 0 : e.query, r]);
  Pe(() => {
    N();
  }, [N]);
  const Y = L(() => {
    c({ id: uI(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), d(""), g(""), v(void 0), S(""), I(!0), R(null);
  }, []), U = L((j) => {
    c(j), d(j.name), g(j.endpoint), v(j.credentialId ?? void 0), S(j.group ?? ""), I(j.enabled), R(null);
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
          enabled: O,
          group: m.trim() || null
        }), c(null), await N();
      } catch (j) {
        R(j instanceof Error ? j.message : String(j));
      }
    }
  }, [r, y, u, p, O, m, N, l]), ee = L(async (j) => {
    R(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: j.id }), await N();
    } catch (se) {
      R(se instanceof Error ? se.message : String(se));
    }
  }, [r, N]), re = L(async (j, se) => {
    R(null);
    try {
      await r.hubCommand("industrial/save-machine", {
        id: j.id,
        name: j.name,
        endpoint: j.endpoint,
        credentialId: j.credentialId,
        enabled: se
      }), await N();
    } catch (H) {
      R(H instanceof Error ? H.message : String(H));
    }
  }, [r, N]), ie = L(async (j, se) => {
    R(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: j.id,
        machineId: se || null
      }), await N();
    } catch (H) {
      R(H instanceof Error ? H.message : String(H));
    }
  }, [r, N]);
  return /* @__PURE__ */ E(W, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(W, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ f(D, { type: "primary", onClick: Y, children: "新增设备" })
    ] }),
    /* @__PURE__ */ f(z.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    b && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: b }),
    $ && /* @__PURE__ */ E(W, { children: [
      /* @__PURE__ */ E(z.Text, { type: "secondary", children: [
        "来自采集配置：定位设备 ",
        $
      ] }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => B(""), children: "显示全部设备" })
    ] }),
    /* @__PURE__ */ f(
      je,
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
              var se;
              return ((se = s.find((H) => H.id === j)) == null ? void 0 : se.name) ?? "—";
            }
          },
          {
            title: "启用",
            dataIndex: "enabled",
            render: (j, se) => /* @__PURE__ */ f(
              Ur,
              {
                "aria-label": `设备 ${se.name} 启用`,
                checked: j,
                onChange: (H) => void re(se, H)
              }
            )
          },
          { title: "操作", key: "actions", render: (j, se) => /* @__PURE__ */ E(W, { children: [
            /* @__PURE__ */ f(D, { size: "small", onClick: () => U(se), children: "编辑" }),
            /* @__PURE__ */ f(
              D,
              {
                size: "small",
                onClick: () => {
                  window.location.href = `/industrial/bindings?machineId=${encodeURIComponent(se.id)}`;
                },
                children: "采集配置"
              }
            ),
            /* @__PURE__ */ f(D, { size: "small", danger: !0, onClick: () => void ee(se), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ f(
      je,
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
            render: (j, se) => /* @__PURE__ */ f(
              qe,
              {
                "aria-label": `资源 ${se.name} 的设备`,
                style: { width: 220 },
                value: se.machineId ?? void 0,
                allowClear: !0,
                onChange: (H) => void ie(se, H ?? ""),
                options: t.map((H) => ({ value: H.id, label: H.name }))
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
        onOk: () => void F(),
        children: /* @__PURE__ */ E(W, { direction: "vertical", style: { width: "100%" }, children: [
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
              onChange: (j) => S(j.target.value)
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
            qe,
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
const cI = ["filesystem.local", "filesystem.unc"], dI = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql"];
function fI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C(""), [u, c] = C(""), [l, d] = C("csv"), [p, g] = C([]), [y, v] = C(null), [m, S] = C(!1);
  Pe(() => {
    (async () => {
      try {
        n(kp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"))), i(Tp(await r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes")));
      } catch (b) {
        v(b instanceof Error ? b.message : String(b));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const O = t.filter((b) => cI.includes(b.type)), I = t.filter((b) => dI.some((R) => b.type === R.split(".")[1])), $ = Sr(
    () => new Map(a.map((b) => [b.nodeTypeId, b])),
    [a]
  ), B = L(async () => {
    var b;
    if (!s.trim()) {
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
    S(!0), v(null);
    try {
      const N = `quick-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`, U = `industrial.${t.find((P) => P.id === u).type}`, F = `industrial.reader.${l}`, ee = (P, J, A, q, T) => ({ id: P, type: J, config: T, x: A, y: q }), re = (P, J) => {
        var T, V;
        const A = $.get(j[P]), q = $.get(j[J]);
        return {
          source: P,
          sourcePort: ((T = A.outputs[0]) == null ? void 0 : T.name) ?? "output",
          target: J,
          targetPort: ((V = q.inputs[0]) == null ? void 0 : V.name) ?? "input"
        };
      }, ie = [
        ee("src", U, 80, 120, { resourceId: u }),
        ee("read", F, 280, 120, {}),
        ...p.map((P, J) => ee(
          `sink${J + 1}`,
          `industrial.sink.${t.find((A) => A.id === P).type}`,
          500,
          80 + J * 120,
          { targetResourceId: P }
        ))
      ], j = Object.fromEntries(ie.map((P) => [P.id, P.type])), se = [re("src", "read"), ...p.map((P, J) => re("read", `sink${J + 1}`))], H = {
        ...qt(N),
        name: s.trim(),
        nodes: ie,
        edges: se,
        resourceReferences: [u, ...p],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", H), await r.hubCommand("industrial/publish-workflow", { workflowId: N }), (b = r.navigate) == null || b.call(r, `/industrial/designer?workflowId=${encodeURIComponent(N)}`);
    } catch (R) {
      v(R instanceof Error ? R.message : String(R));
    } finally {
      S(!1);
    }
  }, [r, l, $, s, t, u, p]);
  return /* @__PURE__ */ E(W, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ f(z.Text, { type: "secondary", children: "生成标准工作流，可在设计器中继续修改。" }),
    y && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: y }),
    /* @__PURE__ */ f(
      G,
      {
        "aria-label": "任务名称",
        placeholder: "任务名称",
        value: s,
        onChange: (b) => o(b.target.value)
      }
    ),
    /* @__PURE__ */ E(W, { wrap: !0, children: [
      /* @__PURE__ */ f(
        qe,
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
        qe,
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
        children: I.map((b) => /* @__PURE__ */ E("option", { value: b.id, children: [
          b.name,
          " (",
          b.type,
          ")"
        ] }, b.id))
      }
    ),
    /* @__PURE__ */ f(D, { type: "primary", loading: m, onClick: () => void B(), children: "创建并发布" })
  ] });
}
const hI = (e) => {
  const r = Be(e);
  return Array.isArray(r) ? r : [];
}, pI = () => ({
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
function gI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(null), [s, o] = C(""), [u, c] = C(""), [l, d] = C(""), [p, g] = C(""), [y, v] = C("0"), [m, S] = C(""), [O, I] = C(""), [$, B] = C(""), [b, R] = C(""), [N, Y] = C(null), [U, F] = C(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [ee, re] = C(null), ie = L(async () => {
    try {
      n(hI(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (P) {
      re(P instanceof Error ? P.message : String(P));
    }
  }, [e == null ? void 0 : e.query, r]);
  Pe(() => {
    ie();
  }, [ie]);
  const j = L((P) => {
    const J = P ? { ...P } : pI();
    i(J), Y(null), o(Object.entries(J.mapping ?? {}).map(([q, T]) => `${q}=${T}`).join(",")), c((J.requiredFields ?? []).join(",")), d((J.metadataRules ?? []).map((q) => `${q.from}|${q.pattern}|${q.key}|${q.required}`).join(`
`));
    const A = J.readerOptions;
    g(((A == null ? void 0 : A.extensions) ?? []).join(",")), v(String((A == null ? void 0 : A.skipLines) ?? 0)), S((A == null ? void 0 : A.commentPrefix) ?? ""), I(Object.entries((A == null ? void 0 : A.columnMap) ?? {}).map(([q, T]) => `${q}=${T}`).join(",")), B(((A == null ? void 0 : A.contentMetadataRules) ?? []).map((q) => `${q.pattern}|${q.key}|${q.required}`).join(`
`)), re(null);
  }, []), se = L(async () => {
    if (a) {
      if (!a.name.trim()) {
        re("请输入配置名称");
        return;
      }
      re(null);
      try {
        const P = {};
        for (const T of s.split(/[,;]/)) {
          const [V, Q] = T.split("=").map((we) => we == null ? void 0 : we.trim());
          V && Q && (P[V] = Q);
        }
        const J = l.split(/\r?\n/).map((T) => T.split("|")).filter((T) => T.length >= 3 && T[0].trim() && T[1].trim() && T[2].trim()).map((T, V) => {
          var we;
          const Q = T[1].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(Q);
          } catch (Se) {
            throw new Error(`元数据规则第 ${V + 1} 行正则无效：${Se instanceof Error ? Se.message : String(Se)}`);
          }
          return {
            from: T[0].trim(),
            pattern: Q,
            key: T[2].trim(),
            required: ((we = T[3]) == null ? void 0 : we.trim()) !== "false"
          };
        }), A = {};
        for (const T of O.split(/[,;]/)) {
          const [V, Q] = T.split("=").map((we) => we == null ? void 0 : we.trim());
          V && Q && (A[V] = Q);
        }
        const q = $.split(/\r?\n/).map((T) => T.split("|")).filter((T) => T.length >= 2 && T[0].trim() && T[1].trim()).map((T, V) => {
          var we;
          const Q = T[0].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(Q);
          } catch (Se) {
            throw new Error(`内容元数据规则第 ${V + 1} 行正则无效：${Se instanceof Error ? Se.message : String(Se)}`);
          }
          return { pattern: Q, key: T[1].trim(), required: ((we = T[2]) == null ? void 0 : we.trim()) !== "false" };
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
          metadataRules: J,
          reader: {
            extensions: p.split(/[,;]/).map((T) => T.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
            commentPrefix: m,
            columnMap: A,
            contentMetadataRules: q
          }
        }), i(null), await ie();
      } catch (P) {
        re(P instanceof Error ? P.message : String(P));
      }
    }
  }, [
    m,
    O,
    $,
    r,
    a,
    p,
    ie,
    s,
    l,
    u,
    y
  ]), H = L(async () => {
    if (a) {
      re(null), Y(null);
      try {
        const P = {};
        for (const q of O.split(/[,;]/)) {
          const [T, V] = q.split("=").map((Q) => Q == null ? void 0 : Q.trim());
          T && V && (P[T] = V);
        }
        const J = $.split(/\r?\n/).map((q) => q.split("|")).filter((q) => q.length >= 2 && q[0].trim() && q[1].trim()).map((q) => {
          var V;
          const T = q[0].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(T);
          } catch (Q) {
            throw new Error(`内容元数据规则正则无效：${Q instanceof Error ? Q.message : String(Q)}`);
          }
          return { pattern: T, key: q[1].trim(), required: ((V = q[2]) == null ? void 0 : V.trim()) !== "false" };
        }), A = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `trial-${Date.now()}`;
        await r.hubCommand("industrial/preview-file-profile", {
          requestId: A,
          sample: b,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
          commentPrefix: m,
          columnMap: P,
          contentMetadataRules: J
        }), Y(await r.hubQuery(`industrial/preview-result/${A}`));
      } catch (P) {
        re(P instanceof Error ? P.message : String(P));
      }
    }
  }, [O, m, $, r, a, b, y]);
  return /* @__PURE__ */ E(W, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(W, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ f(D, { type: "primary", onClick: () => j(), children: "新建文件配置" })
    ] }),
    ee && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: ee }),
    U && /* @__PURE__ */ E(W, { children: [
      /* @__PURE__ */ E(z.Text, { type: "secondary", children: [
        "来自采集配置：定位格式 ",
        U
      ] }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => F(""), children: "显示全部格式" })
    ] }),
    /* @__PURE__ */ f(
      je,
      {
        rowKey: "id",
        dataSource: U ? t.filter((P) => P.id === U) : t,
        pagination: !1,
        columns: [
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (P, J) => /* @__PURE__ */ f(D, { size: "small", onClick: () => j(J), children: "编辑" }) }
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
        onCancel: () => i(null),
        onOk: () => void se(),
        children: a && /* @__PURE__ */ E(W, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "配置名称",
              placeholder: "配置名称",
              value: a.name,
              onChange: (P) => i({ ...a, name: P.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "文件匹配规则",
              placeholder: "文件匹配，例如 *.csv",
              value: a.fileNamePattern,
              onChange: (P) => i({ ...a, fileNamePattern: P.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "文件格式",
              placeholder: "csv / excel / json",
              value: a.format,
              onChange: (P) => i({ ...a, format: P.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "分隔符",
              placeholder: "分隔符",
              value: a.delimiter,
              onChange: (P) => i({ ...a, delimiter: P.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "编码",
              placeholder: "编码",
              value: a.encoding,
              onChange: (P) => i({ ...a, encoding: P.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Ur,
            {
              "aria-label": "首行为表头",
              checked: a.hasHeader,
              onChange: (P) => i({ ...a, hasHeader: P })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "字段映射",
              placeholder: "目标字段=来源字段，逗号分隔",
              value: s,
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
              onChange: (P) => i({ ...a, directoryPattern: P.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "日期文件模板",
              placeholder: "yyyyMMdd-*.csv / 留空按文件名解析",
              value: a.datePattern,
              onChange: (P) => i({ ...a, datePattern: P.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Ur,
            {
              "aria-label": "单文件模式",
              checked: a.flat,
              onChange: (P) => i({ ...a, flat: P })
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
              onChange: (P) => S(P.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "无表头列映射",
              placeholder: "目标字段=Column1,目标字段=Column2",
              value: O,
              onChange: (P) => I(P.target.value)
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
          /* @__PURE__ */ f(D, { size: "small", onClick: () => void H(), children: "试解析样本" }),
          N && /* @__PURE__ */ E("div", { "data-testid": "profile-trial-result", children: [
            /* @__PURE__ */ E(z.Text, { type: "secondary", children: [
              "前 20 行中解析 ",
              N.count,
              " 行，告警 ",
              N.warnings
            ] }),
            /* @__PURE__ */ f(
              je,
              {
                rowKey: "__index",
                size: "small",
                pagination: !1,
                dataSource: (N.records ?? []).map((P, J) => ({ ...P, __index: J })),
                columns: [...new Set((N.records ?? []).flatMap((P) => Object.keys(P)))].filter((P) => P !== "__index").map((P) => ({ title: P, dataIndex: P, key: P }))
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
const Xr = (e) => {
  const r = Be(e);
  return Array.isArray(r) ? r : [];
}, vI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
}), bp = [
  { title: "机台", dataIndex: "machineId" },
  { title: "文件格式", dataIndex: "fileProfileId" },
  { title: "来源资源", dataIndex: "sourceResourceId" },
  { title: "来源解析", dataIndex: "sourceResolution" },
  { title: "结果", dataIndex: "status" }
];
function yI({ block: e, ctx: r }) {
  var ju, Fu, zu, Bu, Gu, Uu, Ku, Vu, Hu, Wu, Qu, Yu, Ju, Xu, Zu, el, rl;
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C([]), [l, d] = C([]), [p, g] = C([]), [y, v] = C([]), [m, S] = C(), [O, I] = C(1), [$, B] = C("resource-{machine}"), [b, R] = C([]), [N, Y] = C(""), [U, F] = C(""), [ee, re] = C(null), [ie, j] = C(""), [se, H] = C(""), [P, J] = C(null), [A, q] = C("manual"), [T, V] = C(""), [Q, we] = C(""), [Se, xe] = C(""), [dr, Fr] = C(""), [Ar, zr] = C(""), [fr, Cr] = C(""), [Ge, ge] = C(null), [Ve, de] = C(null), [fe, ze] = C(null), [Ie, Ze] = C(1), [He, Oe] = C(""), [te, $e] = C(null), [Ue, he] = C(null), [We, hr] = C(""), [or, qr] = C(""), [tr, nr] = C(), [Ne, Yt] = C(), [Or, Jt] = C(), [Br, Xt] = C(""), [Yr, Zt] = C("machine maintenance"), [gt, ae] = C(null), [Qe, me] = C(!1), Re = L(async () => {
    try {
      n(Xr(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/bindings")));
      const h = Xr(await r.hubQuery("industrial/machines"));
      i(h), g((x) => x.filter((K) => h.some((be) => be.id === K))), o(Xr(await r.hubQuery("industrial/file-profiles"))), c(Xr(await r.hubQuery("industrial/workflows"))), d(Xr(await r.hubQuery("industrial/resources")));
      try {
        J(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (h) {
      ae(h instanceof Error ? h.message : String(h));
    }
  }, [e == null ? void 0 : e.query, r]);
  Pe(() => {
    Re();
  }, [Re]), Pe(() => {
    const h = new URLSearchParams(window.location.search).get("machineId");
    h && g((x) => x.includes(h) ? x : [...x, h]);
  }, []);
  const _ = (h, x) => `${h}:${x}`, k = Sr(
    () => p.flatMap((h) => y.map((x) => _(h, x))),
    [p, y]
  ), X = Sr(
    () => new Set(fr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean)),
    [fr]
  ), Z = Sr(
    () => new Set(k.filter((h) => !X.has(h))),
    [k, X]
  ), oe = Sr(
    () => [...new Set(a.map((h) => h.group).filter(Boolean))].sort(),
    [a]
  ), le = Sr(
    () => a.filter((h) => p.includes(h.id) && (!or || h.group === or)),
    [or, p, a]
  ), Te = L((h) => {
    const x = [...X].filter((be) => !k.includes(be)), K = k.filter((be) => !h.has(be));
    Cr([.../* @__PURE__ */ new Set([...x, ...K])].join(","));
  }, [k, X]), ye = L((h, x) => {
    const K = new Set(Z), be = _(h, x);
    K.has(be) ? K.delete(be) : K.add(be), Te(K);
  }, [Z, Te]), ve = L(() => {
    if (!tr || !Ne || tr === Ne) return;
    const h = new Set(Z);
    for (const x of y)
      Z.has(_(tr, x)) ? h.add(_(Ne, x)) : h.delete(_(Ne, x));
    Te(h);
  }, [tr, Ne, y, Z, Te]), Ce = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, ar = L((h) => {
    $e({ ...h }), hr(Object.entries(h.parameters ?? {}).map(([x, K]) => `${x}=${K}`).join(";")), ae(null);
  }, []), Jg = L(async () => {
    var h, x, K, be, Ye;
    if (te) {
      me(!0), ae(null);
      try {
        await r.hubCommand("industrial/save-binding", {
          id: te.id,
          name: te.name,
          workflowId: te.workflowId,
          workflowVersion: Number(te.workflowVersion) || 1,
          machineId: te.machineId,
          fileProfileId: te.fileProfileId,
          sourceResourceId: te.sourceResourceId,
          targetResourceIds: te.targetResourceIds ?? [],
          triggerKind: ((h = te.trigger) == null ? void 0 : h.kind) ?? "manual",
          cron: ((x = te.trigger) == null ? void 0 : x.cron) ?? null,
          eventName: ((K = te.trigger) == null ? void 0 : K.eventName) ?? null,
          timezone: ((Ye = (be = te.trigger) == null ? void 0 : be.config) == null ? void 0 : Ye.timezone) ?? null,
          parameters: Object.fromEntries(We.split(";").map((ue) => ue.split("=")).filter((ue) => ue.length === 2 && ue[0].trim() && ue[1].trim()).map((ue) => [ue[0].trim(), ue[1].trim()])),
          enabled: te.enabled
        }), $e(null), await Re();
      } catch (ue) {
        ae(ue instanceof Error ? ue.message : String(ue));
      } finally {
        me(!1);
      }
    }
  }, [We, r, te, Re]), Du = L(async (h) => {
    if (!Or || !/^\d{4}-\d{2}-\d{2}$/.test(Br)) {
      ae("请选择绑定并输入 yyyy-MM-dd 日期");
      return;
    }
    me(!0), ae(null);
    try {
      await r.hubCommand(h, {
        bindingId: Or,
        date: Br,
        reason: Yr
      }), await Re();
    } catch (x) {
      ae(x instanceof Error ? x.message : String(x));
    } finally {
      me(!1);
    }
  }, [r, Re, Or, Br, Yr]), Mu = () => {
    if (A !== "schedule") return null;
    const h = T.trim().split(/\s+/).filter(Boolean);
    if (h.length < 5 || h.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      Q.trim() && new Intl.DateTimeFormat("en-US", { timeZone: Q.trim() });
    } catch {
      return `无效的时区：${Q}`;
    }
    return null;
  }, vt = L(() => ({
    machineIds: p,
    fileProfileIds: y,
    workflowId: m,
    workflowVersion: O,
    sourceResourcePattern: $,
    targetResourceIds: b,
    triggerKind: A,
    cron: T || null,
    timezone: Q || null,
    parameters: Object.fromEntries(Ar.split(";").map((h) => h.split("=")).filter((h) => h.length === 2 && h[0].trim() && h[1].trim()).map((h) => [h[0].trim(), h[1].trim()])),
    exclusions: fr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean),
    // Explicit relation set: only checked matrix cells become bindings.
    combinations: [...Z].map((h) => {
      const [x, K] = h.split(":");
      return { machineId: x, fileProfileId: K };
    })
  }), [
    T,
    fr,
    p,
    y,
    Ar,
    Z,
    $,
    b,
    Q,
    A,
    O,
    m
  ]), yt = L(async (h) => {
    const x = Ce();
    await r.hubCommand("industrial/preview-combinations", { ...h, requestId: x });
    const K = await r.hubQuery(`industrial/preview-result/${x}`);
    return ge(K), K;
  }, [r]), Xg = L(async () => {
    var K, be, Ye;
    if (!m || p.length === 0 || y.length === 0 || b.length === 0) {
      ae("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const h = Mu();
    if (h) {
      ae(h);
      return;
    }
    const x = vt();
    me(!0), ae(null);
    try {
      const ue = await yt(x);
      if ((((K = ue == null ? void 0 : ue.errors) == null ? void 0 : K.length) ?? 0) > 0 || (((be = ue == null ? void 0 : ue.missing) == null ? void 0 : be.length) ?? 0) > 0 || (((Ye = ue == null ? void 0 : ue.conflicts) == null ? void 0 : Ye.length) ?? 0) > 0) {
        ae("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((ue == null ? void 0 : ue.create) ?? 0) === 0) {
        ae("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      he({ payload: x, report: ue });
    } catch (ue) {
      ae(ue instanceof Error ? ue.message : String(ue));
    } finally {
      me(!1);
    }
  }, [vt, p, y, yt, b, m]), Zg = L(async () => {
    if (Ue) {
      me(!0), ae(null);
      try {
        await r.hubCommand("industrial/create-combinations", Ue.payload), he(null), await Re();
      } catch (h) {
        ae(h instanceof Error ? h.message : String(h));
      } finally {
        me(!1);
      }
    }
  }, [r, Re, Ue]), ev = L(async (h, x) => {
    me(!0), ae(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: h.id, enabled: x }), await Re();
    } catch (K) {
      ae(K instanceof Error ? K.message : String(K));
    } finally {
      me(!1);
    }
  }, [r, Re]), $u = L(async (h, x) => {
    me(!0), ae(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: h.id,
        lookbackDays: x
      }), J(await r.hubQuery("industrial/binding-status"));
    } catch (K) {
      ae(K instanceof Error ? K.message : String(K));
    } finally {
      me(!1);
    }
  }, [r]), rv = L(async () => {
    me(!0), ae(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: Se }), xe(""), await Re();
    } catch (h) {
      ae(h instanceof Error ? h.message : String(h));
    } finally {
      me(!1);
    }
  }, [r, Re, Se]), tv = L(async () => {
    me(!0), ae(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: dr }), Fr(""), await Re();
    } catch (h) {
      ae(h instanceof Error ? h.message : String(h));
    } finally {
      me(!1);
    }
  }, [r, Re, dr]), en = L(async (h, x) => {
    if (x) {
      me(!0), ae(null);
      try {
        const K = h === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${h}`;
        await r.hubCommand(K, { xlsx: await vI(x) }), await Re();
      } catch (K) {
        ae(K instanceof Error ? K.message : String(K));
      } finally {
        me(!1);
      }
    }
  }, [r, Re]), nv = L(async () => {
    const h = Mu();
    if (h) {
      ae(h);
      return;
    }
    me(!0), ae(null);
    try {
      await yt(vt());
    } catch (x) {
      ae(x instanceof Error ? x.message : String(x));
    } finally {
      me(!1);
    }
  }, [vt, yt]), av = L(async () => {
    me(!0), ae(null);
    try {
      const h = Ce();
      await r.hubCommand("industrial/preview-import", { csv: dr, requestId: h }), de(await r.hubQuery(`industrial/preview-result/${h}`));
    } catch (h) {
      ae(h instanceof Error ? h.message : String(h));
    } finally {
      me(!1);
    }
  }, [r, dr]), iv = L(async () => {
    me(!0), ae(null);
    try {
      const h = t.filter((x) => x.workflowId === m).map((x) => x.id);
      await r.hubCommand("industrial/upgrade-binding-version", { ids: h, version: Ie }), await Re();
    } catch (h) {
      ae(h instanceof Error ? h.message : String(h));
    } finally {
      me(!1);
    }
  }, [t, r, Re, Ie, m]), sv = L(async () => {
    me(!0), ae(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: N }), Y(""), await Re();
    } catch (h) {
      ae(h instanceof Error ? h.message : String(h));
    } finally {
      me(!1);
    }
  }, [r, N, Re]), ov = L(async () => {
    ae(null);
    try {
      const h = await r.hubQuery("industrial/export-config"), x = (h == null ? void 0 : h.data) ?? h, K = JSON.stringify(x, null, 2);
      F(K), re(x);
      const be = new Blob([K], { type: "application/json" }), Ye = window.URL.createObjectURL(be), ue = document.createElement("a");
      ue.href = Ye, ue.download = `gocordis-industrial-config-v${(x == null ? void 0 : x.formatVersion) ?? 1}.json`, ue.click(), window.URL.revokeObjectURL(Ye);
    } catch (h) {
      ae(h instanceof Error ? h.message : String(h));
    }
  }, [r]), Lu = (h) => {
    const x = {};
    for (const K of h.split(/[\n,;]/)) {
      const [be, Ye] = K.split("=").map((ue) => ue == null ? void 0 : ue.trim());
      be && Ye && (x[be] = Ye);
    }
    return x;
  }, uv = L(async (h) => {
    if (h) {
      ae(null);
      try {
        const x = await h.text();
        F(x), re(JSON.parse(x));
      } catch (x) {
        ae(x instanceof Error ? x.message : String(x));
      }
    }
  }, []), lv = L(async () => {
    me(!0), ae(null), ze(null);
    try {
      const h = JSON.parse(U), x = Lu(ie), K = Lu(se);
      Object.keys(x).length > 0 && (h.resourceMap = { ...h.resourceMap ?? {}, ...x }), Object.keys(K).length > 0 && (h.credentialMap = { ...h.credentialMap ?? {}, ...K });
      const be = Ce();
      await r.hubCommand("industrial/import-config", { ...h, requestId: be }), ze(await r.hubQuery(`industrial/preview-result/${be}`)), await Re();
    } catch (h) {
      ae(h instanceof Error ? h.message : String(h));
    } finally {
      me(!1);
    }
  }, [r, se, Re, U, ie]);
  return /* @__PURE__ */ E(W, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "采集任务绑定" }),
    gt && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: gt }),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "1. 选择采集配置" }),
    /* @__PURE__ */ E(W, { wrap: !0, children: [
      /* @__PURE__ */ f(
        qe,
        {
          "aria-label": "选择工作流",
          placeholder: "选择已发布工作流",
          value: m || void 0,
          style: { minWidth: 240 },
          onChange: (h) => {
            S(h);
            const x = u.find((K) => K.workflowId === h);
            x && I(Number(x.version) || 1);
          },
          options: u.map((h) => ({
            value: h.workflowId,
            label: `${h.name} (v${h.version})`
          }))
        }
      ),
      /* @__PURE__ */ f(
        qe,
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
        qe,
        {
          "aria-label": "选择文件格式",
          mode: "multiple",
          allowClear: !0,
          placeholder: "选择文件格式",
          value: y,
          style: { minWidth: 260 },
          onChange: (h) => v(h),
          options: s.map((h) => ({ value: h.id, label: h.name }))
        }
      )
    ] }),
    /* @__PURE__ */ E(z.Text, { type: "secondary", children: [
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
    /* @__PURE__ */ E(W, { wrap: !0, children: [
      /* @__PURE__ */ f(
        qe,
        {
          "aria-label": "维护绑定",
          allowClear: !0,
          placeholder: "选择绑定以管理业务日期",
          value: Or,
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
          value: Br,
          onChange: (h) => Xt(h.target.value)
        }
      ),
      /* @__PURE__ */ f(
        G,
        {
          "aria-label": "维护原因",
          value: Yr,
          onChange: (h) => Zt(h.target.value)
        }
      ),
      /* @__PURE__ */ f(
        D,
        {
          size: "small",
          loading: Qe,
          onClick: () => void Du("industrial/mark-date-maintenance"),
          children: "标记维护日"
        }
      ),
      /* @__PURE__ */ f(
        D,
        {
          size: "small",
          loading: Qe,
          onClick: () => void Du("industrial/reopen-date"),
          children: "重开日期"
        }
      )
    ] }),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "2. 设备 × 格式关系（显式组合）" }),
    /* @__PURE__ */ f(z.Text, { type: "secondary", children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
    /* @__PURE__ */ E(W, { wrap: !0, children: [
      /* @__PURE__ */ f(
        qe,
        {
          "aria-label": "设备分组筛选",
          allowClear: !0,
          placeholder: "全部设备分组",
          value: or || void 0,
          style: { width: 200 },
          onChange: (h) => qr(h ?? ""),
          options: oe.map((h) => ({ value: h, label: h }))
        }
      ),
      /* @__PURE__ */ f(D, { size: "small", disabled: !or, onClick: () => qr(""), children: "清除分组" }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => Te(new Set(k)), children: "全选关系" }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => Te(/* @__PURE__ */ new Set()), children: "清空关系" }),
      /* @__PURE__ */ f(
        qe,
        {
          "aria-label": "复制来源设备",
          allowClear: !0,
          placeholder: "复制来源设备",
          value: tr,
          onChange: (h) => nr(h),
          options: p.map((h) => {
            var x;
            return { value: h, label: ((x = a.find((K) => K.id === h)) == null ? void 0 : x.name) ?? h };
          })
        }
      ),
      /* @__PURE__ */ f(
        qe,
        {
          "aria-label": "复制目标设备",
          allowClear: !0,
          placeholder: "复制目标设备",
          value: Ne,
          onChange: (h) => Yt(h),
          options: p.map((h) => {
            var x;
            return { value: h, label: ((x = a.find((K) => K.id === h)) == null ? void 0 : x.name) ?? h };
          })
        }
      ),
      /* @__PURE__ */ f(
        D,
        {
          size: "small",
          disabled: !tr || !Ne || tr === Ne,
          onClick: ve,
          children: "复制设备关系"
        }
      )
    ] }),
    /* @__PURE__ */ f("div", { "data-testid": "binding-relation-matrix", style: { overflowX: "auto" }, children: /* @__PURE__ */ E("table", { style: { borderCollapse: "collapse", width: "100%", fontSize: 12 }, children: [
      /* @__PURE__ */ f("thead", { children: /* @__PURE__ */ E("tr", { children: [
        /* @__PURE__ */ f("th", { style: { textAlign: "left", padding: 4 }, children: "设备 / 格式" }),
        y.map((h) => {
          var x;
          return /* @__PURE__ */ f("th", { style: { padding: 4 }, children: ((x = s.find((K) => K.id === h)) == null ? void 0 : x.name) ?? h }, h);
        })
      ] }) }),
      /* @__PURE__ */ f("tbody", { children: le.map((h) => /* @__PURE__ */ E("tr", { "data-testid": `relation-row-${h.id}`, children: [
        /* @__PURE__ */ E("td", { style: { padding: 4, whiteSpace: "nowrap" }, children: [
          h.name,
          " ",
          /* @__PURE__ */ E(z.Text, { type: "secondary", children: [
            "(",
            h.group || "未分组",
            ")"
          ] })
        ] }),
        y.map((x) => {
          var Ye;
          const K = _(h.id, x), be = Z.has(K);
          return /* @__PURE__ */ f("td", { style: { textAlign: "center", padding: 4 }, children: /* @__PURE__ */ f(
            "input",
            {
              type: "checkbox",
              "aria-label": `${h.name} 使用 ${((Ye = s.find((ue) => ue.id === x)) == null ? void 0 : Ye.name) ?? x}`,
              checked: be,
              onChange: () => ye(h.id, x)
            }
          ) }, x);
        })
      ] }, h.id)) })
    ] }) }),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "3. 采集流程与参数" }),
    /* @__PURE__ */ E("details", { open: !0, children: [
      /* @__PURE__ */ f("summary", { children: "高级：直接编辑工作流 ID、模板版本、来源资源模板等字段" }),
      /* @__PURE__ */ E(W, { wrap: !0, children: [
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "工作流 ID",
            placeholder: "工作流 ID",
            value: m ?? "",
            onChange: (h) => S(h.target.value)
          }
        ),
        /* @__PURE__ */ f(
          ot,
          {
            "aria-label": "模板版本",
            min: 1,
            value: O,
            onChange: (h) => I(Number(h) || 1)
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
        /* @__PURE__ */ E(
          "select",
          {
            "aria-label": "绑定触发策略",
            value: A,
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
            onChange: (h) => V(h.target.value)
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "绑定时区",
            placeholder: "时区（可选，如 Asia/Shanghai）",
            value: Q,
            onChange: (h) => we(h.target.value)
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
            value: Ar,
            onChange: (h) => zr(h.target.value)
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "例外规则",
            placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
            value: fr,
            onChange: (h) => Cr(h.target.value)
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "4. 预览并创建" }),
    /* @__PURE__ */ E(W, { wrap: !0, children: [
      /* @__PURE__ */ f(D, { size: "small", onClick: () => g(a.map((h) => h.id)), children: "全选机台" }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => v(s.map((h) => h.id)), children: "全选文件配置" }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => {
        Cr([...X].filter((h) => !k.includes(h)).join(",")), g([]), v([]);
      }, children: "清空范围" })
    ] }),
    /* @__PURE__ */ E(W, { wrap: !0, children: [
      /* @__PURE__ */ f(D, { type: "primary", loading: Qe, onClick: () => void Xg(), children: "生成绑定" }),
      /* @__PURE__ */ f(D, { loading: Qe, onClick: () => void nv(), children: "预览绑定" }),
      /* @__PURE__ */ f(D, { loading: Qe, onClick: () => void av(), children: "预览导入" })
    ] }),
    Ge && /* @__PURE__ */ f(
      Le,
      {
        type: "info",
        showIcon: !0,
        "data-testid": "binding-preview-report",
        message: `批量预览：${Ge.total} 组合，创建 ${Ge.create}`,
        description: `冲突 ${((ju = Ge.conflicts) == null ? void 0 : ju.length) ?? 0}；缺失 ${((Fu = Ge.missing) == null ? void 0 : Fu.length) ?? 0}；错误 ${((zu = Ge.errors) == null ? void 0 : zu.length) ?? 0}`
      }
    ),
    ((Bu = Ge == null ? void 0 : Ge.items) == null ? void 0 : Bu.length) > 0 && /* @__PURE__ */ f(
      je,
      {
        rowKey: "bindingId",
        size: "small",
        pagination: !1,
        "data-testid": "binding-preview-items",
        dataSource: Ge.items,
        columns: bp
      }
    ),
    Ve && /* @__PURE__ */ f(
      Le,
      {
        type: (Gu = Ve.errors) != null && Gu.length ? "warning" : "success",
        showIcon: !0,
        "data-testid": "import-preview-report",
        message: `导入预览：${Ve.valid ?? 0}/${Ve.total ?? 0} 行有效`,
        description: (Ve.errors ?? []).map((h, x) => /* @__PURE__ */ E("div", { "data-testid": `import-error-row-${h.row}`, children: [
          "第 ",
          h.row,
          " 行：",
          h.message
        ] }, x))
      }
    ),
    /* @__PURE__ */ E(W, { wrap: !0, children: [
      /* @__PURE__ */ f(
        ot,
        {
          "aria-label": "升级到模板版本",
          min: 1,
          value: Ie,
          onChange: (h) => Ze(Number(h) || 1)
        }
      ),
      /* @__PURE__ */ f(D, { loading: Qe, onClick: () => void iv(), children: "升级当前工作流绑定版本" })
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
    /* @__PURE__ */ f(D, { loading: Qe, onClick: () => void sv(), children: "导入机台" }),
    /* @__PURE__ */ E("details", { open: !0, children: [
      /* @__PURE__ */ f("summary", { children: "更多批量导入：文件格式、采集绑定、Excel 与配置包" }),
      /* @__PURE__ */ f(
        G.TextArea,
        {
          "aria-label": "文件配置 CSV",
          rows: 3,
          value: Se,
          placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
          onChange: (h) => xe(h.target.value)
        }
      ),
      /* @__PURE__ */ f(D, { loading: Qe, onClick: () => void rv(), children: "导入文件配置" }),
      /* @__PURE__ */ f(
        G.TextArea,
        {
          "aria-label": "绑定 CSV",
          rows: 3,
          value: dr,
          placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
          onChange: (h) => Fr(h.target.value)
        }
      ),
      /* @__PURE__ */ f(D, { loading: Qe, onClick: () => void tv(), children: "导入采集绑定" }),
      /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
      /* @__PURE__ */ E(W, { wrap: !0, children: [
        /* @__PURE__ */ E("label", { children: [
          "机台 Excel",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".xlsx",
              "aria-label": "机台 Excel 文件",
              onChange: (h) => {
                var x;
                return void en("machines", (x = h.target.files) == null ? void 0 : x[0]);
              }
            }
          )
        ] }),
        /* @__PURE__ */ E("label", { children: [
          "文件配置 Excel",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".xlsx",
              "aria-label": "文件配置 Excel 文件",
              onChange: (h) => {
                var x;
                return void en("profiles", (x = h.target.files) == null ? void 0 : x[0]);
              }
            }
          )
        ] }),
        /* @__PURE__ */ E("label", { children: [
          "采集绑定 Excel",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".xlsx",
              "aria-label": "绑定 Excel 文件",
              onChange: (h) => {
                var x;
                return void en("bindings", (x = h.target.files) == null ? void 0 : x[0]);
              }
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
      /* @__PURE__ */ E(W, { wrap: !0, children: [
        /* @__PURE__ */ f(D, { onClick: () => void ov(), children: "导出配置" }),
        /* @__PURE__ */ f(D, { loading: Qe, onClick: () => void lv(), children: "导入配置" }),
        /* @__PURE__ */ E("label", { children: [
          "上传配置文件",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".json,application/json",
              "aria-label": "上传配置文件",
              onChange: (h) => {
                var x;
                return void uv((x = h.target.files) == null ? void 0 : x[0]);
              }
            }
          )
        ] })
      ] }),
      fe && /* @__PURE__ */ f(
        Le,
        {
          type: "warning",
          showIcon: !0,
          "data-testid": "config-import-report",
          message: `配置导入：工作流 ${fe.workflows ?? 0} · 机台 ${fe.machines ?? 0} · 资源 ${fe.resources ?? 0} · 绑定 ${fe.bindings ?? 0}`,
          description: fe.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : fe.message
        }
      ),
      (ee == null ? void 0 : ee.dependencies) && /* @__PURE__ */ f(
        Le,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "package-dependencies",
          message: `配置包 v${ee.formatVersion ?? 1} · ${ee.dependencies.length} 项依赖`,
          description: ee.dependencies.map((h, x) => /* @__PURE__ */ E("div", { children: [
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
          value: ie,
          onChange: (h) => j(h.target.value)
        }
      ),
      /* @__PURE__ */ f(
        G,
        {
          "aria-label": "凭证别名映射",
          placeholder: "旧凭证ID=新凭证ID",
          value: se,
          onChange: (h) => H(h.target.value)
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
    /* @__PURE__ */ E(z.Text, { type: "secondary", children: [
      "全局诊断：最近 ",
      ((Uu = P == null ? void 0 : P.runs) == null ? void 0 : Uu.length) ?? 0,
      " 次运行， 失败交付 ",
      ((P == null ? void 0 : P.deliveries) ?? []).filter((h) => h.status === "Failed").length,
      " 条（不按绑定归属拆分）"
    ] }),
    /* @__PURE__ */ f(
      G,
      {
        "aria-label": "绑定筛选",
        placeholder: "按绑定名称/ID筛选",
        value: He,
        onChange: (h) => Oe(h.target.value)
      }
    ),
    /* @__PURE__ */ f(
      je,
      {
        rowKey: "id",
        dataSource: t.filter((h) => {
          const x = He.trim().toLocaleLowerCase();
          return x ? [
            h.id,
            h.name,
            h.machineId,
            h.fileProfileId,
            h.workflowId,
            h.workflowVersion,
            h.sourceResourceId,
            ...h.targetResourceIds ?? [],
            ...Object.entries(h.parameters ?? {}).flatMap(([K, be]) => [K, String(be)]),
            h.enabled ? "恢复" : "暂停"
          ].some((K) => String(K ?? "").toLocaleLowerCase().includes(x)) : !0;
        }),
        pagination: { pageSize: 20 },
        columns: [
          { title: "绑定", dataIndex: "name" },
          { title: "机台", dataIndex: "machineId" },
          { title: "文件配置", dataIndex: "fileProfileId" },
          { title: "模板版本", dataIndex: "workflowVersion" },
          { title: "运行参数", key: "parameters", render: (h, x) => /* @__PURE__ */ f("span", { "data-testid": `binding-parameters-${x.id}`, children: Object.entries(x.parameters ?? {}).map(([K, be]) => `${K}=${be}`).join(";") || "—" }) },
          { title: "状态", dataIndex: "enabled", render: (h, x) => /* @__PURE__ */ E(W, { children: [
            /* @__PURE__ */ f(D, { size: "small", onClick: () => ar(x), children: "编辑" }),
            /* @__PURE__ */ f(D, { size: "small", onClick: () => void ev(x, !x.enabled), children: x.enabled ? "暂停" : "恢复" }),
            /* @__PURE__ */ f(D, { size: "small", onClick: () => void $u(x, 7), children: "补采 7 天" }),
            /* @__PURE__ */ f(D, { size: "small", onClick: () => void $u(x, 1), children: "运行" })
          ] }) },
          { title: "关联对象", key: "links", render: (h, x) => /* @__PURE__ */ E(W, { size: 2, children: [
            /* @__PURE__ */ f(D, { size: "small", onClick: () => {
              window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(x.workflowId)}`;
            }, children: "流程" }),
            /* @__PURE__ */ f(D, { size: "small", onClick: () => {
              window.location.href = `/industrial/machines?machineId=${encodeURIComponent(x.machineId)}`;
            }, children: "设备" }),
            /* @__PURE__ */ f(D, { size: "small", onClick: () => {
              window.location.href = `/industrial/file-profiles?profileId=${encodeURIComponent(x.fileProfileId)}`;
            }, children: "格式" }),
            /* @__PURE__ */ f(D, { size: "small", onClick: () => {
              window.location.href = `/industrial/executions?workflowId=${encodeURIComponent(x.workflowId)}`;
            }, children: "诊断" })
          ] }) },
          { title: "排障", key: "diagnostics", render: (h, x) => {
            const K = ((P == null ? void 0 : P.runs) ?? []).filter((be) => be.workflowId === x.workflowId);
            return /* @__PURE__ */ f(z.Text, { style: { fontSize: 11 }, children: K.length ? `最近运行 ${K[0].status}` : "暂无运行" });
          } }
        ]
      }
    ),
    /* @__PURE__ */ f(
      br,
      {
        open: Ue !== null,
        "data-testid": "binding-create-confirm",
        title: "确认创建采集绑定",
        okText: "确认创建",
        cancelText: "取消",
        onCancel: () => he(null),
        onOk: () => void Zg(),
        width: 880,
        confirmLoading: Qe,
        children: Ue && /* @__PURE__ */ E(W, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            Le,
            {
              type: "info",
              showIcon: !0,
              message: `即将创建 ${((Ku = Ue.report) == null ? void 0 : Ku.create) ?? 0} 条绑定，共 ${((Vu = Ue.report) == null ? void 0 : Vu.total) ?? 0} 个组合`,
              description: `冲突 ${((Wu = (Hu = Ue.report) == null ? void 0 : Hu.conflicts) == null ? void 0 : Wu.length) ?? 0}；缺失 ${((Yu = (Qu = Ue.report) == null ? void 0 : Qu.missing) == null ? void 0 : Yu.length) ?? 0}；错误 ${((Xu = (Ju = Ue.report) == null ? void 0 : Ju.errors) == null ? void 0 : Xu.length) ?? 0}`
            }
          ),
          /* @__PURE__ */ f(
            je,
            {
              rowKey: "bindingId",
              size: "small",
              pagination: !1,
              "data-testid": "binding-create-items",
              dataSource: ((Zu = Ue.report) == null ? void 0 : Zu.items) ?? [],
              columns: bp
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ f(
      br,
      {
        open: te !== null,
        title: "编辑采集绑定",
        okText: "保存绑定",
        cancelText: "取消",
        onCancel: () => $e(null),
        onOk: () => void Jg(),
        width: 720,
        confirmLoading: Qe,
        children: te && /* @__PURE__ */ E(W, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "绑定名称",
              value: te.name ?? "",
              onChange: (h) => $e({ ...te, name: h.target.value })
            }
          ),
          /* @__PURE__ */ f(
            qe,
            {
              "aria-label": "编辑工作流",
              value: te.workflowId || void 0,
              onChange: (h) => $e({ ...te, workflowId: h }),
              options: u.map((h) => ({ value: h.workflowId, label: `${h.name} (v${h.version})` }))
            }
          ),
          /* @__PURE__ */ f(
            ot,
            {
              "aria-label": "编辑工作流版本",
              min: 1,
              value: Number(te.workflowVersion) || 1,
              onChange: (h) => $e({
                ...te,
                workflowVersion: Number(h) || 1
              })
            }
          ),
          /* @__PURE__ */ f(
            qe,
            {
              "aria-label": "编辑机台",
              value: te.machineId || void 0,
              options: a.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => $e({ ...te, machineId: h })
            }
          ),
          /* @__PURE__ */ f(
            qe,
            {
              "aria-label": "编辑文件格式",
              value: te.fileProfileId || void 0,
              options: s.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => $e({ ...te, fileProfileId: h })
            }
          ),
          /* @__PURE__ */ f(
            qe,
            {
              "aria-label": "编辑来源资源",
              value: te.sourceResourceId || void 0,
              options: l.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => $e({ ...te, sourceResourceId: h })
            }
          ),
          /* @__PURE__ */ f(
            qe,
            {
              "aria-label": "编辑目标资源",
              mode: "multiple",
              value: te.targetResourceIds ?? [],
              options: l.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => $e({ ...te, targetResourceIds: h })
            }
          ),
          /* @__PURE__ */ f(
            qe,
            {
              "aria-label": "编辑触发策略",
              value: ((el = te.trigger) == null ? void 0 : el.kind) ?? "manual",
              onChange: (h) => $e({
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
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "编辑 Cron",
              value: ((rl = te.trigger) == null ? void 0 : rl.cron) ?? "",
              placeholder: "定时策略的 cron",
              onChange: (h) => $e({
                ...te,
                trigger: { ...te.trigger, cron: h.target.value || null }
              })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "编辑运行参数",
              value: We,
              placeholder: "key=value;key2=value2",
              onChange: (h) => hr(h.target.value)
            }
          )
        ] })
      }
    )
  ] });
}
const mI = `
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
function bI(e) {
  cv(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = mI, document.head.appendChild(r));
  const t = ({ ctx: i }) => au(eI, { ctx: i });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (i, s) => {
    const o = ({ block: u, ctx: c }) => au(s, { block: u, ctx: c });
    return o.displayName = i, e.blocks.register(i, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", rI),
    n("industrial-resource-console", aI),
    n("industrial-credential-console", iI),
    n("industrial-execution-center", sI),
    n("industrial-file-details", oI),
    n("industrial-machine-console", lI),
    n("industrial-collection-wizard", fI),
    n("industrial-file-profiles", gI),
    n("industrial-binding-console", yI)
  ];
  return () => {
    for (const i of a) i == null || i();
    r == null || r.remove();
  };
}
export {
  ey as g,
  bI as r
};
