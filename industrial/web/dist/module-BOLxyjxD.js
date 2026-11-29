let rt = null;
function dv(e) {
  rt = e;
}
function Qe() {
  if (!rt && typeof globalThis < "u" && (rt = globalThis.__CORDIS_CONSOLE ?? null), !rt)
    throw new Error("[industrial-designer] console facade is not available");
  return rt;
}
const f = (...e) => Qe().jsxRuntime.jsx(...e), E = (...e) => Qe().jsxRuntime.jsxs(...e), kr = (e) => Qe().jsxRuntime.jsx(Qe().jsxRuntime.Fragment, e), au = (...e) => Qe().React.createElement(...e), L = (...e) => Qe().React.useCallback(...e), ke = (...e) => Qe().React.useEffect(...e), Rr = (...e) => Qe().React.useMemo(...e), Fe = (...e) => Qe().React.useRef(...e), C = (...e) => Qe().React.useState(...e), Ce = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, s) => a == null ? void 0 : a[s], Qe().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return au(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, $e = Ce("Alert"), M = Ce("Button"), al = Ce("Divider"), fv = Ce("Drawer"), Ip = Ce("Empty"), iu = Object.assign(Ce("Form"), {
  Item: Ce("Form.Item"),
  useForm: (...e) => Qe().antd.Form.useForm(...e)
}), G = Object.assign(Ce("Input"), {
  Number: Ce("InputNumber"),
  TextArea: Ce("Input.TextArea"),
  Password: Ce("Input.Password")
}), Ur = Ce("InputNumber"), hv = Object.assign(Ce("Layout"), {
  Header: Ce("Layout.Header"),
  Content: Ce("Layout.Content")
}), wr = Ce("Modal"), Re = Ce("Select"), V = Ce("Space"), Cp = Ce("Spin"), Vr = Ce("Switch"), Le = Ce("Table"), rr = Ce("Tag"), F = Object.assign(Ce("Typography"), {
  Title: Ce("Typography.Title"),
  Text: Ce("Typography.Text"),
  Paragraph: Ce("Typography.Paragraph")
}), pv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = Qe().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), qp = 148, Ep = 46, il = {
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
}, sl = (e) => il[e] ?? il[e.split(".")[0]] ?? "#4d6bfe";
function Sp(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function gv(e, r = /* @__PURE__ */ new Map(), t, n) {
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
          fill: sl(u),
          stroke: s.has(i.id) ? "#ff4d4f" : c ? "#111111" : sl(u),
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
      id: Sp(i),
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
const tt = 20;
function xp(e, r) {
  const t = r != null && r.length ? new Set(r) : new Set(Object.keys(e)), n = /* @__PURE__ */ new Set(), a = Object.keys(e);
  for (let s = 0; s < a.length; s++)
    for (let i = s + 1; i < a.length; i++) {
      if (!t.has(a[s]) && !t.has(a[i])) continue;
      const o = e[a[s]], u = e[a[i]];
      o.x === u.x && n.add(`x=${o.x}`), o.y === u.y && n.add(`y=${o.y}`);
    }
  return [...n];
}
function su(e, r, t) {
  const n = t && t.length > 0 ? new Set(t) : null, a = {};
  for (const s of e.nodes) {
    if (!r.has(s.id) || n && !n.has(s.id)) continue;
    const i = s.style.x, o = s.style.y;
    typeof i == "number" && typeof o == "number" && (a[s.id] = {
      x: Math.round(i / tt) * tt,
      y: Math.round(o / tt) * tt
    });
  }
  return a;
}
function vv(e, r) {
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
        size: [qp, Ep],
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
      { type: "grid-line", size: tt, stroke: "#e8edf4" },
      { type: "minimap", size: [180, 110], position: "right-bottom" },
      { type: "snapline", lineWidth: 1, stroke: "#4d6bfe" }
    ],
    behaviors: Rp()
  };
}
const yv = "__industrial_drag_target__", mv = "__industrial_connect_source__", rn = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, ol = (e, r) => {
  var l, d;
  if (r.targetType !== "node" || !((l = r.target) != null && l.id)) return !1;
  const t = ((d = e.gestureOrigin) == null ? void 0 : d.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((p) => String(p.id) === n), s = a == null ? void 0 : a.style;
  if (typeof (s == null ? void 0 : s.x) != "number" || typeof s.y != "number") return !1;
  const [i, o] = e.graph.getCanvasByClient([t.x, t.y]), u = Math.abs(i - s.x), c = Math.abs(o - s.y);
  return Math.abs(u - qp / 2) <= 14 && c <= Ep / 2 + 10;
};
function Rp(e = {}) {
  const r = e.connectionState ?? { armed: !1 }, t = (n) => {
    var c, l, d;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const s = Array.isArray(n) ? n : n ? [String(n)] : void 0, i = a.getNodeData().map((p) => ({
      id: String(p.id),
      data: p.data ?? {},
      style: p.style ?? {}
    })), o = su(
      { nodes: i },
      ((c = e.allowedIds) == null ? void 0 : c.call(e)) ?? /* @__PURE__ */ new Set(),
      s
    );
    e.onPositions(o);
    const u = su(
      { nodes: i },
      ((l = e.allowedIds) == null ? void 0 : l.call(e)) ?? /* @__PURE__ */ new Set()
    );
    (d = e.onAlign) == null || d.call(e, xp(u, s));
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
      state: yv,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !ol(e, n) && !rn(e, n),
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
      state: mv,
      enable: (n) => rn(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : ol(e, n) ? (r.armed = !0, !0) : !1,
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
const bv = (e) => {
  var t;
  const r = e;
  return (r == null ? void 0 : r.targetType) === "node" ? (t = r.target) == null ? void 0 : t.id : void 0;
};
function _v(e) {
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
  } = e, m = Fe(null), A = Fe(null), k = Fe(!1), _ = Fe(!1), $ = Fe({ armed: !1 }), B = Fe(null), [b, x] = C(null), [N, Y] = C([]), U = Fe({ onSelect: i, onDropNode: o, onCreateEdge: u, onPositions: c });
  U.current = { onSelect: i, onDropNode: o, onCreateEdge: u, onPositions: c, onSelectIds: l, onSelectEdge: p };
  const z = a.length ? a : n ? [n] : [], X = Rr(
    () => gv(r, t, z, s),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, s]
  ), ae = Fe(X);
  ae.current = X;
  const ue = Fe(/* @__PURE__ */ new Set());
  ue.current = new Set(r.nodes.map((W) => W.id)), ke(() => {
    const W = (O) => {
      O.code === "Space" && !O.repeat && (_.current = !0);
    }, P = (O) => {
      O.code === "Space" && (_.current = !1);
    }, J = () => {
      _.current = !1;
    };
    return window.addEventListener("keydown", W), window.addEventListener("keyup", P), window.addEventListener("blur", J), () => {
      window.removeEventListener("keydown", W), window.removeEventListener("keyup", P), window.removeEventListener("blur", J);
    };
  }, []), ke(() => {
    const W = m.current;
    if (!W || k.current) return;
    let P = !1;
    return import("./esm-CcMDJWn7.js").then(({ Graph: J }) => {
      if (P || !m.current || k.current) return;
      const O = vv(ae.current, W), q = new J({
        ...O,
        behaviors: Rp({
          graph: {
            getNodeData: () => {
              var R;
              return ((R = A.current) == null ? void 0 : R.getNodeData()) ?? [];
            },
            getCanvasByClient: (R) => {
              var Q;
              const H = ((Q = A.current) == null ? void 0 : Q.getCanvasByClient(R)) ?? R;
              return [H[0], H[1]];
            }
          },
          isPanModifier: () => _.current,
          gestureOrigin: () => B.current,
          connectionState: $.current,
          allowedIds: () => ue.current,
          onPositions: (R) => U.current.onPositions(R),
          onAlign: (R) => Y((H) => R.length > 0 ? R : H),
          onSelectIds: (R) => l == null ? void 0 : l(R),
          onCreateEdge: (R, H) => U.current.onCreateEdge(R, H)
        })
      });
      q.on("node:click", (R) => {
        const H = bv(R);
        H && U.current.onSelect(H);
      }), q.on("edge:click", (R) => {
        var Q, we, qe;
        const H = R;
        (qe = (we = U.current).onSelectEdge) == null || qe.call(we, ((Q = H.target) == null ? void 0 : Q.id) ?? null);
      }), q.on("node:contextmenu", (R) => {
        var Q, we, qe;
        const H = R;
        (Q = H.target) != null && Q.id && x({
          x: ((we = H.client) == null ? void 0 : we.x) ?? 0,
          y: ((qe = H.client) == null ? void 0 : qe.y) ?? 0,
          type: "node",
          id: H.target.id
        });
      }), q.on("edge:contextmenu", (R) => {
        var Q, we, qe;
        const H = R;
        (Q = H.target) != null && Q.id && x({
          x: ((we = H.client) == null ? void 0 : we.x) ?? 0,
          y: ((qe = H.client) == null ? void 0 : qe.y) ?? 0,
          type: "edge",
          id: H.target.id
        });
      }), q.on("canvas:click", () => U.current.onSelect(null)), q.on("pointerdown", (R) => {
        const H = R;
        B.current = H.client ? { x: H.client.x, y: H.client.y } : null;
      }), q.on("pointerup", () => {
        queueMicrotask(() => {
          $.current.armed = !1, B.current = null;
        });
      }), A.current = q, W.__industrialGraph = q, d == null || d(q), k.current = !0, q.render();
    }), () => {
      P = !0;
    };
  }, []), ke(() => {
    const W = A.current;
    !W || !k.current || (W.setData(X), W.draw());
  }, [X]), ke(() => () => {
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
    })), J = su({ nodes: P }, ue.current);
    U.current.onPositions(J);
    const O = xp(J);
    Y(O.length > 0 ? O : ["已对齐到网格"]);
  };
  return /* @__PURE__ */ f("div", { className: "industrial-canvas-wrap", children: /* @__PURE__ */ E("div", { className: "industrial-graph", children: [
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
          const J = A.current, O = m.current;
          if (!J || !O) return;
          const q = O.getBoundingClientRect(), R = J.getCanvasByViewport([
            W.clientX - q.left,
            W.clientY - q.top
          ]);
          U.current.onDropNode(P, R[0], R[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    b && /* @__PURE__ */ f("div", { className: "industrial-context-menu", style: { left: b.x, top: b.y }, children: b.type === "node" ? /* @__PURE__ */ E(kr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        y == null || y(b.id), x(null);
      }, children: "复制节点" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        g == null || g(b.id), x(null);
      }, children: "删除节点" })
    ] }) : /* @__PURE__ */ E(kr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        p == null || p(b.id), x(null);
      }, children: "编辑连线" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        v == null || v(b.id), x(null);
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
function wv({ descriptors: e, loading: r, error: t, onAdd: n }) {
  const a = /* @__PURE__ */ new Map();
  for (const i of e) {
    const o = i.category.split(".")[0] || "General", u = a.get(o) ?? [];
    u.push(i), a.set(o, u);
  }
  const s = (i, o) => {
    i.dataTransfer.setData("application/x-industrial-node", o.nodeTypeId), i.dataTransfer.setData("text/plain", o.nodeTypeId), i.dataTransfer.effectAllowed = "copy";
  };
  return /* @__PURE__ */ E("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ f(F.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ f(F.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ f(Cp, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ f(F.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ f(Ip, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([i, o]) => /* @__PURE__ */ E("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ f(F.Text, { strong: !0, style: { fontSize: 12 }, children: i }),
      o.map((u) => /* @__PURE__ */ E(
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
            /* @__PURE__ */ E("div", { className: "industrial-palette-node-meta", children: [
              /* @__PURE__ */ f(rr, { bordered: !1, color: "blue", children: u.version }),
              /* @__PURE__ */ f(F.Text, { type: "secondary", style: { fontSize: 11 }, children: u.nodeTypeId })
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
    ] }, i))
  ] });
}
const Et = (e = "daily-collection") => ({
  workflowId: e,
  name: e,
  version: 1,
  nodes: [],
  edges: [],
  trigger: { kind: "manual", cron: null, eventName: null, config: {} },
  resourceReferences: [],
  layout: {}
});
function Iv(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function tn(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: Iv(e), x: t, y: n };
}
function sr(e, r) {
  return e.get(r);
}
function St(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function fu(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function bt(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (fu(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const Ve = (e, r, t) => ({ path: e, code: r, message: t });
function Tp(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function Cv(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((l) => l.id === r.source), s = e.nodes.find((l) => l.id === r.target);
  if (!a || !s)
    return { definition: e, issue: Ve(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((l) => Tp(l, r)))
    return { definition: e };
  const i = sr(t, a.type), o = sr(t, s.type);
  if (!i || !o)
    return { definition: e, issue: Ve(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const u = St(i, r.sourcePort, "outputs"), c = St(o, r.targetPort, "inputs");
  return !u || !c ? { definition: e, issue: Ve(n, "PORT_MISSING", "declared port does not exist") } : fu(u.type, c.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: Ve(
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
function qv(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function Ev(e, r, t) {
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
function Sv(e) {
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
function ul(e, r, t) {
  const n = [];
  e.workflowId.trim() || n.push(Ve("workflow", "INVALID_IDENTITY", "workflowId is required")), e.version < 1 && n.push(Ve("workflow", "INVALID_VERSION", "version must be positive"));
  const a = /* @__PURE__ */ new Map();
  for (const o of e.nodes)
    a.has(o.id) && n.push(Ve(`nodes.${o.id}`, "DUPLICATE_NODE_ID", `duplicate node '${o.id}'`)), a.set(o.id, o);
  const s = /* @__PURE__ */ new Map();
  for (const o of e.nodes) {
    const u = sr(r, o.type);
    if (!u) {
      n.push(Ve(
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
      (d == null || d === "") && n.push(Ve(
        `nodes.${o.id}.config.${l}`,
        "REQUIRED_CONFIG_MISSING",
        `required configuration '${l}' is missing`
      ));
    }
    t && typeof o.config.resourceId == "string" && (t.has(o.config.resourceId) || n.push(Ve(
      `nodes.${o.id}.config.resourceId`,
      "RESOURCE_MISSING",
      `resource '${o.config.resourceId}' does not exist`
    )));
  }
  e.edges.forEach((o, u) => {
    const c = a.get(o.source), l = a.get(o.target);
    if (!c || !l) {
      n.push(Ve(`edges.${u}`, "ENDPOINT_MISSING", "edge endpoint is missing"));
      return;
    }
    const d = s.get(o.source), p = s.get(o.target);
    if (!d || !p) return;
    const g = St(d, o.sourcePort, "outputs"), y = St(p, o.targetPort, "inputs");
    if (!g || !y) {
      n.push(Ve(`edges.${u}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    fu(g.type, y.type) || n.push(Ve(
      `edges.${u}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${g.type} → ${y.type} is not a legal connection`
    ));
  });
  for (const o of e.nodes) {
    const u = s.get(o.id);
    if (u)
      for (const c of u.inputs.filter((l) => l.required))
        e.edges.some((l) => l.target === o.id && l.targetPort === c.name && a.has(l.source)) || n.push(Ve(
          `nodes.${o.id}.inputs.${c.name}`,
          "MISSING_INPUT",
          `required input '${c.name}' is not connected`
        ));
  }
  const i = Sv(e);
  return i && n.push(Ve(`nodes.${i[0]}`, "GRAPH_CYCLE", `cycle: ${i.join(" → ")}`)), n;
}
const ou = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function xv(e) {
  const r = ou(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function kp(e) {
  return e.format === "resource" ? "resource" : Array.isArray(e.enum) && e.enum.length > 0 ? "enum" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "boolean" : e.type === "array" && ou(e.items).type === "string" ? "string-list" : e.type === "object" && ou(e.additionalProperties).type === "string" ? "key-value" : e.type === "object" || e.type === "array" ? "json" : "text";
}
function uu(e) {
  return e === null || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, r]) => r != null && typeof r != "object").map(([r, t]) => ({ key: r, value: String(t) }));
}
function ll(e) {
  const r = {}, t = [];
  for (const n of e) {
    const a = n.key.trim();
    a && (Object.prototype.hasOwnProperty.call(r, a) && t.push(a), r[a] = n.value);
  }
  return { record: r, duplicateKeys: t };
}
function _t(e) {
  if (!Array.isArray(e)) return [];
  const r = /* @__PURE__ */ new Set(), t = [];
  for (const n of e) {
    if (typeof n != "string") continue;
    const a = n.trim();
    !a || r.has(a) || (r.add(a), t.push(a));
  }
  return t;
}
function Rv(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const [n, a] of Object.entries(e))
    if (kp(a) === "key-value")
      for (const s of uu(r[n]))
        s.key.trim() && t.add(s.key.trim());
  return [...t];
}
function Tv({
  value: e,
  onChange: r,
  valueOptions: t,
  keyTitle: n = "目标字段",
  valueTitle: a = "来源字段",
  testId: s
}) {
  const i = JSON.stringify(e ?? {}), [o, u] = C(() => uu(e)), [c, l] = C(i);
  ke(() => {
    i !== c && (u(uu(e)), l(i));
  }, [i, c, e]);
  const d = (g) => {
    u(g), r == null || r(ll(g).record);
  }, { duplicateKeys: p } = ll(o);
  return /* @__PURE__ */ E("div", { "data-testid": s, className: "industrial-kv-editor", children: [
    o.map((g, y) => /* @__PURE__ */ E("div", { className: "industrial-kv-row", children: [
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
        Re,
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
    p.length > 0 && /* @__PURE__ */ E(F.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      p.join("、")
    ] })
  ] });
}
function kv({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(_t(e)), [s, i] = C(() => _t(e)), [o, u] = C(a);
  ke(() => {
    a !== o && (i(_t(e)), u(a));
  }, [a, o, e]);
  const c = (l) => {
    i(l), r == null || r(_t(l));
  };
  return /* @__PURE__ */ E("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ f("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((l) => /* @__PURE__ */ f("option", { value: l }, l)) }),
    s.map((l, d) => /* @__PURE__ */ E("div", { className: "industrial-list-row", children: [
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
    s.length === 0 && /* @__PURE__ */ f(F.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function Pv({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = C(t), [s, i] = C(null);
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
  return /* @__PURE__ */ E("div", { children: [
    /* @__PURE__ */ f(G.TextArea, { rows: 5, value: n, onChange: (u) => o(u.target.value) }),
    s && /* @__PURE__ */ f(F.Text, { type: "danger", style: { fontSize: 11 }, children: s })
  ] });
}
function Av({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: s }) {
  const i = t.filter((u) => u.enabled !== !1 && (!n || u.type === n)).map((u) => ({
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
          i.map((u) => /* @__PURE__ */ f("option", { value: u.value, children: u.label }, u.value))
        ]
      }
    ),
    o && /* @__PURE__ */ E(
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
    /* @__PURE__ */ f(M, { type: "link", size: "small", "data-testid": "resource-picker-create", onClick: s, children: "新建资源" })
  ] });
}
function Ov({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: s, config: i, onCreateResource: o }) {
  let u, c = "value";
  switch (kp(r)) {
    case "resource":
      u = /* @__PURE__ */ f(
        Av,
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
        Tv,
        {
          testId: `field-${e}`,
          valueOptions: xv(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      u = /* @__PURE__ */ f(kv, { testId: `field-${e}`, suggestions: Rv(s, i) });
      break;
    case "json":
      u = /* @__PURE__ */ f(Pv, {});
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
function Nv(e) {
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
  } = e, [A] = iu.useForm(), [k, _] = C("{}"), [$, B] = C(null), [b, x] = C(), [N, Y] = C(), [U, z] = C(!1), [X, ae] = C(!1);
  ke(() => {
    A.setFieldsValue((r == null ? void 0 : r.config) ?? {}), _(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), B(null);
  }, [A, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const ue = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), j = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), le = () => {
    if (j.length > 0) {
      A.validateFields().then((O) => u(qv((r == null ? void 0 : r.config) ?? {}, O)));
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
  })), J = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (O, q) => /* @__PURE__ */ f(
        "select",
        {
          "aria-label": `连线 ${q.index} 起点节点`,
          value: q.source,
          onChange: (R) => p(q.index, { ...q, source: R.target.value }),
          children: n.map((R) => /* @__PURE__ */ f("option", { value: R.id, children: R.id }, R.id))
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
          onChange: (R) => p(q.index, { ...q, target: R.target.value }),
          children: n.map((R) => /* @__PURE__ */ f("option", { value: R.id, children: R.id }, R.id))
        }
      )
    },
    {
      title: "端口",
      key: "ports",
      render: (O, q) => {
        const R = s.get(q.source), H = s.get(q.target);
        return /* @__PURE__ */ E("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ f(
            Re,
            {
              size: "small",
              value: q.sourcePort,
              style: { width: 110 },
              onChange: (Q) => p(q.index, { ...q, sourcePort: Q }),
              options: ((R == null ? void 0 : R.outputs) ?? []).map((Q) => ({ label: `${Q.name} (${Q.type})`, value: Q.name }))
            }
          ),
          /* @__PURE__ */ f(
            Re,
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
  return /* @__PURE__ */ E("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ f(Ip, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ E(kr, { children: [
      /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ f(F.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ f(F.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ E(V, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ f(rr, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ E(rr, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((O) => /* @__PURE__ */ E(rr, { color: O.required ? "red" : "default", children: [
          "输入 ",
          O.name,
          " · ",
          O.type
        ] }, `in-${O.name}`)),
        t == null ? void 0 : t.outputs.map((O) => /* @__PURE__ */ E(rr, { color: "green", children: [
          "输出 ",
          O.name,
          " · ",
          O.type
        ] }, `out-${O.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && m && m.length > 0 && /* @__PURE__ */ E(kr, { children: [
        /* @__PURE__ */ f(F.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ f("pre", { className: "industrial-sample-preview", children: m.join(`
`) })
      ] }),
      /* @__PURE__ */ f(iu, { form: A, layout: "vertical", size: "small", style: { marginTop: 12 }, children: j.map(([O, q]) => /* @__PURE__ */ f(
        Ov,
        {
          name: O,
          schema: q,
          required: ue.has(O),
          resources: i,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: y
        },
        O
      )) }),
      j.length === 0 && /* @__PURE__ */ f(F.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ f(M, { type: "link", size: "small", onClick: () => ae((O) => !O), children: X ? "收起高级配置" : "高级配置" }),
      X && /* @__PURE__ */ E(kr, { children: [
        /* @__PURE__ */ f(F.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ f(
          G.TextArea,
          {
            rows: 8,
            value: k,
            style: { marginTop: 6 },
            onChange: (O) => _(O.target.value)
          }
        ),
        $ && /* @__PURE__ */ f(F.Text, { type: "danger", style: { fontSize: 12 }, children: $ }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ E(F.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ f(M, { type: "primary", block: !0, onClick: le, children: "应用配置" }),
      /* @__PURE__ */ f(M, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: c, children: "删除节点" })
    ] }),
    v && (() => {
      const O = a.findIndex((R) => `e:${R.source}:${R.sourcePort}>${R.target}:${R.targetPort}` === v);
      if (O < 0) return null;
      const q = a[O];
      return /* @__PURE__ */ f(
        $e,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${q.source}.${q.sourcePort} → ${q.target}.${q.targetPort}`,
          description: /* @__PURE__ */ f(M, { size: "small", danger: !0, onClick: () => l(O), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ E(al, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      P.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ f(M, { type: "link", size: "small", onClick: () => z((O) => !O), children: U ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ E(V, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ E(
        "select",
        {
          "aria-label": "连线起点",
          value: b ?? "",
          onChange: (O) => x(O.target.value || void 0),
          children: [
            /* @__PURE__ */ f("option", { value: "", children: "起点节点" }),
            n.map((O) => /* @__PURE__ */ f("option", { value: O.id, children: O.id }, O.id))
          ]
        }
      ),
      /* @__PURE__ */ E(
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
    a.length === 0 ? /* @__PURE__ */ f(F.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ f(Le, { size: "small", columns: J, dataSource: P, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ E(kr, { children: [
      /* @__PURE__ */ E(al, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((O, q) => /* @__PURE__ */ E("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ f(rr, { color: "red", children: O.code }),
        /* @__PURE__ */ E(
          F.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const R = /^nodes\.([^.]+)/.exec(O.path);
              R && g(R[1]);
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
const Dv = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class Mv extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const ve = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, Ne = (e) => Array.isArray(e) ? e : [], D = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", Te = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, w = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function Ue(e) {
  const r = ve(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new Mv(`${r.code}: ${r.message}`);
  return e;
}
function $v(e) {
  const r = D(e).trim().toLowerCase();
  return Dv.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function Lv(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = ve(e), t = D(w(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: $v(w(r, "type", "portType", "dataType")),
    required: w(r, "required", "isRequired") === !0
  } : null;
}
function cl(e) {
  const r = Ne(e).map(Lv).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const jv = (e) => {
  const r = ve(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function Fv(e) {
  const r = ve(e), t = D(w(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: D(w(r, "name", "title"), t),
    description: D(w(r, "description", "desc")),
    category: D(w(r, "category", "group"), "General"),
    icon: D(w(r, "icon"), "AppstoreOutlined"),
    version: D(w(r, "version"), "1.0.0"),
    inputs: cl(w(r, "inputs", "inputPorts", "input_ports")),
    outputs: cl(w(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: jv(w(r, "configurationSchema", "configSchema", "schema")),
    activityType: D(w(r, "activityType", "activity_type")),
    dependencies: Ne(w(r, "dependencies")).map((n) => D(n)).filter(Boolean)
  } : null;
}
function Pp(e) {
  const r = Ue(e), t = Array.isArray(r) ? r : Ne(w(ve(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(Fv).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function Ap(e) {
  const r = Ue(e), t = Array.isArray(r) ? r : Ne(w(ve(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const s = ve(a), i = D(w(s, "id")).trim();
    return !i || n.has(i) ? null : (n.add(i), {
      id: i,
      name: D(w(s, "name"), i),
      type: D(w(s, "type"), "unknown"),
      enabled: s.enabled !== !1,
      credentialId: typeof s.credentialId == "string" ? s.credentialId : null,
      credentialName: typeof s.credentialName == "string" ? s.credentialName : null
    });
  }).filter((a) => a !== null);
}
function Op(e) {
  const r = ve(e), t = D(w(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: D(w(r, "name", "title"), t),
    version: Te(w(r, "version"), 1)
  } : null;
}
function Np(e) {
  const r = Ue(e);
  return (Array.isArray(r) ? r : Ne(w(ve(r), "workflows", "items"))).map(Op).filter((n) => n !== null);
}
function xt(e) {
  const r = ve(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function zv(e) {
  const r = ve(e), t = D(w(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = ve(w(r, "position", "layout"));
  return {
    id: t,
    type: D(w(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: xt(w(r, "config", "configuration")),
    x: Te(w(r, "x") ?? w(n, "x"), 0),
    y: Te(w(r, "y") ?? w(n, "y"), 0)
  };
}
function Bv(e) {
  const r = ve(e), t = D(w(r, "source", "from", "sourceId")).trim(), n = D(w(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: D(w(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: D(w(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function dl(e) {
  const r = Ue(e), t = ve(r), n = Op(t) ?? { workflowId: "", name: "", version: 1 }, a = Ne(w(t, "nodes")).map(zv).filter((u) => u !== null), s = Ne(w(t, "edges")).map(Bv).filter((u) => u !== null), i = ve(w(t, "trigger")), o = {
    kind: D(w(i, "kind", "type"), "manual"),
    cron: w(i, "cron") === void 0 ? null : D(i.cron),
    eventName: w(i, "eventName", "event_name") === void 0 ? null : D(w(i, "eventName", "event_name")),
    config: xt(w(i, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: s,
    trigger: o,
    resourceReferences: Ne(w(t, "resourceReferences", "resource_references")).map((u) => D(u)).filter(Boolean),
    layout: xt(w(t, "layout"))
  };
}
const Kr = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function Gv(e) {
  const r = Ue(e);
  return (Array.isArray(r) ? r : Ne(w(ve(r), "resources", "items"))).map((n) => {
    const a = ve(n), s = w(a, "credentialId", "credential_id");
    return {
      id: D(w(a, "id"), "—"),
      name: D(w(a, "name"), "—"),
      type: D(w(a, "type"), "—"),
      provider: D(w(a, "provider"), "—"),
      enabled: Kr(w(a, "enabled")),
      credentialId: s == null ? null : D(s),
      credentialName: w(a, "credentialName") == null ? null : D(w(a, "credentialName")),
      config: xt(w(a, "config", "configuration"))
    };
  });
}
function Dp(e) {
  const r = Ue(e);
  return (Array.isArray(r) ? r : Ne(w(ve(r), "credentials", "items"))).map((n) => {
    const a = ve(n);
    return {
      id: D(w(a, "id"), "—"),
      name: D(w(a, "name"), "—"),
      kind: D(w(a, "kind"), "—"),
      version: Te(w(a, "version"))
    };
  });
}
function Uv(e) {
  const r = Ue(e);
  return (Array.isArray(r) ? r : Ne(w(ve(r), "tests", "items"))).map((n) => {
    const a = ve(n);
    return {
      resourceId: D(w(a, "resourceId", "resource_id"), "—"),
      ok: Kr(w(a, "ok")),
      detail: D(w(a, "detail"), "")
    };
  });
}
const Mp = (e) => {
  if (e == null) return null;
  const r = ve(e);
  return Object.keys(r).length === 0 ? null : {
    code: D(w(r, "code"), "OTHER"),
    message: D(w(r, "message"), ""),
    action: D(w(r, "action"), "")
  };
};
function Kv(e) {
  const r = Ue(e);
  return Ne(w(ve(r), "triggers", "items")).map((n) => {
    const a = ve(n), s = (i) => w(a, i) == null ? null : D(w(a, i));
    return {
      workflowId: D(w(a, "workflowId", "workflow_id"), "—"),
      version: Te(w(a, "version")),
      kind: D(w(a, "kind"), "manual"),
      cron: s("cron"),
      eventName: s("eventName"),
      timezone: s("timezone"),
      resourceId: s("resourceId"),
      nextRun: s("nextRun"),
      lastStatus: s("lastStatus"),
      lastStartedAt: s("lastStartedAt"),
      lastFireStatus: s("lastFireStatus"),
      lastFireDueAt: s("lastFireDueAt"),
      lastFireAttempts: w(a, "lastFireAttempts") == null ? null : Te(w(a, "lastFireAttempts")),
      skippedFires: w(a, "skippedFires") == null ? null : Te(w(a, "skippedFires")),
      backlogTruncated: w(a, "backlogTruncated") == null ? null : w(a, "backlogTruncated") === !0,
      lastError: s("lastError")
    };
  });
}
function Vv(e) {
  if (e == null) return null;
  const r = Ue(e), t = ve(r);
  if (Object.keys(t).length === 0) return null;
  const n = Ne(w(t, "files")).map((s) => {
    const i = ve(s);
    return {
      path: D(w(i, "path"), "—"),
      sourceDate: D(w(i, "sourceDate"), ""),
      inLedger: Kr(w(i, "inLedger")),
      expectedTargets: Te(w(i, "expectedTargets")),
      succeededTargets: Te(w(i, "succeededTargets")),
      incompleteTargets: Te(w(i, "incompleteTargets")),
      missingTargets: D(w(i, "missingTargets"), ""),
      wouldSkip: Kr(w(i, "wouldSkip")),
      wouldCollect: Kr(w(i, "wouldCollect")),
      duplicateRisk: Kr(w(i, "duplicateRisk"))
    };
  }), a = ve(w(t, "summary"));
  return {
    resourceId: D(w(t, "resourceId"), "—"),
    from: D(w(t, "from"), ""),
    to: D(w(t, "to"), ""),
    files: n,
    summary: {
      discovered: Te(w(a, "discovered")),
      alreadyComplete: Te(w(a, "alreadyComplete")),
      needsCollection: Te(w(a, "needsCollection")),
      duplicateRisk: Te(w(a, "duplicateRisk"))
    }
  };
}
function Hv(e) {
  const r = Ue(e);
  return (Array.isArray(r) ? r : Ne(w(ve(r), "files", "items"))).map((n) => {
    const a = ve(n);
    return {
      id: D(w(a, "id"), "—"),
      collectionId: D(w(a, "collectionId", "runId"), ""),
      runId: D(w(a, "runId", "collectionId"), ""),
      path: D(w(a, "path"), "—"),
      identityKey: D(w(a, "identityKey"), ""),
      sourceResourceId: D(w(a, "sourceResourceId"), ""),
      length: Te(w(a, "length")),
      sourceDate: D(w(a, "sourceDate"), ""),
      collectedAt: D(w(a, "collectedAt"), ""),
      status: D(w(a, "status"), "—"),
      deliveries: Ne(w(a, "deliveries")).map((s) => {
        const i = ve(s);
        return {
          id: D(w(i, "id"), "—"),
          collectionFileId: D(w(i, "collectionFileId"), ""),
          runId: D(w(i, "runId"), ""),
          collectionId: D(w(i, "collectionId", "runId"), ""),
          targetId: D(w(i, "targetId"), "—"),
          targetKind: D(w(i, "targetKind"), "record"),
          status: D(w(i, "status"), "—"),
          attempts: Te(w(i, "attempts")),
          records: Te(w(i, "records")),
          error: w(i, "error") == null ? null : D(w(i, "error")),
          accepted: Te(w(i, "accepted")),
          rejected: Te(w(i, "rejected")),
          warnings: Te(w(i, "warnings")),
          diagnosis: Mp(w(i, "diagnosis"))
        };
      })
    };
  });
}
function Wv(e) {
  const r = Ue(e), t = ve(r), n = Ne(w(t, "runs")).map((s) => {
    const i = ve(s);
    return {
      id: D(w(i, "id"), "—"),
      runId: D(w(i, "runId", "id"), "—"),
      collectionId: D(w(i, "collectionId", "id"), "—"),
      workflowId: D(w(i, "workflowId", "workflow_id"), "—"),
      status: D(w(i, "status"), "—"),
      startedAt: D(w(i, "startedAt", "started_at"), ""),
      finishedAt: w(i, "finishedAt", "finished_at") == null ? null : D(w(i, "finishedAt", "finished_at")),
      error: w(i, "error") == null ? null : D(w(i, "error"))
    };
  }), a = Ne(w(t, "deliveries")).map((s) => {
    const i = ve(s);
    return {
      id: D(w(i, "id"), "—"),
      collectionFileId: D(w(i, "collectionFileId", "collection_file_id"), ""),
      runId: D(w(i, "runId"), ""),
      collectionId: D(w(i, "collectionId", "runId"), ""),
      targetId: D(w(i, "targetId", "target_id"), "—"),
      targetKind: D(w(i, "targetKind", "target_kind"), "record"),
      status: D(w(i, "status"), "—"),
      attempts: Te(w(i, "attempts")),
      records: Te(w(i, "records")),
      error: w(i, "error") == null ? null : D(w(i, "error")),
      diagnosis: Mp(w(i, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function Qv(e) {
  if (e == null) return null;
  const r = Ue(e), t = ve(r);
  if (Object.keys(t).length === 0) return null;
  const n = Ne(w(t, "nodes")).slice(0, 64).map((a) => {
    const s = ve(a);
    return {
      nodeId: D(w(s, "nodeId", "node_id"), "—"),
      status: D(w(s, "status"), "—"),
      records: Te(w(s, "records")),
      files: Te(w(s, "files")),
      error: w(s, "error") == null ? null : D(w(s, "error"), void 0),
      samples: Ne(w(s, "samples")).slice(0, 3).map((i) => D(i))
    };
  });
  return {
    status: D(w(t, "status"), "—"),
    error: w(t, "error") == null ? null : D(w(t, "error"), void 0),
    executed: Ne(w(t, "executed")).map((a) => D(a)),
    instanceId: w(t, "instanceId") == null ? null : D(w(t, "instanceId"), void 0),
    definitionId: w(t, "definitionId") == null ? null : D(w(t, "definitionId"), void 0),
    nodes: n
  };
}
const Yv = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], Jv = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function Xv({
  open: e,
  onClose: r,
  trigger: t,
  resourceIds: n,
  onSave: a,
  ctx: s,
  workflowId: i
}) {
  const [o, u] = C(t), [c, l] = C([]), [d, p] = C(null);
  ke(() => {
    u(t);
  }, [t]), ke(() => {
    e && s.hubQuery("industrial/trigger-status").then((v) => l(Kv(v))).catch((v) => p(v instanceof Error ? v.message : String(v)));
  }, [s, e]);
  const g = c.find((v) => v.workflowId === i);
  return /* @__PURE__ */ f(
    wr,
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
        if (o.kind === "file" && !fl(o)) {
          p("监听单个文件需要选择运行资源");
          return;
        }
        p(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ E(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ E(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(F.Text, { children: "触发方式" }),
          /* @__PURE__ */ f(V, { wrap: !0, children: Yv.map((v) => /* @__PURE__ */ f(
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
          Re,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: fl(o),
            options: n.map((v) => ({ value: v, label: v })),
            onChange: (v) => u({
              ...o,
              config: { ...o.config, resourceId: v ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ E(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(F.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ E(V, { wrap: !0, children: [
            /* @__PURE__ */ f(F.Text, { children: "常用" }),
            Jv.map((v) => /* @__PURE__ */ f(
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
              value: Zv(o),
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
          /* @__PURE__ */ E(F.Text, { type: "secondary", children: [
            "下次运行：",
            (g == null ? void 0 : g.nextRun) ?? "尚未发布定时触发器"
          ] })
        ] }),
        g && /* @__PURE__ */ f(
          Le,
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
        d && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: d })
      ] })
    }
  );
}
function fl(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function Zv(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function ey({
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
      }), o(Vv(await t.hubQuery("industrial/backfill-preview")));
    } catch (g) {
      c(g instanceof Error ? g.message : String(g));
    } finally {
      d(!1);
    }
  }, [t, s, a, n]);
  return /* @__PURE__ */ f(
    wr,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ f(M, { loading: l, onClick: () => void p(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ f(M, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ E(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ E(V, { children: [
          /* @__PURE__ */ E(M, { type: "primary", loading: l, onClick: () => void p(), children: [
            "扫描最近 ",
            s,
            " 天"
          ] }),
          /* @__PURE__ */ E(F.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        u && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: u }),
        i && /* @__PURE__ */ E(kr, { children: [
          /* @__PURE__ */ E(F.Text, { children: [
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
            Le,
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
var wt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function ry(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function hu(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var on, hl;
function ty() {
  if (hl) return on;
  hl = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return on = e, on;
}
var un, pl;
function Hr() {
  if (pl) return un;
  pl = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return un = e, un;
}
var ln, gl;
function At() {
  if (gl) return ln;
  gl = 1;
  var e = Hr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return ln = r, ln;
}
var cn, vl;
function ny() {
  if (vl) return cn;
  vl = 1;
  var e = At(), r = Array.prototype, t = r.splice;
  function n(a) {
    var s = this.__data__, i = e(s, a);
    if (i < 0)
      return !1;
    var o = s.length - 1;
    return i == o ? s.pop() : t.call(s, i, 1), --this.size, !0;
  }
  return cn = n, cn;
}
var dn, yl;
function ay() {
  if (yl) return dn;
  yl = 1;
  var e = At();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return dn = r, dn;
}
var fn, ml;
function iy() {
  if (ml) return fn;
  ml = 1;
  var e = At();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return fn = r, fn;
}
var hn, bl;
function sy() {
  if (bl) return hn;
  bl = 1;
  var e = At();
  function r(t, n) {
    var a = this.__data__, s = e(a, t);
    return s < 0 ? (++this.size, a.push([t, n])) : a[s][1] = n, this;
  }
  return hn = r, hn;
}
var pn, _l;
function Ot() {
  if (_l) return pn;
  _l = 1;
  var e = ty(), r = ny(), t = ay(), n = iy(), a = sy();
  function s(i) {
    var o = -1, u = i == null ? 0 : i.length;
    for (this.clear(); ++o < u; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, pn = s, pn;
}
var gn, wl;
function oy() {
  if (wl) return gn;
  wl = 1;
  var e = Ot();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return gn = r, gn;
}
var vn, Il;
function uy() {
  if (Il) return vn;
  Il = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return vn = e, vn;
}
var yn, Cl;
function ly() {
  if (Cl) return yn;
  Cl = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return yn = e, yn;
}
var mn, ql;
function cy() {
  if (ql) return mn;
  ql = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return mn = e, mn;
}
var bn, El;
function $p() {
  if (El) return bn;
  El = 1;
  var e = typeof wt == "object" && wt && wt.Object === Object && wt;
  return bn = e, bn;
}
var _n, Sl;
function or() {
  if (Sl) return _n;
  Sl = 1;
  var e = $p(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return _n = t, _n;
}
var wn, xl;
function Wr() {
  if (xl) return wn;
  xl = 1;
  var e = or(), r = e.Symbol;
  return wn = r, wn;
}
var In, Rl;
function dy() {
  if (Rl) return In;
  Rl = 1;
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
  return In = s, In;
}
var Cn, Tl;
function fy() {
  if (Tl) return Cn;
  Tl = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return Cn = t, Cn;
}
var qn, kl;
function $r() {
  if (kl) return qn;
  kl = 1;
  var e = Wr(), r = dy(), t = fy(), n = "[object Null]", a = "[object Undefined]", s = e ? e.toStringTag : void 0;
  function i(o) {
    return o == null ? o === void 0 ? a : n : s && s in Object(o) ? r(o) : t(o);
  }
  return qn = i, qn;
}
var En, Pl;
function nr() {
  if (Pl) return En;
  Pl = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return En = e, En;
}
var Sn, Al;
function dt() {
  if (Al) return Sn;
  Al = 1;
  var e = $r(), r = nr(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", s = "[object Proxy]";
  function i(o) {
    if (!r(o))
      return !1;
    var u = e(o);
    return u == n || u == a || u == t || u == s;
  }
  return Sn = i, Sn;
}
var xn, Ol;
function hy() {
  if (Ol) return xn;
  Ol = 1;
  var e = or(), r = e["__core-js_shared__"];
  return xn = r, xn;
}
var Rn, Nl;
function py() {
  if (Nl) return Rn;
  Nl = 1;
  var e = hy(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return Rn = t, Rn;
}
var Tn, Dl;
function Lp() {
  if (Dl) return Tn;
  Dl = 1;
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
var kn, Ml;
function gy() {
  if (Ml) return kn;
  Ml = 1;
  var e = dt(), r = py(), t = nr(), n = Lp(), a = /[\\^$.*+?()[\]{}|]/g, s = /^\[object .+?Constructor\]$/, i = Function.prototype, o = Object.prototype, u = i.toString, c = o.hasOwnProperty, l = RegExp(
    "^" + u.call(c).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function d(p) {
    if (!t(p) || r(p))
      return !1;
    var g = e(p) ? l : s;
    return g.test(n(p));
  }
  return kn = d, kn;
}
var Pn, $l;
function vy() {
  if ($l) return Pn;
  $l = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return Pn = e, Pn;
}
var An, Ll;
function Lr() {
  if (Ll) return An;
  Ll = 1;
  var e = gy(), r = vy();
  function t(n, a) {
    var s = r(n, a);
    return e(s) ? s : void 0;
  }
  return An = t, An;
}
var On, jl;
function pu() {
  if (jl) return On;
  jl = 1;
  var e = Lr(), r = or(), t = e(r, "Map");
  return On = t, On;
}
var Nn, Fl;
function Nt() {
  if (Fl) return Nn;
  Fl = 1;
  var e = Lr(), r = e(Object, "create");
  return Nn = r, Nn;
}
var Dn, zl;
function yy() {
  if (zl) return Dn;
  zl = 1;
  var e = Nt();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Dn = r, Dn;
}
var Mn, Bl;
function my() {
  if (Bl) return Mn;
  Bl = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return Mn = e, Mn;
}
var $n, Gl;
function by() {
  if (Gl) return $n;
  Gl = 1;
  var e = Nt(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    var i = this.__data__;
    if (e) {
      var o = i[s];
      return o === r ? void 0 : o;
    }
    return n.call(i, s) ? i[s] : void 0;
  }
  return $n = a, $n;
}
var Ln, Ul;
function _y() {
  if (Ul) return Ln;
  Ul = 1;
  var e = Nt(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var s = this.__data__;
    return e ? s[a] !== void 0 : t.call(s, a);
  }
  return Ln = n, Ln;
}
var jn, Kl;
function wy() {
  if (Kl) return jn;
  Kl = 1;
  var e = Nt(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var s = this.__data__;
    return this.size += this.has(n) ? 0 : 1, s[n] = e && a === void 0 ? r : a, this;
  }
  return jn = t, jn;
}
var Fn, Vl;
function Iy() {
  if (Vl) return Fn;
  Vl = 1;
  var e = yy(), r = my(), t = by(), n = _y(), a = wy();
  function s(i) {
    var o = -1, u = i == null ? 0 : i.length;
    for (this.clear(); ++o < u; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Fn = s, Fn;
}
var zn, Hl;
function Cy() {
  if (Hl) return zn;
  Hl = 1;
  var e = Iy(), r = Ot(), t = pu();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return zn = n, zn;
}
var Bn, Wl;
function qy() {
  if (Wl) return Bn;
  Wl = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Bn = e, Bn;
}
var Gn, Ql;
function Dt() {
  if (Ql) return Gn;
  Ql = 1;
  var e = qy();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Gn = r, Gn;
}
var Un, Yl;
function Ey() {
  if (Yl) return Un;
  Yl = 1;
  var e = Dt();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return Un = r, Un;
}
var Kn, Jl;
function Sy() {
  if (Jl) return Kn;
  Jl = 1;
  var e = Dt();
  function r(t) {
    return e(this, t).get(t);
  }
  return Kn = r, Kn;
}
var Vn, Xl;
function xy() {
  if (Xl) return Vn;
  Xl = 1;
  var e = Dt();
  function r(t) {
    return e(this, t).has(t);
  }
  return Vn = r, Vn;
}
var Hn, Zl;
function Ry() {
  if (Zl) return Hn;
  Zl = 1;
  var e = Dt();
  function r(t, n) {
    var a = e(this, t), s = a.size;
    return a.set(t, n), this.size += a.size == s ? 0 : 1, this;
  }
  return Hn = r, Hn;
}
var Wn, ec;
function gu() {
  if (ec) return Wn;
  ec = 1;
  var e = Cy(), r = Ey(), t = Sy(), n = xy(), a = Ry();
  function s(i) {
    var o = -1, u = i == null ? 0 : i.length;
    for (this.clear(); ++o < u; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Wn = s, Wn;
}
var Qn, rc;
function Ty() {
  if (rc) return Qn;
  rc = 1;
  var e = Ot(), r = pu(), t = gu(), n = 200;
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
  return Qn = a, Qn;
}
var Yn, tc;
function Mt() {
  if (tc) return Yn;
  tc = 1;
  var e = Ot(), r = oy(), t = uy(), n = ly(), a = cy(), s = Ty();
  function i(o) {
    var u = this.__data__ = new e(o);
    this.size = u.size;
  }
  return i.prototype.clear = r, i.prototype.delete = t, i.prototype.get = n, i.prototype.has = a, i.prototype.set = s, Yn = i, Yn;
}
var Jn, nc;
function vu() {
  if (nc) return Jn;
  nc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return Jn = e, Jn;
}
var Xn, ac;
function jp() {
  if (ac) return Xn;
  ac = 1;
  var e = Lr(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return Xn = r, Xn;
}
var Zn, ic;
function $t() {
  if (ic) return Zn;
  ic = 1;
  var e = jp();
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
var ea, sc;
function Lt() {
  if (sc) return ea;
  sc = 1;
  var e = $t(), r = Hr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o) {
    var u = s[i];
    (!(n.call(s, i) && r(u, o)) || o === void 0 && !(i in s)) && e(s, i, o);
  }
  return ea = a, ea;
}
var ra, oc;
function ft() {
  if (oc) return ra;
  oc = 1;
  var e = Lt(), r = $t();
  function t(n, a, s, i) {
    var o = !s;
    s || (s = {});
    for (var u = -1, c = a.length; ++u < c; ) {
      var l = a[u], d = i ? i(s[l], n[l], l, s, n) : void 0;
      d === void 0 && (d = n[l]), o ? r(s, l, d) : e(s, l, d);
    }
    return s;
  }
  return ra = t, ra;
}
var ta, uc;
function ky() {
  if (uc) return ta;
  uc = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return ta = e, ta;
}
var na, lc;
function gr() {
  if (lc) return na;
  lc = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return na = e, na;
}
var aa, cc;
function Py() {
  if (cc) return aa;
  cc = 1;
  var e = $r(), r = gr(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return aa = n, aa;
}
var ia, dc;
function ht() {
  if (dc) return ia;
  dc = 1;
  var e = Py(), r = gr(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, s = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(i) {
    return r(i) && n.call(i, "callee") && !a.call(i, "callee");
  };
  return ia = s, ia;
}
var sa, fc;
function De() {
  if (fc) return sa;
  fc = 1;
  var e = Array.isArray;
  return sa = e, sa;
}
var nt = { exports: {} }, oa, hc;
function Ay() {
  if (hc) return oa;
  hc = 1;
  function e() {
    return !1;
  }
  return oa = e, oa;
}
nt.exports;
var pc;
function Qr() {
  return pc || (pc = 1, function(e, r) {
    var t = or(), n = Ay(), a = r && !r.nodeType && r, s = a && !0 && e && !e.nodeType && e, i = s && s.exports === a, o = i ? t.Buffer : void 0, u = o ? o.isBuffer : void 0, c = u || n;
    e.exports = c;
  }(nt, nt.exports)), nt.exports;
}
var ua, gc;
function jt() {
  if (gc) return ua;
  gc = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var s = typeof n;
    return a = a ?? e, !!a && (s == "number" || s != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return ua = t, ua;
}
var la, vc;
function yu() {
  if (vc) return la;
  vc = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return la = r, la;
}
var ca, yc;
function Oy() {
  if (yc) return ca;
  yc = 1;
  var e = $r(), r = yu(), t = gr(), n = "[object Arguments]", a = "[object Array]", s = "[object Boolean]", i = "[object Date]", o = "[object Error]", u = "[object Function]", c = "[object Map]", l = "[object Number]", d = "[object Object]", p = "[object RegExp]", g = "[object Set]", y = "[object String]", v = "[object WeakMap]", m = "[object ArrayBuffer]", A = "[object DataView]", k = "[object Float32Array]", _ = "[object Float64Array]", $ = "[object Int8Array]", B = "[object Int16Array]", b = "[object Int32Array]", x = "[object Uint8Array]", N = "[object Uint8ClampedArray]", Y = "[object Uint16Array]", U = "[object Uint32Array]", z = {};
  z[k] = z[_] = z[$] = z[B] = z[b] = z[x] = z[N] = z[Y] = z[U] = !0, z[n] = z[a] = z[m] = z[s] = z[A] = z[i] = z[o] = z[u] = z[c] = z[l] = z[d] = z[p] = z[g] = z[y] = z[v] = !1;
  function X(ae) {
    return t(ae) && r(ae.length) && !!z[e(ae)];
  }
  return ca = X, ca;
}
var da, mc;
function Ft() {
  if (mc) return da;
  mc = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return da = e, da;
}
var at = { exports: {} };
at.exports;
var bc;
function mu() {
  return bc || (bc = 1, function(e, r) {
    var t = $p(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s && t.process, o = function() {
      try {
        var u = a && a.require && a.require("util").types;
        return u || i && i.binding && i.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(at, at.exports)), at.exports;
}
var fa, _c;
function pt() {
  if (_c) return fa;
  _c = 1;
  var e = Oy(), r = Ft(), t = mu(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return fa = a, fa;
}
var ha, wc;
function Fp() {
  if (wc) return ha;
  wc = 1;
  var e = ky(), r = ht(), t = De(), n = Qr(), a = jt(), s = pt(), i = Object.prototype, o = i.hasOwnProperty;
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
  return ha = u, ha;
}
var pa, Ic;
function zt() {
  if (Ic) return pa;
  Ic = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return pa = r, pa;
}
var ga, Cc;
function zp() {
  if (Cc) return ga;
  Cc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return ga = e, ga;
}
var va, qc;
function Ny() {
  if (qc) return va;
  qc = 1;
  var e = zp(), r = e(Object.keys, Object);
  return va = r, va;
}
var ya, Ec;
function bu() {
  if (Ec) return ya;
  Ec = 1;
  var e = zt(), r = Ny(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    if (!e(s))
      return r(s);
    var i = [];
    for (var o in Object(s))
      n.call(s, o) && o != "constructor" && i.push(o);
    return i;
  }
  return ya = a, ya;
}
var ma, Sc;
function Cr() {
  if (Sc) return ma;
  Sc = 1;
  var e = dt(), r = yu();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return ma = t, ma;
}
var ba, xc;
function Or() {
  if (xc) return ba;
  xc = 1;
  var e = Fp(), r = bu(), t = Cr();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return ba = n, ba;
}
var _a, Rc;
function Dy() {
  if (Rc) return _a;
  Rc = 1;
  var e = ft(), r = Or();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return _a = t, _a;
}
var wa, Tc;
function My() {
  if (Tc) return wa;
  Tc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return wa = e, wa;
}
var Ia, kc;
function $y() {
  if (kc) return Ia;
  kc = 1;
  var e = nr(), r = zt(), t = My(), n = Object.prototype, a = n.hasOwnProperty;
  function s(i) {
    if (!e(i))
      return t(i);
    var o = r(i), u = [];
    for (var c in i)
      c == "constructor" && (o || !a.call(i, c)) || u.push(c);
    return u;
  }
  return Ia = s, Ia;
}
var Ca, Pc;
function jr() {
  if (Pc) return Ca;
  Pc = 1;
  var e = Fp(), r = $y(), t = Cr();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return Ca = n, Ca;
}
var qa, Ac;
function Ly() {
  if (Ac) return qa;
  Ac = 1;
  var e = ft(), r = jr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return qa = t, qa;
}
var it = { exports: {} };
it.exports;
var Oc;
function Bp() {
  return Oc || (Oc = 1, function(e, r) {
    var t = or(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s ? t.Buffer : void 0, o = i ? i.allocUnsafe : void 0;
    function u(c, l) {
      if (l)
        return c.slice();
      var d = c.length, p = o ? o(d) : new c.constructor(d);
      return c.copy(p), p;
    }
    e.exports = u;
  }(it, it.exports)), it.exports;
}
var Ea, Nc;
function Gp() {
  if (Nc) return Ea;
  Nc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return Ea = e, Ea;
}
var Sa, Dc;
function Up() {
  if (Dc) return Sa;
  Dc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = 0, i = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (i[s++] = o);
    }
    return i;
  }
  return Sa = e, Sa;
}
var xa, Mc;
function Kp() {
  if (Mc) return xa;
  Mc = 1;
  function e() {
    return [];
  }
  return xa = e, xa;
}
var Ra, $c;
function _u() {
  if ($c) return Ra;
  $c = 1;
  var e = Up(), r = Kp(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, s = a ? function(i) {
    return i == null ? [] : (i = Object(i), e(a(i), function(o) {
      return n.call(i, o);
    }));
  } : r;
  return Ra = s, Ra;
}
var Ta, Lc;
function jy() {
  if (Lc) return Ta;
  Lc = 1;
  var e = ft(), r = _u();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Ta = t, Ta;
}
var ka, jc;
function wu() {
  if (jc) return ka;
  jc = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, s = r.length; ++n < a; )
      r[s + n] = t[n];
    return r;
  }
  return ka = e, ka;
}
var Pa, Fc;
function Bt() {
  if (Fc) return Pa;
  Fc = 1;
  var e = zp(), r = e(Object.getPrototypeOf, Object);
  return Pa = r, Pa;
}
var Aa, zc;
function Vp() {
  if (zc) return Aa;
  zc = 1;
  var e = wu(), r = Bt(), t = _u(), n = Kp(), a = Object.getOwnPropertySymbols, s = a ? function(i) {
    for (var o = []; i; )
      e(o, t(i)), i = r(i);
    return o;
  } : n;
  return Aa = s, Aa;
}
var Oa, Bc;
function Fy() {
  if (Bc) return Oa;
  Bc = 1;
  var e = ft(), r = Vp();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Oa = t, Oa;
}
var Na, Gc;
function Hp() {
  if (Gc) return Na;
  Gc = 1;
  var e = wu(), r = De();
  function t(n, a, s) {
    var i = a(n);
    return r(n) ? i : e(i, s(n));
  }
  return Na = t, Na;
}
var Da, Uc;
function Wp() {
  if (Uc) return Da;
  Uc = 1;
  var e = Hp(), r = _u(), t = Or();
  function n(a) {
    return e(a, t, r);
  }
  return Da = n, Da;
}
var Ma, Kc;
function zy() {
  if (Kc) return Ma;
  Kc = 1;
  var e = Hp(), r = Vp(), t = jr();
  function n(a) {
    return e(a, t, r);
  }
  return Ma = n, Ma;
}
var $a, Vc;
function By() {
  if (Vc) return $a;
  Vc = 1;
  var e = Lr(), r = or(), t = e(r, "DataView");
  return $a = t, $a;
}
var La, Hc;
function Gy() {
  if (Hc) return La;
  Hc = 1;
  var e = Lr(), r = or(), t = e(r, "Promise");
  return La = t, La;
}
var ja, Wc;
function Qp() {
  if (Wc) return ja;
  Wc = 1;
  var e = Lr(), r = or(), t = e(r, "Set");
  return ja = t, ja;
}
var Fa, Qc;
function Uy() {
  if (Qc) return Fa;
  Qc = 1;
  var e = Lr(), r = or(), t = e(r, "WeakMap");
  return Fa = t, Fa;
}
var za, Yc;
function Yr() {
  if (Yc) return za;
  Yc = 1;
  var e = By(), r = pu(), t = Gy(), n = Qp(), a = Uy(), s = $r(), i = Lp(), o = "[object Map]", u = "[object Object]", c = "[object Promise]", l = "[object Set]", d = "[object WeakMap]", p = "[object DataView]", g = i(e), y = i(r), v = i(t), m = i(n), A = i(a), k = s;
  return (e && k(new e(new ArrayBuffer(1))) != p || r && k(new r()) != o || t && k(t.resolve()) != c || n && k(new n()) != l || a && k(new a()) != d) && (k = function(_) {
    var $ = s(_), B = $ == u ? _.constructor : void 0, b = B ? i(B) : "";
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
  }), za = k, za;
}
var Ba, Jc;
function Ky() {
  if (Jc) return Ba;
  Jc = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, s = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (s.index = n.index, s.input = n.input), s;
  }
  return Ba = t, Ba;
}
var Ga, Xc;
function Yp() {
  if (Xc) return Ga;
  Xc = 1;
  var e = or(), r = e.Uint8Array;
  return Ga = r, Ga;
}
var Ua, Zc;
function Iu() {
  if (Zc) return Ua;
  Zc = 1;
  var e = Yp();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Ua = r, Ua;
}
var Ka, ed;
function Vy() {
  if (ed) return Ka;
  ed = 1;
  var e = Iu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return Ka = r, Ka;
}
var Va, rd;
function Hy() {
  if (rd) return Va;
  rd = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Va = r, Va;
}
var Ha, td;
function Wy() {
  if (td) return Ha;
  td = 1;
  var e = Wr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return Ha = n, Ha;
}
var Wa, nd;
function Jp() {
  if (nd) return Wa;
  nd = 1;
  var e = Iu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return Wa = r, Wa;
}
var Qa, ad;
function Qy() {
  if (ad) return Qa;
  ad = 1;
  var e = Iu(), r = Vy(), t = Hy(), n = Wy(), a = Jp(), s = "[object Boolean]", i = "[object Date]", o = "[object Map]", u = "[object Number]", c = "[object RegExp]", l = "[object Set]", d = "[object String]", p = "[object Symbol]", g = "[object ArrayBuffer]", y = "[object DataView]", v = "[object Float32Array]", m = "[object Float64Array]", A = "[object Int8Array]", k = "[object Int16Array]", _ = "[object Int32Array]", $ = "[object Uint8Array]", B = "[object Uint8ClampedArray]", b = "[object Uint16Array]", x = "[object Uint32Array]";
  function N(Y, U, z) {
    var X = Y.constructor;
    switch (U) {
      case g:
        return e(Y);
      case s:
      case i:
        return new X(+Y);
      case y:
        return r(Y, z);
      case v:
      case m:
      case A:
      case k:
      case _:
      case $:
      case B:
      case b:
      case x:
        return a(Y, z);
      case o:
        return new X();
      case u:
      case d:
        return new X(Y);
      case c:
        return t(Y);
      case l:
        return new X();
      case p:
        return n(Y);
    }
  }
  return Qa = N, Qa;
}
var Ya, id;
function Xp() {
  if (id) return Ya;
  id = 1;
  var e = nr(), r = Object.create, t = /* @__PURE__ */ function() {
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
  return Ya = t, Ya;
}
var Ja, sd;
function Zp() {
  if (sd) return Ja;
  sd = 1;
  var e = Xp(), r = Bt(), t = zt();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return Ja = n, Ja;
}
var Xa, od;
function Yy() {
  if (od) return Xa;
  od = 1;
  var e = Yr(), r = gr(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return Xa = n, Xa;
}
var Za, ud;
function Jy() {
  if (ud) return Za;
  ud = 1;
  var e = Yy(), r = Ft(), t = mu(), n = t && t.isMap, a = n ? r(n) : e;
  return Za = a, Za;
}
var ei, ld;
function Xy() {
  if (ld) return ei;
  ld = 1;
  var e = Yr(), r = gr(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ei = n, ei;
}
var ri, cd;
function Zy() {
  if (cd) return ri;
  cd = 1;
  var e = Xy(), r = Ft(), t = mu(), n = t && t.isSet, a = n ? r(n) : e;
  return ri = a, ri;
}
var ti, dd;
function eg() {
  if (dd) return ti;
  dd = 1;
  var e = Mt(), r = vu(), t = Lt(), n = Dy(), a = Ly(), s = Bp(), i = Gp(), o = jy(), u = Fy(), c = Wp(), l = zy(), d = Yr(), p = Ky(), g = Qy(), y = Zp(), v = De(), m = Qr(), A = Jy(), k = nr(), _ = Zy(), $ = Or(), B = jr(), b = 1, x = 2, N = 4, Y = "[object Arguments]", U = "[object Array]", z = "[object Boolean]", X = "[object Date]", ae = "[object Error]", ue = "[object Function]", j = "[object GeneratorFunction]", le = "[object Map]", W = "[object Number]", P = "[object Object]", J = "[object RegExp]", O = "[object Set]", q = "[object String]", R = "[object Symbol]", H = "[object WeakMap]", Q = "[object ArrayBuffer]", we = "[object DataView]", qe = "[object Float32Array]", Ee = "[object Float64Array]", lr = "[object Int8Array]", Br = "[object Int16Array]", Nr = "[object Int32Array]", Gr = "[object Uint8Array]", cr = "[object Uint8ClampedArray]", Er = "[object Uint16Array]", Ke = "[object Uint32Array]", ye = {};
  ye[Y] = ye[U] = ye[Q] = ye[we] = ye[z] = ye[X] = ye[qe] = ye[Ee] = ye[lr] = ye[Br] = ye[Nr] = ye[le] = ye[W] = ye[P] = ye[J] = ye[O] = ye[q] = ye[R] = ye[Gr] = ye[cr] = ye[Er] = ye[Ke] = !0, ye[ae] = ye[ue] = ye[H] = !1;
  function He(he, ge, ze, Ie, Je, je) {
    var Oe, dr = ge & b, vr = ge & x, ie = ge & N;
    if (ze && (Oe = Je ? ze(he, Ie, Je, je) : ze(he)), Oe !== void 0)
      return Oe;
    if (!k(he))
      return he;
    var ne = v(he);
    if (ne) {
      if (Oe = p(he), !dr)
        return i(he, Oe);
    } else {
      var Ae = d(he), ir = Ae == ue || Ae == j;
      if (m(he))
        return s(he, dr);
      if (Ae == P || Ae == Y || ir && !Je) {
        if (Oe = vr || ir ? {} : y(he), !dr)
          return vr ? u(he, a(Oe, he)) : o(he, n(Oe, he));
      } else {
        if (!ye[Ae])
          return Je ? he : {};
        Oe = g(he, Ae, dr);
      }
    }
    je || (je = new e());
    var yr = je.get(he);
    if (yr)
      return yr;
    je.set(he, Oe), _(he) ? he.forEach(function(Xe) {
      Oe.add(He(Xe, ge, ze, Xe, he, je));
    }) : A(he) && he.forEach(function(Xe, Be) {
      Oe.set(Be, He(Xe, ge, ze, Be, he, je));
    });
    var Sr = ie ? vr ? l : c : vr ? B : $, fr = ne ? void 0 : Sr(he);
    return r(fr || he, function(Xe, Be) {
      fr && (Be = Xe, Xe = he[Be]), t(Oe, Be, He(Xe, ge, ze, Be, he, je));
    }), Oe;
  }
  return ti = He, ti;
}
var ni, fd;
function em() {
  if (fd) return ni;
  fd = 1;
  var e = eg(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return ni = t, ni;
}
var ai, hd;
function Cu() {
  if (hd) return ai;
  hd = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return ai = e, ai;
}
var ii, pd;
function rm() {
  if (pd) return ii;
  pd = 1;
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
  return ii = e, ii;
}
var si, gd;
function qu() {
  if (gd) return si;
  gd = 1;
  var e = rm(), r = e();
  return si = r, si;
}
var oi, vd;
function Eu() {
  if (vd) return oi;
  vd = 1;
  var e = qu(), r = Or();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return oi = t, oi;
}
var ui, yd;
function tm() {
  if (yd) return ui;
  yd = 1;
  var e = Cr();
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
  return ui = r, ui;
}
var li, md;
function Gt() {
  if (md) return li;
  md = 1;
  var e = Eu(), r = tm(), t = r(e);
  return li = t, li;
}
var ci, bd;
function Fr() {
  if (bd) return ci;
  bd = 1;
  function e(r) {
    return r;
  }
  return ci = e, ci;
}
var di, _d;
function rg() {
  if (_d) return di;
  _d = 1;
  var e = Fr();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return di = r, di;
}
var fi, wd;
function tg() {
  if (wd) return fi;
  wd = 1;
  var e = vu(), r = Gt(), t = rg(), n = De();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i));
  }
  return fi = a, fi;
}
var hi, Id;
function ng() {
  return Id || (Id = 1, hi = tg()), hi;
}
var pi, Cd;
function nm() {
  if (Cd) return pi;
  Cd = 1;
  var e = Gt();
  function r(t, n) {
    var a = [];
    return e(t, function(s, i, o) {
      n(s, i, o) && a.push(s);
    }), a;
  }
  return pi = r, pi;
}
var gi, qd;
function am() {
  if (qd) return gi;
  qd = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return gi = r, gi;
}
var vi, Ed;
function im() {
  if (Ed) return vi;
  Ed = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return vi = e, vi;
}
var yi, Sd;
function ag() {
  if (Sd) return yi;
  Sd = 1;
  var e = gu(), r = am(), t = im();
  function n(a) {
    var s = -1, i = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++s < i; )
      this.add(a[s]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, yi = n, yi;
}
var mi, xd;
function sm() {
  if (xd) return mi;
  xd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return mi = e, mi;
}
var bi, Rd;
function ig() {
  if (Rd) return bi;
  Rd = 1;
  function e(r, t) {
    return r.has(t);
  }
  return bi = e, bi;
}
var _i, Td;
function sg() {
  if (Td) return _i;
  Td = 1;
  var e = ag(), r = sm(), t = ig(), n = 1, a = 2;
  function s(i, o, u, c, l, d) {
    var p = u & n, g = i.length, y = o.length;
    if (g != y && !(p && y > g))
      return !1;
    var v = d.get(i), m = d.get(o);
    if (v && m)
      return v == o && m == i;
    var A = -1, k = !0, _ = u & a ? new e() : void 0;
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
      if (_) {
        if (!r(o, function(x, N) {
          if (!t(_, N) && ($ === x || l($, x, u, c, d)))
            return _.push(N);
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
  return _i = s, _i;
}
var wi, kd;
function om() {
  if (kd) return wi;
  kd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, s) {
      n[++t] = [s, a];
    }), n;
  }
  return wi = e, wi;
}
var Ii, Pd;
function Su() {
  if (Pd) return Ii;
  Pd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return Ii = e, Ii;
}
var Ci, Ad;
function um() {
  if (Ad) return Ci;
  Ad = 1;
  var e = Wr(), r = Yp(), t = Hr(), n = sg(), a = om(), s = Su(), i = 1, o = 2, u = "[object Boolean]", c = "[object Date]", l = "[object Error]", d = "[object Map]", p = "[object Number]", g = "[object RegExp]", y = "[object Set]", v = "[object String]", m = "[object Symbol]", A = "[object ArrayBuffer]", k = "[object DataView]", _ = e ? e.prototype : void 0, $ = _ ? _.valueOf : void 0;
  function B(b, x, N, Y, U, z, X) {
    switch (N) {
      case k:
        if (b.byteLength != x.byteLength || b.byteOffset != x.byteOffset)
          return !1;
        b = b.buffer, x = x.buffer;
      case A:
        return !(b.byteLength != x.byteLength || !z(new r(b), new r(x)));
      case u:
      case c:
      case p:
        return t(+b, +x);
      case l:
        return b.name == x.name && b.message == x.message;
      case g:
      case v:
        return b == x + "";
      case d:
        var ae = a;
      case y:
        var ue = Y & i;
        if (ae || (ae = s), b.size != x.size && !ue)
          return !1;
        var j = X.get(b);
        if (j)
          return j == x;
        Y |= o, X.set(b, x);
        var le = n(ae(b), ae(x), Y, U, z, X);
        return X.delete(b), le;
      case m:
        if ($)
          return $.call(b) == $.call(x);
    }
    return !1;
  }
  return Ci = B, Ci;
}
var qi, Od;
function lm() {
  if (Od) return qi;
  Od = 1;
  var e = Wp(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o, u, c, l) {
    var d = o & r, p = e(s), g = p.length, y = e(i), v = y.length;
    if (g != v && !d)
      return !1;
    for (var m = g; m--; ) {
      var A = p[m];
      if (!(d ? A in i : n.call(i, A)))
        return !1;
    }
    var k = l.get(s), _ = l.get(i);
    if (k && _)
      return k == i && _ == s;
    var $ = !0;
    l.set(s, i), l.set(i, s);
    for (var B = d; ++m < g; ) {
      A = p[m];
      var b = s[A], x = i[A];
      if (u)
        var N = d ? u(x, b, A, i, s, l) : u(b, x, A, s, i, l);
      if (!(N === void 0 ? b === x || c(b, x, o, u, l) : N)) {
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
  return qi = a, qi;
}
var Ei, Nd;
function cm() {
  if (Nd) return Ei;
  Nd = 1;
  var e = Mt(), r = sg(), t = um(), n = lm(), a = Yr(), s = De(), i = Qr(), o = pt(), u = 1, c = "[object Arguments]", l = "[object Array]", d = "[object Object]", p = Object.prototype, g = p.hasOwnProperty;
  function y(v, m, A, k, _, $) {
    var B = s(v), b = s(m), x = B ? l : a(v), N = b ? l : a(m);
    x = x == c ? d : x, N = N == c ? d : N;
    var Y = x == d, U = N == d, z = x == N;
    if (z && i(v)) {
      if (!i(m))
        return !1;
      B = !0, Y = !1;
    }
    if (z && !Y)
      return $ || ($ = new e()), B || o(v) ? r(v, m, A, k, _, $) : t(v, m, x, A, k, _, $);
    if (!(A & u)) {
      var X = Y && g.call(v, "__wrapped__"), ae = U && g.call(m, "__wrapped__");
      if (X || ae) {
        var ue = X ? v.value() : v, j = ae ? m.value() : m;
        return $ || ($ = new e()), _(ue, j, A, k, $);
      }
    }
    return z ? ($ || ($ = new e()), n(v, m, A, k, _, $)) : !1;
  }
  return Ei = y, Ei;
}
var Si, Dd;
function og() {
  if (Dd) return Si;
  Dd = 1;
  var e = cm(), r = gr();
  function t(n, a, s, i, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, s, i, t, o);
  }
  return Si = t, Si;
}
var xi, Md;
function dm() {
  if (Md) return xi;
  Md = 1;
  var e = Mt(), r = og(), t = 1, n = 2;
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
  return xi = a, xi;
}
var Ri, $d;
function ug() {
  if ($d) return Ri;
  $d = 1;
  var e = nr();
  function r(t) {
    return t === t && !e(t);
  }
  return Ri = r, Ri;
}
var Ti, Ld;
function fm() {
  if (Ld) return Ti;
  Ld = 1;
  var e = ug(), r = Or();
  function t(n) {
    for (var a = r(n), s = a.length; s--; ) {
      var i = a[s], o = n[i];
      a[s] = [i, o, e(o)];
    }
    return a;
  }
  return Ti = t, Ti;
}
var ki, jd;
function lg() {
  if (jd) return ki;
  jd = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return ki = e, ki;
}
var Pi, Fd;
function hm() {
  if (Fd) return Pi;
  Fd = 1;
  var e = dm(), r = fm(), t = lg();
  function n(a) {
    var s = r(a);
    return s.length == 1 && s[0][2] ? t(s[0][0], s[0][1]) : function(i) {
      return i === a || e(i, a, s);
    };
  }
  return Pi = n, Pi;
}
var Ai, zd;
function Jr() {
  if (zd) return Ai;
  zd = 1;
  var e = $r(), r = gr(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return Ai = n, Ai;
}
var Oi, Bd;
function xu() {
  if (Bd) return Oi;
  Bd = 1;
  var e = De(), r = Jr(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(s, i) {
    if (e(s))
      return !1;
    var o = typeof s;
    return o == "number" || o == "symbol" || o == "boolean" || s == null || r(s) ? !0 : n.test(s) || !t.test(s) || i != null && s in Object(i);
  }
  return Oi = a, Oi;
}
var Ni, Gd;
function pm() {
  if (Gd) return Ni;
  Gd = 1;
  var e = gu(), r = "Expected a function";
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
  return t.Cache = e, Ni = t, Ni;
}
var Di, Ud;
function gm() {
  if (Ud) return Di;
  Ud = 1;
  var e = pm(), r = 500;
  function t(n) {
    var a = e(n, function(i) {
      return s.size === r && s.clear(), i;
    }), s = a.cache;
    return a;
  }
  return Di = t, Di;
}
var Mi, Kd;
function vm() {
  if (Kd) return Mi;
  Kd = 1;
  var e = gm(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var s = [];
    return a.charCodeAt(0) === 46 && s.push(""), a.replace(r, function(i, o, u, c) {
      s.push(u ? c.replace(t, "$1") : o || i);
    }), s;
  });
  return Mi = n, Mi;
}
var $i, Vd;
function Ut() {
  if (Vd) return $i;
  Vd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = Array(a); ++n < a; )
      s[n] = t(r[n], n, r);
    return s;
  }
  return $i = e, $i;
}
var Li, Hd;
function ym() {
  if (Hd) return Li;
  Hd = 1;
  var e = Wr(), r = Ut(), t = De(), n = Jr(), a = e ? e.prototype : void 0, s = a ? a.toString : void 0;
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
  return Li = i, Li;
}
var ji, Wd;
function cg() {
  if (Wd) return ji;
  Wd = 1;
  var e = ym();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return ji = r, ji;
}
var Fi, Qd;
function Kt() {
  if (Qd) return Fi;
  Qd = 1;
  var e = De(), r = xu(), t = vm(), n = cg();
  function a(s, i) {
    return e(s) ? s : r(s, i) ? [s] : t(n(s));
  }
  return Fi = a, Fi;
}
var zi, Yd;
function gt() {
  if (Yd) return zi;
  Yd = 1;
  var e = Jr();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return zi = r, zi;
}
var Bi, Jd;
function Vt() {
  if (Jd) return Bi;
  Jd = 1;
  var e = Kt(), r = gt();
  function t(n, a) {
    a = e(a, n);
    for (var s = 0, i = a.length; n != null && s < i; )
      n = n[r(a[s++])];
    return s && s == i ? n : void 0;
  }
  return Bi = t, Bi;
}
var Gi, Xd;
function mm() {
  if (Xd) return Gi;
  Xd = 1;
  var e = Vt();
  function r(t, n, a) {
    var s = t == null ? void 0 : e(t, n);
    return s === void 0 ? a : s;
  }
  return Gi = r, Gi;
}
var Ui, Zd;
function bm() {
  if (Zd) return Ui;
  Zd = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Ui = e, Ui;
}
var Ki, ef;
function dg() {
  if (ef) return Ki;
  ef = 1;
  var e = Kt(), r = ht(), t = De(), n = jt(), a = yu(), s = gt();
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
  return Ki = i, Ki;
}
var Vi, rf;
function fg() {
  if (rf) return Vi;
  rf = 1;
  var e = bm(), r = dg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Vi = t, Vi;
}
var Hi, tf;
function _m() {
  if (tf) return Hi;
  tf = 1;
  var e = og(), r = mm(), t = fg(), n = xu(), a = ug(), s = lg(), i = gt(), o = 1, u = 2;
  function c(l, d) {
    return n(l) && a(d) ? s(i(l), d) : function(p) {
      var g = r(p, l);
      return g === void 0 && g === d ? t(p, l) : e(d, g, o | u);
    };
  }
  return Hi = c, Hi;
}
var Wi, nf;
function hg() {
  if (nf) return Wi;
  nf = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Wi = e, Wi;
}
var Qi, af;
function wm() {
  if (af) return Qi;
  af = 1;
  var e = Vt();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return Qi = r, Qi;
}
var Yi, sf;
function Im() {
  if (sf) return Yi;
  sf = 1;
  var e = hg(), r = wm(), t = xu(), n = gt();
  function a(s) {
    return t(s) ? e(n(s)) : r(s);
  }
  return Yi = a, Yi;
}
var Ji, of;
function qr() {
  if (of) return Ji;
  of = 1;
  var e = hm(), r = _m(), t = Fr(), n = De(), a = Im();
  function s(i) {
    return typeof i == "function" ? i : i == null ? t : typeof i == "object" ? n(i) ? r(i[0], i[1]) : e(i) : a(i);
  }
  return Ji = s, Ji;
}
var Xi, uf;
function pg() {
  if (uf) return Xi;
  uf = 1;
  var e = Up(), r = nm(), t = qr(), n = De();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i, 3));
  }
  return Xi = a, Xi;
}
var Zi, lf;
function Cm() {
  if (lf) return Zi;
  lf = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return Zi = t, Zi;
}
var es, cf;
function gg() {
  if (cf) return es;
  cf = 1;
  var e = Cm(), r = dg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return es = t, es;
}
var rs, df;
function qm() {
  if (df) return rs;
  df = 1;
  var e = bu(), r = Yr(), t = ht(), n = De(), a = Cr(), s = Qr(), i = zt(), o = pt(), u = "[object Map]", c = "[object Set]", l = Object.prototype, d = l.hasOwnProperty;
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
  return rs = p, rs;
}
var ts, ff;
function vg() {
  if (ff) return ts;
  ff = 1;
  function e(r) {
    return r === void 0;
  }
  return ts = e, ts;
}
var ns, hf;
function yg() {
  if (hf) return ns;
  hf = 1;
  var e = Gt(), r = Cr();
  function t(n, a) {
    var s = -1, i = r(n) ? Array(n.length) : [];
    return e(n, function(o, u, c) {
      i[++s] = a(o, u, c);
    }), i;
  }
  return ns = t, ns;
}
var as, pf;
function mg() {
  if (pf) return as;
  pf = 1;
  var e = Ut(), r = qr(), t = yg(), n = De();
  function a(s, i) {
    var o = n(s) ? e : t;
    return o(s, r(i, 3));
  }
  return as = a, as;
}
var is, gf;
function Em() {
  if (gf) return is;
  gf = 1;
  function e(r, t, n, a) {
    var s = -1, i = r == null ? 0 : r.length;
    for (a && i && (n = r[++s]); ++s < i; )
      n = t(n, r[s], s, r);
    return n;
  }
  return is = e, is;
}
var ss, vf;
function Sm() {
  if (vf) return ss;
  vf = 1;
  function e(r, t, n, a, s) {
    return s(r, function(i, o, u) {
      n = a ? (a = !1, i) : t(n, i, o, u);
    }), n;
  }
  return ss = e, ss;
}
var os, yf;
function bg() {
  if (yf) return os;
  yf = 1;
  var e = Em(), r = Gt(), t = qr(), n = Sm(), a = De();
  function s(i, o, u) {
    var c = a(i) ? e : n, l = arguments.length < 3;
    return c(i, t(o, 4), u, l, r);
  }
  return os = s, os;
}
var us, mf;
function xm() {
  if (mf) return us;
  mf = 1;
  var e = $r(), r = De(), t = gr(), n = "[object String]";
  function a(s) {
    return typeof s == "string" || !r(s) && t(s) && e(s) == n;
  }
  return us = a, us;
}
var ls, bf;
function Rm() {
  if (bf) return ls;
  bf = 1;
  var e = hg(), r = e("length");
  return ls = r, ls;
}
var cs, _f;
function Tm() {
  if (_f) return cs;
  _f = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "\\u200d", o = RegExp("[" + i + e + a + s + "]");
  function u(c) {
    return o.test(c);
  }
  return cs = u, cs;
}
var ds, wf;
function km() {
  if (wf) return ds;
  wf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "[" + e + "]", o = "[" + a + "]", u = "\\ud83c[\\udffb-\\udfff]", c = "(?:" + o + "|" + u + ")", l = "[^" + e + "]", d = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", g = "\\u200d", y = c + "?", v = "[" + s + "]?", m = "(?:" + g + "(?:" + [l, d, p].join("|") + ")" + v + y + ")*", A = v + y + m, k = "(?:" + [l + o + "?", o, d, p, i].join("|") + ")", _ = RegExp(u + "(?=" + u + ")|" + k + A, "g");
  function $(B) {
    for (var b = _.lastIndex = 0; _.test(B); )
      ++b;
    return b;
  }
  return ds = $, ds;
}
var fs, If;
function Pm() {
  if (If) return fs;
  If = 1;
  var e = Rm(), r = Tm(), t = km();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return fs = n, fs;
}
var hs, Cf;
function Am() {
  if (Cf) return hs;
  Cf = 1;
  var e = bu(), r = Yr(), t = Cr(), n = xm(), a = Pm(), s = "[object Map]", i = "[object Set]";
  function o(u) {
    if (u == null)
      return 0;
    if (t(u))
      return n(u) ? a(u) : u.length;
    var c = r(u);
    return c == s || c == i ? u.size : e(u).length;
  }
  return hs = o, hs;
}
var ps, qf;
function Om() {
  if (qf) return ps;
  qf = 1;
  var e = vu(), r = Xp(), t = Eu(), n = qr(), a = Bt(), s = De(), i = Qr(), o = dt(), u = nr(), c = pt();
  function l(d, p, g) {
    var y = s(d), v = y || i(d) || c(d);
    if (p = n(p, 4), g == null) {
      var m = d && d.constructor;
      v ? g = y ? new m() : [] : u(d) ? g = o(m) ? r(a(d)) : {} : g = {};
    }
    return (v ? e : t)(d, function(A, k, _) {
      return p(g, A, k, _);
    }), g;
  }
  return ps = l, ps;
}
var gs, Ef;
function Nm() {
  if (Ef) return gs;
  Ef = 1;
  var e = Wr(), r = ht(), t = De(), n = e ? e.isConcatSpreadable : void 0;
  function a(s) {
    return t(s) || r(s) || !!(n && s && s[n]);
  }
  return gs = a, gs;
}
var vs, Sf;
function Ru() {
  if (Sf) return vs;
  Sf = 1;
  var e = wu(), r = Nm();
  function t(n, a, s, i, o) {
    var u = -1, c = n.length;
    for (s || (s = r), o || (o = []); ++u < c; ) {
      var l = n[u];
      a > 0 && s(l) ? a > 1 ? t(l, a - 1, s, i, o) : e(o, l) : i || (o[o.length] = l);
    }
    return o;
  }
  return vs = t, vs;
}
var ys, xf;
function Dm() {
  if (xf) return ys;
  xf = 1;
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
var ms, Rf;
function _g() {
  if (Rf) return ms;
  Rf = 1;
  var e = Dm(), r = Math.max;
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
  return ms = t, ms;
}
var bs, Tf;
function Mm() {
  if (Tf) return bs;
  Tf = 1;
  var e = Cu(), r = jp(), t = Fr(), n = r ? function(a, s) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(s),
      writable: !0
    });
  } : t;
  return bs = n, bs;
}
var _s, kf;
function $m() {
  if (kf) return _s;
  kf = 1;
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
  return _s = n, _s;
}
var ws, Pf;
function wg() {
  if (Pf) return ws;
  Pf = 1;
  var e = Mm(), r = $m(), t = r(e);
  return ws = t, ws;
}
var Is, Af;
function Ht() {
  if (Af) return Is;
  Af = 1;
  var e = Fr(), r = _g(), t = wg();
  function n(a, s) {
    return t(r(a, s, e), a + "");
  }
  return Is = n, Is;
}
var Cs, Of;
function Ig() {
  if (Of) return Cs;
  Of = 1;
  function e(r, t, n, a) {
    for (var s = r.length, i = n + (a ? 1 : -1); a ? i-- : ++i < s; )
      if (t(r[i], i, r))
        return i;
    return -1;
  }
  return Cs = e, Cs;
}
var qs, Nf;
function Lm() {
  if (Nf) return qs;
  Nf = 1;
  function e(r) {
    return r !== r;
  }
  return qs = e, qs;
}
var Es, Df;
function jm() {
  if (Df) return Es;
  Df = 1;
  function e(r, t, n) {
    for (var a = n - 1, s = r.length; ++a < s; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return Es = e, Es;
}
var Ss, Mf;
function Fm() {
  if (Mf) return Ss;
  Mf = 1;
  var e = Ig(), r = Lm(), t = jm();
  function n(a, s, i) {
    return s === s ? t(a, s, i) : e(a, r, i);
  }
  return Ss = n, Ss;
}
var xs, $f;
function zm() {
  if ($f) return xs;
  $f = 1;
  var e = Fm();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return xs = r, xs;
}
var Rs, Lf;
function Bm() {
  if (Lf) return Rs;
  Lf = 1;
  function e(r, t, n) {
    for (var a = -1, s = r == null ? 0 : r.length; ++a < s; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return Rs = e, Rs;
}
var Ts, jf;
function Gm() {
  if (jf) return Ts;
  jf = 1;
  function e() {
  }
  return Ts = e, Ts;
}
var ks, Ff;
function Um() {
  if (Ff) return ks;
  Ff = 1;
  var e = Qp(), r = Gm(), t = Su(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(s) {
    return new e(s);
  } : r;
  return ks = a, ks;
}
var Ps, zf;
function Km() {
  if (zf) return Ps;
  zf = 1;
  var e = ag(), r = zm(), t = Bm(), n = ig(), a = Um(), s = Su(), i = 200;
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
        var k = u[d], _ = c ? c(k) : k;
        if (k = l || k !== 0 ? k : 0, y && _ === _) {
          for (var $ = m.length; $--; )
            if (m[$] === _)
              continue e;
          c && m.push(_), v.push(k);
        } else p(m, _, l) || (m !== v && m.push(_), v.push(k));
      }
    return v;
  }
  return Ps = o, Ps;
}
var As, Bf;
function Cg() {
  if (Bf) return As;
  Bf = 1;
  var e = Cr(), r = gr();
  function t(n) {
    return r(n) && e(n);
  }
  return As = t, As;
}
var Os, Gf;
function Vm() {
  if (Gf) return Os;
  Gf = 1;
  var e = Ru(), r = Ht(), t = Km(), n = Cg(), a = r(function(s) {
    return t(e(s, 1, n, !0));
  });
  return Os = a, Os;
}
var Ns, Uf;
function Hm() {
  if (Uf) return Ns;
  Uf = 1;
  var e = Ut();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return Ns = r, Ns;
}
var Ds, Kf;
function qg() {
  if (Kf) return Ds;
  Kf = 1;
  var e = Hm(), r = Or();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Ds = t, Ds;
}
var Ms, Vf;
function ar() {
  if (Vf) return Ms;
  Vf = 1;
  var e;
  if (typeof hu == "function")
    try {
      e = {
        clone: em(),
        constant: Cu(),
        each: ng(),
        filter: pg(),
        has: gg(),
        isArray: De(),
        isEmpty: qm(),
        isFunction: dt(),
        isUndefined: vg(),
        keys: Or(),
        map: mg(),
        reduce: bg(),
        size: Am(),
        transform: Om(),
        union: Vm(),
        values: qg()
      };
    } catch {
    }
  return e || (e = window._), Ms = e, Ms;
}
var $s, Hf;
function Tu() {
  if (Hf) return $s;
  Hf = 1;
  var e = ar();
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
  return $s;
}
var Ls, Wf;
function Wm() {
  return Wf || (Wf = 1, Ls = "2.1.8"), Ls;
}
var js, Qf;
function Qm() {
  return Qf || (Qf = 1, js = {
    Graph: Tu(),
    version: Wm()
  }), js;
}
var Fs, Yf;
function Ym() {
  if (Yf) return Fs;
  Yf = 1;
  var e = ar(), r = Tu();
  Fs = {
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
  return Fs;
}
var zs, Jf;
function Jm() {
  if (Jf) return zs;
  Jf = 1;
  var e = ar();
  zs = r;
  function r(t) {
    var n = {}, a = [], s;
    function i(o) {
      e.has(n, o) || (n[o] = !0, s.push(o), e.each(t.successors(o), i), e.each(t.predecessors(o), i));
    }
    return e.each(t.nodes(), function(o) {
      s = [], i(o), s.length && a.push(s);
    }), a;
  }
  return zs;
}
var Bs, Xf;
function Eg() {
  if (Xf) return Bs;
  Xf = 1;
  var e = ar();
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
  }, Bs;
}
var Gs, Zf;
function Sg() {
  if (Zf) return Gs;
  Zf = 1;
  var e = ar(), r = Eg();
  Gs = n;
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
  return Gs;
}
var Us, eh;
function Xm() {
  if (eh) return Us;
  eh = 1;
  var e = Sg(), r = ar();
  Us = t;
  function t(n, a, s) {
    return r.transform(n.nodes(), function(i, o) {
      i[o] = e(n, o, a, s);
    }, {});
  }
  return Us;
}
var Ks, rh;
function xg() {
  if (rh) return Ks;
  rh = 1;
  var e = ar();
  Ks = r;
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
  return Ks;
}
var Vs, th;
function Zm() {
  if (th) return Vs;
  th = 1;
  var e = ar(), r = xg();
  Vs = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return Vs;
}
var Hs, nh;
function eb() {
  if (nh) return Hs;
  nh = 1;
  var e = ar();
  Hs = t;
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
  return Hs;
}
var Ws, ah;
function Rg() {
  if (ah) return Ws;
  ah = 1;
  var e = ar();
  Ws = r, r.CycleException = t;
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
  return t.prototype = new Error(), Ws;
}
var Qs, ih;
function rb() {
  if (ih) return Qs;
  ih = 1;
  var e = Rg();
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
var Ys, sh;
function Tg() {
  if (sh) return Ys;
  sh = 1;
  var e = ar();
  Ys = r;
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
  return Ys;
}
var Js, oh;
function tb() {
  if (oh) return Js;
  oh = 1;
  var e = Tg();
  Js = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return Js;
}
var Xs, uh;
function nb() {
  if (uh) return Xs;
  uh = 1;
  var e = Tg();
  Xs = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return Xs;
}
var Zs, lh;
function ab() {
  if (lh) return Zs;
  lh = 1;
  var e = ar(), r = Tu(), t = Eg();
  Zs = n;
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
  return Zs;
}
var eo, ch;
function ib() {
  return ch || (ch = 1, eo = {
    components: Jm(),
    dijkstra: Sg(),
    dijkstraAll: Xm(),
    findCycles: Zm(),
    floydWarshall: eb(),
    isAcyclic: rb(),
    postorder: tb(),
    preorder: nb(),
    prim: ab(),
    tarjan: xg(),
    topsort: Rg()
  }), eo;
}
var ro, dh;
function sb() {
  if (dh) return ro;
  dh = 1;
  var e = Qm();
  return ro = {
    Graph: e.Graph,
    json: Ym(),
    alg: ib(),
    version: e.version
  }, ro;
}
var Rt;
if (typeof hu == "function")
  try {
    Rt = sb();
  } catch {
  }
Rt || (Rt = window.graphlib);
var ur = Rt, to, fh;
function ob() {
  if (fh) return to;
  fh = 1;
  var e = eg(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return to = n, to;
}
var no, hh;
function Wt() {
  if (hh) return no;
  hh = 1;
  var e = Hr(), r = Cr(), t = jt(), n = nr();
  function a(s, i, o) {
    if (!n(o))
      return !1;
    var u = typeof i;
    return (u == "number" ? r(o) && t(i, o.length) : u == "string" && i in o) ? e(o[i], s) : !1;
  }
  return no = a, no;
}
var ao, ph;
function ub() {
  if (ph) return ao;
  ph = 1;
  var e = Ht(), r = Hr(), t = Wt(), n = jr(), a = Object.prototype, s = a.hasOwnProperty, i = e(function(o, u) {
    o = Object(o);
    var c = -1, l = u.length, d = l > 2 ? u[2] : void 0;
    for (d && t(u[0], u[1], d) && (l = 1); ++c < l; )
      for (var p = u[c], g = n(p), y = -1, v = g.length; ++y < v; ) {
        var m = g[y], A = o[m];
        (A === void 0 || r(A, a[m]) && !s.call(o, m)) && (o[m] = p[m]);
      }
    return o;
  });
  return ao = i, ao;
}
var io, gh;
function lb() {
  if (gh) return io;
  gh = 1;
  var e = qr(), r = Cr(), t = Or();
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
  return io = n, io;
}
var so, vh;
function cb() {
  if (vh) return so;
  vh = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return so = r, so;
}
var oo, yh;
function db() {
  if (yh) return oo;
  yh = 1;
  var e = cb(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return oo = t, oo;
}
var uo, mh;
function fb() {
  if (mh) return uo;
  mh = 1;
  var e = db(), r = nr(), t = Jr(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, s = /^0b[01]+$/i, i = /^0o[0-7]+$/i, o = parseInt;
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
  return uo = u, uo;
}
var lo, bh;
function kg() {
  if (bh) return lo;
  bh = 1;
  var e = fb(), r = 1 / 0, t = 17976931348623157e292;
  function n(a) {
    if (!a)
      return a === 0 ? a : 0;
    if (a = e(a), a === r || a === -r) {
      var s = a < 0 ? -1 : 1;
      return s * t;
    }
    return a === a ? a : 0;
  }
  return lo = n, lo;
}
var co, _h;
function hb() {
  if (_h) return co;
  _h = 1;
  var e = kg();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return co = r, co;
}
var fo, wh;
function pb() {
  if (wh) return fo;
  wh = 1;
  var e = Ig(), r = qr(), t = hb(), n = Math.max;
  function a(s, i, o) {
    var u = s == null ? 0 : s.length;
    if (!u)
      return -1;
    var c = o == null ? 0 : t(o);
    return c < 0 && (c = n(u + c, 0)), e(s, r(i, 3), c);
  }
  return fo = a, fo;
}
var ho, Ih;
function gb() {
  if (Ih) return ho;
  Ih = 1;
  var e = lb(), r = pb(), t = e(r);
  return ho = t, ho;
}
var po, Ch;
function Pg() {
  if (Ch) return po;
  Ch = 1;
  var e = Ru();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return po = r, po;
}
var go, qh;
function vb() {
  if (qh) return go;
  qh = 1;
  var e = qu(), r = rg(), t = jr();
  function n(a, s) {
    return a == null ? a : e(a, r(s), t);
  }
  return go = n, go;
}
var vo, Eh;
function yb() {
  if (Eh) return vo;
  Eh = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return vo = e, vo;
}
var yo, Sh;
function mb() {
  if (Sh) return yo;
  Sh = 1;
  var e = $t(), r = Eu(), t = qr();
  function n(a, s) {
    var i = {};
    return s = t(s, 3), r(a, function(o, u, c) {
      e(i, u, s(o, u, c));
    }), i;
  }
  return yo = n, yo;
}
var mo, xh;
function ku() {
  if (xh) return mo;
  xh = 1;
  var e = Jr();
  function r(t, n, a) {
    for (var s = -1, i = t.length; ++s < i; ) {
      var o = t[s], u = n(o);
      if (u != null && (c === void 0 ? u === u && !e(u) : a(u, c)))
        var c = u, l = o;
    }
    return l;
  }
  return mo = r, mo;
}
var bo, Rh;
function bb() {
  if (Rh) return bo;
  Rh = 1;
  function e(r, t) {
    return r > t;
  }
  return bo = e, bo;
}
var _o, Th;
function _b() {
  if (Th) return _o;
  Th = 1;
  var e = ku(), r = bb(), t = Fr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return _o = n, _o;
}
var wo, kh;
function Ag() {
  if (kh) return wo;
  kh = 1;
  var e = $t(), r = Hr();
  function t(n, a, s) {
    (s !== void 0 && !r(n[a], s) || s === void 0 && !(a in n)) && e(n, a, s);
  }
  return wo = t, wo;
}
var Io, Ph;
function wb() {
  if (Ph) return Io;
  Ph = 1;
  var e = $r(), r = Bt(), t = gr(), n = "[object Object]", a = Function.prototype, s = Object.prototype, i = a.toString, o = s.hasOwnProperty, u = i.call(Object);
  function c(l) {
    if (!t(l) || e(l) != n)
      return !1;
    var d = r(l);
    if (d === null)
      return !0;
    var p = o.call(d, "constructor") && d.constructor;
    return typeof p == "function" && p instanceof p && i.call(p) == u;
  }
  return Io = c, Io;
}
var Co, Ah;
function Og() {
  if (Ah) return Co;
  Ah = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return Co = e, Co;
}
var qo, Oh;
function Ib() {
  if (Oh) return qo;
  Oh = 1;
  var e = ft(), r = jr();
  function t(n) {
    return e(n, r(n));
  }
  return qo = t, qo;
}
var Eo, Nh;
function Cb() {
  if (Nh) return Eo;
  Nh = 1;
  var e = Ag(), r = Bp(), t = Jp(), n = Gp(), a = Zp(), s = ht(), i = De(), o = Cg(), u = Qr(), c = dt(), l = nr(), d = wb(), p = pt(), g = Og(), y = Ib();
  function v(m, A, k, _, $, B, b) {
    var x = g(m, k), N = g(A, k), Y = b.get(N);
    if (Y) {
      e(m, k, Y);
      return;
    }
    var U = B ? B(x, N, k + "", m, A, b) : void 0, z = U === void 0;
    if (z) {
      var X = i(N), ae = !X && u(N), ue = !X && !ae && p(N);
      U = N, X || ae || ue ? i(x) ? U = x : o(x) ? U = n(x) : ae ? (z = !1, U = r(N, !0)) : ue ? (z = !1, U = t(N, !0)) : U = [] : d(N) || s(N) ? (U = x, s(x) ? U = y(x) : (!l(x) || c(x)) && (U = a(N))) : z = !1;
    }
    z && (b.set(N, U), $(U, N, _, B, b), b.delete(N)), e(m, k, U);
  }
  return Eo = v, Eo;
}
var So, Dh;
function qb() {
  if (Dh) return So;
  Dh = 1;
  var e = Mt(), r = Ag(), t = qu(), n = Cb(), a = nr(), s = jr(), i = Og();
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
  return So = o, So;
}
var xo, Mh;
function Eb() {
  if (Mh) return xo;
  Mh = 1;
  var e = Ht(), r = Wt();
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
  return xo = t, xo;
}
var Ro, $h;
function Sb() {
  if ($h) return Ro;
  $h = 1;
  var e = qb(), r = Eb(), t = r(function(n, a, s) {
    e(n, a, s);
  });
  return Ro = t, Ro;
}
var To, Lh;
function Ng() {
  if (Lh) return To;
  Lh = 1;
  function e(r, t) {
    return r < t;
  }
  return To = e, To;
}
var ko, jh;
function xb() {
  if (jh) return ko;
  jh = 1;
  var e = ku(), r = Ng(), t = Fr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return ko = n, ko;
}
var Po, Fh;
function Rb() {
  if (Fh) return Po;
  Fh = 1;
  var e = ku(), r = qr(), t = Ng();
  function n(a, s) {
    return a && a.length ? e(a, r(s, 2), t) : void 0;
  }
  return Po = n, Po;
}
var Ao, zh;
function Tb() {
  if (zh) return Ao;
  zh = 1;
  var e = or(), r = function() {
    return e.Date.now();
  };
  return Ao = r, Ao;
}
var Oo, Bh;
function kb() {
  if (Bh) return Oo;
  Bh = 1;
  var e = Lt(), r = Kt(), t = jt(), n = nr(), a = gt();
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
  return Oo = s, Oo;
}
var No, Gh;
function Pb() {
  if (Gh) return No;
  Gh = 1;
  var e = Vt(), r = kb(), t = Kt();
  function n(a, s, i) {
    for (var o = -1, u = s.length, c = {}; ++o < u; ) {
      var l = s[o], d = e(a, l);
      i(d, l) && r(c, t(l, a), d);
    }
    return c;
  }
  return No = n, No;
}
var Do, Uh;
function Ab() {
  if (Uh) return Do;
  Uh = 1;
  var e = Pb(), r = fg();
  function t(n, a) {
    return e(n, a, function(s, i) {
      return r(n, i);
    });
  }
  return Do = t, Do;
}
var Mo, Kh;
function Ob() {
  if (Kh) return Mo;
  Kh = 1;
  var e = Pg(), r = _g(), t = wg();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return Mo = n, Mo;
}
var $o, Vh;
function Nb() {
  if (Vh) return $o;
  Vh = 1;
  var e = Ab(), r = Ob(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return $o = t, $o;
}
var Lo, Hh;
function Db() {
  if (Hh) return Lo;
  Hh = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, s, i) {
    for (var o = -1, u = r(e((a - n) / (s || 1)), 0), c = Array(u); u--; )
      c[i ? u : ++o] = n, n += s;
    return c;
  }
  return Lo = t, Lo;
}
var jo, Wh;
function Mb() {
  if (Wh) return jo;
  Wh = 1;
  var e = Db(), r = Wt(), t = kg();
  function n(a) {
    return function(s, i, o) {
      return o && typeof o != "number" && r(s, i, o) && (i = o = void 0), s = t(s), i === void 0 ? (i = s, s = 0) : i = t(i), o = o === void 0 ? s < i ? 1 : -1 : t(o), e(s, i, o, a);
    };
  }
  return jo = n, jo;
}
var Fo, Qh;
function $b() {
  if (Qh) return Fo;
  Qh = 1;
  var e = Mb(), r = e();
  return Fo = r, Fo;
}
var zo, Yh;
function Lb() {
  if (Yh) return zo;
  Yh = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return zo = e, zo;
}
var Bo, Jh;
function jb() {
  if (Jh) return Bo;
  Jh = 1;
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
  return Bo = r, Bo;
}
var Go, Xh;
function Fb() {
  if (Xh) return Go;
  Xh = 1;
  var e = jb();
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
  return Go = r, Go;
}
var Uo, Zh;
function zb() {
  if (Zh) return Uo;
  Zh = 1;
  var e = Ut(), r = Vt(), t = qr(), n = yg(), a = Lb(), s = Ft(), i = Fb(), o = Fr(), u = De();
  function c(l, d, p) {
    d.length ? d = e(d, function(v) {
      return u(v) ? function(m) {
        return r(m, v.length === 1 ? v[0] : v);
      } : v;
    }) : d = [o];
    var g = -1;
    d = e(d, s(t));
    var y = n(l, function(v, m, A) {
      var k = e(d, function(_) {
        return _(v);
      });
      return { criteria: k, index: ++g, value: v };
    });
    return a(y, function(v, m) {
      return i(v, m, p);
    });
  }
  return Uo = c, Uo;
}
var Ko, ep;
function Bb() {
  if (ep) return Ko;
  ep = 1;
  var e = Ru(), r = zb(), t = Ht(), n = Wt(), a = t(function(s, i) {
    if (s == null)
      return [];
    var o = i.length;
    return o > 1 && n(s, i[0], i[1]) ? i = [] : o > 2 && n(i[0], i[1], i[2]) && (i = [i[0]]), r(s, e(i, 1), []);
  });
  return Ko = a, Ko;
}
var Vo, rp;
function Gb() {
  if (rp) return Vo;
  rp = 1;
  var e = cg(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return Vo = t, Vo;
}
var Ho, tp;
function Ub() {
  if (tp) return Ho;
  tp = 1;
  function e(r, t, n) {
    for (var a = -1, s = r.length, i = t.length, o = {}; ++a < s; ) {
      var u = a < i ? t[a] : void 0;
      n(o, r[a], u);
    }
    return o;
  }
  return Ho = e, Ho;
}
var Wo, np;
function Kb() {
  if (np) return Wo;
  np = 1;
  var e = Lt(), r = Ub();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return Wo = t, Wo;
}
var Tt;
if (typeof hu == "function")
  try {
    Tt = {
      cloneDeep: ob(),
      constant: Cu(),
      defaults: ub(),
      each: ng(),
      filter: pg(),
      find: gb(),
      flatten: Pg(),
      forEach: tg(),
      forIn: vb(),
      has: gg(),
      isUndefined: vg(),
      last: yb(),
      map: mg(),
      mapValues: mb(),
      max: _b(),
      merge: Sb(),
      min: xb(),
      minBy: Rb(),
      now: Tb(),
      pick: Nb(),
      range: $b(),
      reduce: bg(),
      sortBy: Bb(),
      uniqueId: Gb(),
      values: qg(),
      zipObject: Kb()
    };
  } catch {
  }
Tt || (Tt = window._);
var Pe = Tt, Vb = Qt;
function Qt() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
Qt.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return Dg(r), r;
};
Qt.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && Dg(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Qt.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, Hb)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function Dg(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function Hb(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var br = Pe, Wb = ur.Graph, Qb = Vb, Yb = Xb, Jb = br.constant(1);
function Xb(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = e_(e, r || Jb), n = Zb(t.graph, t.buckets, t.zeroIdx);
  return br.flatten(br.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function Zb(e, r, t) {
  for (var n = [], a = r[r.length - 1], s = r[0], i; e.nodeCount(); ) {
    for (; i = s.dequeue(); )
      Qo(e, r, t, i);
    for (; i = a.dequeue(); )
      Qo(e, r, t, i);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (i = r[o].dequeue(), i) {
          n = n.concat(Qo(e, r, t, i, !0));
          break;
        }
    }
  }
  return n;
}
function Qo(e, r, t, n, a) {
  var s = a ? [] : void 0;
  return br.forEach(e.inEdges(n.v), function(i) {
    var o = e.edge(i), u = e.node(i.v);
    a && s.push({ v: i.v, w: i.w }), u.out -= o, lu(r, t, u);
  }), br.forEach(e.outEdges(n.v), function(i) {
    var o = e.edge(i), u = i.w, c = e.node(u);
    c.in -= o, lu(r, t, c);
  }), e.removeNode(n.v), s;
}
function e_(e, r) {
  var t = new Wb(), n = 0, a = 0;
  br.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), br.forEach(e.edges(), function(o) {
    var u = t.edge(o.v, o.w) || 0, c = r(o), l = u + c;
    t.setEdge(o.v, o.w, l), a = Math.max(a, t.node(o.v).out += c), n = Math.max(n, t.node(o.w).in += c);
  });
  var s = br.range(a + n + 3).map(function() {
    return new Qb();
  }), i = n + 1;
  return br.forEach(t.nodes(), function(o) {
    lu(s, i, t.node(o));
  }), { graph: t, buckets: s, zeroIdx: i };
}
function lu(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var Mr = Pe, r_ = Yb, t_ = {
  run: n_,
  undo: i_
};
function n_(e) {
  var r = e.graph().acyclicer === "greedy" ? r_(e, t(e)) : a_(e);
  Mr.forEach(r, function(n) {
    var a = e.edge(n);
    e.removeEdge(n), a.forwardName = n.name, a.reversed = !0, e.setEdge(n.w, n.v, a, Mr.uniqueId("rev"));
  });
  function t(n) {
    return function(a) {
      return n.edge(a).weight;
    };
  }
}
function a_(e) {
  var r = [], t = {}, n = {};
  function a(s) {
    Mr.has(n, s) || (n[s] = !0, t[s] = !0, Mr.forEach(e.outEdges(s), function(i) {
      Mr.has(t, i.w) ? r.push(i) : a(i.w);
    }), delete t[s]);
  }
  return Mr.forEach(e.nodes(), a), r;
}
function i_(e) {
  Mr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var be = Pe, Mg = ur.Graph, Ye = {
  addDummyNode: $g,
  simplify: s_,
  asNonCompoundGraph: o_,
  successorWeights: u_,
  predecessorWeights: l_,
  intersectRect: c_,
  buildLayerMatrix: d_,
  normalizeRanks: f_,
  removeEmptyRanks: h_,
  addBorderNode: p_,
  maxRank: Lg,
  partition: g_,
  time: v_,
  notime: y_
};
function $g(e, r, t, n) {
  var a;
  do
    a = be.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function s_(e) {
  var r = new Mg().setGraph(e.graph());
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
function o_(e) {
  var r = new Mg({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return be.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), be.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function u_(e) {
  var r = be.map(e.nodes(), function(t) {
    var n = {};
    return be.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return be.zipObject(e.nodes(), r);
}
function l_(e) {
  var r = be.map(e.nodes(), function(t) {
    var n = {};
    return be.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return be.zipObject(e.nodes(), r);
}
function c_(e, r) {
  var t = e.x, n = e.y, a = r.x - t, s = r.y - n, i = e.width / 2, o = e.height / 2;
  if (!a && !s)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var u, c;
  return Math.abs(s) * i > Math.abs(a) * o ? (s < 0 && (o = -o), u = o * a / s, c = o) : (a < 0 && (i = -i), u = i, c = i * s / a), { x: t + u, y: n + c };
}
function d_(e) {
  var r = be.map(be.range(Lg(e) + 1), function() {
    return [];
  });
  return be.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    be.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function f_(e) {
  var r = be.min(be.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  be.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    be.has(n, "rank") && (n.rank -= r);
  });
}
function h_(e) {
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
function p_(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), $g(e, "border", a, r);
}
function Lg(e) {
  return be.max(be.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!be.isUndefined(t))
      return t;
  }));
}
function g_(e, r) {
  var t = { lhs: [], rhs: [] };
  return be.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function v_(e, r) {
  var t = be.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (be.now() - t) + "ms");
  }
}
function y_(e, r) {
  return r();
}
var jg = Pe, m_ = Ye, b_ = {
  run: __,
  undo: I_
};
function __(e) {
  e.graph().dummyChains = [], jg.forEach(e.edges(), function(r) {
    w_(e, r);
  });
}
function w_(e, r) {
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
      }, c = m_.addDummyNode(e, "edge", l, "_d"), n === u && (l.width = o.width, l.height = o.height, l.dummy = "edge-label", l.labelpos = o.labelpos), e.setEdge(t, c, { weight: o.weight }, i), d === 0 && e.graph().dummyChains.push(c), t = c;
    e.setEdge(t, a, { weight: o.weight }, i);
  }
}
function I_(e) {
  jg.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var It = Pe, Yt = {
  longestPath: C_,
  slack: q_
};
function C_(e) {
  var r = {};
  function t(n) {
    var a = e.node(n);
    if (It.has(r, n))
      return a.rank;
    r[n] = !0;
    var s = It.min(It.map(e.outEdges(n), function(i) {
      return t(i.w) - e.edge(i).minlen;
    }));
    return (s === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    s === void 0 || // return value of _.map([]) for Lodash 4
    s === null) && (s = 0), a.rank = s;
  }
  It.forEach(e.sources(), t);
}
function q_(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var kt = Pe, E_ = ur.Graph, Pt = Yt.slack, Fg = S_;
function S_(e) {
  var r = new E_({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, s; x_(r, e) < n; )
    a = R_(r, e), s = r.hasNode(a.v) ? Pt(e, a) : -Pt(e, a), T_(r, e, s);
  return r;
}
function x_(e, r) {
  function t(n) {
    kt.forEach(r.nodeEdges(n), function(a) {
      var s = a.v, i = n === s ? a.w : s;
      !e.hasNode(i) && !Pt(r, a) && (e.setNode(i, {}), e.setEdge(n, i, {}), t(i));
    });
  }
  return kt.forEach(e.nodes(), t), e.nodeCount();
}
function R_(e, r) {
  return kt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return Pt(r, t);
  });
}
function T_(e, r, t) {
  kt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var Ir = Pe, k_ = Fg, P_ = Yt.slack, A_ = Yt.longestPath, O_ = ur.alg.preorder, N_ = ur.alg.postorder, D_ = Ye.simplify, M_ = zr;
zr.initLowLimValues = Au;
zr.initCutValues = Pu;
zr.calcCutValue = zg;
zr.leaveEdge = Gg;
zr.enterEdge = Ug;
zr.exchangeEdges = Kg;
function zr(e) {
  e = D_(e), A_(e);
  var r = k_(e);
  Au(r), Pu(r, e);
  for (var t, n; t = Gg(r); )
    n = Ug(r, e, t), Kg(r, e, t, n);
}
function Pu(e, r) {
  var t = N_(e, e.nodes());
  t = t.slice(0, t.length - 1), Ir.forEach(t, function(n) {
    $_(e, r, n);
  });
}
function $_(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = zg(e, r, t);
}
function zg(e, r, t) {
  var n = e.node(t), a = n.parent, s = !0, i = r.edge(t, a), o = 0;
  return i || (s = !1, i = r.edge(a, t)), o = i.weight, Ir.forEach(r.nodeEdges(t), function(u) {
    var c = u.v === t, l = c ? u.w : u.v;
    if (l !== a) {
      var d = c === s, p = r.edge(u).weight;
      if (o += d ? p : -p, j_(e, t, l)) {
        var g = e.edge(t, l).cutvalue;
        o += d ? -g : g;
      }
    }
  }), o;
}
function Au(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), Bg(e, {}, 1, r);
}
function Bg(e, r, t, n, a) {
  var s = t, i = e.node(n);
  return r[n] = !0, Ir.forEach(e.neighbors(n), function(o) {
    Ir.has(r, o) || (t = Bg(e, r, t, o, n));
  }), i.low = s, i.lim = t++, a ? i.parent = a : delete i.parent, t;
}
function Gg(e) {
  return Ir.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function Ug(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var s = e.node(n), i = e.node(a), o = s, u = !1;
  s.lim > i.lim && (o = i, u = !0);
  var c = Ir.filter(r.edges(), function(l) {
    return u === ap(e, e.node(l.v), o) && u !== ap(e, e.node(l.w), o);
  });
  return Ir.minBy(c, function(l) {
    return P_(r, l);
  });
}
function Kg(e, r, t, n) {
  var a = t.v, s = t.w;
  e.removeEdge(a, s), e.setEdge(n.v, n.w, {}), Au(e), Pu(e, r), L_(e, r);
}
function L_(e, r) {
  var t = Ir.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = O_(e, t);
  n = n.slice(1), Ir.forEach(n, function(a) {
    var s = e.node(a).parent, i = r.edge(a, s), o = !1;
    i || (i = r.edge(s, a), o = !0), r.node(a).rank = r.node(s).rank + (o ? i.minlen : -i.minlen);
  });
}
function j_(e, r, t) {
  return e.hasEdge(r, t);
}
function ap(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var F_ = Yt, Vg = F_.longestPath, z_ = Fg, B_ = M_, G_ = U_;
function U_(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      ip(e);
      break;
    case "tight-tree":
      V_(e);
      break;
    case "longest-path":
      K_(e);
      break;
    default:
      ip(e);
  }
}
var K_ = Vg;
function V_(e) {
  Vg(e), z_(e);
}
function ip(e) {
  B_(e);
}
var cu = Pe, H_ = W_;
function W_(e) {
  var r = Y_(e);
  cu.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, s = Q_(e, r, a.v, a.w), i = s.path, o = s.lca, u = 0, c = i[u], l = !0; t !== a.w; ) {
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
function Q_(e, r, t, n) {
  var a = [], s = [], i = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), u, c;
  u = t;
  do
    u = e.parent(u), a.push(u);
  while (u && (r[u].low > i || o > r[u].lim));
  for (c = u, u = n; (u = e.parent(u)) !== c; )
    s.push(u);
  return { path: a.concat(s.reverse()), lca: c };
}
function Y_(e) {
  var r = {}, t = 0;
  function n(a) {
    var s = t;
    cu.forEach(e.children(a), n), r[a] = { low: s, lim: t++ };
  }
  return cu.forEach(e.children(), n), r;
}
var _r = Pe, du = Ye, J_ = {
  run: X_,
  cleanup: rw
};
function X_(e) {
  var r = du.addDummyNode(e, "root", {}, "_root"), t = Z_(e), n = _r.max(_r.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, _r.forEach(e.edges(), function(i) {
    e.edge(i).minlen *= a;
  });
  var s = ew(e) + 1;
  _r.forEach(e.children(), function(i) {
    Hg(e, r, a, s, n, t, i);
  }), e.graph().nodeRankFactor = a;
}
function Hg(e, r, t, n, a, s, i) {
  var o = e.children(i);
  if (!o.length) {
    i !== r && e.setEdge(r, i, { weight: 0, minlen: t });
    return;
  }
  var u = du.addBorderNode(e, "_bt"), c = du.addBorderNode(e, "_bb"), l = e.node(i);
  e.setParent(u, i), l.borderTop = u, e.setParent(c, i), l.borderBottom = c, _r.forEach(o, function(d) {
    Hg(e, r, t, n, a, s, d);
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
function Z_(e) {
  var r = {};
  function t(n, a) {
    var s = e.children(n);
    s && s.length && _r.forEach(s, function(i) {
      t(i, a + 1);
    }), r[n] = a;
  }
  return _r.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function ew(e) {
  return _r.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function rw(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, _r.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var Yo = Pe, tw = Ye, nw = aw;
function aw(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && Yo.forEach(n, r), Yo.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var s = a.minRank, i = a.maxRank + 1; s < i; ++s)
        sp(e, "borderLeft", "_bl", t, a, s), sp(e, "borderRight", "_br", t, a, s);
    }
  }
  Yo.forEach(e.children(), r);
}
function sp(e, r, t, n, a, s) {
  var i = { width: 0, height: 0, rank: s, borderType: r }, o = a[r][s - 1], u = tw.addDummyNode(e, "border", i, t);
  a[r][s] = u, e.setParent(u, n), o && e.setEdge(o, u, { weight: 1 });
}
var pr = Pe, iw = {
  adjust: sw,
  undo: ow
};
function sw(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && Wg(e);
}
function ow(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && uw(e), (r === "lr" || r === "rl") && (lw(e), Wg(e));
}
function Wg(e) {
  pr.forEach(e.nodes(), function(r) {
    op(e.node(r));
  }), pr.forEach(e.edges(), function(r) {
    op(e.edge(r));
  });
}
function op(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function uw(e) {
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
function lw(e) {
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
var mr = Pe, cw = dw;
function dw(e) {
  var r = {}, t = mr.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = mr.max(mr.map(t, function(o) {
    return e.node(o).rank;
  })), a = mr.map(mr.range(n + 1), function() {
    return [];
  });
  function s(o) {
    if (!mr.has(r, o)) {
      r[o] = !0;
      var u = e.node(o);
      a[u.rank].push(o), mr.forEach(e.successors(o), s);
    }
  }
  var i = mr.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return mr.forEach(i, s), a;
}
var xr = Pe, fw = hw;
function hw(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += pw(e, r[n - 1], r[n]);
  return t;
}
function pw(e, r, t) {
  for (var n = xr.zipObject(
    t,
    xr.map(t, function(c, l) {
      return l;
    })
  ), a = xr.flatten(xr.map(r, function(c) {
    return xr.sortBy(xr.map(e.outEdges(c), function(l) {
      return { pos: n[l.w], weight: e.edge(l).weight };
    }), "pos");
  }), !0), s = 1; s < t.length; ) s <<= 1;
  var i = 2 * s - 1;
  s -= 1;
  var o = xr.map(new Array(i), function() {
    return 0;
  }), u = 0;
  return xr.forEach(a.forEach(function(c) {
    var l = c.pos + s;
    o[l] += c.weight;
    for (var d = 0; l > 0; )
      l % 2 && (d += o[l + 1]), l = l - 1 >> 1, o[l] += c.weight;
    u += c.weight * d;
  })), u;
}
var up = Pe, gw = vw;
function vw(e, r) {
  return up.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = up.reduce(n, function(s, i) {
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
var er = Pe, yw = mw;
function mw(e, r) {
  var t = {};
  er.forEach(e, function(a, s) {
    var i = t[a.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [a.v],
      i: s
    };
    er.isUndefined(a.barycenter) || (i.barycenter = a.barycenter, i.weight = a.weight);
  }), er.forEach(r.edges(), function(a) {
    var s = t[a.v], i = t[a.w];
    !er.isUndefined(s) && !er.isUndefined(i) && (i.indegree++, s.out.push(t[a.w]));
  });
  var n = er.filter(t, function(a) {
    return !a.indegree;
  });
  return bw(n);
}
function bw(e) {
  var r = [];
  function t(s) {
    return function(i) {
      i.merged || (er.isUndefined(i.barycenter) || er.isUndefined(s.barycenter) || i.barycenter >= s.barycenter) && _w(s, i);
    };
  }
  function n(s) {
    return function(i) {
      i.in.push(s), --i.indegree === 0 && e.push(i);
    };
  }
  for (; e.length; ) {
    var a = e.pop();
    r.push(a), er.forEach(a.in.reverse(), t(a)), er.forEach(a.out, n(a));
  }
  return er.map(
    er.filter(r, function(s) {
      return !s.merged;
    }),
    function(s) {
      return er.pick(s, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function _w(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var st = Pe, ww = Ye, Iw = Cw;
function Cw(e, r) {
  var t = ww.partition(e, function(l) {
    return st.has(l, "barycenter");
  }), n = t.lhs, a = st.sortBy(t.rhs, function(l) {
    return -l.i;
  }), s = [], i = 0, o = 0, u = 0;
  n.sort(qw(!!r)), u = lp(s, a, u), st.forEach(n, function(l) {
    u += l.vs.length, s.push(l.vs), i += l.barycenter * l.weight, o += l.weight, u = lp(s, a, u);
  });
  var c = { vs: st.flatten(s, !0) };
  return o && (c.barycenter = i / o, c.weight = o), c;
}
function lp(e, r, t) {
  for (var n; r.length && (n = st.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function qw(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Tr = Pe, Ew = gw, Sw = yw, xw = Iw, Rw = Qg;
function Qg(e, r, t, n) {
  var a = e.children(r), s = e.node(r), i = s ? s.borderLeft : void 0, o = s ? s.borderRight : void 0, u = {};
  i && (a = Tr.filter(a, function(y) {
    return y !== i && y !== o;
  }));
  var c = Ew(e, a);
  Tr.forEach(c, function(y) {
    if (e.children(y.v).length) {
      var v = Qg(e, y.v, t, n);
      u[y.v] = v, Tr.has(v, "barycenter") && kw(y, v);
    }
  });
  var l = Sw(c, t);
  Tw(l, u);
  var d = xw(l, n);
  if (i && (d.vs = Tr.flatten([i, d.vs, o], !0), e.predecessors(i).length)) {
    var p = e.node(e.predecessors(i)[0]), g = e.node(e.predecessors(o)[0]);
    Tr.has(d, "barycenter") || (d.barycenter = 0, d.weight = 0), d.barycenter = (d.barycenter * d.weight + p.order + g.order) / (d.weight + 2), d.weight += 2;
  }
  return d;
}
function Tw(e, r) {
  Tr.forEach(e, function(t) {
    t.vs = Tr.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function kw(e, r) {
  Tr.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var ot = Pe, Pw = ur.Graph, Aw = Ow;
function Ow(e, r, t) {
  var n = Nw(e), a = new Pw({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(s) {
    return e.node(s);
  });
  return ot.forEach(e.nodes(), function(s) {
    var i = e.node(s), o = e.parent(s);
    (i.rank === r || i.minRank <= r && r <= i.maxRank) && (a.setNode(s), a.setParent(s, o || n), ot.forEach(e[t](s), function(u) {
      var c = u.v === s ? u.w : u.v, l = a.edge(c, s), d = ot.isUndefined(l) ? 0 : l.weight;
      a.setEdge(c, s, { weight: e.edge(u).weight + d });
    }), ot.has(i, "minRank") && a.setNode(s, {
      borderLeft: i.borderLeft[r],
      borderRight: i.borderRight[r]
    }));
  }), a;
}
function Nw(e) {
  for (var r; e.hasNode(r = ot.uniqueId("_root")); ) ;
  return r;
}
var Dw = Pe, Mw = $w;
function $w(e, r, t) {
  var n = {}, a;
  Dw.forEach(t, function(s) {
    for (var i = e.parent(s), o, u; i; ) {
      if (o = e.parent(i), o ? (u = n[o], n[o] = i) : (u = a, a = i), u && u !== i) {
        r.setEdge(u, i);
        return;
      }
      i = o;
    }
  });
}
var Pr = Pe, Lw = cw, jw = fw, Fw = Rw, zw = Aw, Bw = Mw, Gw = ur.Graph, cp = Ye, Uw = Kw;
function Kw(e) {
  var r = cp.maxRank(e), t = dp(e, Pr.range(1, r + 1), "inEdges"), n = dp(e, Pr.range(r - 1, -1, -1), "outEdges"), a = Lw(e);
  fp(e, a);
  for (var s = Number.POSITIVE_INFINITY, i, o = 0, u = 0; u < 4; ++o, ++u) {
    Vw(o % 2 ? t : n, o % 4 >= 2), a = cp.buildLayerMatrix(e);
    var c = jw(e, a);
    c < s && (u = 0, i = Pr.cloneDeep(a), s = c);
  }
  fp(e, i);
}
function dp(e, r, t) {
  return Pr.map(r, function(n) {
    return zw(e, n, t);
  });
}
function Vw(e, r) {
  var t = new Gw();
  Pr.forEach(e, function(n) {
    var a = n.graph().root, s = Fw(n, a, t, r);
    Pr.forEach(s.vs, function(i, o) {
      n.node(i).order = o;
    }), Bw(n, t, s.vs);
  });
}
function fp(e, r) {
  Pr.forEach(r, function(t) {
    Pr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var se = Pe, Hw = ur.Graph, Ww = Ye, Qw = {
  positionX: s1
};
function Yw(e, r) {
  var t = {};
  function n(a, s) {
    var i = 0, o = 0, u = a.length, c = se.last(s);
    return se.forEach(s, function(l, d) {
      var p = Xw(e, l), g = p ? e.node(p).order : u;
      (p || l === c) && (se.forEach(s.slice(o, d + 1), function(y) {
        se.forEach(e.predecessors(y), function(v) {
          var m = e.node(v), A = m.order;
          (A < i || g < A) && !(m.dummy && e.node(y).dummy) && Yg(t, v, y);
        });
      }), o = d + 1, i = g);
    }), s;
  }
  return se.reduce(r, n), t;
}
function Jw(e, r) {
  var t = {};
  function n(s, i, o, u, c) {
    var l;
    se.forEach(se.range(i, o), function(d) {
      l = s[d], e.node(l).dummy && se.forEach(e.predecessors(l), function(p) {
        var g = e.node(p);
        g.dummy && (g.order < u || g.order > c) && Yg(t, p, l);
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
function Xw(e, r) {
  if (e.node(r).dummy)
    return se.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function Yg(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var a = e[r];
  a || (e[r] = a = {}), a[t] = !0;
}
function Zw(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return se.has(e[r], t);
}
function e1(e, r, t, n) {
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
        l = se.sortBy(l, function(v) {
          return i[v];
        });
        for (var d = (l.length - 1) / 2, p = Math.floor(d), g = Math.ceil(d); p <= g; ++p) {
          var y = l[p];
          s[c] === c && u < i[y] && !Zw(t, c, y) && (s[y] = c, s[c] = a[c] = a[y], u = i[y]);
        }
      }
    });
  }), { root: a, align: s };
}
function r1(e, r, t, n, a) {
  var s = {}, i = t1(e, r, t, a), o = a ? "borderLeft" : "borderRight";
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
  return u(c, i.predecessors.bind(i)), u(l, i.successors.bind(i)), se.forEach(n, function(d) {
    s[d] = s[t[d]];
  }), s;
}
function t1(e, r, t, n) {
  var a = new Hw(), s = e.graph(), i = o1(s.nodesep, s.edgesep, n);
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
function n1(e, r) {
  return se.minBy(se.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return se.forIn(t, function(s, i) {
      var o = u1(e, i) / 2;
      n = Math.max(s + o, n), a = Math.min(s - o, a);
    }), n - a;
  });
}
function a1(e, r) {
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
function i1(e, r) {
  return se.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = se.sortBy(se.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function s1(e) {
  var r = Ww.buildLayerMatrix(e), t = se.merge(
    Yw(e, r),
    Jw(e, r)
  ), n = {}, a;
  se.forEach(["u", "d"], function(i) {
    a = i === "u" ? r : se.values(r).reverse(), se.forEach(["l", "r"], function(o) {
      o === "r" && (a = se.map(a, function(d) {
        return se.values(d).reverse();
      }));
      var u = (i === "u" ? e.predecessors : e.successors).bind(e), c = e1(e, a, t, u), l = r1(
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
  var s = n1(e, n);
  return a1(n, s), i1(n, e.graph().align);
}
function o1(e, r, t) {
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
function u1(e, r) {
  return e.node(r).width;
}
var ut = Pe, Jg = Ye, l1 = Qw.positionX, c1 = d1;
function d1(e) {
  e = Jg.asNonCompoundGraph(e), f1(e), ut.forEach(l1(e), function(r, t) {
    e.node(t).x = r;
  });
}
function f1(e) {
  var r = Jg.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  ut.forEach(r, function(a) {
    var s = ut.max(ut.map(a, function(i) {
      return e.node(i).height;
    }));
    ut.forEach(a, function(i) {
      e.node(i).y = n + s / 2;
    }), n += s + t;
  });
}
var fe = Pe, hp = t_, pp = b_, h1 = G_, p1 = Ye.normalizeRanks, g1 = H_, v1 = Ye.removeEmptyRanks, gp = J_, y1 = nw, vp = iw, m1 = Uw, b1 = c1, Ar = Ye, _1 = ur.Graph, w1 = I1;
function I1(e, r) {
  var t = r && r.debugTiming ? Ar.time : Ar.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return O1(e);
    });
    t("  runLayout", function() {
      C1(n, t);
    }), t("  updateInputGraph", function() {
      q1(e, n);
    });
  });
}
function C1(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    N1(e);
  }), r("    removeSelfEdges", function() {
    G1(e);
  }), r("    acyclic", function() {
    hp.run(e);
  }), r("    nestingGraph.run", function() {
    gp.run(e);
  }), r("    rank", function() {
    h1(Ar.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    D1(e);
  }), r("    removeEmptyRanks", function() {
    v1(e);
  }), r("    nestingGraph.cleanup", function() {
    gp.cleanup(e);
  }), r("    normalizeRanks", function() {
    p1(e);
  }), r("    assignRankMinMax", function() {
    M1(e);
  }), r("    removeEdgeLabelProxies", function() {
    $1(e);
  }), r("    normalize.run", function() {
    pp.run(e);
  }), r("    parentDummyChains", function() {
    g1(e);
  }), r("    addBorderSegments", function() {
    y1(e);
  }), r("    order", function() {
    m1(e);
  }), r("    insertSelfEdges", function() {
    U1(e);
  }), r("    adjustCoordinateSystem", function() {
    vp.adjust(e);
  }), r("    position", function() {
    b1(e);
  }), r("    positionSelfEdges", function() {
    K1(e);
  }), r("    removeBorderNodes", function() {
    B1(e);
  }), r("    normalize.undo", function() {
    pp.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    F1(e);
  }), r("    undoCoordinateSystem", function() {
    vp.undo(e);
  }), r("    translateGraph", function() {
    L1(e);
  }), r("    assignNodeIntersects", function() {
    j1(e);
  }), r("    reversePoints", function() {
    z1(e);
  }), r("    acyclic.undo", function() {
    hp.undo(e);
  });
}
function q1(e, r) {
  fe.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), fe.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, fe.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var E1 = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], S1 = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, x1 = ["acyclicer", "ranker", "rankdir", "align"], R1 = ["width", "height"], T1 = { width: 0, height: 0 }, k1 = ["minlen", "weight", "width", "height", "labeloffset"], P1 = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, A1 = ["labelpos"];
function O1(e) {
  var r = new _1({ multigraph: !0, compound: !0 }), t = eu(e.graph());
  return r.setGraph(fe.merge(
    {},
    S1,
    Zo(t, E1),
    fe.pick(t, x1)
  )), fe.forEach(e.nodes(), function(n) {
    var a = eu(e.node(n));
    r.setNode(n, fe.defaults(Zo(a, R1), T1)), r.setParent(n, e.parent(n));
  }), fe.forEach(e.edges(), function(n) {
    var a = eu(e.edge(n));
    r.setEdge(n, fe.merge(
      {},
      P1,
      Zo(a, k1),
      fe.pick(a, A1)
    ));
  }), r;
}
function N1(e) {
  var r = e.graph();
  r.ranksep /= 2, fe.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function D1(e) {
  fe.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), s = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      Ar.addDummyNode(e, "edge-proxy", s, "_ep");
    }
  });
}
function M1(e) {
  var r = 0;
  fe.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = fe.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function $1(e) {
  fe.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function L1(e) {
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
function j1(e) {
  fe.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), s, i;
    t.points ? (s = t.points[0], i = t.points[t.points.length - 1]) : (t.points = [], s = a, i = n), t.points.unshift(Ar.intersectRect(n, s)), t.points.push(Ar.intersectRect(a, i));
  });
}
function F1(e) {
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
function z1(e) {
  fe.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function B1(e) {
  fe.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), s = e.node(fe.last(t.borderLeft)), i = e.node(fe.last(t.borderRight));
      t.width = Math.abs(i.x - s.x), t.height = Math.abs(a.y - n.y), t.x = s.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), fe.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function G1(e) {
  fe.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function U1(e) {
  var r = Ar.buildLayerMatrix(e);
  fe.forEach(r, function(t) {
    var n = 0;
    fe.forEach(t, function(a, s) {
      var i = e.node(a);
      i.order = s + n, fe.forEach(i.selfEdges, function(o) {
        Ar.addDummyNode(e, "selfedge", {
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
function K1(e) {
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
function Zo(e, r) {
  return fe.mapValues(fe.pick(e, r), Number);
}
function eu(e) {
  var r = {};
  return fe.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var Ct = Pe, V1 = Ye, H1 = ur.Graph, W1 = {
  debugOrdering: Q1
};
function Q1(e) {
  var r = V1.buildLayerMatrix(e), t = new H1({ compound: !0, multigraph: !0 }).setGraph({});
  return Ct.forEach(e.nodes(), function(n) {
    t.setNode(n, { label: n }), t.setParent(n, "layer" + e.node(n).rank);
  }), Ct.forEach(e.edges(), function(n) {
    t.setEdge(n.v, n.w, {}, n.name);
  }), Ct.forEach(r, function(n, a) {
    var s = "layer" + a;
    t.setNode(s, { rank: "same" }), Ct.reduce(n, function(i, o) {
      return t.setEdge(i, o, { style: "invis" }), o;
    });
  }), t;
}
var Y1 = "0.8.5", J1 = {
  graphlib: ur,
  layout: w1,
  debug: W1,
  util: {
    time: Ye.time,
    notime: Ye.notime
  },
  version: Y1
};
const yp = /* @__PURE__ */ ry(J1), lt = 148, ct = 46, Ou = 80, Nu = 44;
function X1(e) {
  if (e.nodes.length === 0) return e;
  const r = new yp.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: lt, height: ct });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  yp.layout(r);
  const t = {};
  for (const n of e.nodes) {
    const a = r.node(n.id);
    t[n.id] = a ? { x: Math.round(a.x - lt / 2), y: Math.round(a.y - ct / 2) } : { x: n.x, y: n.y };
  }
  return {
    ...e,
    nodes: e.nodes.map((n) => ({ ...n, ...t[n.id] })),
    layout: { ...e.layout, positions: t }
  };
}
const Xg = (e, r) => Math.abs(e.x - r.x) < lt + Ou && Math.abs(e.y - r.y) < ct + Nu;
function mp(e) {
  const r = [], t = e.nodes.map((a) => {
    let s = Number.isFinite(a.x) ? a.x : 0, i = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((u) => Xg({ x: s, y: i }, u)) && o++ < 200; )
      s += lt + Ou, s > 2400 && (s = 80, i += ct + Nu);
    return r.push({ x: s, y: i }), { ...a, x: s, y: i };
  });
  if (t.every((a, s) => a.x === e.nodes[s].x && a.y === e.nodes[s].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function ru(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((s) => Xg(n, s)) && a++ < 200; )
    n = { x: n.x + lt + Ou, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + ct + Nu });
  return n;
}
const { Header: Z1, Content: eI } = hv;
function rI({ ctx: e }) {
  var Ze, hr;
  const [r, t] = pv.useMessage(), [n, a] = C([]), [s, i] = C([]), [o, u] = C([]), [c, l] = C([]), [d, p] = C(""), [g, y] = C(1), [v, m] = C(!0), [A, k] = C([]), [_, $] = C(() => Et()), [B, b] = C([]), x = B[0] ?? null, [N, Y] = C(null), [U, z] = C([]), [X, ae] = C(!1), [ue, j] = C(!0), [le, W] = C(!1), [P, J] = C(!1), [O, q] = C(0), R = Fe([]), H = Fe([]), Q = Fe(null), we = Fe([]), qe = Fe(null), [Ee, lr] = C(null), [Br, Nr] = C({}), [Gr, cr] = C(!1), [Er, Ke] = C(!1), ye = Fe(1), He = Fe(e);
  He.current = e;
  const he = Fe(_.trigger);
  ke(() => {
    he.current = _.trigger;
  }, [_.trigger]), ke(() => {
    let I = !0;
    const T = He.current.hubQuery;
    return Promise.allSettled([
      T("industrial/nodes"),
      T("industrial/workflows"),
      T("industrial/resources")
    ]).then(async ([ee, Z, re]) => {
      var Me;
      if (!I) return;
      const de = [];
      if (ee.status === "fulfilled" ? a(Pp(ee.value)) : de.push(`节点描述: ${String(ee.reason)}`), Z.status === "fulfilled") {
        const me = Np(Z.value);
        i(me);
        const pe = new URLSearchParams(window.location.search).get("workflowId"), Se = pe && me.some((tr) => tr.workflowId === pe) ? pe : (Me = me[0]) == null ? void 0 : Me.workflowId;
        Se && je(Se);
      } else de.push(`工作流: ${String(Z.reason)}`);
      if (re.status === "fulfilled") {
        const me = Ap(re.value);
        l(me);
        const pe = me.map((Se) => Se.id);
        u(pe), p((Se) => Se || pe[0] || "");
      } else de.push(`资源: ${String(re.reason)}`);
      k(de);
      try {
        const me = await He.current.hubQuery("industrial/file-samples");
        I && Nr((me == null ? void 0 : me.data) ?? me ?? {});
      } catch {
      }
    }).finally(() => {
      I && m(!1);
    }), () => {
      I = !1;
    };
  }, []);
  const ge = Rr(
    () => new Map(n.map((I) => [I.nodeTypeId, I])),
    [n]
  ), ze = _.nodes.find((I) => I.id === x) ?? null, Ie = L((I) => {
    const T = I.filter(Boolean);
    b(T), Y(null), T.length && W(!0);
  }, []), Je = L(async (I, T, ee) => {
    ae(!0);
    try {
      return await Qe().api.hubCommand(I, T), r.success(ee), !0;
    } catch (Z) {
      return r.error(`${I} failed: ${Z instanceof Error ? Z.message : String(Z)}`), !1;
    } finally {
      ae(!1);
    }
  }, [r]), je = L(async (I) => {
    try {
      const T = await e.hubQuery("industrial/workflow-definitions"), Z = (Ue(T) ?? []).find((me) => {
        const pe = me;
        return String((pe == null ? void 0 : pe.workflowId) ?? "") === I;
      }), re = Z === void 0 ? { ...Et(I), name: I } : dl(Z), de = mp(re);
      $(de), R.current = [], H.current = [], q((me) => me + 1), y(Number(de.layout.lookbackDays ?? 1) || 1);
      const Me = re.nodes.map((me) => /^n(\d+)$/.exec(me.id)).filter(Boolean).reduce((me, pe) => Math.max(me, Number(pe[1])), 0);
      ye.current = Me + 1, b([]), Y(null), lr(null), W(!1), z([]), J(!1);
    } catch (T) {
      r.error(`加载工作流失败: ${T instanceof Error ? T.message : String(T)}`);
    }
  }, [e, r]);
  ke(() => {
    _.workflowId && z(ul(_, ge, new Set(c.map((I) => I.id))));
  }, [ge, _, c]);
  const Oe = L(async () => {
    try {
      const I = Qv(await e.hubQuery("industrial/execution"));
      if (I === null) return;
      lr(I);
    } catch {
    }
  }, [e]), dr = L(async () => {
    var ee;
    const I = new Set(_.resourceReferences ?? []);
    for (const Z of _.nodes)
      for (const re of ["resourceId", "targetResourceId"]) {
        const de = (ee = Z.config) == null ? void 0 : ee[re];
        typeof de == "string" && de.trim() && I.add(de.trim());
      }
    const T = {
      ..._,
      trigger: he.current,
      resourceReferences: [...I],
      layout: { ..._.layout, lookbackDays: g }
    };
    await Je("industrial/save-workflow", T, "已保存") && ($(T), J(!1));
  }, [Je, _, g]), vr = L(async () => {
    if (P) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await Je("industrial/publish-workflow", { workflowId: _.workflowId }, "已发布") && await Oe();
  }, [Je, _.workflowId, P, r, Oe]), ie = L(async () => {
    if (P) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await Je(
      "industrial/run-workflow",
      { workflowId: _.workflowId, resourceId: d },
      "采集已启动"
    ) && await Oe();
  }, [Je, _.workflowId, P, r, Oe, d]), ne = L((I) => {
    I !== _ && (R.current.length >= 50 && R.current.shift(), R.current.push(_), H.current = [], q((T) => T + 1), $(I), J(!0));
  }, [_]), Ae = L(() => {
    const I = R.current.pop();
    I && (H.current.push(_), $(I), J(!0), q((T) => T + 1));
  }, [_]), ir = L(() => {
    const I = H.current.pop();
    I && (R.current.push(_), $(I), J(!0), q((T) => T + 1));
  }, [_]), yr = L(() => {
    if (N) {
      const I = _.edges.findIndex((T) => Sp(T) === N);
      I >= 0 && ne(an(_, I)), Y(null);
      return;
    }
    B.length && (ne(B.reduce((I, T) => nn(I, T), _)), Ie([]));
  }, [ne, _, Ie, N, B]), Sr = L((I) => {
    const T = I === "duplicate" ? _.nodes.filter((re) => B.includes(re.id)) : we.current;
    if (!T.length) return;
    let ee = _;
    const Z = [];
    for (const re of T) {
      const de = sr(ge, re.type);
      if (!de) continue;
      const Me = `n${ye.current++}`, me = ru(ee, re.x + 40, re.y + 40);
      ee = { ...ee, nodes: [
        ...ee.nodes,
        { ...tn(de, Me, me.x, me.y), config: { ...re.config } }
      ] }, Z.push(Me);
    }
    Z.length && (ne(ee), Ie(Z));
  }, [ge, ne, _, Ie, B]);
  ke(() => {
    const I = (T) => {
      const ee = T.target;
      if (ee && /INPUT|TEXTAREA|SELECT/.test(ee.tagName)) return;
      const Z = T.key.toLowerCase(), re = T.ctrlKey || T.metaKey;
      if (re && Z === "z") {
        T.preventDefault(), T.shiftKey ? ir() : Ae();
        return;
      }
      if (re && Z === "y") {
        T.preventDefault(), ir();
        return;
      }
      if (T.key === "Escape") {
        Ie([]), Y(null);
        return;
      }
      if (T.key === "Delete" || T.key === "Backspace") {
        T.preventDefault(), yr();
        return;
      }
      if (re && Z === "a") {
        T.preventDefault(), Ie(_.nodes.map((de) => de.id));
        return;
      }
      if (re && Z === "c") {
        we.current = _.nodes.filter((de) => B.includes(de.id));
        return;
      }
      if (re && Z === "d") {
        T.preventDefault(), Sr("duplicate");
        return;
      }
      if (re && Z === "v") {
        T.preventDefault(), Sr("paste");
        return;
      }
      if (B.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(T.key)) {
        T.preventDefault();
        const de = re ? 10 : 1, Me = T.key === "ArrowLeft" ? -de : T.key === "ArrowRight" ? de : 0, me = T.key === "ArrowUp" ? -de : T.key === "ArrowDown" ? de : 0, pe = Object.fromEntries(_.nodes.filter((Se) => B.includes(Se.id)).map((Se) => [Se.id, { x: Se.x + Me, y: Se.y + me }]));
        ne(sn(_, pe));
      }
    };
    return window.addEventListener("keydown", I), () => window.removeEventListener("keydown", I);
  }, [Sr, ne, _, yr, ir, Ie, B, Ae]);
  const fr = L(() => {
    var T, ee;
    const I = Ee == null ? void 0 : Ee.nodes.find((Z) => !!Z.error || /fail|error|interrupted/i.test(Z.status ?? ""));
    if (!I) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!_.nodes.some((Z) => Z.id === I.nodeId)) {
      r.warning(`失败节点 ${I.nodeId} 不在当前工作流中`);
      return;
    }
    (ee = (T = Q.current) == null ? void 0 : T.focusElement) == null || ee.call(T, I.nodeId), Ie([I.nodeId]), r.warning(I.error || `节点 ${I.nodeId} 运行失败`);
  }, [_.nodes, Ee, r, Ie]), Xe = L(() => {
    ne(X1(_)), requestAnimationFrame(() => {
      var I, T;
      return (T = (I = Q.current) == null ? void 0 : I.fitView) == null ? void 0 : T.call(I, { when: "always" });
    });
  }, [ne, _]), Be = L((I, T, ee) => {
    const Z = sr(ge, I);
    if (!Z) return;
    const re = `n${ye.current++}`, de = ru(_, T, ee);
    ne({ ..._, nodes: [..._.nodes, tn(Z, re, de.x, de.y)] }), Ie([re]), z([]);
  }, [ge, ne, _, Ie]), Jt = L((I) => {
    const T = ye.current - 1;
    Be(I, 80 + T % 3 * 190, 80 + Math.floor(T / 3) * 130);
  }, [Be]), Dr = L((I, T) => {
    const ee = _.nodes.find((tr) => tr.id === I), Z = _.nodes.find((tr) => tr.id === T);
    if (!ee || !Z)
      return r.warning("连线失败：端点不在画布上"), null;
    const re = sr(ge, ee.type), de = sr(ge, Z.type);
    if (!re || !de) return null;
    let Me = ee, me = Z, pe = bt(re, de);
    if (!pe) {
      const tr = bt(de, re);
      if (!tr)
        return r.warning(`端口类型不兼容：${re.name} → ${de.name}`), null;
      Me = Z, me = ee, pe = tr;
    }
    const Se = Cv(_, {
      source: Me.id,
      sourcePort: pe.sourcePort,
      target: me.id,
      targetPort: pe.targetPort
    }, ge);
    return Se.issue ? (r.warning(`${Se.issue.code}: ${Se.issue.message}`), z((tr) => [...tr, Se.issue]), null) : Se.definition === _ ? (r.info("这条连线已经存在"), null) : (ne(Se.definition), pe);
  }, [ge, ne, _, r]), Xt = L(() => {
    const I = ul(_, ge, new Set(o));
    z(I), I.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${I.length} 个问题，见属性抽屉定位列表`), W(!0));
  }, [_, ge, o, r]), Xr = L((I) => {
    ne(nn(_, I)), B.includes(I) && Ie(B.filter((T) => T !== I));
  }, [ne, _, Ie, B]), Zt = L((I) => {
    const T = _.nodes.find((de) => de.id === I);
    if (!T) return;
    const ee = sr(ge, T.type);
    if (!ee) return;
    const Z = `n${ye.current++}`, re = ru(_, T.x + 40, T.y + 40);
    ne({ ..._, nodes: [
      ..._.nodes,
      { ...tn(ee, Z, re.x, re.y), config: { ...T.config } }
    ] }), Ie([Z]);
  }, [ge, ne, _, Ie]), vt = L((I) => {
    const T = _.edges.findIndex((ee) => `e:${ee.source}:${ee.sourcePort}>${ee.target}:${ee.targetPort}` === I);
    T >= 0 && ne(an(_, T));
  }, [ne, _]), oe = L((I, T) => {
    const ee = _.nodes.find((pe) => pe.id === T.source), Z = _.nodes.find((pe) => pe.id === T.target), re = ee && sr(ge, ee.type), de = Z && sr(ge, Z.type);
    if (!re || !de) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let Me = T;
    const me = bt(re, de);
    if (me)
      Me = { ...T, sourcePort: me.sourcePort, targetPort: me.targetPort };
    else {
      const pe = bt(de, re);
      if (!pe) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      Me = {
        source: T.target,
        sourcePort: pe.sourcePort,
        target: T.source,
        targetPort: pe.targetPort
      };
    }
    if (_.edges.some((pe, Se) => Se !== I && Tp(pe, Me))) {
      r.info("这条连线已经存在");
      return;
    }
    ne({
      ..._,
      edges: _.edges.map((pe, Se) => Se === I ? Me : pe)
    });
  }, [ge, ne, _, r]), We = L(() => {
    if (B.length < 2) return;
    const I = _.nodes.find((T) => T.id === x);
    I && ne(sn(
      _,
      Object.fromEntries(B.map((T) => [T, { x: I.x, y: I.y }]))
    ));
  }, [ne, _, x, B]), _e = L(() => {
    const I = {
      ..._,
      trigger: he.current,
      resourceReferences: _.resourceReferences ?? [],
      layout: { ..._.layout, lookbackDays: g }
    }, T = URL.createObjectURL(new Blob(
      [JSON.stringify(I, null, 2)],
      { type: "application/json" }
    )), ee = document.createElement("a");
    ee.href = T, ee.download = `${_.workflowId || "workflow"}.json`, ee.click(), URL.revokeObjectURL(T), r.success("设计图 JSON 已导出");
  }, [g, _, r]), xe = L(async (I) => {
    if (I)
      try {
        const T = mp(dl(JSON.parse(await I.text())));
        he.current = T.trigger, $(T), R.current = [], H.current = [], q((ee) => ee + 1), y(Number(T.layout.lookbackDays ?? 1) || 1), Ie([]), Y(null), z([]), J(!0), r.success("设计图已导入，请检查后保存");
      } catch (T) {
        r.error(`图导入失败: ${T instanceof Error ? T.message : String(T)}`);
      }
  }, [r, Ie]);
  return v ? /* @__PURE__ */ f(Cp, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ E("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ E(Z1, { className: "industrial-header", children: [
      /* @__PURE__ */ E("div", { className: "industrial-title", children: [
        /* @__PURE__ */ f(F.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ f(F.Text, { type: "secondary", children: _.name || _.workflowId }),
        P && /* @__PURE__ */ f(rr, { color: "orange", children: "未保存" }),
        Ee && /* @__PURE__ */ f(rr, { color: Ee.error ? "error" : "success", children: Ee.status })
      ] }),
      /* @__PURE__ */ E("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ f(
          M,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": ue,
            onClick: () => j((I) => !I),
            children: ue ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ f(
          M,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => W((I) => !I),
            children: "属性"
          }
        ),
        /* @__PURE__ */ f(M, { size: "small", "data-testid": "open-trigger", onClick: () => cr(!0), children: "触发器" }),
        /* @__PURE__ */ f(
          M,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => Ke(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ f(
          M,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: R.current.length === 0,
            onClick: Ae,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ f(
          M,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: H.current.length === 0,
            onClick: ir,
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
            onClick: We,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ f(
          M,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(Ee != null && Ee.nodes.some((I) => !!I.error || /fail|error|interrupted/i.test(I.status ?? ""))),
            onClick: fr,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ f(M, { size: "small", "data-testid": "designer-auto-layout", onClick: Xe, children: "自动布局" }),
        /* @__PURE__ */ f(M, { size: "small", "data-testid": "designer-export", onClick: _e, children: "导出图" }),
        /* @__PURE__ */ f(M, { size: "small", "data-testid": "designer-import", onClick: () => {
          var I;
          return (I = qe.current) == null ? void 0 : I.click();
        }, children: "导入图" }),
        /* @__PURE__ */ f(
          "input",
          {
            ref: qe,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (I) => {
              var T;
              xe((T = I.target.files) == null ? void 0 : T[0]), I.target.value = "";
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
              var I, T;
              return (T = (I = Q.current) == null ? void 0 : I.fitView) == null ? void 0 : T.call(I, { when: "always" });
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
              var I, T;
              return (T = (I = Q.current) == null ? void 0 : I.fitCenter) == null ? void 0 : T.call(I);
            },
            children: "居中"
          }
        ),
        /* @__PURE__ */ f("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ E(V, { size: 4, children: [
          /* @__PURE__ */ f(M, { size: "small", loading: X, onClick: () => void dr(), children: "保存" }),
          /* @__PURE__ */ f(M, { size: "small", onClick: Xt, children: "校验" }),
          /* @__PURE__ */ f(M, { size: "small", loading: X, onClick: () => void vr(), children: "发布" }),
          /* @__PURE__ */ f(M, { size: "small", type: "primary", loading: X, onClick: () => void ie(), children: "运行" })
        ] }),
        /* @__PURE__ */ E(
          "select",
          {
            className: "industrial-resource-select",
            "aria-label": "运行资源",
            value: d,
            onChange: (I) => p(I.target.value),
            children: [
              /* @__PURE__ */ f("option", { value: "", children: "运行资源" }),
              o.map((I) => /* @__PURE__ */ f("option", { value: I, children: I }, I))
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
            onChange: (I) => {
              y(Number(I) || 1), J(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ E(eI, { className: `industrial-body${ue ? "" : " industrial-body--collapsed"}`, children: [
      ue ? /* @__PURE__ */ E("aside", { className: "industrial-palette", children: [
        s.length > 0 && /* @__PURE__ */ f(
          Re,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: _.workflowId,
            placeholder: "选择工作流",
            onChange: (I) => void je(I),
            options: s.map((I) => ({ value: I.workflowId, label: I.name }))
          }
        ),
        /* @__PURE__ */ f(wv, { descriptors: n, loading: !1, onAdd: Jt })
      ] }) : /* @__PURE__ */ f("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ f(M, { type: "text", size: "small", onClick: () => j(!0), children: "节点库" }) }),
      /* @__PURE__ */ E("section", { className: "industrial-center", children: [
        A.length > 0 && /* @__PURE__ */ f(
          $e,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: A.join("；")
          }
        ),
        /* @__PURE__ */ f(
          _v,
          {
            definition: _,
            catalog: ge,
            selectedId: x,
            selectedIds: B,
            execution: Ee,
            onSelect: (I) => Ie(I ? [I] : []),
            onDropNode: Be,
            onCreateEdge: Dr,
            onPositions: (I) => ne(sn(_, I)),
            onSelectIds: (I) => Ie(I),
            onGraphReady: (I) => {
              Q.current = I;
            },
            onSelectEdge: (I) => Y(I),
            onDeleteNodeById: Xr,
            onDuplicateNode: Zt,
            onDeleteEdgeById: vt
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ E(
      fv,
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
            $e,
            {
              style: { marginBottom: 12 },
              type: Ee.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${Ee.status}`,
              description: /* @__PURE__ */ E(V, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                Ee.error && /* @__PURE__ */ f("span", { children: Ee.error }),
                Ee.executed.length > 0 && /* @__PURE__ */ E("span", { children: [
                  "已执行节点: ",
                  Ee.executed.join(", ")
                ] }),
                Ee.nodes.length > 0 && /* @__PURE__ */ f(
                  Le,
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
                        render: (I, T) => T.error ?? (T.samples.length > 0 ? T.samples.join(", ") : "—")
                      }
                    ]
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ f(
            Nv,
            {
              node: ze,
              descriptor: ze ? sr(ge, ze.type) ?? null : null,
              nodes: _.nodes,
              edges: _.edges,
              catalog: ge,
              resources: c,
              issues: U,
              onApplyConfig: (I) => {
                x && ne(Ev(_, x, I));
              },
              onDeleteNode: () => {
                x && ne(nn(_, x)), Ie([]);
              },
              onDeleteEdge: (I) => ne(an(_, I)),
              onCreateEdge: (I, T) => void Dr(I, T),
              onUpdateEdge: oe,
              onCreateResource: () => {
                var I;
                return (I = e.navigate) == null ? void 0 : I.call(e, "/industrial/resources");
              },
              selectedEdgeId: N,
              sampleLines: ze ? Br[String(((Ze = ze.config) == null ? void 0 : Ze.resourceId) ?? ((hr = ze.config) == null ? void 0 : hr.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (I) => Ie([I])
            }
          )
        ]
      }
    ),
    Gr && /* @__PURE__ */ f(
      Xv,
      {
        open: Gr,
        onClose: () => cr(!1),
        trigger: _.trigger,
        resourceIds: o,
        workflowId: _.workflowId,
        ctx: e,
        onSave: (I) => {
          he.current = I, ne({ ..._, trigger: I });
        }
      }
    ),
    Er && /* @__PURE__ */ f(
      ey,
      {
        open: Er,
        onClose: () => Ke(!1),
        ctx: e,
        workflowId: _.workflowId,
        resourceId: d,
        lookbackDays: g
      }
    )
  ] });
}
function tI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(!1), [i, o] = C(""), [u, c] = C(null), [l, d] = C(!1), p = L(async () => {
    try {
      n(Np(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (v) {
      c(v instanceof Error ? v.message : String(v));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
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
        ...Et(k),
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
  return /* @__PURE__ */ E(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(F.Title, { level: 4, style: { margin: 0 }, children: "采集工作流" }),
      /* @__PURE__ */ f(M, { type: "primary", onClick: () => s(!0), children: "新建工作流" })
    ] }),
    u && /* @__PURE__ */ f(F.Text, { type: "danger", children: u }),
    /* @__PURE__ */ f(
      Le,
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
      wr,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: l,
        onCancel: () => s(!1),
        onOk: () => void g(),
        children: /* @__PURE__ */ E(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(F.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "工作流名称",
              placeholder: "例如：每日设备数据采集",
              value: i,
              onChange: (v) => o(v.target.value ?? "")
            }
          ),
          u && /* @__PURE__ */ f(F.Text, { type: "danger", children: u })
        ] })
      }
    )
  ] });
}
const Zr = {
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
}, nI = [
  { value: "filesystem.local", label: "本地目录" },
  { value: "filesystem.unc", label: "Windows UNC 共享" },
  { value: "ftp", label: "FTP 服务器" },
  { value: "sqlserver", label: "SQL Server" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "mysql", label: "MySQL" },
  { value: "sqlite", label: "SQLite" }
], qt = {
  "filesystem.local": "local",
  "filesystem.unc": "local",
  ftp: "local",
  sqlserver: "sqlserver",
  postgresql: "postgresql",
  mysql: "mysql",
  sqlite: "sqlite"
}, bp = {
  sqlserver: { table: "IndustrialRecords" },
  ftp: { port: "21", root: "/" },
  postgresql: { port: "5432" },
  mysql: { port: "3306" }
};
function aI(e) {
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
function iI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [u, c] = C(Zr), [l, d] = C(!1), [p, g] = C(null), [y, v] = C(!1), m = L(async () => {
    try {
      const [b, x, N] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(Gv(b)), s(Dp(x)), o(Uv(N));
    } catch (b) {
      g(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
    m();
  }, [m]);
  const A = L((b) => {
    const x = (...N) => {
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
      provider: qt[b.type] ?? b.provider,
      root: x("root", "path"),
      host: x("server", "host", "dataSource", "data_source"),
      database: x("database", "initialCatalog", "initial_catalog", "path"),
      port: x("port"),
      table: x("table"),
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
        provider: qt[u.type] ?? "manual",
        config: aI(u),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: u.credentialId || null,
        enabled: u.enabled
      }), o((x) => x.filter((N) => N.resourceId !== b)), d(!1), c(Zr), await m();
    } catch (x) {
      g(x instanceof Error ? x.message : String(x));
    } finally {
      v(!1);
    }
  }, [r, u, m]), _ = L(async (b) => {
    g(null);
    try {
      await r.hubCommand("industrial/test-resource", { id: b });
    } catch (x) {
      g(x instanceof Error ? x.message : String(x));
    }
    await m();
  }, [r, m]), $ = L(async (b) => {
    g(null);
    try {
      await r.hubCommand("industrial/delete-resource", { id: b }), await m();
    } catch (x) {
      g(x instanceof Error ? x.message : String(x));
    }
  }, [r, m]), B = new Map(i.map((b) => [b.resourceId, b]));
  return /* @__PURE__ */ E(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(F.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ E(V, { children: [
        /* @__PURE__ */ f(M, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ f(M, { type: "primary", onClick: () => {
          const b = bp[Zr.type] ?? {};
          c({ ...Zr, ...b, provider: qt[Zr.type] ?? "manual" }), d(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    p && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: p }),
    /* @__PURE__ */ f(
      Le,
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
            render: (b, x) => {
              const N = B.get(x.id);
              return N ? /* @__PURE__ */ f(F.Text, { type: N.ok ? "success" : "danger", children: N.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (b, x) => /* @__PURE__ */ E(V, { size: 4, children: [
              /* @__PURE__ */ f(M, { size: "small", onClick: () => void _(x.id), children: "测试连接" }),
              /* @__PURE__ */ f(M, { size: "small", onClick: () => A(x), children: "编辑" }),
              /* @__PURE__ */ f(M, { size: "small", danger: !0, onClick: () => void $(x.id), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      wr,
      {
        open: l,
        title: u.id ? "编辑资源" : "新建资源",
        okText: "保存资源",
        cancelText: "取消",
        confirmLoading: y,
        onCancel: () => d(!1),
        onOk: () => void k(),
        children: /* @__PURE__ */ E(V, { direction: "vertical", style: { width: "100%" }, children: [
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
          /* @__PURE__ */ f(F.Text, { children: "资源类型" }),
          /* @__PURE__ */ f(V, { wrap: !0, children: nI.map((b) => /* @__PURE__ */ f(
            M,
            {
              size: "small",
              type: u.type === b.value ? "primary" : "default",
              onClick: () => {
                const x = bp[b.value] ?? {};
                c({
                  ...u,
                  type: b.value,
                  provider: qt[b.value] ?? "manual",
                  root: "",
                  host: "",
                  database: "",
                  port: "",
                  table: "",
                  ...x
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
          u.type === "ftp" && /* @__PURE__ */ E(V, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ f(
              G,
              {
                "aria-label": "FTP 主机",
                placeholder: "FTP 服务器地址",
                value: u.host,
                onChange: (b) => c({ ...u, host: b.target.value })
              }
            ),
            /* @__PURE__ */ E(V, { children: [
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
                  const x = b === "implicit" && (!u.port || u.port === "21") ? "990" : b !== "implicit" && u.port === "990" ? "21" : u.port;
                  c({
                    ...u,
                    port: x,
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
            /* @__PURE__ */ f(F.Text, { type: "secondary", children: "允许无效证书仅用于受控测试环境。" })
          ] }),
          (u.type === "sqlserver" || u.type === "postgresql" || u.type === "mysql") && /* @__PURE__ */ E(V, { children: [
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
          /* @__PURE__ */ E(V, { children: [
            /* @__PURE__ */ f(
              Vr,
              {
                "aria-label": "启用资源",
                checked: u.enabled,
                onChange: (b) => c({ ...u, enabled: b })
              }
            ),
            /* @__PURE__ */ f(F.Text, { children: "启用" })
          ] })
        ] })
      }
    )
  ] });
}
const tu = ["username-password", "domain-account", "api-token"];
function sI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(tu), [i, o] = C(!1), [u, c] = C(""), [l, d] = C(""), [p, g] = C(tu[0]), [y, v] = C(""), [m, A] = C(""), [k, _] = C(""), [$, B] = C(""), [b, x] = C(""), [N, Y] = C(!1), [U, z] = C(null), [X, ae] = C(!1), ue = L(async () => {
    try {
      n(Dp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const q = await r.hubQuery("industrial/credential-types"), R = Array.isArray(q) ? q : Array.isArray(q == null ? void 0 : q.data) ? q.data : [];
      R.length && s(R.map((H) => H.kind));
    } catch (q) {
      z(q instanceof Error ? q.message : String(q));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
    ue();
  }, [ue]);
  const j = L(() => {
    c(""), d(""), g(tu[0]), v(""), A(""), _(""), B(""), x(""), Y(!1), z(null);
  }, []), le = L(() => {
    j(), o(!0);
  }, [j]), W = L((q) => {
    j(), c(q.id), d(q.name), a.includes(q.kind) && g(q.kind), Y(!0), o(!0);
  }, [a, j]), P = L(() => b.trim() ? b.trim() : p === "api-token" ? $.trim() ? JSON.stringify({ token: $.trim() }) : null : !y.trim() || !m.trim() ? null : JSON.stringify(p === "domain-account" ? { username: y.trim(), password: m.trim(), domain: k.trim() } : { username: y.trim(), password: m.trim() }), [k, p, m, b, $, y]), J = L(async () => {
    if (!u.trim()) {
      z("请输入凭证 ID");
      return;
    }
    const q = P();
    if (!q) {
      z("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    ae(!0), z(null);
    try {
      N ? await r.hubCommand("industrial/rotate-credential", { id: u, secret: q }) : await r.hubCommand("industrial/save-credential", { id: u, name: l || u, kind: p, secret: q }), o(!1), await ue();
    } catch (R) {
      z(R instanceof Error ? R.message : String(R));
    } finally {
      ae(!1);
    }
  }, [P, r, u, p, ue, l, N, b]), O = L(async (q) => {
    z(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: q.id }), await ue();
    } catch (R) {
      z(R instanceof Error ? R.message : String(R));
    }
  }, [r, ue]);
  return /* @__PURE__ */ E(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(F.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ f(M, { type: "primary", onClick: le, children: "新建凭证" })
    ] }),
    U && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: U }),
    /* @__PURE__ */ f(
      Le,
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
            render: (q, R) => /* @__PURE__ */ E(V, { children: [
              /* @__PURE__ */ f(M, { size: "small", onClick: () => W(R), children: "轮换" }),
              /* @__PURE__ */ f(M, { size: "small", danger: !0, onClick: () => void O(R), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      wr,
      {
        open: i,
        title: N ? "轮换凭证" : "新建凭证",
        okText: N ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: X,
        onCancel: () => o(!1),
        onOk: () => void J(),
        children: /* @__PURE__ */ E(V, { direction: "vertical", style: { width: "100%" }, children: [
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
            Re,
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
          ) : /* @__PURE__ */ E(kr, { children: [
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
                onChange: (q) => _(q.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ f(
            G.Password,
            {
              "aria-label": "凭证内容",
              placeholder: "高级：直接提供凭证内容（优先）",
              value: b,
              onChange: (q) => x(q.target.value)
            }
          ),
          U && /* @__PURE__ */ f(F.Text, { type: "danger", children: U })
        ] })
      }
    )
  ] });
}
const oI = 20;
function Du({ page: e, hasNext: r, onPage: t }) {
  return /* @__PURE__ */ E(V, { size: 8, children: [
    /* @__PURE__ */ f(M, { size: "small", disabled: e === 0, onClick: () => t(e - 1), children: "上一页" }),
    /* @__PURE__ */ E(F.Text, { type: "secondary", children: [
      "第 ",
      e + 1,
      " 页"
    ] }),
    /* @__PURE__ */ f(
      M,
      {
        size: "small",
        disabled: !r || e >= oI,
        onClick: () => t(e + 1),
        children: "下一页"
      }
    )
  ] });
}
const Mu = (e, r) => `${e}/page/${r}`, _p = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function uI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [u, c] = C(0), [l, d] = C(null), [p, g] = C(null), [y, v] = C(!1), m = L(async () => {
    try {
      const k = Mu((e == null ? void 0 : e.query) ?? "industrial/execution-center", u), _ = Wv(await r.hubQuery(k));
      n(_.runs), s(_.deliveries);
    } catch (k) {
      d(k instanceof Error ? k.message : String(k));
    }
  }, [e == null ? void 0 : e.query, r, u]);
  ke(() => {
    m();
  }, [m]);
  const A = L(async (k) => {
    v(!0), d(null), g(null);
    try {
      await r.hubCommand("industrial/retry-failed", {
        deliveryId: k.id,
        targetId: k.targetId
      }), g(`已提交目标 ${k.targetId} 的重试`), await m();
    } catch (_) {
      d(_ instanceof Error ? _.message : String(_));
    } finally {
      v(!1);
    }
  }, [r, m]);
  return /* @__PURE__ */ E(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(F.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    /* @__PURE__ */ f(
      Du,
      {
        page: u,
        hasNext: t.length > 0 || a.length > 0,
        onPage: c
      }
    ),
    l && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: l }),
    p && /* @__PURE__ */ f($e, { type: "success", showIcon: !0, message: p }),
    i && /* @__PURE__ */ E(V, { children: [
      /* @__PURE__ */ E(F.Text, { type: "secondary", children: [
        "来自采集配置：仅显示工作流 ",
        i,
        " 的运行"
      ] }),
      /* @__PURE__ */ f(M, { size: "small", onClick: () => o(""), children: "显示全部运行" })
    ] }),
    /* @__PURE__ */ f(
      Le,
      {
        rowKey: "id",
        dataSource: i ? t.filter((k) => k.workflowId === i) : t,
        pagination: !1,
        title: () => "采集运行",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", render: (k) => /* @__PURE__ */ f(rr, { color: _p(k), children: k }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (k) => k ?? "—" },
          { title: "错误", dataIndex: "error", render: (k) => k ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Le,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        title: () => "交付目标",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "文件 ID", dataIndex: "collectionFileId" },
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (k) => /* @__PURE__ */ f(rr, { color: _p(k), children: k }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (k, _) => _.diagnosis ? /* @__PURE__ */ E(V, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ f(F.Text, { children: _.diagnosis.message }),
              /* @__PURE__ */ f(F.Text, { type: "secondary", children: _.diagnosis.action })
            ] }) : _.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (k, _) => /* @__PURE__ */ E(V, { size: 4, children: [
              /* @__PURE__ */ f(
                M,
                {
                  size: "small",
                  disabled: !_.runId || !_.collectionFileId,
                  onClick: () => {
                    const $ = new URLSearchParams({
                      runId: _.runId,
                      fileId: _.collectionFileId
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
                  disabled: y || _.status !== "Failed" && _.status !== "Interrupted",
                  onClick: () => void A(_),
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
function lI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(0), [i, o] = C(() => {
    const y = new URLSearchParams(window.location.search);
    return { runId: y.get("runId") ?? "", fileId: y.get("fileId") ?? "" };
  }), [u, c] = C(null), l = L(async () => {
    try {
      n(Hv(await r.hubQuery(
        Mu((e == null ? void 0 : e.query) ?? "industrial/file-details", a)
      )));
    } catch (y) {
      c(y instanceof Error ? y.message : String(y));
    }
  }, [e == null ? void 0 : e.query, r, a]);
  ke(() => {
    l();
  }, [l]);
  const d = t.filter((y) => (!i.runId || y.runId === i.runId) && (!i.fileId || y.id === i.fileId)), p = !!(i.runId || i.fileId), g = (y) => /* @__PURE__ */ f(
    Le,
    {
      rowKey: "id",
      dataSource: y.deliveries,
      pagination: !1,
      size: "small",
      columns: [
        { title: "目标", dataIndex: "targetId" },
        { title: "状态", dataIndex: "status", render: (v) => /* @__PURE__ */ f(rr, { children: v }) },
        { title: "记录", dataIndex: "records" },
        {
          title: "接受/拒绝/警告",
          key: "counts",
          render: (v, m) => `${m.accepted} / ${m.rejected} / ${m.warnings}`
        },
        {
          title: "原因与下一步",
          key: "diagnosis",
          render: (v, m) => m.diagnosis ? /* @__PURE__ */ E(V, { direction: "vertical", size: 0, children: [
            /* @__PURE__ */ f(F.Text, { children: m.diagnosis.message }),
            /* @__PURE__ */ f(F.Text, { type: "secondary", children: m.diagnosis.action }),
            m.error && /* @__PURE__ */ f(F.Text, { type: "secondary", children: m.error })
          ] }) : m.error ?? "—"
        }
      ]
    }
  );
  return /* @__PURE__ */ E(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(F.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    /* @__PURE__ */ f(Du, { page: a, hasNext: t.length > 0, onPage: s }),
    u && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: u }),
    p && /* @__PURE__ */ E(V, { children: [
      /* @__PURE__ */ f(F.Text, { type: "secondary", children: "来自执行记录：仅显示当前页中的指定文件" }),
      /* @__PURE__ */ f(M, { size: "small", onClick: () => o({ runId: "", fileId: "" }), children: "显示全部文件" })
    ] }),
    /* @__PURE__ */ f(
      Le,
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
const nu = (e) => {
  const r = Ue(e);
  return Array.isArray(r) ? r : [];
}, cI = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function dI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [u, c] = C(null), [l, d] = C(""), [p, g] = C(""), [y, v] = C(), [m, A] = C(""), [k, _] = C(!0), [$, B] = C(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [b, x] = C(null), N = L(async () => {
    try {
      n(nu(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), s(nu(await r.hubQuery("industrial/resources"))), o(nu(await r.hubQuery("industrial/credentials")));
    } catch (j) {
      x(j instanceof Error ? j.message : String(j));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
    N();
  }, [N]);
  const Y = L(() => {
    c({ id: cI(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), d(""), g(""), v(void 0), A(""), _(!0), x(null);
  }, []), U = L((j) => {
    c(j), d(j.name), g(j.endpoint), v(j.credentialId ?? void 0), A(j.group ?? ""), _(j.enabled), x(null);
  }, []), z = L(async () => {
    if (u) {
      if (!l.trim()) {
        x("请输入设备名称");
        return;
      }
      x(null);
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
        x(j instanceof Error ? j.message : String(j));
      }
    }
  }, [r, y, u, p, k, m, N, l]), X = L(async (j) => {
    x(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: j.id }), await N();
    } catch (le) {
      x(le instanceof Error ? le.message : String(le));
    }
  }, [r, N]), ae = L(async (j, le) => {
    x(null);
    try {
      await r.hubCommand("industrial/save-machine", {
        id: j.id,
        name: j.name,
        endpoint: j.endpoint,
        credentialId: j.credentialId,
        enabled: le
      }), await N();
    } catch (W) {
      x(W instanceof Error ? W.message : String(W));
    }
  }, [r, N]), ue = L(async (j, le) => {
    x(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: j.id,
        machineId: le || null
      }), await N();
    } catch (W) {
      x(W instanceof Error ? W.message : String(W));
    }
  }, [r, N]);
  return /* @__PURE__ */ E(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(F.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ f(M, { type: "primary", onClick: Y, children: "新增设备" })
    ] }),
    /* @__PURE__ */ f(F.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    b && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: b }),
    $ && /* @__PURE__ */ E(V, { children: [
      /* @__PURE__ */ E(F.Text, { type: "secondary", children: [
        "来自采集配置：定位设备 ",
        $
      ] }),
      /* @__PURE__ */ f(M, { size: "small", onClick: () => B(""), children: "显示全部设备" })
    ] }),
    /* @__PURE__ */ f(
      Le,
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
              Vr,
              {
                "aria-label": `设备 ${le.name} 启用`,
                checked: j,
                onChange: (W) => void ae(le, W)
              }
            )
          },
          { title: "操作", key: "actions", render: (j, le) => /* @__PURE__ */ E(V, { children: [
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
            /* @__PURE__ */ f(M, { size: "small", danger: !0, onClick: () => void X(le), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ f(
      Le,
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
              Re,
              {
                "aria-label": `资源 ${le.name} 的设备`,
                style: { width: 220 },
                value: le.machineId ?? void 0,
                allowClear: !0,
                onChange: (W) => void ue(le, W ?? ""),
                options: t.map((W) => ({ value: W.id, label: W.name }))
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      wr,
      {
        open: u !== null,
        title: u != null && u.name ? "编辑设备" : "新增设备",
        okText: "保存设备",
        cancelText: "取消",
        onCancel: () => c(null),
        onOk: () => void z(),
        children: /* @__PURE__ */ E(V, { direction: "vertical", style: { width: "100%" }, children: [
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
            Re,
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
const fI = ["filesystem.local", "filesystem.unc"], hI = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql"];
function pI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C(""), [u, c] = C(""), [l, d] = C("csv"), [p, g] = C([]), [y, v] = C(null), [m, A] = C(!1);
  ke(() => {
    (async () => {
      try {
        n(Ap(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"))), s(Pp(await r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes")));
      } catch (b) {
        v(b instanceof Error ? b.message : String(b));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const k = t.filter((b) => fI.includes(b.type)), _ = t.filter((b) => hI.some((x) => b.type === x.split(".")[1])), $ = Rr(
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
      const N = `quick-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`, U = `industrial.${t.find((P) => P.id === u).type}`, z = `industrial.reader.${l}`, X = (P, J, O, q, R) => ({ id: P, type: J, config: R, x: O, y: q }), ae = (P, J) => {
        var R, H;
        const O = $.get(j[P]), q = $.get(j[J]);
        return {
          source: P,
          sourcePort: ((R = O.outputs[0]) == null ? void 0 : R.name) ?? "output",
          target: J,
          targetPort: ((H = q.inputs[0]) == null ? void 0 : H.name) ?? "input"
        };
      }, ue = [
        X("src", U, 80, 120, { resourceId: u }),
        X("read", z, 280, 120, {}),
        ...p.map((P, J) => X(
          `sink${J + 1}`,
          `industrial.sink.${t.find((O) => O.id === P).type}`,
          500,
          80 + J * 120,
          { targetResourceId: P }
        ))
      ], j = Object.fromEntries(ue.map((P) => [P.id, P.type])), le = [ae("src", "read"), ...p.map((P, J) => ae("read", `sink${J + 1}`))], W = {
        ...Et(N),
        name: i.trim(),
        nodes: ue,
        edges: le,
        resourceReferences: [u, ...p],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", W), await r.hubCommand("industrial/publish-workflow", { workflowId: N }), (b = r.navigate) == null || b.call(r, `/industrial/designer?workflowId=${encodeURIComponent(N)}`);
    } catch (x) {
      v(x instanceof Error ? x.message : String(x));
    } finally {
      A(!1);
    }
  }, [r, l, $, i, t, u, p]);
  return /* @__PURE__ */ E(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(F.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ f(F.Text, { type: "secondary", children: "生成标准工作流，可在设计器中继续修改。" }),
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
    /* @__PURE__ */ E(V, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Re,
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
        onChange: (b) => g(Array.from(b.target.selectedOptions).map((x) => x.value)),
        children: _.map((b) => /* @__PURE__ */ E("option", { value: b.id, children: [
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
const gI = (e) => {
  const r = Ue(e);
  return Array.isArray(r) ? r : [];
}, vI = () => ({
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
function yI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(null), [i, o] = C(""), [u, c] = C(""), [l, d] = C(""), [p, g] = C(""), [y, v] = C("0"), [m, A] = C(""), [k, _] = C(""), [$, B] = C(""), [b, x] = C(""), [N, Y] = C(null), [U, z] = C(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [X, ae] = C(null), ue = L(async () => {
    try {
      n(gI(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (P) {
      ae(P instanceof Error ? P.message : String(P));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
    ue();
  }, [ue]);
  const j = L((P) => {
    const J = P ? { ...P } : vI();
    s(J), Y(null), o(Object.entries(J.mapping ?? {}).map(([q, R]) => `${q}=${R}`).join(",")), c((J.requiredFields ?? []).join(",")), d((J.metadataRules ?? []).map((q) => `${q.from}|${q.pattern}|${q.key}|${q.required}`).join(`
`));
    const O = J.readerOptions;
    g(((O == null ? void 0 : O.extensions) ?? []).join(",")), v(String((O == null ? void 0 : O.skipLines) ?? 0)), A((O == null ? void 0 : O.commentPrefix) ?? ""), _(Object.entries((O == null ? void 0 : O.columnMap) ?? {}).map(([q, R]) => `${q}=${R}`).join(",")), B(((O == null ? void 0 : O.contentMetadataRules) ?? []).map((q) => `${q.pattern}|${q.key}|${q.required}`).join(`
`)), ae(null);
  }, []), le = L(async () => {
    if (a) {
      if (!a.name.trim()) {
        ae("请输入配置名称");
        return;
      }
      ae(null);
      try {
        const P = {};
        for (const R of i.split(/[,;]/)) {
          const [H, Q] = R.split("=").map((we) => we == null ? void 0 : we.trim());
          H && Q && (P[H] = Q);
        }
        const J = l.split(/\r?\n/).map((R) => R.split("|")).filter((R) => R.length >= 3 && R[0].trim() && R[1].trim() && R[2].trim()).map((R, H) => {
          var we;
          const Q = R[1].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(Q);
          } catch (qe) {
            throw new Error(`元数据规则第 ${H + 1} 行正则无效：${qe instanceof Error ? qe.message : String(qe)}`);
          }
          return {
            from: R[0].trim(),
            pattern: Q,
            key: R[2].trim(),
            required: ((we = R[3]) == null ? void 0 : we.trim()) !== "false"
          };
        }), O = {};
        for (const R of k.split(/[,;]/)) {
          const [H, Q] = R.split("=").map((we) => we == null ? void 0 : we.trim());
          H && Q && (O[H] = Q);
        }
        const q = $.split(/\r?\n/).map((R) => R.split("|")).filter((R) => R.length >= 2 && R[0].trim() && R[1].trim()).map((R, H) => {
          var we;
          const Q = R[0].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(Q);
          } catch (qe) {
            throw new Error(`内容元数据规则第 ${H + 1} 行正则无效：${qe instanceof Error ? qe.message : String(qe)}`);
          }
          return { pattern: Q, key: R[1].trim(), required: ((we = R[2]) == null ? void 0 : we.trim()) !== "false" };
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
          required: u.split(/[,;]/).map((R) => R.trim()).filter(Boolean),
          directoryPattern: a.directoryPattern,
          datePattern: a.datePattern,
          flat: a.flat,
          metadataRules: J,
          reader: {
            extensions: p.split(/[,;]/).map((R) => R.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
            commentPrefix: m,
            columnMap: O,
            contentMetadataRules: q
          }
        }), s(null), await ue();
      } catch (P) {
        ae(P instanceof Error ? P.message : String(P));
      }
    }
  }, [
    m,
    k,
    $,
    r,
    a,
    p,
    ue,
    i,
    l,
    u,
    y
  ]), W = L(async () => {
    if (a) {
      ae(null), Y(null);
      try {
        const P = {};
        for (const q of k.split(/[,;]/)) {
          const [R, H] = q.split("=").map((Q) => Q == null ? void 0 : Q.trim());
          R && H && (P[R] = H);
        }
        const J = $.split(/\r?\n/).map((q) => q.split("|")).filter((q) => q.length >= 2 && q[0].trim() && q[1].trim()).map((q) => {
          var H;
          const R = q[0].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(R);
          } catch (Q) {
            throw new Error(`内容元数据规则正则无效：${Q instanceof Error ? Q.message : String(Q)}`);
          }
          return { pattern: R, key: q[1].trim(), required: ((H = q[2]) == null ? void 0 : H.trim()) !== "false" };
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
          contentMetadataRules: J
        }), Y(await r.hubQuery(`industrial/preview-result/${O}`));
      } catch (P) {
        ae(P instanceof Error ? P.message : String(P));
      }
    }
  }, [k, m, $, r, a, b, y]);
  return /* @__PURE__ */ E(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(F.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ f(M, { type: "primary", onClick: () => j(), children: "新建文件配置" })
    ] }),
    X && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: X }),
    U && /* @__PURE__ */ E(V, { children: [
      /* @__PURE__ */ E(F.Text, { type: "secondary", children: [
        "来自采集配置：定位格式 ",
        U
      ] }),
      /* @__PURE__ */ f(M, { size: "small", onClick: () => z(""), children: "显示全部格式" })
    ] }),
    /* @__PURE__ */ f(
      Le,
      {
        rowKey: "id",
        dataSource: U ? t.filter((P) => P.id === U) : t,
        pagination: !1,
        columns: [
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (P, J) => /* @__PURE__ */ f(M, { size: "small", onClick: () => j(J), children: "编辑" }) }
        ]
      }
    ),
    /* @__PURE__ */ f(
      wr,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => s(null),
        onOk: () => void le(),
        children: a && /* @__PURE__ */ E(V, { direction: "vertical", style: { width: "100%" }, children: [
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
          /* @__PURE__ */ f(F.Text, { type: "secondary", children: "文件格式（可选）：.log/.txt 等扩展名、无表头列映射、工单元数据" }),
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
              onChange: (P) => _(P.target.value)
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
          /* @__PURE__ */ f(F.Text, { type: "secondary", children: "配置试运行：粘贴真实文件样本，使用生产解析器查看前 20 条结果" }),
          /* @__PURE__ */ f(
            G.TextArea,
            {
              "aria-label": "文件样本",
              rows: 3,
              placeholder: "粘贴 CSV / log / txt 样本",
              value: b,
              onChange: (P) => x(P.target.value)
            }
          ),
          /* @__PURE__ */ f(M, { size: "small", onClick: () => void W(), children: "试解析样本" }),
          N && /* @__PURE__ */ E("div", { "data-testid": "profile-trial-result", children: [
            /* @__PURE__ */ E(F.Text, { type: "secondary", children: [
              "前 20 行中解析 ",
              N.count,
              " 行，告警 ",
              N.warnings
            ] }),
            /* @__PURE__ */ f(
              Le,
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
const et = (e) => {
  const r = Ue(e);
  return Array.isArray(r) ? r : [];
}, mI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
}), wp = [
  { title: "机台", dataIndex: "machineId" },
  { title: "文件格式", dataIndex: "fileProfileId" },
  { title: "来源资源", dataIndex: "sourceResourceId" },
  { title: "来源解析", dataIndex: "sourceResolution" },
  { title: "结果", dataIndex: "status" }
];
function bI({ block: e, ctx: r }) {
  var zu, Bu, Gu, Uu, Ku, Vu, Hu, Wu, Qu, Yu, Ju, Xu, Zu, el, rl, tl, nl;
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [u, c] = C([]), [l, d] = C([]), [p, g] = C([]), [y, v] = C([]), [m, A] = C(), [k, _] = C(1), [$, B] = C("resource-{machine}"), [b, x] = C([]), [N, Y] = C(""), [U, z] = C(""), [X, ae] = C(null), [ue, j] = C(""), [le, W] = C(""), [P, J] = C(null), [O, q] = C("manual"), [R, H] = C(""), [Q, we] = C(""), [qe, Ee] = C(""), [lr, Br] = C(""), [Nr, Gr] = C(""), [cr, Er] = C(""), [Ke, ye] = C(null), [He, he] = C(null), [ge, ze] = C(null), [Ie, Je] = C(1), [je, Oe] = C(""), [dr, vr] = C(0), [ie, ne] = C(null), [Ae, ir] = C(null), [yr, Sr] = C(""), [fr, Xe] = C(""), [Be, Jt] = C(), [Dr, Xt] = C(""), [Xr, Zt] = C("machine maintenance"), [vt, oe] = C(null), [We, _e] = C(!1), xe = L(async () => {
    try {
      const h = je.trim() ? (e == null ? void 0 : e.query) ?? "industrial/bindings" : Mu((e == null ? void 0 : e.query) ?? "industrial/bindings", dr);
      n(et(await r.hubQuery(h)));
      const S = et(await r.hubQuery("industrial/machines"));
      s(S), g((K) => K.filter((te) => S.some((Ge) => Ge.id === te))), o(et(await r.hubQuery("industrial/file-profiles"))), c(et(await r.hubQuery("industrial/workflows"))), d(et(await r.hubQuery("industrial/resources")));
      try {
        J(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    }
  }, [e == null ? void 0 : e.query, dr, r, je]);
  ke(() => {
    xe();
  }, [xe]), ke(() => {
    const h = new URLSearchParams(window.location.search).get("machineId");
    h && g((S) => S.includes(h) ? S : [...S, h]);
  }, []);
  const Ze = (h, S) => `${h}:${S}`, hr = Rr(
    () => p.flatMap((h) => y.map((S) => Ze(h, S))),
    [p, y]
  ), I = Rr(
    () => new Set(cr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean)),
    [cr]
  ), T = Rr(
    () => new Set(hr.filter((h) => !I.has(h))),
    [hr, I]
  ), ee = Rr(
    () => [...new Set(a.map((h) => h.group).filter(Boolean))].sort(),
    [a]
  ), Z = Rr(
    () => a.filter((h) => p.includes(h.id) && (!fr || h.group === fr)),
    [fr, p, a]
  ), re = L((h) => {
    const S = [...I].filter((te) => !hr.includes(te)), K = hr.filter((te) => !h.has(te));
    Er([.../* @__PURE__ */ new Set([...S, ...K])].join(","));
  }, [hr, I]), de = L((h, S) => {
    const K = new Set(T), te = Ze(h, S);
    K.has(te) ? K.delete(te) : K.add(te), re(K);
  }, [T, re]), Me = L((h) => {
    const S = new Set(T), K = y.every((te) => S.has(Ze(h, te)));
    for (const te of y)
      K ? S.delete(Ze(h, te)) : S.add(Ze(h, te));
    re(S);
  }, [y, T, re]), me = L((h) => {
    const S = new Set(T), K = Z.every((te) => S.has(Ze(te.id, h)));
    for (const te of Z)
      K ? S.delete(Ze(te.id, h)) : S.add(Ze(te.id, h));
    re(S);
  }, [T, re, Z]), pe = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, Se = L((h) => {
    ne({ ...h }), Sr(Object.entries(h.parameters ?? {}).map(([S, K]) => `${S}=${K}`).join(";")), oe(null);
  }, []), tr = L(async () => {
    var h, S, K, te, Ge;
    if (ie) {
      _e(!0), oe(null);
      try {
        await r.hubCommand("industrial/save-binding", {
          id: ie.id,
          name: ie.name,
          workflowId: ie.workflowId,
          workflowVersion: Number(ie.workflowVersion) || 1,
          machineId: ie.machineId,
          fileProfileId: ie.fileProfileId,
          fileProfileVersion: Number(ie.fileProfileVersion) || 0,
          sourceResourceId: ie.sourceResourceId,
          targetResourceIds: ie.targetResourceIds ?? [],
          triggerKind: ((h = ie.trigger) == null ? void 0 : h.kind) ?? "manual",
          cron: ((S = ie.trigger) == null ? void 0 : S.cron) ?? null,
          eventName: ((K = ie.trigger) == null ? void 0 : K.eventName) ?? null,
          timezone: ((Ge = (te = ie.trigger) == null ? void 0 : te.config) == null ? void 0 : Ge.timezone) ?? null,
          parameters: Object.fromEntries(yr.split(";").map((ce) => ce.split("=")).filter((ce) => ce.length === 2 && ce[0].trim() && ce[1].trim()).map((ce) => [ce[0].trim(), ce[1].trim()])),
          enabled: ie.enabled
        }), ne(null), await xe();
      } catch (ce) {
        oe(ce instanceof Error ? ce.message : String(ce));
      } finally {
        _e(!1);
      }
    }
  }, [yr, r, ie, xe]), $u = L(async (h) => {
    if (!Be || !/^\d{4}-\d{2}-\d{2}$/.test(Dr)) {
      oe("请选择绑定并输入 yyyy-MM-dd 日期");
      return;
    }
    _e(!0), oe(null);
    try {
      await r.hubCommand(h, {
        bindingId: Be,
        date: Dr,
        reason: Xr
      }), await xe();
    } catch (S) {
      oe(S instanceof Error ? S.message : String(S));
    } finally {
      _e(!1);
    }
  }, [r, xe, Be, Dr, Xr]), Lu = () => {
    if (O !== "schedule") return null;
    const h = R.trim().split(/\s+/).filter(Boolean);
    if (h.length < 5 || h.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      Q.trim() && new Intl.DateTimeFormat("en-US", { timeZone: Q.trim() });
    } catch {
      return `无效的时区：${Q}`;
    }
    return null;
  }, yt = L(() => ({
    machineIds: p,
    fileProfileIds: y,
    workflowId: m,
    workflowVersion: k,
    sourceResourcePattern: $,
    targetResourceIds: b,
    triggerKind: O,
    cron: R || null,
    timezone: Q || null,
    parameters: Object.fromEntries(Nr.split(";").map((h) => h.split("=")).filter((h) => h.length === 2 && h[0].trim() && h[1].trim()).map((h) => [h[0].trim(), h[1].trim()])),
    exclusions: cr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean),
    // Explicit relation set: only checked matrix cells become bindings.
    combinations: [...T].map((h) => {
      const [S, K] = h.split(":");
      return { machineId: S, fileProfileId: K };
    })
  }), [
    R,
    cr,
    p,
    y,
    Nr,
    T,
    $,
    b,
    Q,
    O,
    k,
    m
  ]), mt = L(async (h) => {
    const S = pe();
    await r.hubCommand("industrial/preview-combinations", { ...h, requestId: S });
    const K = await r.hubQuery(`industrial/preview-result/${S}`);
    return ye(K), K;
  }, [r]), Zg = L(async () => {
    var K, te, Ge;
    if (!m || p.length === 0 || y.length === 0 || b.length === 0) {
      oe("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const h = Lu();
    if (h) {
      oe(h);
      return;
    }
    const S = yt();
    _e(!0), oe(null);
    try {
      const ce = await mt(S);
      if ((((K = ce == null ? void 0 : ce.errors) == null ? void 0 : K.length) ?? 0) > 0 || (((te = ce == null ? void 0 : ce.missing) == null ? void 0 : te.length) ?? 0) > 0 || (((Ge = ce == null ? void 0 : ce.conflicts) == null ? void 0 : Ge.length) ?? 0) > 0) {
        oe("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((ce == null ? void 0 : ce.create) ?? 0) === 0) {
        oe("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      ir({ payload: S, report: ce });
    } catch (ce) {
      oe(ce instanceof Error ? ce.message : String(ce));
    } finally {
      _e(!1);
    }
  }, [yt, p, y, mt, b, m]), ev = L(async () => {
    if (Ae) {
      _e(!0), oe(null);
      try {
        await r.hubCommand("industrial/create-combinations", Ae.payload), ir(null), await xe();
      } catch (h) {
        oe(h instanceof Error ? h.message : String(h));
      } finally {
        _e(!1);
      }
    }
  }, [r, xe, Ae]), rv = L(async (h, S) => {
    _e(!0), oe(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: h.id, enabled: S }), await xe();
    } catch (K) {
      oe(K instanceof Error ? K.message : String(K));
    } finally {
      _e(!1);
    }
  }, [r, xe]), ju = L(async (h, S) => {
    _e(!0), oe(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: h.id,
        lookbackDays: S
      }), J(await r.hubQuery("industrial/binding-status"));
    } catch (K) {
      oe(K instanceof Error ? K.message : String(K));
    } finally {
      _e(!1);
    }
  }, [r]), tv = L(async () => {
    _e(!0), oe(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: qe }), Ee(""), await xe();
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      _e(!1);
    }
  }, [r, xe, qe]), nv = L(async () => {
    _e(!0), oe(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: lr }), Br(""), await xe();
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      _e(!1);
    }
  }, [r, xe, lr]), en = L(async (h, S) => {
    if (S) {
      _e(!0), oe(null);
      try {
        const K = h === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${h}`;
        await r.hubCommand(K, { xlsx: await mI(S) }), await xe();
      } catch (K) {
        oe(K instanceof Error ? K.message : String(K));
      } finally {
        _e(!1);
      }
    }
  }, [r, xe]), av = L(async () => {
    const h = Lu();
    if (h) {
      oe(h);
      return;
    }
    _e(!0), oe(null);
    try {
      await mt(yt());
    } catch (S) {
      oe(S instanceof Error ? S.message : String(S));
    } finally {
      _e(!1);
    }
  }, [yt, mt]), iv = L(async () => {
    _e(!0), oe(null);
    try {
      const h = pe();
      await r.hubCommand("industrial/preview-import", { csv: lr, requestId: h }), he(await r.hubQuery(`industrial/preview-result/${h}`));
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      _e(!1);
    }
  }, [r, lr]), sv = L(async () => {
    _e(!0), oe(null);
    try {
      const h = t.filter((S) => S.workflowId === m).map((S) => S.id);
      await r.hubCommand("industrial/upgrade-binding-version", { ids: h, version: Ie }), await xe();
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      _e(!1);
    }
  }, [t, r, xe, Ie, m]), ov = L(async () => {
    _e(!0), oe(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: N }), Y(""), await xe();
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      _e(!1);
    }
  }, [r, N, xe]), uv = L(async () => {
    oe(null);
    try {
      const h = await r.hubQuery("industrial/export-config"), S = (h == null ? void 0 : h.data) ?? h, K = JSON.stringify(S, null, 2);
      z(K), ae(S);
      const te = new Blob([K], { type: "application/json" }), Ge = window.URL.createObjectURL(te), ce = document.createElement("a");
      ce.href = Ge, ce.download = `gocordis-industrial-config-v${(S == null ? void 0 : S.formatVersion) ?? 1}.json`, ce.click(), window.URL.revokeObjectURL(Ge);
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    }
  }, [r]), Fu = (h) => {
    const S = {};
    for (const K of h.split(/[\n,;]/)) {
      const [te, Ge] = K.split("=").map((ce) => ce == null ? void 0 : ce.trim());
      te && Ge && (S[te] = Ge);
    }
    return S;
  }, lv = L(async (h) => {
    if (h) {
      oe(null);
      try {
        const S = await h.text();
        z(S), ae(JSON.parse(S));
      } catch (S) {
        oe(S instanceof Error ? S.message : String(S));
      }
    }
  }, []), cv = L(async () => {
    _e(!0), oe(null), ze(null);
    try {
      const h = JSON.parse(U), S = Fu(ue), K = Fu(le);
      Object.keys(S).length > 0 && (h.resourceMap = { ...h.resourceMap ?? {}, ...S }), Object.keys(K).length > 0 && (h.credentialMap = { ...h.credentialMap ?? {}, ...K });
      const te = pe();
      await r.hubCommand("industrial/import-config", { ...h, requestId: te }), ze(await r.hubQuery(`industrial/preview-result/${te}`)), await xe();
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      _e(!1);
    }
  }, [r, le, xe, U, ue]);
  return /* @__PURE__ */ E(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(F.Title, { level: 4, style: { margin: 0 }, children: [
      "采集任务绑定",
      /* @__PURE__ */ f("a", { href: "/industrial/wizard", style: { marginLeft: 12, fontSize: 13 }, children: "快速创建采集任务" })
    ] }),
    vt && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: vt }),
    /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: "1. 选择采集配置" }),
    /* @__PURE__ */ E(V, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Re,
        {
          "aria-label": "选择工作流",
          placeholder: "选择已发布工作流",
          value: m || void 0,
          style: { minWidth: 240 },
          onChange: (h) => {
            A(h);
            const S = u.find((K) => K.workflowId === h);
            S && _(Number(S.version) || 1);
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
          onChange: (h) => g(h),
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
          onChange: (h) => v(h),
          options: i.map((h) => ({ value: h.id, label: h.name }))
        }
      )
    ] }),
    /* @__PURE__ */ f(F.Text, { type: "secondary", children: "日常配置请使用上方选择器；下方原始 ID 字段保留给批量粘贴与兼容导入。" }),
    /* @__PURE__ */ E(F.Text, { type: "secondary", children: [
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
    /* @__PURE__ */ E(V, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Re,
        {
          "aria-label": "维护绑定",
          allowClear: !0,
          placeholder: "选择绑定以管理业务日期",
          value: Be,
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
          value: Dr,
          onChange: (h) => Xt(h.target.value)
        }
      ),
      /* @__PURE__ */ f(
        G,
        {
          "aria-label": "维护原因",
          value: Xr,
          onChange: (h) => Zt(h.target.value)
        }
      ),
      /* @__PURE__ */ f(
        M,
        {
          size: "small",
          loading: We,
          onClick: () => void $u("industrial/mark-date-maintenance"),
          children: "标记维护日"
        }
      ),
      /* @__PURE__ */ f(
        M,
        {
          size: "small",
          loading: We,
          onClick: () => void $u("industrial/reopen-date"),
          children: "重开日期"
        }
      )
    ] }),
    /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: "2. 设备 × 格式关系（显式组合）" }),
    /* @__PURE__ */ f(F.Text, { type: "secondary", children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
    /* @__PURE__ */ E(V, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Re,
        {
          "aria-label": "设备分组筛选",
          allowClear: !0,
          placeholder: "全部设备分组",
          value: fr || void 0,
          style: { width: 200 },
          onChange: (h) => Xe(h ?? ""),
          options: ee.map((h) => ({ value: h, label: h }))
        }
      ),
      /* @__PURE__ */ f(M, { size: "small", disabled: !fr, onClick: () => Xe(""), children: "清除分组" }),
      /* @__PURE__ */ f(M, { size: "small", onClick: () => re(new Set(hr)), children: "全选关系" }),
      /* @__PURE__ */ f(M, { size: "small", onClick: () => re(/* @__PURE__ */ new Set()), children: "清空关系" })
    ] }),
    /* @__PURE__ */ f("div", { "data-testid": "binding-relation-matrix", style: { overflowX: "auto" }, children: /* @__PURE__ */ E("table", { style: { borderCollapse: "collapse", width: "100%", fontSize: 12 }, children: [
      /* @__PURE__ */ f("thead", { children: /* @__PURE__ */ E("tr", { children: [
        /* @__PURE__ */ f("th", { style: { textAlign: "left", padding: 4 }, children: "设备 / 格式" }),
        y.map((h) => {
          var S, K;
          return /* @__PURE__ */ E("th", { style: { padding: 4 }, children: [
            /* @__PURE__ */ f(
              "input",
              {
                type: "checkbox",
                "aria-label": `全选文件格式 ${((S = i.find((te) => te.id === h)) == null ? void 0 : S.name) ?? h}`,
                checked: Z.length > 0 && Z.every((te) => T.has(Ze(te.id, h))),
                onChange: () => me(h)
              }
            ),
            /* @__PURE__ */ f("div", { children: ((K = i.find((te) => te.id === h)) == null ? void 0 : K.name) ?? h })
          ] }, h);
        })
      ] }) }),
      /* @__PURE__ */ f("tbody", { children: Z.map((h) => /* @__PURE__ */ E("tr", { "data-testid": `relation-row-${h.id}`, children: [
        /* @__PURE__ */ E("td", { style: { padding: 4, whiteSpace: "nowrap" }, children: [
          /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              "aria-label": `${h.name} 整行切换`,
              onClick: () => Me(h.id),
              style: { marginRight: 6 },
              children: "整行"
            }
          ),
          h.name,
          " ",
          /* @__PURE__ */ E(F.Text, { type: "secondary", children: [
            "(",
            h.group || "未分组",
            ")"
          ] })
        ] }),
        y.map((S) => {
          var Ge;
          const K = Ze(h.id, S), te = T.has(K);
          return /* @__PURE__ */ f("td", { style: { textAlign: "center", padding: 4 }, children: /* @__PURE__ */ f(
            "input",
            {
              type: "checkbox",
              "aria-label": `${h.name} 使用 ${((Ge = i.find((ce) => ce.id === S)) == null ? void 0 : Ge.name) ?? S}`,
              checked: te,
              onChange: () => de(h.id, S)
            }
          ) }, S);
        })
      ] }, h.id)) })
    ] }) }),
    /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: "3. 采集流程与参数" }),
    /* @__PURE__ */ E("details", { open: !0, children: [
      /* @__PURE__ */ f("summary", { children: "高级：原始 ID 与批量字段（兼容/粘贴）" }),
      /* @__PURE__ */ E(V, { wrap: !0, children: [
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
            value: k,
            onChange: (h) => _(Number(h) || 1)
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "机台 ID 列表",
            placeholder: "机台 ID，逗号分隔",
            value: p.join(","),
            onChange: (h) => g(h.target.value.split(",").map((S) => S.trim()).filter(Boolean))
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "文件配置 ID 列表",
            placeholder: "文件配置 ID，逗号分隔",
            value: y.join(","),
            onChange: (h) => v(h.target.value.split(",").map((S) => S.trim()).filter(Boolean))
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "目标资源 ID 列表",
            placeholder: "目标资源 ID，逗号分隔",
            value: b.join(","),
            onChange: (h) => x(h.target.value.split(",").map((S) => S.trim()).filter(Boolean))
          }
        ),
        /* @__PURE__ */ E(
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
            value: R,
            onChange: (h) => H(h.target.value)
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
            value: Nr,
            onChange: (h) => Gr(h.target.value)
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "例外规则",
            placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
            value: cr,
            onChange: (h) => Er(h.target.value)
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: "4. 预览并创建" }),
    /* @__PURE__ */ E(V, { wrap: !0, children: [
      /* @__PURE__ */ f(M, { size: "small", onClick: () => {
        g(a.map((h) => h.id)), v(i.map((h) => h.id));
      }, children: "全选范围" }),
      /* @__PURE__ */ f(M, { size: "small", onClick: () => {
        Er([...I].filter((h) => !hr.includes(h)).join(",")), g([]), v([]);
      }, children: "清空范围" })
    ] }),
    /* @__PURE__ */ E(V, { wrap: !0, children: [
      /* @__PURE__ */ f(M, { type: "primary", loading: We, onClick: () => void Zg(), children: "生成绑定" }),
      /* @__PURE__ */ f(M, { loading: We, onClick: () => void av(), children: "预览绑定" }),
      /* @__PURE__ */ f(M, { loading: We, onClick: () => void iv(), children: "预览导入" })
    ] }),
    Ke && /* @__PURE__ */ f(
      $e,
      {
        type: "info",
        showIcon: !0,
        "data-testid": "binding-preview-report",
        message: `批量预览：${Ke.total} 组合，创建 ${Ke.create}`,
        description: `冲突 ${((zu = Ke.conflicts) == null ? void 0 : zu.length) ?? 0}；缺失 ${((Bu = Ke.missing) == null ? void 0 : Bu.length) ?? 0}；错误 ${((Gu = Ke.errors) == null ? void 0 : Gu.length) ?? 0}`
      }
    ),
    ((Uu = Ke == null ? void 0 : Ke.items) == null ? void 0 : Uu.length) > 0 && /* @__PURE__ */ f(
      Le,
      {
        rowKey: "bindingId",
        size: "small",
        pagination: !1,
        "data-testid": "binding-preview-items",
        dataSource: Ke.items,
        columns: wp
      }
    ),
    He && /* @__PURE__ */ f(
      $e,
      {
        type: (Ku = He.errors) != null && Ku.length ? "warning" : "success",
        showIcon: !0,
        "data-testid": "import-preview-report",
        message: `导入预览：${He.valid ?? 0}/${He.total ?? 0} 行有效`,
        description: (He.errors ?? []).map((h, S) => /* @__PURE__ */ E("div", { "data-testid": `import-error-row-${h.row}`, children: [
          "第 ",
          h.row,
          " 行：",
          h.message
        ] }, S))
      }
    ),
    /* @__PURE__ */ E(V, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Ur,
        {
          "aria-label": "升级到模板版本",
          min: 1,
          value: Ie,
          onChange: (h) => Je(Number(h) || 1)
        }
      ),
      /* @__PURE__ */ f(M, { loading: We, onClick: () => void sv(), children: "升级当前工作流绑定版本" })
    ] }),
    /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: "批量导入机台（CSV）" }),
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
    /* @__PURE__ */ f(M, { loading: We, onClick: () => void ov(), children: "导入机台" }),
    /* @__PURE__ */ E("details", { open: !0, children: [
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
      /* @__PURE__ */ f(M, { loading: We, onClick: () => void tv(), children: "导入文件配置" }),
      /* @__PURE__ */ f(
        G.TextArea,
        {
          "aria-label": "绑定 CSV",
          rows: 3,
          value: lr,
          placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
          onChange: (h) => Br(h.target.value)
        }
      ),
      /* @__PURE__ */ f(M, { loading: We, onClick: () => void nv(), children: "导入采集绑定" }),
      /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
      /* @__PURE__ */ E(V, { wrap: !0, children: [
        /* @__PURE__ */ E("label", { children: [
          "机台 Excel",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".xlsx",
              "aria-label": "机台 Excel 文件",
              onChange: (h) => {
                var S;
                return void en("machines", (S = h.target.files) == null ? void 0 : S[0]);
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
                var S;
                return void en("profiles", (S = h.target.files) == null ? void 0 : S[0]);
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
                var S;
                return void en("bindings", (S = h.target.files) == null ? void 0 : S[0]);
              }
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
      /* @__PURE__ */ E(V, { wrap: !0, children: [
        /* @__PURE__ */ f(M, { onClick: () => void uv(), children: "导出配置" }),
        /* @__PURE__ */ f(M, { loading: We, onClick: () => void cv(), children: "导入配置" }),
        /* @__PURE__ */ E("label", { children: [
          "上传配置文件",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".json,application/json",
              "aria-label": "上传配置文件",
              onChange: (h) => {
                var S;
                return void lv((S = h.target.files) == null ? void 0 : S[0]);
              }
            }
          )
        ] })
      ] }),
      ge && /* @__PURE__ */ f(
        $e,
        {
          type: "warning",
          showIcon: !0,
          "data-testid": "config-import-report",
          message: `配置导入：工作流 ${ge.workflows ?? 0} · 机台 ${ge.machines ?? 0} · 资源 ${ge.resources ?? 0} · 绑定 ${ge.bindings ?? 0}`,
          description: ge.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : ge.message
        }
      ),
      (X == null ? void 0 : X.dependencies) && /* @__PURE__ */ f(
        $e,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "package-dependencies",
          message: `配置包 v${X.formatVersion ?? 1} · ${X.dependencies.length} 项依赖`,
          description: X.dependencies.map((h, S) => /* @__PURE__ */ E("div", { children: [
            h.kind,
            ": ",
            h.id,
            h.version ? ` @ ${h.version}` : ""
          ] }, S))
        }
      ),
      /* @__PURE__ */ f(
        G,
        {
          "aria-label": "资源 ID 映射",
          placeholder: "旧资源ID=新资源ID，逗号或换行分隔",
          value: ue,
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
          onChange: (h) => z(h.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: "5. 已建立的采集配置" }),
    /* @__PURE__ */ E(F.Text, { type: "secondary", children: [
      "全局诊断：最近 ",
      ((Vu = P == null ? void 0 : P.runs) == null ? void 0 : Vu.length) ?? 0,
      " 次运行， 失败交付 ",
      ((P == null ? void 0 : P.deliveries) ?? []).filter((h) => h.status === "Failed").length,
      " 条（不按绑定归属拆分）"
    ] }),
    /* @__PURE__ */ f(
      Du,
      {
        page: dr,
        hasNext: !je.trim() && t.length > 0,
        onPage: vr
      }
    ),
    /* @__PURE__ */ f(
      G,
      {
        "aria-label": "绑定筛选",
        placeholder: "按绑定名称/ID筛选",
        value: je,
        onChange: (h) => {
          Oe(h.target.value), vr(0);
        }
      }
    ),
    /* @__PURE__ */ f(
      Le,
      {
        rowKey: "id",
        dataSource: t.filter((h) => {
          const S = je.trim().toLocaleLowerCase();
          return S ? [
            h.id,
            h.name,
            h.machineId,
            h.fileProfileId,
            h.workflowId,
            h.workflowVersion,
            h.sourceResourceId,
            ...h.targetResourceIds ?? [],
            ...Object.entries(h.parameters ?? {}).flatMap(([K, te]) => [K, String(te)]),
            h.enabled ? "恢复" : "暂停"
          ].some((K) => String(K ?? "").toLocaleLowerCase().includes(S)) : !0;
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
          { title: "运行参数", key: "parameters", render: (h, S) => /* @__PURE__ */ f("span", { "data-testid": `binding-parameters-${S.id}`, children: Object.entries(S.parameters ?? {}).map(([K, te]) => `${K}=${te}`).join(";") || "—" }) },
          { title: "状态", dataIndex: "enabled", render: (h, S) => /* @__PURE__ */ E(V, { children: [
            /* @__PURE__ */ f(M, { size: "small", onClick: () => Se(S), children: "编辑" }),
            /* @__PURE__ */ f(M, { size: "small", onClick: () => void rv(S, !S.enabled), children: S.enabled ? "暂停" : "恢复" }),
            /* @__PURE__ */ f(M, { size: "small", onClick: () => void ju(S, 7), children: "补采 7 天" }),
            /* @__PURE__ */ f(M, { size: "small", onClick: () => void ju(S, 1), children: "运行" })
          ] }) },
          { title: "关联对象", key: "links", render: (h, S) => /* @__PURE__ */ E(V, { size: 2, children: [
            /* @__PURE__ */ f(M, { size: "small", onClick: () => {
              window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(S.workflowId)}`;
            }, children: "流程" }),
            /* @__PURE__ */ f(M, { size: "small", onClick: () => {
              window.location.href = `/industrial/machines?machineId=${encodeURIComponent(S.machineId)}`;
            }, children: "设备" }),
            /* @__PURE__ */ f(M, { size: "small", onClick: () => {
              window.location.href = `/industrial/file-profiles?profileId=${encodeURIComponent(S.fileProfileId)}`;
            }, children: "格式" }),
            /* @__PURE__ */ f(M, { size: "small", onClick: () => {
              window.location.href = `/industrial/executions?workflowId=${encodeURIComponent(S.workflowId)}`;
            }, children: "诊断" })
          ] }) },
          { title: "排障", key: "diagnostics", render: (h, S) => {
            const K = ((P == null ? void 0 : P.runs) ?? []).filter((te) => te.workflowId === S.workflowId);
            return /* @__PURE__ */ f(F.Text, { style: { fontSize: 11 }, children: K.length ? `最近运行 ${K[0].status}` : "暂无运行" });
          } }
        ]
      }
    ),
    /* @__PURE__ */ f(
      wr,
      {
        open: Ae !== null,
        "data-testid": "binding-create-confirm",
        title: "确认创建采集绑定",
        okText: "确认创建",
        cancelText: "取消",
        onCancel: () => ir(null),
        onOk: () => void ev(),
        width: 880,
        confirmLoading: We,
        children: Ae && /* @__PURE__ */ E(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            $e,
            {
              type: "info",
              showIcon: !0,
              message: `即将创建 ${((Hu = Ae.report) == null ? void 0 : Hu.create) ?? 0} 条绑定，共 ${((Wu = Ae.report) == null ? void 0 : Wu.total) ?? 0} 个组合`,
              description: `冲突 ${((Yu = (Qu = Ae.report) == null ? void 0 : Qu.conflicts) == null ? void 0 : Yu.length) ?? 0}；缺失 ${((Xu = (Ju = Ae.report) == null ? void 0 : Ju.missing) == null ? void 0 : Xu.length) ?? 0}；错误 ${((el = (Zu = Ae.report) == null ? void 0 : Zu.errors) == null ? void 0 : el.length) ?? 0}`
            }
          ),
          /* @__PURE__ */ f(
            Le,
            {
              rowKey: "bindingId",
              size: "small",
              pagination: !1,
              "data-testid": "binding-create-items",
              dataSource: ((rl = Ae.report) == null ? void 0 : rl.items) ?? [],
              columns: wp
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ f(
      wr,
      {
        open: ie !== null,
        title: "编辑采集绑定",
        okText: "保存绑定",
        cancelText: "取消",
        onCancel: () => ne(null),
        onOk: () => void tr(),
        width: 720,
        confirmLoading: We,
        children: ie && /* @__PURE__ */ E(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "绑定名称",
              value: ie.name ?? "",
              onChange: (h) => ne({ ...ie, name: h.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Re,
            {
              "aria-label": "编辑工作流",
              value: ie.workflowId || void 0,
              onChange: (h) => ne({ ...ie, workflowId: h }),
              options: u.map((h) => ({ value: h.workflowId, label: `${h.name} (v${h.version})` }))
            }
          ),
          /* @__PURE__ */ f(
            Ur,
            {
              "aria-label": "编辑工作流版本",
              min: 1,
              value: Number(ie.workflowVersion) || 1,
              onChange: (h) => ne({
                ...ie,
                workflowVersion: Number(h) || 1
              })
            }
          ),
          /* @__PURE__ */ f(
            Re,
            {
              "aria-label": "编辑机台",
              value: ie.machineId || void 0,
              options: a.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ne({ ...ie, machineId: h })
            }
          ),
          /* @__PURE__ */ f(
            Re,
            {
              "aria-label": "编辑文件格式",
              value: ie.fileProfileId || void 0,
              options: i.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ne({ ...ie, fileProfileId: h })
            }
          ),
          /* @__PURE__ */ f(
            Ur,
            {
              "aria-label": "文件格式版本锁定",
              min: 0,
              value: Number(ie.fileProfileVersion) || 0,
              onChange: (h) => ne({
                ...ie,
                fileProfileVersion: Number(h) || 0
              })
            }
          ),
          /* @__PURE__ */ f(
            Re,
            {
              "aria-label": "编辑来源资源",
              value: ie.sourceResourceId || void 0,
              options: l.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ne({ ...ie, sourceResourceId: h })
            }
          ),
          /* @__PURE__ */ f(
            Re,
            {
              "aria-label": "编辑目标资源",
              mode: "multiple",
              value: ie.targetResourceIds ?? [],
              options: l.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ne({ ...ie, targetResourceIds: h })
            }
          ),
          /* @__PURE__ */ f(
            Re,
            {
              "aria-label": "编辑触发策略",
              value: ((tl = ie.trigger) == null ? void 0 : tl.kind) ?? "manual",
              onChange: (h) => ne({
                ...ie,
                trigger: { ...ie.trigger, kind: h }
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
              value: ((nl = ie.trigger) == null ? void 0 : nl.cron) ?? "",
              placeholder: "定时策略的 cron",
              onChange: (h) => ne({
                ...ie,
                trigger: { ...ie.trigger, cron: h.target.value || null }
              })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "编辑运行参数",
              value: yr,
              placeholder: "key=value;key2=value2",
              onChange: (h) => Sr(h.target.value)
            }
          )
        ] })
      }
    )
  ] });
}
const _I = `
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
function wI(e) {
  dv(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = _I, document.head.appendChild(r));
  const t = ({ ctx: s }) => au(rI, { ctx: s });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (s, i) => {
    const o = ({ block: u, ctx: c }) => au(i, { block: u, ctx: c });
    return o.displayName = s, e.blocks.register(s, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", tI),
    n("industrial-resource-console", iI),
    n("industrial-credential-console", sI),
    n("industrial-execution-center", uI),
    n("industrial-file-details", lI),
    n("industrial-machine-console", dI),
    n("industrial-collection-wizard", pI),
    n("industrial-file-profiles", yI),
    n("industrial-binding-console", bI)
  ];
  return () => {
    for (const s of a) s == null || s();
    r == null || r.remove();
  };
}
export {
  ry as g,
  wI as r
};
