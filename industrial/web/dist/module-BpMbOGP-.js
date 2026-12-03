let it = null;
function Lv(e) {
  it = e;
}
function rr() {
  if (!it && typeof globalThis < "u" && (it = globalThis.__CORDIS_CONSOLE ?? null), !it)
    throw new Error("[industrial-designer] console facade is not available");
  return it;
}
const u = (...e) => rr().jsxRuntime.jsx(...e), S = (...e) => rr().jsxRuntime.jsxs(...e), Cr = (e) => rr().jsxRuntime.jsx(rr().jsxRuntime.Fragment, e), vl = (...e) => rr().React.createElement(...e), U = (...e) => rr().React.useCallback(...e), $e = (...e) => rr().React.useEffect(...e), Nr = (...e) => rr().React.useMemo(...e), Ue = (...e) => rr().React.useRef(...e), C = (...e) => rr().React.useState(...e), xe = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, s) => a == null ? void 0 : a[s], rr().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return vl(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, De = xe("Alert"), E = xe("Button"), yu = xe("Checkbox"), mu = xe("Collapse"), bu = xe("Divider"), jv = xe("Drawer"), zv = xe("Dropdown"), br = xe("Empty"), yl = Object.assign(xe("Form"), {
  Item: xe("Form.Item"),
  useForm: (...e) => rr().antd.Form.useForm(...e)
}), K = Object.assign(xe("Input"), {
  Number: xe("InputNumber"),
  TextArea: xe("Input.TextArea"),
  Password: xe("Input.Password")
}), jr = xe("InputNumber"), Bv = Object.assign(xe("Layout"), {
  Header: xe("Layout.Header"),
  Content: xe("Layout.Content")
}), kr = xe("Modal"), ge = xe("Select"), G = xe("Space"), Gp = xe("Spin"), pt = xe("Switch"), ze = xe("Table"), He = xe("Tag"), wu = xe("Tooltip"), st = xe("Upload"), $ = Object.assign(xe("Typography"), {
  Title: xe("Typography.Title"),
  Text: xe("Typography.Text"),
  Paragraph: xe("Typography.Paragraph")
}), Uv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = rr().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), Kp = 148, Vp = 46, _u = {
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
}, Iu = (e) => _u[e] ?? _u[e.split(".")[0]] ?? "#4d6bfe";
function Hp(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function Gv(e, r = /* @__PURE__ */ new Map(), t, n) {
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
          fill: Iu(l),
          stroke: s.has(i.id) ? "#ff4d4f" : d ? "#111111" : Iu(l),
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
      id: Hp(i),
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
const ot = 20;
function Wp(e, r, t) {
  const n = t && t.length > 0 ? new Set(t) : null, a = {};
  for (const s of e.nodes) {
    if (!r.has(s.id) || n && !n.has(s.id)) continue;
    const i = s.style.x, o = s.style.y;
    typeof i == "number" && typeof o == "number" && (a[s.id] = {
      x: Math.round(i / ot) * ot,
      y: Math.round(o / ot) * ot
    });
  }
  return a;
}
function Kv(e, r) {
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
        size: [Kp, Vp],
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
      { type: "grid-line", size: ot, stroke: "#e8edf4" },
      { type: "minimap", size: [180, 110], position: "right-bottom" },
      { type: "snapline", lineWidth: 1, stroke: "#4d6bfe" }
    ],
    behaviors: Qp()
  };
}
const Vv = "__industrial_drag_target__", Hv = "__industrial_connect_source__", hn = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, Cu = (e, r) => {
  var c, f;
  if (r.targetType !== "node" || !((c = r.target) != null && c.id)) return !1;
  const t = ((f = e.gestureOrigin) == null ? void 0 : f.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((p) => String(p.id) === n), s = a == null ? void 0 : a.style;
  if (typeof (s == null ? void 0 : s.x) != "number" || typeof s.y != "number") return !1;
  const [i, o] = e.graph.getCanvasByClient([t.x, t.y]), l = Math.abs(i - s.x), d = Math.abs(o - s.y);
  return Math.abs(l - Kp / 2) <= 14 && d <= Vp / 2 + 10;
};
function Qp(e = {}) {
  const r = e.connectionState ?? { armed: !1 }, t = (n) => {
    var l;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const s = Array.isArray(n) ? n : n ? [String(n)] : void 0, i = a.getNodeData().map((d) => ({
      id: String(d.id),
      data: d.data ?? {},
      style: d.style ?? {}
    })), o = Wp(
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
      enable: (n) => n.targetType === "canvas" || hn(e, n),
      range: 0.9
    },
    {
      type: "drag-element",
      state: Vv,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !Cu(e, n) && !hn(e, n),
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
      state: Hv,
      enable: (n) => hn(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : Cu(e, n) ? (r.armed = !0, !0) : !1,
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
const Wv = (e) => {
  var t;
  const r = e;
  return (r == null ? void 0 : r.targetType) === "node" ? (t = r.target) == null ? void 0 : t.id : void 0;
};
function Qv(e) {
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
  } = e, m = Ue(null), P = Ue(null), T = Ue(!1), M = Ue(!1), B = Ue({ armed: !1 }), I = Ue(null), [b, q] = C(null), O = Ue({ onSelect: i, onDropNode: o, onCreateEdge: l, onPositions: d });
  O.current = { onSelect: i, onDropNode: o, onCreateEdge: l, onPositions: d, onSelectIds: c, onSelectEdge: p };
  const Y = a.length ? a : n ? [n] : [], H = Nr(
    () => Gv(r, t, Y, s),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, s]
  ), z = Ue(H);
  z.current = H;
  const se = Ue(/* @__PURE__ */ new Set());
  se.current = new Set(r.nodes.map((N) => N.id)), $e(() => {
    const N = (ye) => {
      ye.code === "Space" && !ye.repeat && (M.current = !0);
    }, Z = (ye) => {
      ye.code === "Space" && (M.current = !1);
    }, he = () => {
      M.current = !1;
    };
    return window.addEventListener("keydown", N), window.addEventListener("keyup", Z), window.addEventListener("blur", he), () => {
      window.removeEventListener("keydown", N), window.removeEventListener("keyup", Z), window.removeEventListener("blur", he);
    };
  }, []), $e(() => {
    const N = m.current;
    if (!N || T.current) return;
    let Z = !1;
    return import("./esm-l_cAETcg.js").then(({ Graph: he }) => {
      if (Z || !m.current || T.current) return;
      const ye = Kv(z.current, N), D = new he({
        ...ye,
        behaviors: Qp({
          graph: {
            getNodeData: () => {
              var R;
              return ((R = P.current) == null ? void 0 : R.getNodeData()) ?? [];
            },
            getCanvasByClient: (R) => {
              var Q;
              const k = ((Q = P.current) == null ? void 0 : Q.getCanvasByClient(R)) ?? R;
              return [k[0], k[1]];
            }
          },
          isPanModifier: () => M.current,
          gestureOrigin: () => I.current,
          connectionState: B.current,
          allowedIds: () => se.current,
          onPositions: (R) => O.current.onPositions(R),
          onSelectIds: (R) => c == null ? void 0 : c(R),
          onCreateEdge: (R, k) => O.current.onCreateEdge(R, k)
        })
      });
      D.on("node:click", (R) => {
        const k = Wv(R);
        k && O.current.onSelect(k);
      }), D.on("edge:click", (R) => {
        var Q, Te, oe;
        const k = R;
        (oe = (Te = O.current).onSelectEdge) == null || oe.call(Te, ((Q = k.target) == null ? void 0 : Q.id) ?? null);
      }), D.on("node:contextmenu", (R) => {
        var Q, Te, oe;
        const k = R;
        (Q = k.target) != null && Q.id && q({
          x: ((Te = k.client) == null ? void 0 : Te.x) ?? 0,
          y: ((oe = k.client) == null ? void 0 : oe.y) ?? 0,
          type: "node",
          id: k.target.id
        });
      }), D.on("edge:contextmenu", (R) => {
        var Q, Te, oe;
        const k = R;
        (Q = k.target) != null && Q.id && q({
          x: ((Te = k.client) == null ? void 0 : Te.x) ?? 0,
          y: ((oe = k.client) == null ? void 0 : oe.y) ?? 0,
          type: "edge",
          id: k.target.id
        });
      }), D.on("canvas:click", () => O.current.onSelect(null)), D.on("pointerdown", (R) => {
        const k = R;
        I.current = k.client ? { x: k.client.x, y: k.client.y } : null;
      }), D.on("pointerup", () => {
        queueMicrotask(() => {
          B.current.armed = !1, I.current = null;
        });
      }), P.current = D, N.__industrialGraph = D, f == null || f(D), T.current = !0, D.render();
    }), () => {
      Z = !0;
    };
  }, []), $e(() => {
    const N = P.current;
    !N || !T.current || (N.setData(H), N.draw());
  }, [H]), $e(() => () => {
    var N;
    (N = P.current) == null || N.destroy(), P.current = null, T.current = !1;
  }, []);
  const ve = () => {
    const N = P.current;
    if (!N) return;
    const Z = N.getNodeData().map((ye) => ({
      id: String(ye.id),
      data: ye.data ?? {},
      style: ye.style ?? {}
    })), he = Wp({ nodes: Z }, se.current);
    O.current.onPositions(he);
  };
  return /* @__PURE__ */ u("div", { className: "industrial-canvas-wrap", children: /* @__PURE__ */ S("div", { className: "industrial-graph", children: [
    /* @__PURE__ */ u(
      "div",
      {
        ref: m,
        className: "industrial-graph-host",
        onDragOver: (N) => N.preventDefault(),
        onDrop: (N) => {
          N.preventDefault();
          const Z = N.dataTransfer.getData("application/x-industrial-node") || N.dataTransfer.getData("text/plain");
          if (!Z) return;
          const he = P.current, ye = m.current;
          if (!he || !ye) return;
          const D = ye.getBoundingClientRect(), R = he.getCanvasByViewport([
            N.clientX - D.left,
            N.clientY - D.top
          ]);
          O.current.onDropNode(Z, R[0], R[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    b && /* @__PURE__ */ u("div", { className: "industrial-context-menu", style: { left: b.x, top: b.y }, children: b.type === "node" ? /* @__PURE__ */ S(Cr, { children: [
      /* @__PURE__ */ u(
        E,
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
        E,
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
    ] }) : /* @__PURE__ */ S(Cr, { children: [
      /* @__PURE__ */ u(
        E,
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
        E,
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
    /* @__PURE__ */ S("div", { className: "industrial-graph-hint", children: [
      "红色节点=最近运行失败 · Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-snap", onClick: ve, children: "对齐到网格" })
    ] })
  ] }) });
}
function Yv({ descriptors: e, loading: r, error: t, onAdd: n }) {
  const a = /* @__PURE__ */ new Map();
  for (const i of e) {
    const o = i.category.split(".")[0] || "General", l = a.get(o) ?? [];
    l.push(i), a.set(o, l);
  }
  const s = (i, o) => {
    i.dataTransfer.setData("application/x-industrial-node", o.nodeTypeId), i.dataTransfer.setData("text/plain", o.nodeTypeId), i.dataTransfer.effectAllowed = "copy";
  };
  return /* @__PURE__ */ S("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ u($.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ u($.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ u(Gp, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ u($.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ u(br, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([i, o]) => /* @__PURE__ */ S("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ u($.Text, { strong: !0, style: { fontSize: 12 }, children: i }),
      o.map((l) => /* @__PURE__ */ S(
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
            /* @__PURE__ */ S("div", { className: "industrial-palette-node-meta", children: [
              /* @__PURE__ */ u(He, { bordered: !1, color: "blue", children: l.version }),
              /* @__PURE__ */ u($.Text, { type: "secondary", style: { fontSize: 11 }, children: l.nodeTypeId })
            ] }),
            /* @__PURE__ */ S("div", { className: "industrial-palette-node-ports", children: [
              l.inputs.map((d) => /* @__PURE__ */ S(He, { bordered: !1, color: "default", children: [
                "in ",
                d.name,
                ": ",
                d.type
              ] }, `in-${d.name}`)),
              l.outputs.map((d) => /* @__PURE__ */ S(He, { bordered: !1, color: "green", children: [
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
const $t = (e = "daily-collection") => ({
  workflowId: e,
  name: e,
  version: 1,
  nodes: [],
  edges: [],
  trigger: { kind: "manual", cron: null, eventName: null, config: {} },
  resourceReferences: [],
  layout: {}
});
function Jv(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function pn(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: Jv(e), x: t, y: n };
}
function gr(e, r) {
  return e.get(r);
}
function Dt(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function ql(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function Tt(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (ql(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const Je = (e, r, t) => ({ path: e, code: r, message: t });
function Yp(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function Xv(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((c) => c.id === r.source), s = e.nodes.find((c) => c.id === r.target);
  if (!a || !s)
    return { definition: e, issue: Je(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((c) => Yp(c, r)))
    return { definition: e };
  const i = gr(t, a.type), o = gr(t, s.type);
  if (!i || !o)
    return { definition: e, issue: Je(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const l = Dt(i, r.sourcePort, "outputs"), d = Dt(o, r.targetPort, "inputs");
  return !l || !d ? { definition: e, issue: Je(n, "PORT_MISSING", "declared port does not exist") } : ql(l.type, d.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: Je(
      n,
      "PORT_TYPE_INCOMPATIBLE",
      `${l.type} → ${d.type} is not a legal connection`
    )
  };
}
function gn(e, r) {
  return {
    ...e,
    nodes: e.nodes.filter((t) => t.id !== r),
    edges: e.edges.filter((t) => t.source !== r && t.target !== r)
  };
}
function vn(e, r) {
  return { ...e, edges: e.edges.filter((t, n) => n !== r) };
}
function Zv(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function ey(e, r, t) {
  return {
    ...e,
    nodes: e.nodes.map((n) => n.id === r ? { ...n, config: t } : n)
  };
}
function yn(e, r) {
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
function ry(e) {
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
function Su(e, r, t) {
  const n = [];
  e.workflowId.trim() || n.push(Je("workflow", "INVALID_IDENTITY", "workflowId is required")), e.version < 1 && n.push(Je("workflow", "INVALID_VERSION", "version must be positive"));
  const a = /* @__PURE__ */ new Map();
  for (const o of e.nodes)
    a.has(o.id) && n.push(Je(`nodes.${o.id}`, "DUPLICATE_NODE_ID", `duplicate node '${o.id}'`)), a.set(o.id, o);
  const s = /* @__PURE__ */ new Map();
  for (const o of e.nodes) {
    const l = gr(r, o.type);
    if (!l) {
      n.push(Je(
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
      (f == null || f === "") && n.push(Je(
        `nodes.${o.id}.config.${c}`,
        "REQUIRED_CONFIG_MISSING",
        `required configuration '${c}' is missing`
      ));
    }
    t && typeof o.config.resourceId == "string" && (t.has(o.config.resourceId) || n.push(Je(
      `nodes.${o.id}.config.resourceId`,
      "RESOURCE_MISSING",
      `resource '${o.config.resourceId}' does not exist`
    )));
  }
  e.edges.forEach((o, l) => {
    const d = a.get(o.source), c = a.get(o.target);
    if (!d || !c) {
      n.push(Je(`edges.${l}`, "ENDPOINT_MISSING", "edge endpoint is missing"));
      return;
    }
    const f = s.get(o.source), p = s.get(o.target);
    if (!f || !p) return;
    const v = Dt(f, o.sourcePort, "outputs"), y = Dt(p, o.targetPort, "inputs");
    if (!v || !y) {
      n.push(Je(`edges.${l}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    ql(v.type, y.type) || n.push(Je(
      `edges.${l}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${v.type} → ${y.type} is not a legal connection`
    ));
  });
  for (const o of e.nodes) {
    const l = s.get(o.id);
    if (l)
      for (const d of l.inputs.filter((c) => c.required))
        e.edges.some((c) => c.target === o.id && c.targetPort === d.name && a.has(c.source)) || n.push(Je(
          `nodes.${o.id}.inputs.${d.name}`,
          "MISSING_INPUT",
          `required input '${d.name}' is not connected`
        ));
  }
  const i = ry(e);
  return i && n.push(Je(`nodes.${i[0]}`, "GRAPH_CYCLE", `cycle: ${i.join(" → ")}`)), n;
}
const ml = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function ty(e) {
  const r = ml(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function Jp(e) {
  return e.format === "resource" ? "resource" : Array.isArray(e.enum) && e.enum.length > 0 ? "enum" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "boolean" : e.type === "array" && ml(e.items).type === "string" ? "string-list" : e.type === "object" && ml(e.additionalProperties).type === "string" ? "key-value" : e.type === "object" || e.type === "array" ? "json" : "text";
}
function bl(e) {
  return e === null || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, r]) => r != null && typeof r != "object").map(([r, t]) => ({ key: r, value: String(t) }));
}
function qu(e) {
  const r = {}, t = [];
  for (const n of e) {
    const a = n.key.trim();
    a && (Object.prototype.hasOwnProperty.call(r, a) && t.push(a), r[a] = n.value);
  }
  return { record: r, duplicateKeys: t };
}
function Et(e) {
  if (!Array.isArray(e)) return [];
  const r = /* @__PURE__ */ new Set(), t = [];
  for (const n of e) {
    if (typeof n != "string") continue;
    const a = n.trim();
    !a || r.has(a) || (r.add(a), t.push(a));
  }
  return t;
}
function ny(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const [n, a] of Object.entries(e))
    if (Jp(a) === "key-value")
      for (const s of bl(r[n]))
        s.key.trim() && t.add(s.key.trim());
  return [...t];
}
function wl({
  value: e,
  onChange: r,
  valueOptions: t,
  keyTitle: n = "目标字段",
  valueTitle: a = "来源字段",
  testId: s
}) {
  const i = JSON.stringify(e ?? {}), [o, l] = C(() => bl(e)), [d, c] = C(i);
  $e(() => {
    i !== d && (l(bl(e)), c(i));
  }, [i, d, e]);
  const f = (v) => {
    l(v), r == null || r(qu(v).record);
  }, { duplicateKeys: p } = qu(o);
  return /* @__PURE__ */ S("div", { "data-testid": s, className: "industrial-kv-editor", children: [
    o.length > 0 && /* @__PURE__ */ S("div", { className: "industrial-kv-header", "aria-hidden": "true", children: [
      /* @__PURE__ */ u("span", { children: n }),
      /* @__PURE__ */ u("span", { children: a }),
      /* @__PURE__ */ u("span", {})
    ] }),
    o.map((v, y) => /* @__PURE__ */ S("div", { className: "industrial-kv-row", children: [
      /* @__PURE__ */ u(
        K,
        {
          "aria-label": `${n} ${y + 1}`,
          value: v.key,
          placeholder: n,
          onChange: (g) => f(o.map((m, P) => P === y ? { ...m, key: g.target.value } : m))
        }
      ),
      t && t.length > 0 ? /* @__PURE__ */ u(
        ge,
        {
          "aria-label": `${a} ${y + 1}`,
          value: v.value || void 0,
          placeholder: a,
          options: t.map((g) => ({ label: g, value: g })),
          onChange: (g) => f(o.map((m, P) => P === y ? { ...m, value: g ?? "" } : m))
        }
      ) : /* @__PURE__ */ u(
        K,
        {
          "aria-label": `${a} ${y + 1}`,
          value: v.value,
          placeholder: a,
          onChange: (g) => f(o.map((m, P) => P === y ? { ...m, value: g.target.value } : m))
        }
      ),
      /* @__PURE__ */ u(
        E,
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
      E,
      {
        size: "small",
        type: "dashed",
        block: !0,
        onClick: () => f([...o, { key: "", value: "" }]),
        children: "添加字段"
      }
    ),
    p.length > 0 && /* @__PURE__ */ S($.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      p.join("、")
    ] })
  ] });
}
function ay({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(Et(e)), [s, i] = C(() => Et(e)), [o, l] = C(a);
  $e(() => {
    a !== o && (i(Et(e)), l(a));
  }, [a, o, e]);
  const d = (c) => {
    i(c), r == null || r(Et(c));
  };
  return /* @__PURE__ */ S("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ u("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((c) => /* @__PURE__ */ u("option", { value: c }, c)) }),
    s.map((c, f) => /* @__PURE__ */ S("div", { className: "industrial-list-row", children: [
      /* @__PURE__ */ u(
        K,
        {
          "aria-label": `字段 ${f + 1}`,
          value: c,
          list: `${n ?? "list"}-suggestions`,
          onChange: (p) => d(s.map((v, y) => y === f ? p.target.value : v))
        }
      ),
      /* @__PURE__ */ u(
        E,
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
    /* @__PURE__ */ u(E, { size: "small", type: "dashed", block: !0, onClick: () => d([...s, ""]), children: "添加字段" }),
    s.length === 0 && /* @__PURE__ */ u($.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function iy({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = C(t), [s, i] = C(null);
  $e(() => {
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
  return /* @__PURE__ */ S("div", { children: [
    /* @__PURE__ */ u(K.TextArea, { rows: 5, value: n, onChange: (l) => o(l.target.value) }),
    s && /* @__PURE__ */ u($.Text, { type: "danger", style: { fontSize: 11 }, children: s })
  ] });
}
function sy({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: s }) {
  const i = t.filter((l) => l.enabled !== !1 && (!n || l.type === n)).map((l) => ({
    value: l.id,
    label: `${l.name} (${l.type})`
  })), o = t.find((l) => l.id === e);
  return /* @__PURE__ */ S("div", { children: [
    /* @__PURE__ */ u(
      ge,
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
    o && /* @__PURE__ */ S(
      $.Text,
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
    /* @__PURE__ */ u(E, { type: "link", size: "small", "data-testid": "resource-picker-create", onClick: s, children: "新建资源" })
  ] });
}
function oy({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: s, config: i, onCreateResource: o }) {
  let l, d = "value";
  switch (Jp(r)) {
    case "resource":
      l = /* @__PURE__ */ u(
        sy,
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
        ge,
        {
          allowClear: !0,
          options: (r.enum ?? []).map((c) => ({ label: String(c), value: c }))
        }
      );
      break;
    case "number":
      l = /* @__PURE__ */ u(jr, { style: { width: "100%" } });
      break;
    case "boolean":
      l = /* @__PURE__ */ u(pt, {}), d = "checked";
      break;
    case "key-value":
      l = /* @__PURE__ */ u(
        wl,
        {
          testId: `field-${e}`,
          valueOptions: ty(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      l = /* @__PURE__ */ u(ay, { testId: `field-${e}`, suggestions: ny(s, i) });
      break;
    case "json":
      l = /* @__PURE__ */ u(iy, {});
      break;
    default:
      l = /* @__PURE__ */ u(K, { placeholder: r.description });
      break;
  }
  return /* @__PURE__ */ u(
    yl.Item,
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
function ly(e) {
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
  } = e, [P] = yl.useForm(), [T, M] = C("{}"), [B, I] = C(null), [b, q] = C(), [O, Y] = C(), [H, z] = C(!1), [se, ve] = C(!1);
  $e(() => {
    P.setFieldsValue((r == null ? void 0 : r.config) ?? {}), M(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), I(null);
  }, [P, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const ne = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), N = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), Z = () => {
    if (N.length > 0) {
      P.validateFields().then((R) => l(Zv((r == null ? void 0 : r.config) ?? {}, R)));
      return;
    }
    try {
      const R = JSON.parse(T);
      if (R === null || typeof R != "object" || Array.isArray(R))
        throw new Error("配置必须是 JSON 对象");
      I(null), l(R);
    } catch (R) {
      I(R.message);
    }
  }, ye = (r && !H ? a.map((R, k) => ({ edge: R, index: k })).filter(({ edge: R }) => R.source === r.id || R.target === r.id) : a.map((R, k) => ({ edge: R, index: k }))).map(({ edge: R, index: k }) => ({
    ...R,
    index: k,
    key: `${k}:${R.source}->${R.target}`
  })), D = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (R, k) => /* @__PURE__ */ u(
        ge,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${k.index} 起点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: k.source,
          onChange: (Q) => p(k.index, { ...k, source: Q }),
          options: n.map((Q) => ({ value: Q.id, label: Q.id }))
        }
      )
    },
    {
      title: "终点节点",
      key: "reconnect-target",
      width: 108,
      render: (R, k) => /* @__PURE__ */ u(
        ge,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${k.index} 终点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: k.target,
          onChange: (Q) => p(k.index, { ...k, target: Q }),
          options: n.map((Q) => ({ value: Q.id, label: Q.id }))
        }
      )
    },
    {
      title: "端口",
      key: "ports",
      render: (R, k) => {
        const Q = s.get(k.source), Te = s.get(k.target);
        return /* @__PURE__ */ S("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ u(
            ge,
            {
              size: "small",
              value: k.sourcePort,
              style: { width: 110 },
              onChange: (oe) => p(k.index, { ...k, sourcePort: oe }),
              options: ((Q == null ? void 0 : Q.outputs) ?? []).map((oe) => ({ label: `${oe.name} (${oe.type})`, value: oe.name }))
            }
          ),
          /* @__PURE__ */ u(
            ge,
            {
              size: "small",
              value: k.targetPort,
              style: { width: 110 },
              onChange: (oe) => p(k.index, { ...k, targetPort: oe }),
              options: ((Te == null ? void 0 : Te.inputs) ?? []).map((oe) => ({ label: `${oe.name} (${oe.type})`, value: oe.name }))
            }
          )
        ] });
      }
    },
    {
      title: "",
      key: "actions",
      width: 44,
      render: (R, k) => /* @__PURE__ */ u(E, { danger: !0, size: "small", type: "text", onClick: () => c(k.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ S("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ u(br, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ S(Cr, { children: [
      /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ u($.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ u($.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ S(G, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ u(He, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ S(He, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((R) => /* @__PURE__ */ S(He, { color: R.required ? "red" : "default", children: [
          "输入 ",
          R.name,
          " · ",
          R.type
        ] }, `in-${R.name}`)),
        t == null ? void 0 : t.outputs.map((R) => /* @__PURE__ */ S(He, { color: "green", children: [
          "输出 ",
          R.name,
          " · ",
          R.type
        ] }, `out-${R.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && m && m.length > 0 && /* @__PURE__ */ S(Cr, { children: [
        /* @__PURE__ */ u($.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ u("pre", { className: "industrial-sample-preview", children: m.join(`
`) })
      ] }),
      /* @__PURE__ */ u(yl, { form: P, layout: "vertical", size: "small", style: { marginTop: 12 }, children: N.map(([R, k]) => /* @__PURE__ */ u(
        oy,
        {
          name: R,
          schema: k,
          required: ne.has(R),
          resources: i,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: y
        },
        R
      )) }),
      N.length === 0 && /* @__PURE__ */ u($.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ u(E, { type: "link", size: "small", onClick: () => ve((R) => !R), children: se ? "收起高级配置" : "高级配置" }),
      se && /* @__PURE__ */ S(Cr, { children: [
        /* @__PURE__ */ u($.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ u(
          K.TextArea,
          {
            rows: 8,
            value: T,
            style: { marginTop: 6 },
            onChange: (R) => M(R.target.value)
          }
        ),
        B && /* @__PURE__ */ u($.Text, { type: "danger", style: { fontSize: 12 }, children: B }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ S($.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ u(E, { type: "primary", block: !0, onClick: Z, children: "应用配置" }),
      /* @__PURE__ */ u(E, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: d, children: "删除节点" })
    ] }),
    g && (() => {
      const R = a.findIndex((Q) => `e:${Q.source}:${Q.sourcePort}>${Q.target}:${Q.targetPort}` === g);
      if (R < 0) return null;
      const k = a[R];
      return /* @__PURE__ */ u(
        De,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${k.source}.${k.sourcePort} → ${k.target}.${k.targetPort}`,
          description: /* @__PURE__ */ u(E, { size: "small", danger: !0, onClick: () => c(R), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ S(bu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      ye.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ u(E, { type: "link", size: "small", onClick: () => z((R) => !R), children: H ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ S(G, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ u(
        ge,
        {
          "aria-label": "连线起点",
          allowClear: !0,
          showSearch: !0,
          optionFilterProp: "label",
          placeholder: "起点节点",
          value: b || void 0,
          onChange: (R) => q(R || void 0),
          options: n.map((R) => ({ value: R.id, label: R.id }))
        }
      ),
      /* @__PURE__ */ u(
        ge,
        {
          "aria-label": "连线终点",
          allowClear: !0,
          showSearch: !0,
          optionFilterProp: "label",
          placeholder: "终点节点",
          value: O || void 0,
          onChange: (R) => Y(R || void 0),
          options: n.map((R) => ({ value: R.id, label: R.id }))
        }
      ),
      /* @__PURE__ */ u(
        E,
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
    a.length === 0 ? /* @__PURE__ */ u($.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ u(ze, { size: "small", columns: D, dataSource: ye, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ S(Cr, { children: [
      /* @__PURE__ */ S(bu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((R, k) => /* @__PURE__ */ S("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ u(He, { color: "red", children: R.code }),
        /* @__PURE__ */ S(
          $.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const Q = /^nodes\.([^.]+)/.exec(R.path);
              Q && v(Q[1]);
            },
            children: [
              R.path,
              ": ",
              R.message
            ]
          }
        )
      ] }, `${R.path}-${k}`))
    ] })
  ] });
}
const uy = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class cy extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const Ce = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, je = (e) => Array.isArray(e) ? e : [], F = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", Ae = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, _ = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function Ge(e) {
  const r = Ce(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new cy(`${r.code}: ${r.message}`);
  return e;
}
function dy(e) {
  const r = F(e).trim().toLowerCase();
  return uy.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function fy(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = Ce(e), t = F(_(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: dy(_(r, "type", "portType", "dataType")),
    required: _(r, "required", "isRequired") === !0
  } : null;
}
function ku(e) {
  const r = je(e).map(fy).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const hy = (e) => {
  const r = Ce(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function py(e) {
  const r = Ce(e), t = F(_(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: F(_(r, "name", "title"), t),
    description: F(_(r, "description", "desc")),
    category: F(_(r, "category", "group"), "General"),
    icon: F(_(r, "icon"), "AppstoreOutlined"),
    version: F(_(r, "version"), "1.0.0"),
    inputs: ku(_(r, "inputs", "inputPorts", "input_ports")),
    outputs: ku(_(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: hy(_(r, "configurationSchema", "configSchema", "schema")),
    activityType: F(_(r, "activityType", "activity_type")),
    dependencies: je(_(r, "dependencies")).map((n) => F(n)).filter(Boolean)
  } : null;
}
function Xp(e) {
  const r = Ge(e), t = Array.isArray(r) ? r : je(_(Ce(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(py).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function kl(e) {
  const r = Ge(e), t = Array.isArray(r) ? r : je(_(Ce(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const s = Ce(a), i = F(_(s, "id")).trim();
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
function Zp(e) {
  const r = Ce(e), t = F(_(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: F(_(r, "name", "title"), t),
    version: Ae(_(r, "version"), 1)
  } : null;
}
function eg(e) {
  const r = Ge(e);
  return (Array.isArray(r) ? r : je(_(Ce(r), "workflows", "items"))).map(Zp).filter((n) => n !== null);
}
function Ft(e) {
  const r = Ce(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function gy(e) {
  const r = Ce(e), t = F(_(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = Ce(_(r, "position", "layout"));
  return {
    id: t,
    type: F(_(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: Ft(_(r, "config", "configuration")),
    x: Ae(_(r, "x") ?? _(n, "x"), 0),
    y: Ae(_(r, "y") ?? _(n, "y"), 0)
  };
}
function vy(e) {
  const r = Ce(e), t = F(_(r, "source", "from", "sourceId")).trim(), n = F(_(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: F(_(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: F(_(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function Tu(e) {
  const r = Ge(e), t = Ce(r), n = Zp(t) ?? { workflowId: "", name: "", version: 1 }, a = je(_(t, "nodes")).map(gy).filter((l) => l !== null), s = je(_(t, "edges")).map(vy).filter((l) => l !== null), i = Ce(_(t, "trigger")), o = {
    kind: F(_(i, "kind", "type"), "manual"),
    cron: _(i, "cron") === void 0 ? null : F(i.cron),
    eventName: _(i, "eventName", "event_name") === void 0 ? null : F(_(i, "eventName", "event_name")),
    config: Ft(_(i, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: s,
    trigger: o,
    resourceReferences: je(_(t, "resourceReferences", "resource_references")).map((l) => F(l)).filter(Boolean),
    layout: Ft(_(t, "layout"))
  };
}
const Yr = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function yy(e) {
  const r = Ge(e);
  return (Array.isArray(r) ? r : je(_(Ce(r), "resources", "items"))).map((n) => {
    const a = Ce(n), s = _(a, "credentialId", "credential_id");
    return {
      id: F(_(a, "id"), "—"),
      name: F(_(a, "name"), "—"),
      type: F(_(a, "type"), "—"),
      provider: F(_(a, "provider"), "—"),
      enabled: Yr(_(a, "enabled")),
      credentialId: s == null ? null : F(s),
      credentialName: _(a, "credentialName") == null ? null : F(_(a, "credentialName")),
      config: Ft(_(a, "config", "configuration"))
    };
  });
}
function rg(e) {
  const r = Ge(e);
  return (Array.isArray(r) ? r : je(_(Ce(r), "credentials", "items"))).map((n) => {
    const a = Ce(n);
    return {
      id: F(_(a, "id"), "—"),
      name: F(_(a, "name"), "—"),
      kind: F(_(a, "kind"), "—"),
      version: Ae(_(a, "version"))
    };
  });
}
function my(e) {
  const r = Ge(e);
  return (Array.isArray(r) ? r : je(_(Ce(r), "tests", "items"))).map((n) => {
    const a = Ce(n);
    return {
      resourceId: F(_(a, "resourceId", "resource_id"), "—"),
      ok: Yr(_(a, "ok")),
      detail: F(_(a, "detail"), "")
    };
  });
}
const tg = (e) => {
  if (e == null) return null;
  const r = Ce(e);
  return Object.keys(r).length === 0 ? null : {
    code: F(_(r, "code"), "OTHER"),
    message: F(_(r, "message"), ""),
    action: F(_(r, "action"), "")
  };
};
function by(e) {
  const r = Ge(e);
  return je(_(Ce(r), "triggers", "items")).map((n) => {
    const a = Ce(n), s = (i) => _(a, i) == null ? null : F(_(a, i));
    return {
      workflowId: F(_(a, "workflowId", "workflow_id"), "—"),
      version: Ae(_(a, "version")),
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
      lastFireAttempts: _(a, "lastFireAttempts") == null ? null : Ae(_(a, "lastFireAttempts")),
      skippedFires: _(a, "skippedFires") == null ? null : Ae(_(a, "skippedFires")),
      backlogTruncated: _(a, "backlogTruncated") == null ? null : _(a, "backlogTruncated") === !0,
      lastError: s("lastError")
    };
  });
}
function wy(e) {
  if (e == null) return null;
  const r = Ge(e), t = Ce(r);
  if (Object.keys(t).length === 0) return null;
  const n = je(_(t, "files")).map((s) => {
    const i = Ce(s);
    return {
      path: F(_(i, "path"), "—"),
      sourceDate: F(_(i, "sourceDate"), ""),
      inLedger: Yr(_(i, "inLedger")),
      expectedTargets: Ae(_(i, "expectedTargets")),
      succeededTargets: Ae(_(i, "succeededTargets")),
      incompleteTargets: Ae(_(i, "incompleteTargets")),
      missingTargets: F(_(i, "missingTargets"), ""),
      wouldSkip: Yr(_(i, "wouldSkip")),
      wouldCollect: Yr(_(i, "wouldCollect")),
      duplicateRisk: Yr(_(i, "duplicateRisk"))
    };
  }), a = Ce(_(t, "summary"));
  return {
    resourceId: F(_(t, "resourceId"), "—"),
    from: F(_(t, "from"), ""),
    to: F(_(t, "to"), ""),
    files: n,
    summary: {
      discovered: Ae(_(a, "discovered")),
      alreadyComplete: Ae(_(a, "alreadyComplete")),
      needsCollection: Ae(_(a, "needsCollection")),
      duplicateRisk: Ae(_(a, "duplicateRisk"))
    }
  };
}
function _y(e) {
  const r = Ge(e);
  return (Array.isArray(r) ? r : je(_(Ce(r), "files", "items"))).map((n) => {
    const a = Ce(n);
    return {
      id: F(_(a, "id"), "—"),
      collectionId: F(_(a, "collectionId", "runId"), ""),
      runId: F(_(a, "runId", "collectionId"), ""),
      path: F(_(a, "path"), "—"),
      identityKey: F(_(a, "identityKey"), ""),
      sourceResourceId: F(_(a, "sourceResourceId"), ""),
      length: Ae(_(a, "length")),
      sourceDate: F(_(a, "sourceDate"), ""),
      collectedAt: F(_(a, "collectedAt"), ""),
      status: F(_(a, "status"), "—"),
      deliveries: je(_(a, "deliveries")).map((s) => {
        const i = Ce(s);
        return {
          id: F(_(i, "id"), "—"),
          collectionFileId: F(_(i, "collectionFileId"), ""),
          runId: F(_(i, "runId"), ""),
          collectionId: F(_(i, "collectionId", "runId"), ""),
          targetId: F(_(i, "targetId"), "—"),
          targetKind: F(_(i, "targetKind"), "record"),
          status: F(_(i, "status"), "—"),
          attempts: Ae(_(i, "attempts")),
          records: Ae(_(i, "records")),
          error: _(i, "error") == null ? null : F(_(i, "error")),
          accepted: Ae(_(i, "accepted")),
          rejected: Ae(_(i, "rejected")),
          warnings: Ae(_(i, "warnings")),
          diagnosis: tg(_(i, "diagnosis"))
        };
      }),
      checks: je(_(a, "checks")).map((s) => {
        const i = Ce(s);
        return {
          id: F(_(i, "id"), "—"),
          targetId: F(_(i, "targetId"), "—"),
          status: F(_(i, "status"), "—"),
          fileRows: Ae(_(i, "fileRows")),
          parsedRows: Ae(_(i, "parsedRows")),
          databaseRows: Ae(_(i, "databaseRows")),
          fileColumns: Ae(_(i, "fileColumns")),
          storedColumns: Ae(_(i, "storedColumns")),
          raggedRows: Ae(_(i, "raggedRows")),
          unmapped: je(_(i, "unmapped")).map((o) => F(o, "")).filter(Boolean),
          note: F(_(i, "note"), ""),
          checkedAt: F(_(i, "checkedAt"), "")
        };
      })
    };
  });
}
function Iy(e) {
  const r = Ge(e), t = Ce(r), n = je(_(t, "runs")).map((s) => {
    const i = Ce(s);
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
    const i = Ce(s);
    return {
      id: F(_(i, "id"), "—"),
      collectionFileId: F(_(i, "collectionFileId", "collection_file_id"), ""),
      runId: F(_(i, "runId"), ""),
      collectionId: F(_(i, "collectionId", "runId"), ""),
      targetId: F(_(i, "targetId", "target_id"), "—"),
      targetKind: F(_(i, "targetKind", "target_kind"), "record"),
      status: F(_(i, "status"), "—"),
      attempts: Ae(_(i, "attempts")),
      records: Ae(_(i, "records")),
      error: _(i, "error") == null ? null : F(_(i, "error")),
      diagnosis: tg(_(i, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function Cy(e) {
  if (e == null) return null;
  const r = Ge(e), t = Ce(r);
  if (Object.keys(t).length === 0) return null;
  const n = je(_(t, "nodes")).slice(0, 64).map((a) => {
    const s = Ce(a);
    return {
      nodeId: F(_(s, "nodeId", "node_id"), "—"),
      status: F(_(s, "status"), "—"),
      records: Ae(_(s, "records")),
      files: Ae(_(s, "files")),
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
const Sy = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], qy = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function ky({
  open: e,
  onClose: r,
  trigger: t,
  resourceIds: n,
  onSave: a,
  ctx: s,
  workflowId: i
}) {
  const [o, l] = C(t), [d, c] = C([]), [f, p] = C(null);
  $e(() => {
    l(t);
  }, [t]), $e(() => {
    e && s.hubQuery("industrial/trigger-status").then((g) => c(by(g))).catch((g) => p(g instanceof Error ? g.message : String(g)));
  }, [s, e]);
  const v = d.find((g) => g.workflowId === i);
  return /* @__PURE__ */ u(
    kr,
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
        if (o.kind === "file" && !Eu(o)) {
          p("监听单个文件需要选择运行资源");
          return;
        }
        p(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ S(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ S(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u($.Text, { children: "触发方式" }),
          /* @__PURE__ */ u(G, { wrap: !0, children: Sy.map((g) => /* @__PURE__ */ u(
            E,
            {
              type: o.kind === g.value ? "primary" : "default",
              onClick: () => l({ ...o, kind: g.value }),
              children: g.label
            },
            g.value
          )) })
        ] }),
        /* @__PURE__ */ u(G, { wrap: !0, children: /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: Eu(o),
            options: n.map((g) => ({ value: g, label: g })),
            onChange: (g) => l({
              ...o,
              config: { ...o.config, resourceId: g ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ S(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u($.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ S(G, { wrap: !0, children: [
            /* @__PURE__ */ u($.Text, { children: "常用" }),
            qy.map((g) => /* @__PURE__ */ u(
              E,
              {
                size: "small",
                onClick: () => l({ ...o, cron: g.cron }),
                children: g.label
              },
              g.cron
            ))
          ] }),
          /* @__PURE__ */ u(
            K,
            {
              "aria-label": "Cron 表达式",
              placeholder: "分 时 日 月 周，例如 0 2 * * *",
              value: o.cron ?? "",
              onChange: (g) => l({ ...o, cron: g.target.value })
            }
          ),
          /* @__PURE__ */ u(
            K,
            {
              "aria-label": "调度时区",
              placeholder: "时区（默认 UTC，例如 Asia/Shanghai）",
              value: Ty(o),
              onChange: (g) => l({
                ...o,
                config: { ...o.config, timezone: g.target.value }
              })
            }
          ),
          /* @__PURE__ */ u(
            K,
            {
              "aria-label": "事件名称",
              placeholder: "事件名称",
              value: o.eventName ?? "",
              onChange: (g) => l({ ...o, eventName: g.target.value })
            }
          ),
          /* @__PURE__ */ S($.Text, { type: "secondary", children: [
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
        f && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: f })
      ] })
    }
  );
}
function Eu(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function Ty(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function Ey({
  open: e,
  onClose: r,
  ctx: t,
  workflowId: n,
  resourceId: a,
  lookbackDays: s
}) {
  const [i, o] = C(null), [l, d] = C(null), [c, f] = C(!1), p = U(async () => {
    f(!0), d(null);
    try {
      await t.hubCommand("industrial/preview-backfill", {
        workflowId: n,
        resourceId: a,
        lookbackDays: s
      }), o(wy(await t.hubQuery("industrial/backfill-preview")));
    } catch (v) {
      d(v instanceof Error ? v.message : String(v));
    } finally {
      f(!1);
    }
  }, [t, s, a, n]);
  return /* @__PURE__ */ u(
    kr,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ u(E, { loading: c, onClick: () => void p(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ u(E, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ S(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ S(G, { children: [
          /* @__PURE__ */ S(E, { type: "primary", loading: c, onClick: () => void p(), children: [
            "扫描最近 ",
            s,
            " 天"
          ] }),
          /* @__PURE__ */ S($.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        l && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: l }),
        i && /* @__PURE__ */ S(Cr, { children: [
          /* @__PURE__ */ S($.Text, { children: [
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
var Rt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Ry(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Tl(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var mn, Ru;
function xy() {
  if (Ru) return mn;
  Ru = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return mn = e, mn;
}
var bn, xu;
function Jr() {
  if (xu) return bn;
  xu = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return bn = e, bn;
}
var wn, Pu;
function Bt() {
  if (Pu) return wn;
  Pu = 1;
  var e = Jr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return wn = r, wn;
}
var _n, Au;
function Py() {
  if (Au) return _n;
  Au = 1;
  var e = Bt(), r = Array.prototype, t = r.splice;
  function n(a) {
    var s = this.__data__, i = e(s, a);
    if (i < 0)
      return !1;
    var o = s.length - 1;
    return i == o ? s.pop() : t.call(s, i, 1), --this.size, !0;
  }
  return _n = n, _n;
}
var In, Ou;
function Ay() {
  if (Ou) return In;
  Ou = 1;
  var e = Bt();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return In = r, In;
}
var Cn, Nu;
function Oy() {
  if (Nu) return Cn;
  Nu = 1;
  var e = Bt();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return Cn = r, Cn;
}
var Sn, $u;
function Ny() {
  if ($u) return Sn;
  $u = 1;
  var e = Bt();
  function r(t, n) {
    var a = this.__data__, s = e(a, t);
    return s < 0 ? (++this.size, a.push([t, n])) : a[s][1] = n, this;
  }
  return Sn = r, Sn;
}
var qn, Du;
function Ut() {
  if (Du) return qn;
  Du = 1;
  var e = xy(), r = Py(), t = Ay(), n = Oy(), a = Ny();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, qn = s, qn;
}
var kn, Fu;
function $y() {
  if (Fu) return kn;
  Fu = 1;
  var e = Ut();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return kn = r, kn;
}
var Tn, Mu;
function Dy() {
  if (Mu) return Tn;
  Mu = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return Tn = e, Tn;
}
var En, Lu;
function Fy() {
  if (Lu) return En;
  Lu = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return En = e, En;
}
var Rn, ju;
function My() {
  if (ju) return Rn;
  ju = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return Rn = e, Rn;
}
var xn, zu;
function ng() {
  if (zu) return xn;
  zu = 1;
  var e = typeof Rt == "object" && Rt && Rt.Object === Object && Rt;
  return xn = e, xn;
}
var Pn, Bu;
function vr() {
  if (Bu) return Pn;
  Bu = 1;
  var e = ng(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return Pn = t, Pn;
}
var An, Uu;
function Xr() {
  if (Uu) return An;
  Uu = 1;
  var e = vr(), r = e.Symbol;
  return An = r, An;
}
var On, Gu;
function Ly() {
  if (Gu) return On;
  Gu = 1;
  var e = Xr(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, a = e ? e.toStringTag : void 0;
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
  return On = s, On;
}
var Nn, Ku;
function jy() {
  if (Ku) return Nn;
  Ku = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return Nn = t, Nn;
}
var $n, Vu;
function Br() {
  if (Vu) return $n;
  Vu = 1;
  var e = Xr(), r = Ly(), t = jy(), n = "[object Null]", a = "[object Undefined]", s = e ? e.toStringTag : void 0;
  function i(o) {
    return o == null ? o === void 0 ? a : n : s && s in Object(o) ? r(o) : t(o);
  }
  return $n = i, $n;
}
var Dn, Hu;
function fr() {
  if (Hu) return Dn;
  Hu = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return Dn = e, Dn;
}
var Fn, Wu;
function yt() {
  if (Wu) return Fn;
  Wu = 1;
  var e = Br(), r = fr(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", s = "[object Proxy]";
  function i(o) {
    if (!r(o))
      return !1;
    var l = e(o);
    return l == n || l == a || l == t || l == s;
  }
  return Fn = i, Fn;
}
var Mn, Qu;
function zy() {
  if (Qu) return Mn;
  Qu = 1;
  var e = vr(), r = e["__core-js_shared__"];
  return Mn = r, Mn;
}
var Ln, Yu;
function By() {
  if (Yu) return Ln;
  Yu = 1;
  var e = zy(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return Ln = t, Ln;
}
var jn, Ju;
function ag() {
  if (Ju) return jn;
  Ju = 1;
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
  return jn = t, jn;
}
var zn, Xu;
function Uy() {
  if (Xu) return zn;
  Xu = 1;
  var e = yt(), r = By(), t = fr(), n = ag(), a = /[\\^$.*+?()[\]{}|]/g, s = /^\[object .+?Constructor\]$/, i = Function.prototype, o = Object.prototype, l = i.toString, d = o.hasOwnProperty, c = RegExp(
    "^" + l.call(d).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function f(p) {
    if (!t(p) || r(p))
      return !1;
    var v = e(p) ? c : s;
    return v.test(n(p));
  }
  return zn = f, zn;
}
var Bn, Zu;
function Gy() {
  if (Zu) return Bn;
  Zu = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return Bn = e, Bn;
}
var Un, ec;
function Ur() {
  if (ec) return Un;
  ec = 1;
  var e = Uy(), r = Gy();
  function t(n, a) {
    var s = r(n, a);
    return e(s) ? s : void 0;
  }
  return Un = t, Un;
}
var Gn, rc;
function El() {
  if (rc) return Gn;
  rc = 1;
  var e = Ur(), r = vr(), t = e(r, "Map");
  return Gn = t, Gn;
}
var Kn, tc;
function Gt() {
  if (tc) return Kn;
  tc = 1;
  var e = Ur(), r = e(Object, "create");
  return Kn = r, Kn;
}
var Vn, nc;
function Ky() {
  if (nc) return Vn;
  nc = 1;
  var e = Gt();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Vn = r, Vn;
}
var Hn, ac;
function Vy() {
  if (ac) return Hn;
  ac = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return Hn = e, Hn;
}
var Wn, ic;
function Hy() {
  if (ic) return Wn;
  ic = 1;
  var e = Gt(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    var i = this.__data__;
    if (e) {
      var o = i[s];
      return o === r ? void 0 : o;
    }
    return n.call(i, s) ? i[s] : void 0;
  }
  return Wn = a, Wn;
}
var Qn, sc;
function Wy() {
  if (sc) return Qn;
  sc = 1;
  var e = Gt(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var s = this.__data__;
    return e ? s[a] !== void 0 : t.call(s, a);
  }
  return Qn = n, Qn;
}
var Yn, oc;
function Qy() {
  if (oc) return Yn;
  oc = 1;
  var e = Gt(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var s = this.__data__;
    return this.size += this.has(n) ? 0 : 1, s[n] = e && a === void 0 ? r : a, this;
  }
  return Yn = t, Yn;
}
var Jn, lc;
function Yy() {
  if (lc) return Jn;
  lc = 1;
  var e = Ky(), r = Vy(), t = Hy(), n = Wy(), a = Qy();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Jn = s, Jn;
}
var Xn, uc;
function Jy() {
  if (uc) return Xn;
  uc = 1;
  var e = Yy(), r = Ut(), t = El();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return Xn = n, Xn;
}
var Zn, cc;
function Xy() {
  if (cc) return Zn;
  cc = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Zn = e, Zn;
}
var ea, dc;
function Kt() {
  if (dc) return ea;
  dc = 1;
  var e = Xy();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return ea = r, ea;
}
var ra, fc;
function Zy() {
  if (fc) return ra;
  fc = 1;
  var e = Kt();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return ra = r, ra;
}
var ta, hc;
function em() {
  if (hc) return ta;
  hc = 1;
  var e = Kt();
  function r(t) {
    return e(this, t).get(t);
  }
  return ta = r, ta;
}
var na, pc;
function rm() {
  if (pc) return na;
  pc = 1;
  var e = Kt();
  function r(t) {
    return e(this, t).has(t);
  }
  return na = r, na;
}
var aa, gc;
function tm() {
  if (gc) return aa;
  gc = 1;
  var e = Kt();
  function r(t, n) {
    var a = e(this, t), s = a.size;
    return a.set(t, n), this.size += a.size == s ? 0 : 1, this;
  }
  return aa = r, aa;
}
var ia, vc;
function Rl() {
  if (vc) return ia;
  vc = 1;
  var e = Jy(), r = Zy(), t = em(), n = rm(), a = tm();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, ia = s, ia;
}
var sa, yc;
function nm() {
  if (yc) return sa;
  yc = 1;
  var e = Ut(), r = El(), t = Rl(), n = 200;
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
  return sa = a, sa;
}
var oa, mc;
function Vt() {
  if (mc) return oa;
  mc = 1;
  var e = Ut(), r = $y(), t = Dy(), n = Fy(), a = My(), s = nm();
  function i(o) {
    var l = this.__data__ = new e(o);
    this.size = l.size;
  }
  return i.prototype.clear = r, i.prototype.delete = t, i.prototype.get = n, i.prototype.has = a, i.prototype.set = s, oa = i, oa;
}
var la, bc;
function xl() {
  if (bc) return la;
  bc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return la = e, la;
}
var ua, wc;
function ig() {
  if (wc) return ua;
  wc = 1;
  var e = Ur(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return ua = r, ua;
}
var ca, _c;
function Ht() {
  if (_c) return ca;
  _c = 1;
  var e = ig();
  function r(t, n, a) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: a,
      writable: !0
    }) : t[n] = a;
  }
  return ca = r, ca;
}
var da, Ic;
function Wt() {
  if (Ic) return da;
  Ic = 1;
  var e = Ht(), r = Jr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o) {
    var l = s[i];
    (!(n.call(s, i) && r(l, o)) || o === void 0 && !(i in s)) && e(s, i, o);
  }
  return da = a, da;
}
var fa, Cc;
function mt() {
  if (Cc) return fa;
  Cc = 1;
  var e = Wt(), r = Ht();
  function t(n, a, s, i) {
    var o = !s;
    s || (s = {});
    for (var l = -1, d = a.length; ++l < d; ) {
      var c = a[l], f = i ? i(s[c], n[c], c, s, n) : void 0;
      f === void 0 && (f = n[c]), o ? r(s, c, f) : e(s, c, f);
    }
    return s;
  }
  return fa = t, fa;
}
var ha, Sc;
function am() {
  if (Sc) return ha;
  Sc = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return ha = e, ha;
}
var pa, qc;
function _r() {
  if (qc) return pa;
  qc = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return pa = e, pa;
}
var ga, kc;
function im() {
  if (kc) return ga;
  kc = 1;
  var e = Br(), r = _r(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ga = n, ga;
}
var va, Tc;
function bt() {
  if (Tc) return va;
  Tc = 1;
  var e = im(), r = _r(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, s = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(i) {
    return r(i) && n.call(i, "callee") && !a.call(i, "callee");
  };
  return va = s, va;
}
var ya, Ec;
function Be() {
  if (Ec) return ya;
  Ec = 1;
  var e = Array.isArray;
  return ya = e, ya;
}
var lt = { exports: {} }, ma, Rc;
function sm() {
  if (Rc) return ma;
  Rc = 1;
  function e() {
    return !1;
  }
  return ma = e, ma;
}
lt.exports;
var xc;
function Zr() {
  return xc || (xc = 1, function(e, r) {
    var t = vr(), n = sm(), a = r && !r.nodeType && r, s = a && !0 && e && !e.nodeType && e, i = s && s.exports === a, o = i ? t.Buffer : void 0, l = o ? o.isBuffer : void 0, d = l || n;
    e.exports = d;
  }(lt, lt.exports)), lt.exports;
}
var ba, Pc;
function Qt() {
  if (Pc) return ba;
  Pc = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var s = typeof n;
    return a = a ?? e, !!a && (s == "number" || s != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return ba = t, ba;
}
var wa, Ac;
function Pl() {
  if (Ac) return wa;
  Ac = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return wa = r, wa;
}
var _a, Oc;
function om() {
  if (Oc) return _a;
  Oc = 1;
  var e = Br(), r = Pl(), t = _r(), n = "[object Arguments]", a = "[object Array]", s = "[object Boolean]", i = "[object Date]", o = "[object Error]", l = "[object Function]", d = "[object Map]", c = "[object Number]", f = "[object Object]", p = "[object RegExp]", v = "[object Set]", y = "[object String]", g = "[object WeakMap]", m = "[object ArrayBuffer]", P = "[object DataView]", T = "[object Float32Array]", M = "[object Float64Array]", B = "[object Int8Array]", I = "[object Int16Array]", b = "[object Int32Array]", q = "[object Uint8Array]", O = "[object Uint8ClampedArray]", Y = "[object Uint16Array]", H = "[object Uint32Array]", z = {};
  z[T] = z[M] = z[B] = z[I] = z[b] = z[q] = z[O] = z[Y] = z[H] = !0, z[n] = z[a] = z[m] = z[s] = z[P] = z[i] = z[o] = z[l] = z[d] = z[c] = z[f] = z[p] = z[v] = z[y] = z[g] = !1;
  function se(ve) {
    return t(ve) && r(ve.length) && !!z[e(ve)];
  }
  return _a = se, _a;
}
var Ia, Nc;
function Yt() {
  if (Nc) return Ia;
  Nc = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return Ia = e, Ia;
}
var ut = { exports: {} };
ut.exports;
var $c;
function Al() {
  return $c || ($c = 1, function(e, r) {
    var t = ng(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s && t.process, o = function() {
      try {
        var l = a && a.require && a.require("util").types;
        return l || i && i.binding && i.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(ut, ut.exports)), ut.exports;
}
var Ca, Dc;
function wt() {
  if (Dc) return Ca;
  Dc = 1;
  var e = om(), r = Yt(), t = Al(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return Ca = a, Ca;
}
var Sa, Fc;
function sg() {
  if (Fc) return Sa;
  Fc = 1;
  var e = am(), r = bt(), t = Be(), n = Zr(), a = Qt(), s = wt(), i = Object.prototype, o = i.hasOwnProperty;
  function l(d, c) {
    var f = t(d), p = !f && r(d), v = !f && !p && n(d), y = !f && !p && !v && s(d), g = f || p || v || y, m = g ? e(d.length, String) : [], P = m.length;
    for (var T in d)
      (c || o.call(d, T)) && !(g && // Safari 9 has enumerable `arguments.length` in strict mode.
      (T == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      v && (T == "offset" || T == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      y && (T == "buffer" || T == "byteLength" || T == "byteOffset") || // Skip index properties.
      a(T, P))) && m.push(T);
    return m;
  }
  return Sa = l, Sa;
}
var qa, Mc;
function Jt() {
  if (Mc) return qa;
  Mc = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return qa = r, qa;
}
var ka, Lc;
function og() {
  if (Lc) return ka;
  Lc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return ka = e, ka;
}
var Ta, jc;
function lm() {
  if (jc) return Ta;
  jc = 1;
  var e = og(), r = e(Object.keys, Object);
  return Ta = r, Ta;
}
var Ea, zc;
function Ol() {
  if (zc) return Ea;
  zc = 1;
  var e = Jt(), r = lm(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    if (!e(s))
      return r(s);
    var i = [];
    for (var o in Object(s))
      n.call(s, o) && o != "constructor" && i.push(o);
    return i;
  }
  return Ea = a, Ea;
}
var Ra, Bc;
function Er() {
  if (Bc) return Ra;
  Bc = 1;
  var e = yt(), r = Pl();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return Ra = t, Ra;
}
var xa, Uc;
function Mr() {
  if (Uc) return xa;
  Uc = 1;
  var e = sg(), r = Ol(), t = Er();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return xa = n, xa;
}
var Pa, Gc;
function um() {
  if (Gc) return Pa;
  Gc = 1;
  var e = mt(), r = Mr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return Pa = t, Pa;
}
var Aa, Kc;
function cm() {
  if (Kc) return Aa;
  Kc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return Aa = e, Aa;
}
var Oa, Vc;
function dm() {
  if (Vc) return Oa;
  Vc = 1;
  var e = fr(), r = Jt(), t = cm(), n = Object.prototype, a = n.hasOwnProperty;
  function s(i) {
    if (!e(i))
      return t(i);
    var o = r(i), l = [];
    for (var d in i)
      d == "constructor" && (o || !a.call(i, d)) || l.push(d);
    return l;
  }
  return Oa = s, Oa;
}
var Na, Hc;
function Gr() {
  if (Hc) return Na;
  Hc = 1;
  var e = sg(), r = dm(), t = Er();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return Na = n, Na;
}
var $a, Wc;
function fm() {
  if (Wc) return $a;
  Wc = 1;
  var e = mt(), r = Gr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return $a = t, $a;
}
var ct = { exports: {} };
ct.exports;
var Qc;
function lg() {
  return Qc || (Qc = 1, function(e, r) {
    var t = vr(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s ? t.Buffer : void 0, o = i ? i.allocUnsafe : void 0;
    function l(d, c) {
      if (c)
        return d.slice();
      var f = d.length, p = o ? o(f) : new d.constructor(f);
      return d.copy(p), p;
    }
    e.exports = l;
  }(ct, ct.exports)), ct.exports;
}
var Da, Yc;
function ug() {
  if (Yc) return Da;
  Yc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return Da = e, Da;
}
var Fa, Jc;
function cg() {
  if (Jc) return Fa;
  Jc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = 0, i = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (i[s++] = o);
    }
    return i;
  }
  return Fa = e, Fa;
}
var Ma, Xc;
function dg() {
  if (Xc) return Ma;
  Xc = 1;
  function e() {
    return [];
  }
  return Ma = e, Ma;
}
var La, Zc;
function Nl() {
  if (Zc) return La;
  Zc = 1;
  var e = cg(), r = dg(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, s = a ? function(i) {
    return i == null ? [] : (i = Object(i), e(a(i), function(o) {
      return n.call(i, o);
    }));
  } : r;
  return La = s, La;
}
var ja, ed;
function hm() {
  if (ed) return ja;
  ed = 1;
  var e = mt(), r = Nl();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return ja = t, ja;
}
var za, rd;
function $l() {
  if (rd) return za;
  rd = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, s = r.length; ++n < a; )
      r[s + n] = t[n];
    return r;
  }
  return za = e, za;
}
var Ba, td;
function Xt() {
  if (td) return Ba;
  td = 1;
  var e = og(), r = e(Object.getPrototypeOf, Object);
  return Ba = r, Ba;
}
var Ua, nd;
function fg() {
  if (nd) return Ua;
  nd = 1;
  var e = $l(), r = Xt(), t = Nl(), n = dg(), a = Object.getOwnPropertySymbols, s = a ? function(i) {
    for (var o = []; i; )
      e(o, t(i)), i = r(i);
    return o;
  } : n;
  return Ua = s, Ua;
}
var Ga, ad;
function pm() {
  if (ad) return Ga;
  ad = 1;
  var e = mt(), r = fg();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Ga = t, Ga;
}
var Ka, id;
function hg() {
  if (id) return Ka;
  id = 1;
  var e = $l(), r = Be();
  function t(n, a, s) {
    var i = a(n);
    return r(n) ? i : e(i, s(n));
  }
  return Ka = t, Ka;
}
var Va, sd;
function pg() {
  if (sd) return Va;
  sd = 1;
  var e = hg(), r = Nl(), t = Mr();
  function n(a) {
    return e(a, t, r);
  }
  return Va = n, Va;
}
var Ha, od;
function gm() {
  if (od) return Ha;
  od = 1;
  var e = hg(), r = fg(), t = Gr();
  function n(a) {
    return e(a, t, r);
  }
  return Ha = n, Ha;
}
var Wa, ld;
function vm() {
  if (ld) return Wa;
  ld = 1;
  var e = Ur(), r = vr(), t = e(r, "DataView");
  return Wa = t, Wa;
}
var Qa, ud;
function ym() {
  if (ud) return Qa;
  ud = 1;
  var e = Ur(), r = vr(), t = e(r, "Promise");
  return Qa = t, Qa;
}
var Ya, cd;
function gg() {
  if (cd) return Ya;
  cd = 1;
  var e = Ur(), r = vr(), t = e(r, "Set");
  return Ya = t, Ya;
}
var Ja, dd;
function mm() {
  if (dd) return Ja;
  dd = 1;
  var e = Ur(), r = vr(), t = e(r, "WeakMap");
  return Ja = t, Ja;
}
var Xa, fd;
function et() {
  if (fd) return Xa;
  fd = 1;
  var e = vm(), r = El(), t = ym(), n = gg(), a = mm(), s = Br(), i = ag(), o = "[object Map]", l = "[object Object]", d = "[object Promise]", c = "[object Set]", f = "[object WeakMap]", p = "[object DataView]", v = i(e), y = i(r), g = i(t), m = i(n), P = i(a), T = s;
  return (e && T(new e(new ArrayBuffer(1))) != p || r && T(new r()) != o || t && T(t.resolve()) != d || n && T(new n()) != c || a && T(new a()) != f) && (T = function(M) {
    var B = s(M), I = B == l ? M.constructor : void 0, b = I ? i(I) : "";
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
        case P:
          return f;
      }
    return B;
  }), Xa = T, Xa;
}
var Za, hd;
function bm() {
  if (hd) return Za;
  hd = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, s = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (s.index = n.index, s.input = n.input), s;
  }
  return Za = t, Za;
}
var ei, pd;
function vg() {
  if (pd) return ei;
  pd = 1;
  var e = vr(), r = e.Uint8Array;
  return ei = r, ei;
}
var ri, gd;
function Dl() {
  if (gd) return ri;
  gd = 1;
  var e = vg();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return ri = r, ri;
}
var ti, vd;
function wm() {
  if (vd) return ti;
  vd = 1;
  var e = Dl();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return ti = r, ti;
}
var ni, yd;
function _m() {
  if (yd) return ni;
  yd = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return ni = r, ni;
}
var ai, md;
function Im() {
  if (md) return ai;
  md = 1;
  var e = Xr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return ai = n, ai;
}
var ii, bd;
function yg() {
  if (bd) return ii;
  bd = 1;
  var e = Dl();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return ii = r, ii;
}
var si, wd;
function Cm() {
  if (wd) return si;
  wd = 1;
  var e = Dl(), r = wm(), t = _m(), n = Im(), a = yg(), s = "[object Boolean]", i = "[object Date]", o = "[object Map]", l = "[object Number]", d = "[object RegExp]", c = "[object Set]", f = "[object String]", p = "[object Symbol]", v = "[object ArrayBuffer]", y = "[object DataView]", g = "[object Float32Array]", m = "[object Float64Array]", P = "[object Int8Array]", T = "[object Int16Array]", M = "[object Int32Array]", B = "[object Uint8Array]", I = "[object Uint8ClampedArray]", b = "[object Uint16Array]", q = "[object Uint32Array]";
  function O(Y, H, z) {
    var se = Y.constructor;
    switch (H) {
      case v:
        return e(Y);
      case s:
      case i:
        return new se(+Y);
      case y:
        return r(Y, z);
      case g:
      case m:
      case P:
      case T:
      case M:
      case B:
      case I:
      case b:
      case q:
        return a(Y, z);
      case o:
        return new se();
      case l:
      case f:
        return new se(Y);
      case d:
        return t(Y);
      case c:
        return new se();
      case p:
        return n(Y);
    }
  }
  return si = O, si;
}
var oi, _d;
function mg() {
  if (_d) return oi;
  _d = 1;
  var e = fr(), r = Object.create, t = /* @__PURE__ */ function() {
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
  return oi = t, oi;
}
var li, Id;
function bg() {
  if (Id) return li;
  Id = 1;
  var e = mg(), r = Xt(), t = Jt();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return li = n, li;
}
var ui, Cd;
function Sm() {
  if (Cd) return ui;
  Cd = 1;
  var e = et(), r = _r(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ui = n, ui;
}
var ci, Sd;
function qm() {
  if (Sd) return ci;
  Sd = 1;
  var e = Sm(), r = Yt(), t = Al(), n = t && t.isMap, a = n ? r(n) : e;
  return ci = a, ci;
}
var di, qd;
function km() {
  if (qd) return di;
  qd = 1;
  var e = et(), r = _r(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return di = n, di;
}
var fi, kd;
function Tm() {
  if (kd) return fi;
  kd = 1;
  var e = km(), r = Yt(), t = Al(), n = t && t.isSet, a = n ? r(n) : e;
  return fi = a, fi;
}
var hi, Td;
function wg() {
  if (Td) return hi;
  Td = 1;
  var e = Vt(), r = xl(), t = Wt(), n = um(), a = fm(), s = lg(), i = ug(), o = hm(), l = pm(), d = pg(), c = gm(), f = et(), p = bm(), v = Cm(), y = bg(), g = Be(), m = Zr(), P = qm(), T = fr(), M = Tm(), B = Mr(), I = Gr(), b = 1, q = 2, O = 4, Y = "[object Arguments]", H = "[object Array]", z = "[object Boolean]", se = "[object Date]", ve = "[object Error]", ne = "[object Function]", N = "[object GeneratorFunction]", Z = "[object Map]", he = "[object Number]", ye = "[object Object]", D = "[object RegExp]", R = "[object Set]", k = "[object String]", Q = "[object Symbol]", Te = "[object WeakMap]", oe = "[object ArrayBuffer]", Ke = "[object DataView]", Se = "[object Float32Array]", Le = "[object Float64Array]", Xe = "[object Int8Array]", Oe = "[object Int16Array]", nr = "[object Int32Array]", L = "[object Uint8Array]", re = "[object Uint8ClampedArray]", ae = "[object Uint16Array]", qe = "[object Uint32Array]", V = {};
  V[Y] = V[H] = V[oe] = V[Ke] = V[z] = V[se] = V[Se] = V[Le] = V[Xe] = V[Oe] = V[nr] = V[Z] = V[he] = V[ye] = V[D] = V[R] = V[k] = V[Q] = V[L] = V[re] = V[ae] = V[qe] = !0, V[ve] = V[ne] = V[Te] = !1;
  function Ee(le, ar, Ze, pr, er, me) {
    var Fe, ke = ar & b, ir = ar & q, ur = ar & O;
    if (Ze && (Fe = er ? Ze(le, pr, er, me) : Ze(le)), Fe !== void 0)
      return Fe;
    if (!T(le))
      return le;
    var mr = g(le);
    if (mr) {
      if (Fe = p(le), !ke)
        return i(le, Fe);
    } else {
      var cr = f(le), Hr = cr == ne || cr == N;
      if (m(le))
        return s(le, ke);
      if (cr == ye || cr == Y || Hr && !er) {
        if (Fe = ir || Hr ? {} : y(le), !ke)
          return ir ? l(le, a(Fe, le)) : o(le, n(Fe, le));
      } else {
        if (!V[cr])
          return er ? le : {};
        Fe = v(le, cr, ke);
      }
    }
    me || (me = new e());
    var We = me.get(le);
    if (We)
      return We;
    me.set(le, Fe), M(le) ? le.forEach(function(Qe) {
      Fe.add(Ee(Qe, ar, Ze, Qe, le, me));
    }) : P(le) && le.forEach(function(Qe, ee) {
      Fe.set(ee, Ee(Qe, ar, Ze, ee, le, me));
    });
    var _e = ur ? ir ? c : d : ir ? I : B, sr = mr ? void 0 : _e(le);
    return r(sr || le, function(Qe, ee) {
      sr && (ee = Qe, Qe = le[ee]), t(Fe, ee, Ee(Qe, ar, Ze, ee, le, me));
    }), Fe;
  }
  return hi = Ee, hi;
}
var pi, Ed;
function Em() {
  if (Ed) return pi;
  Ed = 1;
  var e = wg(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return pi = t, pi;
}
var gi, Rd;
function Fl() {
  if (Rd) return gi;
  Rd = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return gi = e, gi;
}
var vi, xd;
function Rm() {
  if (xd) return vi;
  xd = 1;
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
  return vi = e, vi;
}
var yi, Pd;
function Ml() {
  if (Pd) return yi;
  Pd = 1;
  var e = Rm(), r = e();
  return yi = r, yi;
}
var mi, Ad;
function Ll() {
  if (Ad) return mi;
  Ad = 1;
  var e = Ml(), r = Mr();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return mi = t, mi;
}
var bi, Od;
function xm() {
  if (Od) return bi;
  Od = 1;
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
  return bi = r, bi;
}
var wi, Nd;
function Zt() {
  if (Nd) return wi;
  Nd = 1;
  var e = Ll(), r = xm(), t = r(e);
  return wi = t, wi;
}
var _i, $d;
function Kr() {
  if ($d) return _i;
  $d = 1;
  function e(r) {
    return r;
  }
  return _i = e, _i;
}
var Ii, Dd;
function _g() {
  if (Dd) return Ii;
  Dd = 1;
  var e = Kr();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return Ii = r, Ii;
}
var Ci, Fd;
function Ig() {
  if (Fd) return Ci;
  Fd = 1;
  var e = xl(), r = Zt(), t = _g(), n = Be();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i));
  }
  return Ci = a, Ci;
}
var Si, Md;
function Cg() {
  return Md || (Md = 1, Si = Ig()), Si;
}
var qi, Ld;
function Pm() {
  if (Ld) return qi;
  Ld = 1;
  var e = Zt();
  function r(t, n) {
    var a = [];
    return e(t, function(s, i, o) {
      n(s, i, o) && a.push(s);
    }), a;
  }
  return qi = r, qi;
}
var ki, jd;
function Am() {
  if (jd) return ki;
  jd = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return ki = r, ki;
}
var Ti, zd;
function Om() {
  if (zd) return Ti;
  zd = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return Ti = e, Ti;
}
var Ei, Bd;
function Sg() {
  if (Bd) return Ei;
  Bd = 1;
  var e = Rl(), r = Am(), t = Om();
  function n(a) {
    var s = -1, i = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++s < i; )
      this.add(a[s]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, Ei = n, Ei;
}
var Ri, Ud;
function Nm() {
  if (Ud) return Ri;
  Ud = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return Ri = e, Ri;
}
var xi, Gd;
function qg() {
  if (Gd) return xi;
  Gd = 1;
  function e(r, t) {
    return r.has(t);
  }
  return xi = e, xi;
}
var Pi, Kd;
function kg() {
  if (Kd) return Pi;
  Kd = 1;
  var e = Sg(), r = Nm(), t = qg(), n = 1, a = 2;
  function s(i, o, l, d, c, f) {
    var p = l & n, v = i.length, y = o.length;
    if (v != y && !(p && y > v))
      return !1;
    var g = f.get(i), m = f.get(o);
    if (g && m)
      return g == o && m == i;
    var P = -1, T = !0, M = l & a ? new e() : void 0;
    for (f.set(i, o), f.set(o, i); ++P < v; ) {
      var B = i[P], I = o[P];
      if (d)
        var b = p ? d(I, B, P, o, i, f) : d(B, I, P, i, o, f);
      if (b !== void 0) {
        if (b)
          continue;
        T = !1;
        break;
      }
      if (M) {
        if (!r(o, function(q, O) {
          if (!t(M, O) && (B === q || c(B, q, l, d, f)))
            return M.push(O);
        })) {
          T = !1;
          break;
        }
      } else if (!(B === I || c(B, I, l, d, f))) {
        T = !1;
        break;
      }
    }
    return f.delete(i), f.delete(o), T;
  }
  return Pi = s, Pi;
}
var Ai, Vd;
function $m() {
  if (Vd) return Ai;
  Vd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, s) {
      n[++t] = [s, a];
    }), n;
  }
  return Ai = e, Ai;
}
var Oi, Hd;
function jl() {
  if (Hd) return Oi;
  Hd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return Oi = e, Oi;
}
var Ni, Wd;
function Dm() {
  if (Wd) return Ni;
  Wd = 1;
  var e = Xr(), r = vg(), t = Jr(), n = kg(), a = $m(), s = jl(), i = 1, o = 2, l = "[object Boolean]", d = "[object Date]", c = "[object Error]", f = "[object Map]", p = "[object Number]", v = "[object RegExp]", y = "[object Set]", g = "[object String]", m = "[object Symbol]", P = "[object ArrayBuffer]", T = "[object DataView]", M = e ? e.prototype : void 0, B = M ? M.valueOf : void 0;
  function I(b, q, O, Y, H, z, se) {
    switch (O) {
      case T:
        if (b.byteLength != q.byteLength || b.byteOffset != q.byteOffset)
          return !1;
        b = b.buffer, q = q.buffer;
      case P:
        return !(b.byteLength != q.byteLength || !z(new r(b), new r(q)));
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
        var ve = a;
      case y:
        var ne = Y & i;
        if (ve || (ve = s), b.size != q.size && !ne)
          return !1;
        var N = se.get(b);
        if (N)
          return N == q;
        Y |= o, se.set(b, q);
        var Z = n(ve(b), ve(q), Y, H, z, se);
        return se.delete(b), Z;
      case m:
        if (B)
          return B.call(b) == B.call(q);
    }
    return !1;
  }
  return Ni = I, Ni;
}
var $i, Qd;
function Fm() {
  if (Qd) return $i;
  Qd = 1;
  var e = pg(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o, l, d, c) {
    var f = o & r, p = e(s), v = p.length, y = e(i), g = y.length;
    if (v != g && !f)
      return !1;
    for (var m = v; m--; ) {
      var P = p[m];
      if (!(f ? P in i : n.call(i, P)))
        return !1;
    }
    var T = c.get(s), M = c.get(i);
    if (T && M)
      return T == i && M == s;
    var B = !0;
    c.set(s, i), c.set(i, s);
    for (var I = f; ++m < v; ) {
      P = p[m];
      var b = s[P], q = i[P];
      if (l)
        var O = f ? l(q, b, P, i, s, c) : l(b, q, P, s, i, c);
      if (!(O === void 0 ? b === q || d(b, q, o, l, c) : O)) {
        B = !1;
        break;
      }
      I || (I = P == "constructor");
    }
    if (B && !I) {
      var Y = s.constructor, H = i.constructor;
      Y != H && "constructor" in s && "constructor" in i && !(typeof Y == "function" && Y instanceof Y && typeof H == "function" && H instanceof H) && (B = !1);
    }
    return c.delete(s), c.delete(i), B;
  }
  return $i = a, $i;
}
var Di, Yd;
function Mm() {
  if (Yd) return Di;
  Yd = 1;
  var e = Vt(), r = kg(), t = Dm(), n = Fm(), a = et(), s = Be(), i = Zr(), o = wt(), l = 1, d = "[object Arguments]", c = "[object Array]", f = "[object Object]", p = Object.prototype, v = p.hasOwnProperty;
  function y(g, m, P, T, M, B) {
    var I = s(g), b = s(m), q = I ? c : a(g), O = b ? c : a(m);
    q = q == d ? f : q, O = O == d ? f : O;
    var Y = q == f, H = O == f, z = q == O;
    if (z && i(g)) {
      if (!i(m))
        return !1;
      I = !0, Y = !1;
    }
    if (z && !Y)
      return B || (B = new e()), I || o(g) ? r(g, m, P, T, M, B) : t(g, m, q, P, T, M, B);
    if (!(P & l)) {
      var se = Y && v.call(g, "__wrapped__"), ve = H && v.call(m, "__wrapped__");
      if (se || ve) {
        var ne = se ? g.value() : g, N = ve ? m.value() : m;
        return B || (B = new e()), M(ne, N, P, T, B);
      }
    }
    return z ? (B || (B = new e()), n(g, m, P, T, M, B)) : !1;
  }
  return Di = y, Di;
}
var Fi, Jd;
function Tg() {
  if (Jd) return Fi;
  Jd = 1;
  var e = Mm(), r = _r();
  function t(n, a, s, i, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, s, i, t, o);
  }
  return Fi = t, Fi;
}
var Mi, Xd;
function Lm() {
  if (Xd) return Mi;
  Xd = 1;
  var e = Vt(), r = Tg(), t = 1, n = 2;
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
          var P = l(y, g, v, s, i, m);
        if (!(P === void 0 ? r(g, y, t | n, l, m) : P))
          return !1;
      }
    }
    return !0;
  }
  return Mi = a, Mi;
}
var Li, Zd;
function Eg() {
  if (Zd) return Li;
  Zd = 1;
  var e = fr();
  function r(t) {
    return t === t && !e(t);
  }
  return Li = r, Li;
}
var ji, ef;
function jm() {
  if (ef) return ji;
  ef = 1;
  var e = Eg(), r = Mr();
  function t(n) {
    for (var a = r(n), s = a.length; s--; ) {
      var i = a[s], o = n[i];
      a[s] = [i, o, e(o)];
    }
    return a;
  }
  return ji = t, ji;
}
var zi, rf;
function Rg() {
  if (rf) return zi;
  rf = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return zi = e, zi;
}
var Bi, tf;
function zm() {
  if (tf) return Bi;
  tf = 1;
  var e = Lm(), r = jm(), t = Rg();
  function n(a) {
    var s = r(a);
    return s.length == 1 && s[0][2] ? t(s[0][0], s[0][1]) : function(i) {
      return i === a || e(i, a, s);
    };
  }
  return Bi = n, Bi;
}
var Ui, nf;
function rt() {
  if (nf) return Ui;
  nf = 1;
  var e = Br(), r = _r(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return Ui = n, Ui;
}
var Gi, af;
function zl() {
  if (af) return Gi;
  af = 1;
  var e = Be(), r = rt(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(s, i) {
    if (e(s))
      return !1;
    var o = typeof s;
    return o == "number" || o == "symbol" || o == "boolean" || s == null || r(s) ? !0 : n.test(s) || !t.test(s) || i != null && s in Object(i);
  }
  return Gi = a, Gi;
}
var Ki, sf;
function Bm() {
  if (sf) return Ki;
  sf = 1;
  var e = Rl(), r = "Expected a function";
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
  return t.Cache = e, Ki = t, Ki;
}
var Vi, of;
function Um() {
  if (of) return Vi;
  of = 1;
  var e = Bm(), r = 500;
  function t(n) {
    var a = e(n, function(i) {
      return s.size === r && s.clear(), i;
    }), s = a.cache;
    return a;
  }
  return Vi = t, Vi;
}
var Hi, lf;
function Gm() {
  if (lf) return Hi;
  lf = 1;
  var e = Um(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var s = [];
    return a.charCodeAt(0) === 46 && s.push(""), a.replace(r, function(i, o, l, d) {
      s.push(l ? d.replace(t, "$1") : o || i);
    }), s;
  });
  return Hi = n, Hi;
}
var Wi, uf;
function en() {
  if (uf) return Wi;
  uf = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = Array(a); ++n < a; )
      s[n] = t(r[n], n, r);
    return s;
  }
  return Wi = e, Wi;
}
var Qi, cf;
function Km() {
  if (cf) return Qi;
  cf = 1;
  var e = Xr(), r = en(), t = Be(), n = rt(), a = e ? e.prototype : void 0, s = a ? a.toString : void 0;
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
  return Qi = i, Qi;
}
var Yi, df;
function xg() {
  if (df) return Yi;
  df = 1;
  var e = Km();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return Yi = r, Yi;
}
var Ji, ff;
function rn() {
  if (ff) return Ji;
  ff = 1;
  var e = Be(), r = zl(), t = Gm(), n = xg();
  function a(s, i) {
    return e(s) ? s : r(s, i) ? [s] : t(n(s));
  }
  return Ji = a, Ji;
}
var Xi, hf;
function _t() {
  if (hf) return Xi;
  hf = 1;
  var e = rt();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return Xi = r, Xi;
}
var Zi, pf;
function tn() {
  if (pf) return Zi;
  pf = 1;
  var e = rn(), r = _t();
  function t(n, a) {
    a = e(a, n);
    for (var s = 0, i = a.length; n != null && s < i; )
      n = n[r(a[s++])];
    return s && s == i ? n : void 0;
  }
  return Zi = t, Zi;
}
var es, gf;
function Vm() {
  if (gf) return es;
  gf = 1;
  var e = tn();
  function r(t, n, a) {
    var s = t == null ? void 0 : e(t, n);
    return s === void 0 ? a : s;
  }
  return es = r, es;
}
var rs, vf;
function Hm() {
  if (vf) return rs;
  vf = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return rs = e, rs;
}
var ts, yf;
function Pg() {
  if (yf) return ts;
  yf = 1;
  var e = rn(), r = bt(), t = Be(), n = Qt(), a = Pl(), s = _t();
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
  return ts = i, ts;
}
var ns, mf;
function Ag() {
  if (mf) return ns;
  mf = 1;
  var e = Hm(), r = Pg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return ns = t, ns;
}
var as, bf;
function Wm() {
  if (bf) return as;
  bf = 1;
  var e = Tg(), r = Vm(), t = Ag(), n = zl(), a = Eg(), s = Rg(), i = _t(), o = 1, l = 2;
  function d(c, f) {
    return n(c) && a(f) ? s(i(c), f) : function(p) {
      var v = r(p, c);
      return v === void 0 && v === f ? t(p, c) : e(f, v, o | l);
    };
  }
  return as = d, as;
}
var is, wf;
function Og() {
  if (wf) return is;
  wf = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return is = e, is;
}
var ss, _f;
function Qm() {
  if (_f) return ss;
  _f = 1;
  var e = tn();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return ss = r, ss;
}
var os, If;
function Ym() {
  if (If) return os;
  If = 1;
  var e = Og(), r = Qm(), t = zl(), n = _t();
  function a(s) {
    return t(s) ? e(n(s)) : r(s);
  }
  return os = a, os;
}
var ls, Cf;
function Rr() {
  if (Cf) return ls;
  Cf = 1;
  var e = zm(), r = Wm(), t = Kr(), n = Be(), a = Ym();
  function s(i) {
    return typeof i == "function" ? i : i == null ? t : typeof i == "object" ? n(i) ? r(i[0], i[1]) : e(i) : a(i);
  }
  return ls = s, ls;
}
var us, Sf;
function Ng() {
  if (Sf) return us;
  Sf = 1;
  var e = cg(), r = Pm(), t = Rr(), n = Be();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i, 3));
  }
  return us = a, us;
}
var cs, qf;
function Jm() {
  if (qf) return cs;
  qf = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return cs = t, cs;
}
var ds, kf;
function $g() {
  if (kf) return ds;
  kf = 1;
  var e = Jm(), r = Pg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return ds = t, ds;
}
var fs, Tf;
function Xm() {
  if (Tf) return fs;
  Tf = 1;
  var e = Ol(), r = et(), t = bt(), n = Be(), a = Er(), s = Zr(), i = Jt(), o = wt(), l = "[object Map]", d = "[object Set]", c = Object.prototype, f = c.hasOwnProperty;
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
  return fs = p, fs;
}
var hs, Ef;
function Dg() {
  if (Ef) return hs;
  Ef = 1;
  function e(r) {
    return r === void 0;
  }
  return hs = e, hs;
}
var ps, Rf;
function Fg() {
  if (Rf) return ps;
  Rf = 1;
  var e = Zt(), r = Er();
  function t(n, a) {
    var s = -1, i = r(n) ? Array(n.length) : [];
    return e(n, function(o, l, d) {
      i[++s] = a(o, l, d);
    }), i;
  }
  return ps = t, ps;
}
var gs, xf;
function Mg() {
  if (xf) return gs;
  xf = 1;
  var e = en(), r = Rr(), t = Fg(), n = Be();
  function a(s, i) {
    var o = n(s) ? e : t;
    return o(s, r(i, 3));
  }
  return gs = a, gs;
}
var vs, Pf;
function Zm() {
  if (Pf) return vs;
  Pf = 1;
  function e(r, t, n, a) {
    var s = -1, i = r == null ? 0 : r.length;
    for (a && i && (n = r[++s]); ++s < i; )
      n = t(n, r[s], s, r);
    return n;
  }
  return vs = e, vs;
}
var ys, Af;
function eb() {
  if (Af) return ys;
  Af = 1;
  function e(r, t, n, a, s) {
    return s(r, function(i, o, l) {
      n = a ? (a = !1, i) : t(n, i, o, l);
    }), n;
  }
  return ys = e, ys;
}
var ms, Of;
function Lg() {
  if (Of) return ms;
  Of = 1;
  var e = Zm(), r = Zt(), t = Rr(), n = eb(), a = Be();
  function s(i, o, l) {
    var d = a(i) ? e : n, c = arguments.length < 3;
    return d(i, t(o, 4), l, c, r);
  }
  return ms = s, ms;
}
var bs, Nf;
function rb() {
  if (Nf) return bs;
  Nf = 1;
  var e = Br(), r = Be(), t = _r(), n = "[object String]";
  function a(s) {
    return typeof s == "string" || !r(s) && t(s) && e(s) == n;
  }
  return bs = a, bs;
}
var ws, $f;
function tb() {
  if ($f) return ws;
  $f = 1;
  var e = Og(), r = e("length");
  return ws = r, ws;
}
var _s, Df;
function nb() {
  if (Df) return _s;
  Df = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "\\u200d", o = RegExp("[" + i + e + a + s + "]");
  function l(d) {
    return o.test(d);
  }
  return _s = l, _s;
}
var Is, Ff;
function ab() {
  if (Ff) return Is;
  Ff = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "[" + e + "]", o = "[" + a + "]", l = "\\ud83c[\\udffb-\\udfff]", d = "(?:" + o + "|" + l + ")", c = "[^" + e + "]", f = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", v = "\\u200d", y = d + "?", g = "[" + s + "]?", m = "(?:" + v + "(?:" + [c, f, p].join("|") + ")" + g + y + ")*", P = g + y + m, T = "(?:" + [c + o + "?", o, f, p, i].join("|") + ")", M = RegExp(l + "(?=" + l + ")|" + T + P, "g");
  function B(I) {
    for (var b = M.lastIndex = 0; M.test(I); )
      ++b;
    return b;
  }
  return Is = B, Is;
}
var Cs, Mf;
function ib() {
  if (Mf) return Cs;
  Mf = 1;
  var e = tb(), r = nb(), t = ab();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return Cs = n, Cs;
}
var Ss, Lf;
function sb() {
  if (Lf) return Ss;
  Lf = 1;
  var e = Ol(), r = et(), t = Er(), n = rb(), a = ib(), s = "[object Map]", i = "[object Set]";
  function o(l) {
    if (l == null)
      return 0;
    if (t(l))
      return n(l) ? a(l) : l.length;
    var d = r(l);
    return d == s || d == i ? l.size : e(l).length;
  }
  return Ss = o, Ss;
}
var qs, jf;
function ob() {
  if (jf) return qs;
  jf = 1;
  var e = xl(), r = mg(), t = Ll(), n = Rr(), a = Xt(), s = Be(), i = Zr(), o = yt(), l = fr(), d = wt();
  function c(f, p, v) {
    var y = s(f), g = y || i(f) || d(f);
    if (p = n(p, 4), v == null) {
      var m = f && f.constructor;
      g ? v = y ? new m() : [] : l(f) ? v = o(m) ? r(a(f)) : {} : v = {};
    }
    return (g ? e : t)(f, function(P, T, M) {
      return p(v, P, T, M);
    }), v;
  }
  return qs = c, qs;
}
var ks, zf;
function lb() {
  if (zf) return ks;
  zf = 1;
  var e = Xr(), r = bt(), t = Be(), n = e ? e.isConcatSpreadable : void 0;
  function a(s) {
    return t(s) || r(s) || !!(n && s && s[n]);
  }
  return ks = a, ks;
}
var Ts, Bf;
function Bl() {
  if (Bf) return Ts;
  Bf = 1;
  var e = $l(), r = lb();
  function t(n, a, s, i, o) {
    var l = -1, d = n.length;
    for (s || (s = r), o || (o = []); ++l < d; ) {
      var c = n[l];
      a > 0 && s(c) ? a > 1 ? t(c, a - 1, s, i, o) : e(o, c) : i || (o[o.length] = c);
    }
    return o;
  }
  return Ts = t, Ts;
}
var Es, Uf;
function ub() {
  if (Uf) return Es;
  Uf = 1;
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
  return Es = e, Es;
}
var Rs, Gf;
function jg() {
  if (Gf) return Rs;
  Gf = 1;
  var e = ub(), r = Math.max;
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
  return Rs = t, Rs;
}
var xs, Kf;
function cb() {
  if (Kf) return xs;
  Kf = 1;
  var e = Fl(), r = ig(), t = Kr(), n = r ? function(a, s) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(s),
      writable: !0
    });
  } : t;
  return xs = n, xs;
}
var Ps, Vf;
function db() {
  if (Vf) return Ps;
  Vf = 1;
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
  return Ps = n, Ps;
}
var As, Hf;
function zg() {
  if (Hf) return As;
  Hf = 1;
  var e = cb(), r = db(), t = r(e);
  return As = t, As;
}
var Os, Wf;
function nn() {
  if (Wf) return Os;
  Wf = 1;
  var e = Kr(), r = jg(), t = zg();
  function n(a, s) {
    return t(r(a, s, e), a + "");
  }
  return Os = n, Os;
}
var Ns, Qf;
function Bg() {
  if (Qf) return Ns;
  Qf = 1;
  function e(r, t, n, a) {
    for (var s = r.length, i = n + (a ? 1 : -1); a ? i-- : ++i < s; )
      if (t(r[i], i, r))
        return i;
    return -1;
  }
  return Ns = e, Ns;
}
var $s, Yf;
function fb() {
  if (Yf) return $s;
  Yf = 1;
  function e(r) {
    return r !== r;
  }
  return $s = e, $s;
}
var Ds, Jf;
function hb() {
  if (Jf) return Ds;
  Jf = 1;
  function e(r, t, n) {
    for (var a = n - 1, s = r.length; ++a < s; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return Ds = e, Ds;
}
var Fs, Xf;
function pb() {
  if (Xf) return Fs;
  Xf = 1;
  var e = Bg(), r = fb(), t = hb();
  function n(a, s, i) {
    return s === s ? t(a, s, i) : e(a, r, i);
  }
  return Fs = n, Fs;
}
var Ms, Zf;
function gb() {
  if (Zf) return Ms;
  Zf = 1;
  var e = pb();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return Ms = r, Ms;
}
var Ls, eh;
function vb() {
  if (eh) return Ls;
  eh = 1;
  function e(r, t, n) {
    for (var a = -1, s = r == null ? 0 : r.length; ++a < s; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return Ls = e, Ls;
}
var js, rh;
function yb() {
  if (rh) return js;
  rh = 1;
  function e() {
  }
  return js = e, js;
}
var zs, th;
function mb() {
  if (th) return zs;
  th = 1;
  var e = gg(), r = yb(), t = jl(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(s) {
    return new e(s);
  } : r;
  return zs = a, zs;
}
var Bs, nh;
function bb() {
  if (nh) return Bs;
  nh = 1;
  var e = Sg(), r = gb(), t = vb(), n = qg(), a = mb(), s = jl(), i = 200;
  function o(l, d, c) {
    var f = -1, p = r, v = l.length, y = !0, g = [], m = g;
    if (c)
      y = !1, p = t;
    else if (v >= i) {
      var P = d ? null : a(l);
      if (P)
        return s(P);
      y = !1, p = n, m = new e();
    } else
      m = d ? [] : g;
    e:
      for (; ++f < v; ) {
        var T = l[f], M = d ? d(T) : T;
        if (T = c || T !== 0 ? T : 0, y && M === M) {
          for (var B = m.length; B--; )
            if (m[B] === M)
              continue e;
          d && m.push(M), g.push(T);
        } else p(m, M, c) || (m !== g && m.push(M), g.push(T));
      }
    return g;
  }
  return Bs = o, Bs;
}
var Us, ah;
function Ug() {
  if (ah) return Us;
  ah = 1;
  var e = Er(), r = _r();
  function t(n) {
    return r(n) && e(n);
  }
  return Us = t, Us;
}
var Gs, ih;
function wb() {
  if (ih) return Gs;
  ih = 1;
  var e = Bl(), r = nn(), t = bb(), n = Ug(), a = r(function(s) {
    return t(e(s, 1, n, !0));
  });
  return Gs = a, Gs;
}
var Ks, sh;
function _b() {
  if (sh) return Ks;
  sh = 1;
  var e = en();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return Ks = r, Ks;
}
var Vs, oh;
function Gg() {
  if (oh) return Vs;
  oh = 1;
  var e = _b(), r = Mr();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Vs = t, Vs;
}
var Hs, lh;
function hr() {
  if (lh) return Hs;
  lh = 1;
  var e;
  if (typeof Tl == "function")
    try {
      e = {
        clone: Em(),
        constant: Fl(),
        each: Cg(),
        filter: Ng(),
        has: $g(),
        isArray: Be(),
        isEmpty: Xm(),
        isFunction: yt(),
        isUndefined: Dg(),
        keys: Mr(),
        map: Mg(),
        reduce: Lg(),
        size: sb(),
        transform: ob(),
        union: wb(),
        values: Gg()
      };
    } catch {
    }
  return e || (e = window._), Hs = e, Hs;
}
var Ws, uh;
function Ul() {
  if (uh) return Ws;
  uh = 1;
  var e = hr();
  Ws = a;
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
    var P = l(this._isDirected, c, f, p);
    return c = P.v, f = P.w, Object.freeze(P), this._edgeObjs[m] = P, s(this._preds[f], c), s(this._sucs[c], f), this._in[f][m] = P, this._out[c][m] = P, this._edgeCount++, this;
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
    var P = { v: y, w: g };
    return v && (P.name = v), P;
  }
  function d(c, f) {
    return o(c, f.v, f.w, f.name);
  }
  return Ws;
}
var Qs, ch;
function Ib() {
  return ch || (ch = 1, Qs = "2.1.8"), Qs;
}
var Ys, dh;
function Cb() {
  return dh || (dh = 1, Ys = {
    Graph: Ul(),
    version: Ib()
  }), Ys;
}
var Js, fh;
function Sb() {
  if (fh) return Js;
  fh = 1;
  var e = hr(), r = Ul();
  Js = {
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
  return Js;
}
var Xs, hh;
function qb() {
  if (hh) return Xs;
  hh = 1;
  var e = hr();
  Xs = r;
  function r(t) {
    var n = {}, a = [], s;
    function i(o) {
      e.has(n, o) || (n[o] = !0, s.push(o), e.each(t.successors(o), i), e.each(t.predecessors(o), i));
    }
    return e.each(t.nodes(), function(o) {
      s = [], i(o), s.length && a.push(s);
    }), a;
  }
  return Xs;
}
var Zs, ph;
function Kg() {
  if (ph) return Zs;
  ph = 1;
  var e = hr();
  Zs = r;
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
  }, Zs;
}
var eo, gh;
function Vg() {
  if (gh) return eo;
  gh = 1;
  var e = hr(), r = Kg();
  eo = n;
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
      var g = y.v !== f ? y.v : y.w, m = d[g], P = o(y), T = p.distance + P;
      if (P < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + y + " Weight: " + P);
      T < m.distance && (m.distance = T, m.predecessor = f, c.decrease(g, T));
    };
    for (s.nodes().forEach(function(y) {
      var g = y === i ? 0 : Number.POSITIVE_INFINITY;
      d[y] = { distance: g }, c.add(y, g);
    }); c.size() > 0 && (f = c.removeMin(), p = d[f], p.distance !== Number.POSITIVE_INFINITY); )
      l(f).forEach(v);
    return d;
  }
  return eo;
}
var ro, vh;
function kb() {
  if (vh) return ro;
  vh = 1;
  var e = Vg(), r = hr();
  ro = t;
  function t(n, a, s) {
    return r.transform(n.nodes(), function(i, o) {
      i[o] = e(n, o, a, s);
    }, {});
  }
  return ro;
}
var to, yh;
function Hg() {
  if (yh) return to;
  yh = 1;
  var e = hr();
  to = r;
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
  return to;
}
var no, mh;
function Tb() {
  if (mh) return no;
  mh = 1;
  var e = hr(), r = Hg();
  no = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return no;
}
var ao, bh;
function Eb() {
  if (bh) return ao;
  bh = 1;
  var e = hr();
  ao = t;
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
          var y = p[d], g = c[v], m = p[v], P = y.distance + g.distance;
          P < m.distance && (m.distance = P, m.predecessor = g.predecessor);
        });
      });
    }), o;
  }
  return ao;
}
var io, wh;
function Wg() {
  if (wh) return io;
  wh = 1;
  var e = hr();
  io = r, r.CycleException = t;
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
  return t.prototype = new Error(), io;
}
var so, _h;
function Rb() {
  if (_h) return so;
  _h = 1;
  var e = Wg();
  so = r;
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
  return so;
}
var oo, Ih;
function Qg() {
  if (Ih) return oo;
  Ih = 1;
  var e = hr();
  oo = r;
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
  return oo;
}
var lo, Ch;
function xb() {
  if (Ch) return lo;
  Ch = 1;
  var e = Qg();
  lo = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return lo;
}
var uo, Sh;
function Pb() {
  if (Sh) return uo;
  Sh = 1;
  var e = Qg();
  uo = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return uo;
}
var co, qh;
function Ab() {
  if (qh) return co;
  qh = 1;
  var e = hr(), r = Ul(), t = Kg();
  co = n;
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
  return co;
}
var fo, kh;
function Ob() {
  return kh || (kh = 1, fo = {
    components: qb(),
    dijkstra: Vg(),
    dijkstraAll: kb(),
    findCycles: Tb(),
    floydWarshall: Eb(),
    isAcyclic: Rb(),
    postorder: xb(),
    preorder: Pb(),
    prim: Ab(),
    tarjan: Hg(),
    topsort: Wg()
  }), fo;
}
var ho, Th;
function Nb() {
  if (Th) return ho;
  Th = 1;
  var e = Cb();
  return ho = {
    Graph: e.Graph,
    json: Sb(),
    alg: Ob(),
    version: e.version
  }, ho;
}
var Mt;
if (typeof Tl == "function")
  try {
    Mt = Nb();
  } catch {
  }
Mt || (Mt = window.graphlib);
var yr = Mt, po, Eh;
function $b() {
  if (Eh) return po;
  Eh = 1;
  var e = wg(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return po = n, po;
}
var go, Rh;
function an() {
  if (Rh) return go;
  Rh = 1;
  var e = Jr(), r = Er(), t = Qt(), n = fr();
  function a(s, i, o) {
    if (!n(o))
      return !1;
    var l = typeof i;
    return (l == "number" ? r(o) && t(i, o.length) : l == "string" && i in o) ? e(o[i], s) : !1;
  }
  return go = a, go;
}
var vo, xh;
function Db() {
  if (xh) return vo;
  xh = 1;
  var e = nn(), r = Jr(), t = an(), n = Gr(), a = Object.prototype, s = a.hasOwnProperty, i = e(function(o, l) {
    o = Object(o);
    var d = -1, c = l.length, f = c > 2 ? l[2] : void 0;
    for (f && t(l[0], l[1], f) && (c = 1); ++d < c; )
      for (var p = l[d], v = n(p), y = -1, g = v.length; ++y < g; ) {
        var m = v[y], P = o[m];
        (P === void 0 || r(P, a[m]) && !s.call(o, m)) && (o[m] = p[m]);
      }
    return o;
  });
  return vo = i, vo;
}
var yo, Ph;
function Fb() {
  if (Ph) return yo;
  Ph = 1;
  var e = Rr(), r = Er(), t = Mr();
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
  return yo = n, yo;
}
var mo, Ah;
function Mb() {
  if (Ah) return mo;
  Ah = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return mo = r, mo;
}
var bo, Oh;
function Lb() {
  if (Oh) return bo;
  Oh = 1;
  var e = Mb(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return bo = t, bo;
}
var wo, Nh;
function jb() {
  if (Nh) return wo;
  Nh = 1;
  var e = Lb(), r = fr(), t = rt(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, s = /^0b[01]+$/i, i = /^0o[0-7]+$/i, o = parseInt;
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
  return wo = l, wo;
}
var _o, $h;
function Yg() {
  if ($h) return _o;
  $h = 1;
  var e = jb(), r = 1 / 0, t = 17976931348623157e292;
  function n(a) {
    if (!a)
      return a === 0 ? a : 0;
    if (a = e(a), a === r || a === -r) {
      var s = a < 0 ? -1 : 1;
      return s * t;
    }
    return a === a ? a : 0;
  }
  return _o = n, _o;
}
var Io, Dh;
function zb() {
  if (Dh) return Io;
  Dh = 1;
  var e = Yg();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return Io = r, Io;
}
var Co, Fh;
function Bb() {
  if (Fh) return Co;
  Fh = 1;
  var e = Bg(), r = Rr(), t = zb(), n = Math.max;
  function a(s, i, o) {
    var l = s == null ? 0 : s.length;
    if (!l)
      return -1;
    var d = o == null ? 0 : t(o);
    return d < 0 && (d = n(l + d, 0)), e(s, r(i, 3), d);
  }
  return Co = a, Co;
}
var So, Mh;
function Ub() {
  if (Mh) return So;
  Mh = 1;
  var e = Fb(), r = Bb(), t = e(r);
  return So = t, So;
}
var qo, Lh;
function Jg() {
  if (Lh) return qo;
  Lh = 1;
  var e = Bl();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return qo = r, qo;
}
var ko, jh;
function Gb() {
  if (jh) return ko;
  jh = 1;
  var e = Ml(), r = _g(), t = Gr();
  function n(a, s) {
    return a == null ? a : e(a, r(s), t);
  }
  return ko = n, ko;
}
var To, zh;
function Kb() {
  if (zh) return To;
  zh = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return To = e, To;
}
var Eo, Bh;
function Vb() {
  if (Bh) return Eo;
  Bh = 1;
  var e = Ht(), r = Ll(), t = Rr();
  function n(a, s) {
    var i = {};
    return s = t(s, 3), r(a, function(o, l, d) {
      e(i, l, s(o, l, d));
    }), i;
  }
  return Eo = n, Eo;
}
var Ro, Uh;
function Gl() {
  if (Uh) return Ro;
  Uh = 1;
  var e = rt();
  function r(t, n, a) {
    for (var s = -1, i = t.length; ++s < i; ) {
      var o = t[s], l = n(o);
      if (l != null && (d === void 0 ? l === l && !e(l) : a(l, d)))
        var d = l, c = o;
    }
    return c;
  }
  return Ro = r, Ro;
}
var xo, Gh;
function Hb() {
  if (Gh) return xo;
  Gh = 1;
  function e(r, t) {
    return r > t;
  }
  return xo = e, xo;
}
var Po, Kh;
function Wb() {
  if (Kh) return Po;
  Kh = 1;
  var e = Gl(), r = Hb(), t = Kr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return Po = n, Po;
}
var Ao, Vh;
function Xg() {
  if (Vh) return Ao;
  Vh = 1;
  var e = Ht(), r = Jr();
  function t(n, a, s) {
    (s !== void 0 && !r(n[a], s) || s === void 0 && !(a in n)) && e(n, a, s);
  }
  return Ao = t, Ao;
}
var Oo, Hh;
function Qb() {
  if (Hh) return Oo;
  Hh = 1;
  var e = Br(), r = Xt(), t = _r(), n = "[object Object]", a = Function.prototype, s = Object.prototype, i = a.toString, o = s.hasOwnProperty, l = i.call(Object);
  function d(c) {
    if (!t(c) || e(c) != n)
      return !1;
    var f = r(c);
    if (f === null)
      return !0;
    var p = o.call(f, "constructor") && f.constructor;
    return typeof p == "function" && p instanceof p && i.call(p) == l;
  }
  return Oo = d, Oo;
}
var No, Wh;
function Zg() {
  if (Wh) return No;
  Wh = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return No = e, No;
}
var $o, Qh;
function Yb() {
  if (Qh) return $o;
  Qh = 1;
  var e = mt(), r = Gr();
  function t(n) {
    return e(n, r(n));
  }
  return $o = t, $o;
}
var Do, Yh;
function Jb() {
  if (Yh) return Do;
  Yh = 1;
  var e = Xg(), r = lg(), t = yg(), n = ug(), a = bg(), s = bt(), i = Be(), o = Ug(), l = Zr(), d = yt(), c = fr(), f = Qb(), p = wt(), v = Zg(), y = Yb();
  function g(m, P, T, M, B, I, b) {
    var q = v(m, T), O = v(P, T), Y = b.get(O);
    if (Y) {
      e(m, T, Y);
      return;
    }
    var H = I ? I(q, O, T + "", m, P, b) : void 0, z = H === void 0;
    if (z) {
      var se = i(O), ve = !se && l(O), ne = !se && !ve && p(O);
      H = O, se || ve || ne ? i(q) ? H = q : o(q) ? H = n(q) : ve ? (z = !1, H = r(O, !0)) : ne ? (z = !1, H = t(O, !0)) : H = [] : f(O) || s(O) ? (H = q, s(q) ? H = y(q) : (!c(q) || d(q)) && (H = a(O))) : z = !1;
    }
    z && (b.set(O, H), B(H, O, M, I, b), b.delete(O)), e(m, T, H);
  }
  return Do = g, Do;
}
var Fo, Jh;
function Xb() {
  if (Jh) return Fo;
  Jh = 1;
  var e = Vt(), r = Xg(), t = Ml(), n = Jb(), a = fr(), s = Gr(), i = Zg();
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
  return Fo = o, Fo;
}
var Mo, Xh;
function Zb() {
  if (Xh) return Mo;
  Xh = 1;
  var e = nn(), r = an();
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
  return Mo = t, Mo;
}
var Lo, Zh;
function ew() {
  if (Zh) return Lo;
  Zh = 1;
  var e = Xb(), r = Zb(), t = r(function(n, a, s) {
    e(n, a, s);
  });
  return Lo = t, Lo;
}
var jo, ep;
function ev() {
  if (ep) return jo;
  ep = 1;
  function e(r, t) {
    return r < t;
  }
  return jo = e, jo;
}
var zo, rp;
function rw() {
  if (rp) return zo;
  rp = 1;
  var e = Gl(), r = ev(), t = Kr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return zo = n, zo;
}
var Bo, tp;
function tw() {
  if (tp) return Bo;
  tp = 1;
  var e = Gl(), r = Rr(), t = ev();
  function n(a, s) {
    return a && a.length ? e(a, r(s, 2), t) : void 0;
  }
  return Bo = n, Bo;
}
var Uo, np;
function nw() {
  if (np) return Uo;
  np = 1;
  var e = vr(), r = function() {
    return e.Date.now();
  };
  return Uo = r, Uo;
}
var Go, ap;
function aw() {
  if (ap) return Go;
  ap = 1;
  var e = Wt(), r = rn(), t = Qt(), n = fr(), a = _t();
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
  return Go = s, Go;
}
var Ko, ip;
function iw() {
  if (ip) return Ko;
  ip = 1;
  var e = tn(), r = aw(), t = rn();
  function n(a, s, i) {
    for (var o = -1, l = s.length, d = {}; ++o < l; ) {
      var c = s[o], f = e(a, c);
      i(f, c) && r(d, t(c, a), f);
    }
    return d;
  }
  return Ko = n, Ko;
}
var Vo, sp;
function sw() {
  if (sp) return Vo;
  sp = 1;
  var e = iw(), r = Ag();
  function t(n, a) {
    return e(n, a, function(s, i) {
      return r(n, i);
    });
  }
  return Vo = t, Vo;
}
var Ho, op;
function ow() {
  if (op) return Ho;
  op = 1;
  var e = Jg(), r = jg(), t = zg();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return Ho = n, Ho;
}
var Wo, lp;
function lw() {
  if (lp) return Wo;
  lp = 1;
  var e = sw(), r = ow(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return Wo = t, Wo;
}
var Qo, up;
function uw() {
  if (up) return Qo;
  up = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, s, i) {
    for (var o = -1, l = r(e((a - n) / (s || 1)), 0), d = Array(l); l--; )
      d[i ? l : ++o] = n, n += s;
    return d;
  }
  return Qo = t, Qo;
}
var Yo, cp;
function cw() {
  if (cp) return Yo;
  cp = 1;
  var e = uw(), r = an(), t = Yg();
  function n(a) {
    return function(s, i, o) {
      return o && typeof o != "number" && r(s, i, o) && (i = o = void 0), s = t(s), i === void 0 ? (i = s, s = 0) : i = t(i), o = o === void 0 ? s < i ? 1 : -1 : t(o), e(s, i, o, a);
    };
  }
  return Yo = n, Yo;
}
var Jo, dp;
function dw() {
  if (dp) return Jo;
  dp = 1;
  var e = cw(), r = e();
  return Jo = r, Jo;
}
var Xo, fp;
function fw() {
  if (fp) return Xo;
  fp = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return Xo = e, Xo;
}
var Zo, hp;
function hw() {
  if (hp) return Zo;
  hp = 1;
  var e = rt();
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
  return Zo = r, Zo;
}
var el, pp;
function pw() {
  if (pp) return el;
  pp = 1;
  var e = hw();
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
  return el = r, el;
}
var rl, gp;
function gw() {
  if (gp) return rl;
  gp = 1;
  var e = en(), r = tn(), t = Rr(), n = Fg(), a = fw(), s = Yt(), i = pw(), o = Kr(), l = Be();
  function d(c, f, p) {
    f.length ? f = e(f, function(g) {
      return l(g) ? function(m) {
        return r(m, g.length === 1 ? g[0] : g);
      } : g;
    }) : f = [o];
    var v = -1;
    f = e(f, s(t));
    var y = n(c, function(g, m, P) {
      var T = e(f, function(M) {
        return M(g);
      });
      return { criteria: T, index: ++v, value: g };
    });
    return a(y, function(g, m) {
      return i(g, m, p);
    });
  }
  return rl = d, rl;
}
var tl, vp;
function vw() {
  if (vp) return tl;
  vp = 1;
  var e = Bl(), r = gw(), t = nn(), n = an(), a = t(function(s, i) {
    if (s == null)
      return [];
    var o = i.length;
    return o > 1 && n(s, i[0], i[1]) ? i = [] : o > 2 && n(i[0], i[1], i[2]) && (i = [i[0]]), r(s, e(i, 1), []);
  });
  return tl = a, tl;
}
var nl, yp;
function yw() {
  if (yp) return nl;
  yp = 1;
  var e = xg(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return nl = t, nl;
}
var al, mp;
function mw() {
  if (mp) return al;
  mp = 1;
  function e(r, t, n) {
    for (var a = -1, s = r.length, i = t.length, o = {}; ++a < s; ) {
      var l = a < i ? t[a] : void 0;
      n(o, r[a], l);
    }
    return o;
  }
  return al = e, al;
}
var il, bp;
function bw() {
  if (bp) return il;
  bp = 1;
  var e = Wt(), r = mw();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return il = t, il;
}
var Lt;
if (typeof Tl == "function")
  try {
    Lt = {
      cloneDeep: $b(),
      constant: Fl(),
      defaults: Db(),
      each: Cg(),
      filter: Ng(),
      find: Ub(),
      flatten: Jg(),
      forEach: Ig(),
      forIn: Gb(),
      has: $g(),
      isUndefined: Dg(),
      last: Kb(),
      map: Mg(),
      mapValues: Vb(),
      max: Wb(),
      merge: ew(),
      min: rw(),
      minBy: tw(),
      now: nw(),
      pick: lw(),
      range: dw(),
      reduce: Lg(),
      sortBy: vw(),
      uniqueId: yw(),
      values: Gg(),
      zipObject: bw()
    };
  } catch {
  }
Lt || (Lt = window._);
var Me = Lt, ww = sn;
function sn() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
sn.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return rv(r), r;
};
sn.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && rv(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
sn.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, _w)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function rv(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function _w(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var Sr = Me, Iw = yr.Graph, Cw = ww, Sw = kw, qw = Sr.constant(1);
function kw(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = Ew(e, r || qw), n = Tw(t.graph, t.buckets, t.zeroIdx);
  return Sr.flatten(Sr.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function Tw(e, r, t) {
  for (var n = [], a = r[r.length - 1], s = r[0], i; e.nodeCount(); ) {
    for (; i = s.dequeue(); )
      sl(e, r, t, i);
    for (; i = a.dequeue(); )
      sl(e, r, t, i);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (i = r[o].dequeue(), i) {
          n = n.concat(sl(e, r, t, i, !0));
          break;
        }
    }
  }
  return n;
}
function sl(e, r, t, n, a) {
  var s = a ? [] : void 0;
  return Sr.forEach(e.inEdges(n.v), function(i) {
    var o = e.edge(i), l = e.node(i.v);
    a && s.push({ v: i.v, w: i.w }), l.out -= o, _l(r, t, l);
  }), Sr.forEach(e.outEdges(n.v), function(i) {
    var o = e.edge(i), l = i.w, d = e.node(l);
    d.in -= o, _l(r, t, d);
  }), e.removeNode(n.v), s;
}
function Ew(e, r) {
  var t = new Iw(), n = 0, a = 0;
  Sr.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), Sr.forEach(e.edges(), function(o) {
    var l = t.edge(o.v, o.w) || 0, d = r(o), c = l + d;
    t.setEdge(o.v, o.w, c), a = Math.max(a, t.node(o.v).out += d), n = Math.max(n, t.node(o.w).in += d);
  });
  var s = Sr.range(a + n + 3).map(function() {
    return new Cw();
  }), i = n + 1;
  return Sr.forEach(t.nodes(), function(o) {
    _l(s, i, t.node(o));
  }), { graph: t, buckets: s, zeroIdx: i };
}
function _l(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var zr = Me, Rw = Sw, xw = {
  run: Pw,
  undo: Ow
};
function Pw(e) {
  var r = e.graph().acyclicer === "greedy" ? Rw(e, t(e)) : Aw(e);
  zr.forEach(r, function(n) {
    var a = e.edge(n);
    e.removeEdge(n), a.forwardName = n.name, a.reversed = !0, e.setEdge(n.w, n.v, a, zr.uniqueId("rev"));
  });
  function t(n) {
    return function(a) {
      return n.edge(a).weight;
    };
  }
}
function Aw(e) {
  var r = [], t = {}, n = {};
  function a(s) {
    zr.has(n, s) || (n[s] = !0, t[s] = !0, zr.forEach(e.outEdges(s), function(i) {
      zr.has(t, i.w) ? r.push(i) : a(i.w);
    }), delete t[s]);
  }
  return zr.forEach(e.nodes(), a), r;
}
function Ow(e) {
  zr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var Re = Me, tv = yr.Graph, tr = {
  addDummyNode: nv,
  simplify: Nw,
  asNonCompoundGraph: $w,
  successorWeights: Dw,
  predecessorWeights: Fw,
  intersectRect: Mw,
  buildLayerMatrix: Lw,
  normalizeRanks: jw,
  removeEmptyRanks: zw,
  addBorderNode: Bw,
  maxRank: av,
  partition: Uw,
  time: Gw,
  notime: Kw
};
function nv(e, r, t, n) {
  var a;
  do
    a = Re.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function Nw(e) {
  var r = new tv().setGraph(e.graph());
  return Re.forEach(e.nodes(), function(t) {
    r.setNode(t, e.node(t));
  }), Re.forEach(e.edges(), function(t) {
    var n = r.edge(t.v, t.w) || { weight: 0, minlen: 1 }, a = e.edge(t);
    r.setEdge(t.v, t.w, {
      weight: n.weight + a.weight,
      minlen: Math.max(n.minlen, a.minlen)
    });
  }), r;
}
function $w(e) {
  var r = new tv({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return Re.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), Re.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function Dw(e) {
  var r = Re.map(e.nodes(), function(t) {
    var n = {};
    return Re.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return Re.zipObject(e.nodes(), r);
}
function Fw(e) {
  var r = Re.map(e.nodes(), function(t) {
    var n = {};
    return Re.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return Re.zipObject(e.nodes(), r);
}
function Mw(e, r) {
  var t = e.x, n = e.y, a = r.x - t, s = r.y - n, i = e.width / 2, o = e.height / 2;
  if (!a && !s)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var l, d;
  return Math.abs(s) * i > Math.abs(a) * o ? (s < 0 && (o = -o), l = o * a / s, d = o) : (a < 0 && (i = -i), l = i, d = i * s / a), { x: t + l, y: n + d };
}
function Lw(e) {
  var r = Re.map(Re.range(av(e) + 1), function() {
    return [];
  });
  return Re.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    Re.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function jw(e) {
  var r = Re.min(Re.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  Re.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    Re.has(n, "rank") && (n.rank -= r);
  });
}
function zw(e) {
  var r = Re.min(Re.map(e.nodes(), function(s) {
    return e.node(s).rank;
  })), t = [];
  Re.forEach(e.nodes(), function(s) {
    var i = e.node(s).rank - r;
    t[i] || (t[i] = []), t[i].push(s);
  });
  var n = 0, a = e.graph().nodeRankFactor;
  Re.forEach(t, function(s, i) {
    Re.isUndefined(s) && i % a !== 0 ? --n : n && Re.forEach(s, function(o) {
      e.node(o).rank += n;
    });
  });
}
function Bw(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), nv(e, "border", a, r);
}
function av(e) {
  return Re.max(Re.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!Re.isUndefined(t))
      return t;
  }));
}
function Uw(e, r) {
  var t = { lhs: [], rhs: [] };
  return Re.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function Gw(e, r) {
  var t = Re.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (Re.now() - t) + "ms");
  }
}
function Kw(e, r) {
  return r();
}
var iv = Me, Vw = tr, Hw = {
  run: Ww,
  undo: Yw
};
function Ww(e) {
  e.graph().dummyChains = [], iv.forEach(e.edges(), function(r) {
    Qw(e, r);
  });
}
function Qw(e, r) {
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
      }, d = Vw.addDummyNode(e, "edge", c, "_d"), n === l && (c.width = o.width, c.height = o.height, c.dummy = "edge-label", c.labelpos = o.labelpos), e.setEdge(t, d, { weight: o.weight }, i), f === 0 && e.graph().dummyChains.push(d), t = d;
    e.setEdge(t, a, { weight: o.weight }, i);
  }
}
function Yw(e) {
  iv.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var xt = Me, on = {
  longestPath: Jw,
  slack: Xw
};
function Jw(e) {
  var r = {};
  function t(n) {
    var a = e.node(n);
    if (xt.has(r, n))
      return a.rank;
    r[n] = !0;
    var s = xt.min(xt.map(e.outEdges(n), function(i) {
      return t(i.w) - e.edge(i).minlen;
    }));
    return (s === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    s === void 0 || // return value of _.map([]) for Lodash 4
    s === null) && (s = 0), a.rank = s;
  }
  xt.forEach(e.sources(), t);
}
function Xw(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var jt = Me, Zw = yr.Graph, zt = on.slack, sv = e_;
function e_(e) {
  var r = new Zw({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, s; r_(r, e) < n; )
    a = t_(r, e), s = r.hasNode(a.v) ? zt(e, a) : -zt(e, a), n_(r, e, s);
  return r;
}
function r_(e, r) {
  function t(n) {
    jt.forEach(r.nodeEdges(n), function(a) {
      var s = a.v, i = n === s ? a.w : s;
      !e.hasNode(i) && !zt(r, a) && (e.setNode(i, {}), e.setEdge(n, i, {}), t(i));
    });
  }
  return jt.forEach(e.nodes(), t), e.nodeCount();
}
function t_(e, r) {
  return jt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return zt(r, t);
  });
}
function n_(e, r, t) {
  jt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var Tr = Me, a_ = sv, i_ = on.slack, s_ = on.longestPath, o_ = yr.alg.preorder, l_ = yr.alg.postorder, u_ = tr.simplify, c_ = Vr;
Vr.initLowLimValues = Vl;
Vr.initCutValues = Kl;
Vr.calcCutValue = ov;
Vr.leaveEdge = uv;
Vr.enterEdge = cv;
Vr.exchangeEdges = dv;
function Vr(e) {
  e = u_(e), s_(e);
  var r = a_(e);
  Vl(r), Kl(r, e);
  for (var t, n; t = uv(r); )
    n = cv(r, e, t), dv(r, e, t, n);
}
function Kl(e, r) {
  var t = l_(e, e.nodes());
  t = t.slice(0, t.length - 1), Tr.forEach(t, function(n) {
    d_(e, r, n);
  });
}
function d_(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = ov(e, r, t);
}
function ov(e, r, t) {
  var n = e.node(t), a = n.parent, s = !0, i = r.edge(t, a), o = 0;
  return i || (s = !1, i = r.edge(a, t)), o = i.weight, Tr.forEach(r.nodeEdges(t), function(l) {
    var d = l.v === t, c = d ? l.w : l.v;
    if (c !== a) {
      var f = d === s, p = r.edge(l).weight;
      if (o += f ? p : -p, h_(e, t, c)) {
        var v = e.edge(t, c).cutvalue;
        o += f ? -v : v;
      }
    }
  }), o;
}
function Vl(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), lv(e, {}, 1, r);
}
function lv(e, r, t, n, a) {
  var s = t, i = e.node(n);
  return r[n] = !0, Tr.forEach(e.neighbors(n), function(o) {
    Tr.has(r, o) || (t = lv(e, r, t, o, n));
  }), i.low = s, i.lim = t++, a ? i.parent = a : delete i.parent, t;
}
function uv(e) {
  return Tr.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function cv(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var s = e.node(n), i = e.node(a), o = s, l = !1;
  s.lim > i.lim && (o = i, l = !0);
  var d = Tr.filter(r.edges(), function(c) {
    return l === wp(e, e.node(c.v), o) && l !== wp(e, e.node(c.w), o);
  });
  return Tr.minBy(d, function(c) {
    return i_(r, c);
  });
}
function dv(e, r, t, n) {
  var a = t.v, s = t.w;
  e.removeEdge(a, s), e.setEdge(n.v, n.w, {}), Vl(e), Kl(e, r), f_(e, r);
}
function f_(e, r) {
  var t = Tr.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = o_(e, t);
  n = n.slice(1), Tr.forEach(n, function(a) {
    var s = e.node(a).parent, i = r.edge(a, s), o = !1;
    i || (i = r.edge(s, a), o = !0), r.node(a).rank = r.node(s).rank + (o ? i.minlen : -i.minlen);
  });
}
function h_(e, r, t) {
  return e.hasEdge(r, t);
}
function wp(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var p_ = on, fv = p_.longestPath, g_ = sv, v_ = c_, y_ = m_;
function m_(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      _p(e);
      break;
    case "tight-tree":
      w_(e);
      break;
    case "longest-path":
      b_(e);
      break;
    default:
      _p(e);
  }
}
var b_ = fv;
function w_(e) {
  fv(e), g_(e);
}
function _p(e) {
  v_(e);
}
var Il = Me, __ = I_;
function I_(e) {
  var r = S_(e);
  Il.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, s = C_(e, r, a.v, a.w), i = s.path, o = s.lca, l = 0, d = i[l], c = !0; t !== a.w; ) {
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
function C_(e, r, t, n) {
  var a = [], s = [], i = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), l, d;
  l = t;
  do
    l = e.parent(l), a.push(l);
  while (l && (r[l].low > i || o > r[l].lim));
  for (d = l, l = n; (l = e.parent(l)) !== d; )
    s.push(l);
  return { path: a.concat(s.reverse()), lca: d };
}
function S_(e) {
  var r = {}, t = 0;
  function n(a) {
    var s = t;
    Il.forEach(e.children(a), n), r[a] = { low: s, lim: t++ };
  }
  return Il.forEach(e.children(), n), r;
}
var qr = Me, Cl = tr, q_ = {
  run: k_,
  cleanup: R_
};
function k_(e) {
  var r = Cl.addDummyNode(e, "root", {}, "_root"), t = T_(e), n = qr.max(qr.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, qr.forEach(e.edges(), function(i) {
    e.edge(i).minlen *= a;
  });
  var s = E_(e) + 1;
  qr.forEach(e.children(), function(i) {
    hv(e, r, a, s, n, t, i);
  }), e.graph().nodeRankFactor = a;
}
function hv(e, r, t, n, a, s, i) {
  var o = e.children(i);
  if (!o.length) {
    i !== r && e.setEdge(r, i, { weight: 0, minlen: t });
    return;
  }
  var l = Cl.addBorderNode(e, "_bt"), d = Cl.addBorderNode(e, "_bb"), c = e.node(i);
  e.setParent(l, i), c.borderTop = l, e.setParent(d, i), c.borderBottom = d, qr.forEach(o, function(f) {
    hv(e, r, t, n, a, s, f);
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
function T_(e) {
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
function E_(e) {
  return qr.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function R_(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, qr.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var ol = Me, x_ = tr, P_ = A_;
function A_(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && ol.forEach(n, r), ol.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var s = a.minRank, i = a.maxRank + 1; s < i; ++s)
        Ip(e, "borderLeft", "_bl", t, a, s), Ip(e, "borderRight", "_br", t, a, s);
    }
  }
  ol.forEach(e.children(), r);
}
function Ip(e, r, t, n, a, s) {
  var i = { width: 0, height: 0, rank: s, borderType: r }, o = a[r][s - 1], l = x_.addDummyNode(e, "border", i, t);
  a[r][s] = l, e.setParent(l, n), o && e.setEdge(o, l, { weight: 1 });
}
var wr = Me, O_ = {
  adjust: N_,
  undo: $_
};
function N_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && pv(e);
}
function $_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && D_(e), (r === "lr" || r === "rl") && (F_(e), pv(e));
}
function pv(e) {
  wr.forEach(e.nodes(), function(r) {
    Cp(e.node(r));
  }), wr.forEach(e.edges(), function(r) {
    Cp(e.edge(r));
  });
}
function Cp(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function D_(e) {
  wr.forEach(e.nodes(), function(r) {
    ll(e.node(r));
  }), wr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    wr.forEach(t.points, ll), wr.has(t, "y") && ll(t);
  });
}
function ll(e) {
  e.y = -e.y;
}
function F_(e) {
  wr.forEach(e.nodes(), function(r) {
    ul(e.node(r));
  }), wr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    wr.forEach(t.points, ul), wr.has(t, "x") && ul(t);
  });
}
function ul(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var Ir = Me, M_ = L_;
function L_(e) {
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
var Or = Me, j_ = z_;
function z_(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += B_(e, r[n - 1], r[n]);
  return t;
}
function B_(e, r, t) {
  for (var n = Or.zipObject(
    t,
    Or.map(t, function(d, c) {
      return c;
    })
  ), a = Or.flatten(Or.map(r, function(d) {
    return Or.sortBy(Or.map(e.outEdges(d), function(c) {
      return { pos: n[c.w], weight: e.edge(c).weight };
    }), "pos");
  }), !0), s = 1; s < t.length; ) s <<= 1;
  var i = 2 * s - 1;
  s -= 1;
  var o = Or.map(new Array(i), function() {
    return 0;
  }), l = 0;
  return Or.forEach(a.forEach(function(d) {
    var c = d.pos + s;
    o[c] += d.weight;
    for (var f = 0; c > 0; )
      c % 2 && (f += o[c + 1]), c = c - 1 >> 1, o[c] += d.weight;
    l += d.weight * f;
  })), l;
}
var Sp = Me, U_ = G_;
function G_(e, r) {
  return Sp.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = Sp.reduce(n, function(s, i) {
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
var lr = Me, K_ = V_;
function V_(e, r) {
  var t = {};
  lr.forEach(e, function(a, s) {
    var i = t[a.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [a.v],
      i: s
    };
    lr.isUndefined(a.barycenter) || (i.barycenter = a.barycenter, i.weight = a.weight);
  }), lr.forEach(r.edges(), function(a) {
    var s = t[a.v], i = t[a.w];
    !lr.isUndefined(s) && !lr.isUndefined(i) && (i.indegree++, s.out.push(t[a.w]));
  });
  var n = lr.filter(t, function(a) {
    return !a.indegree;
  });
  return H_(n);
}
function H_(e) {
  var r = [];
  function t(s) {
    return function(i) {
      i.merged || (lr.isUndefined(i.barycenter) || lr.isUndefined(s.barycenter) || i.barycenter >= s.barycenter) && W_(s, i);
    };
  }
  function n(s) {
    return function(i) {
      i.in.push(s), --i.indegree === 0 && e.push(i);
    };
  }
  for (; e.length; ) {
    var a = e.pop();
    r.push(a), lr.forEach(a.in.reverse(), t(a)), lr.forEach(a.out, n(a));
  }
  return lr.map(
    lr.filter(r, function(s) {
      return !s.merged;
    }),
    function(s) {
      return lr.pick(s, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function W_(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var dt = Me, Q_ = tr, Y_ = J_;
function J_(e, r) {
  var t = Q_.partition(e, function(c) {
    return dt.has(c, "barycenter");
  }), n = t.lhs, a = dt.sortBy(t.rhs, function(c) {
    return -c.i;
  }), s = [], i = 0, o = 0, l = 0;
  n.sort(X_(!!r)), l = qp(s, a, l), dt.forEach(n, function(c) {
    l += c.vs.length, s.push(c.vs), i += c.barycenter * c.weight, o += c.weight, l = qp(s, a, l);
  });
  var d = { vs: dt.flatten(s, !0) };
  return o && (d.barycenter = i / o, d.weight = o), d;
}
function qp(e, r, t) {
  for (var n; r.length && (n = dt.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function X_(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var $r = Me, Z_ = U_, e1 = K_, r1 = Y_, t1 = gv;
function gv(e, r, t, n) {
  var a = e.children(r), s = e.node(r), i = s ? s.borderLeft : void 0, o = s ? s.borderRight : void 0, l = {};
  i && (a = $r.filter(a, function(y) {
    return y !== i && y !== o;
  }));
  var d = Z_(e, a);
  $r.forEach(d, function(y) {
    if (e.children(y.v).length) {
      var g = gv(e, y.v, t, n);
      l[y.v] = g, $r.has(g, "barycenter") && a1(y, g);
    }
  });
  var c = e1(d, t);
  n1(c, l);
  var f = r1(c, n);
  if (i && (f.vs = $r.flatten([i, f.vs, o], !0), e.predecessors(i).length)) {
    var p = e.node(e.predecessors(i)[0]), v = e.node(e.predecessors(o)[0]);
    $r.has(f, "barycenter") || (f.barycenter = 0, f.weight = 0), f.barycenter = (f.barycenter * f.weight + p.order + v.order) / (f.weight + 2), f.weight += 2;
  }
  return f;
}
function n1(e, r) {
  $r.forEach(e, function(t) {
    t.vs = $r.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function a1(e, r) {
  $r.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var ft = Me, i1 = yr.Graph, s1 = o1;
function o1(e, r, t) {
  var n = l1(e), a = new i1({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(s) {
    return e.node(s);
  });
  return ft.forEach(e.nodes(), function(s) {
    var i = e.node(s), o = e.parent(s);
    (i.rank === r || i.minRank <= r && r <= i.maxRank) && (a.setNode(s), a.setParent(s, o || n), ft.forEach(e[t](s), function(l) {
      var d = l.v === s ? l.w : l.v, c = a.edge(d, s), f = ft.isUndefined(c) ? 0 : c.weight;
      a.setEdge(d, s, { weight: e.edge(l).weight + f });
    }), ft.has(i, "minRank") && a.setNode(s, {
      borderLeft: i.borderLeft[r],
      borderRight: i.borderRight[r]
    }));
  }), a;
}
function l1(e) {
  for (var r; e.hasNode(r = ft.uniqueId("_root")); ) ;
  return r;
}
var u1 = Me, c1 = d1;
function d1(e, r, t) {
  var n = {}, a;
  u1.forEach(t, function(s) {
    for (var i = e.parent(s), o, l; i; ) {
      if (o = e.parent(i), o ? (l = n[o], n[o] = i) : (l = a, a = i), l && l !== i) {
        r.setEdge(l, i);
        return;
      }
      i = o;
    }
  });
}
var Dr = Me, f1 = M_, h1 = j_, p1 = t1, g1 = s1, v1 = c1, y1 = yr.Graph, kp = tr, m1 = b1;
function b1(e) {
  var r = kp.maxRank(e), t = Tp(e, Dr.range(1, r + 1), "inEdges"), n = Tp(e, Dr.range(r - 1, -1, -1), "outEdges"), a = f1(e);
  Ep(e, a);
  for (var s = Number.POSITIVE_INFINITY, i, o = 0, l = 0; l < 4; ++o, ++l) {
    w1(o % 2 ? t : n, o % 4 >= 2), a = kp.buildLayerMatrix(e);
    var d = h1(e, a);
    d < s && (l = 0, i = Dr.cloneDeep(a), s = d);
  }
  Ep(e, i);
}
function Tp(e, r, t) {
  return Dr.map(r, function(n) {
    return g1(e, n, t);
  });
}
function w1(e, r) {
  var t = new y1();
  Dr.forEach(e, function(n) {
    var a = n.graph().root, s = p1(n, a, t, r);
    Dr.forEach(s.vs, function(i, o) {
      n.node(i).order = o;
    }), v1(n, t, s.vs);
  });
}
function Ep(e, r) {
  Dr.forEach(r, function(t) {
    Dr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var de = Me, _1 = yr.Graph, I1 = tr, C1 = {
  positionX: N1
};
function S1(e, r) {
  var t = {};
  function n(a, s) {
    var i = 0, o = 0, l = a.length, d = de.last(s);
    return de.forEach(s, function(c, f) {
      var p = k1(e, c), v = p ? e.node(p).order : l;
      (p || c === d) && (de.forEach(s.slice(o, f + 1), function(y) {
        de.forEach(e.predecessors(y), function(g) {
          var m = e.node(g), P = m.order;
          (P < i || v < P) && !(m.dummy && e.node(y).dummy) && vv(t, g, y);
        });
      }), o = f + 1, i = v);
    }), s;
  }
  return de.reduce(r, n), t;
}
function q1(e, r) {
  var t = {};
  function n(s, i, o, l, d) {
    var c;
    de.forEach(de.range(i, o), function(f) {
      c = s[f], e.node(c).dummy && de.forEach(e.predecessors(c), function(p) {
        var v = e.node(p);
        v.dummy && (v.order < l || v.order > d) && vv(t, p, c);
      });
    });
  }
  function a(s, i) {
    var o = -1, l, d = 0;
    return de.forEach(i, function(c, f) {
      if (e.node(c).dummy === "border") {
        var p = e.predecessors(c);
        p.length && (l = e.node(p[0]).order, n(i, d, f, o, l), d = f, o = l);
      }
      n(i, d, i.length, l, s.length);
    }), i;
  }
  return de.reduce(r, a), t;
}
function k1(e, r) {
  if (e.node(r).dummy)
    return de.find(e.predecessors(r), function(t) {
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
function T1(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return de.has(e[r], t);
}
function E1(e, r, t, n) {
  var a = {}, s = {}, i = {};
  return de.forEach(r, function(o) {
    de.forEach(o, function(l, d) {
      a[l] = l, s[l] = l, i[l] = d;
    });
  }), de.forEach(r, function(o) {
    var l = -1;
    de.forEach(o, function(d) {
      var c = n(d);
      if (c.length) {
        c = de.sortBy(c, function(g) {
          return i[g];
        });
        for (var f = (c.length - 1) / 2, p = Math.floor(f), v = Math.ceil(f); p <= v; ++p) {
          var y = c[p];
          s[d] === d && l < i[y] && !T1(t, d, y) && (s[y] = d, s[d] = a[d] = a[y], l = i[y]);
        }
      }
    });
  }), { root: a, align: s };
}
function R1(e, r, t, n, a) {
  var s = {}, i = x1(e, r, t, a), o = a ? "borderLeft" : "borderRight";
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
  return l(d, i.predecessors.bind(i)), l(c, i.successors.bind(i)), de.forEach(n, function(f) {
    s[f] = s[t[f]];
  }), s;
}
function x1(e, r, t, n) {
  var a = new _1(), s = e.graph(), i = $1(s.nodesep, s.edgesep, n);
  return de.forEach(r, function(o) {
    var l;
    de.forEach(o, function(d) {
      var c = t[d];
      if (a.setNode(c), l) {
        var f = t[l], p = a.edge(f, c);
        a.setEdge(f, c, Math.max(i(e, d, l), p || 0));
      }
      l = d;
    });
  }), a;
}
function P1(e, r) {
  return de.minBy(de.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return de.forIn(t, function(s, i) {
      var o = D1(e, i) / 2;
      n = Math.max(s + o, n), a = Math.min(s - o, a);
    }), n - a;
  });
}
function A1(e, r) {
  var t = de.values(r), n = de.min(t), a = de.max(t);
  de.forEach(["u", "d"], function(s) {
    de.forEach(["l", "r"], function(i) {
      var o = s + i, l = e[o], d;
      if (l !== r) {
        var c = de.values(l);
        d = i === "l" ? n - de.min(c) : a - de.max(c), d && (e[o] = de.mapValues(l, function(f) {
          return f + d;
        }));
      }
    });
  });
}
function O1(e, r) {
  return de.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = de.sortBy(de.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function N1(e) {
  var r = I1.buildLayerMatrix(e), t = de.merge(
    S1(e, r),
    q1(e, r)
  ), n = {}, a;
  de.forEach(["u", "d"], function(i) {
    a = i === "u" ? r : de.values(r).reverse(), de.forEach(["l", "r"], function(o) {
      o === "r" && (a = de.map(a, function(f) {
        return de.values(f).reverse();
      }));
      var l = (i === "u" ? e.predecessors : e.successors).bind(e), d = E1(e, a, t, l), c = R1(
        e,
        a,
        d.root,
        d.align,
        o === "r"
      );
      o === "r" && (c = de.mapValues(c, function(f) {
        return -f;
      })), n[i + o] = c;
    });
  });
  var s = P1(e, n);
  return A1(n, s), O1(n, e.graph().align);
}
function $1(e, r, t) {
  return function(n, a, s) {
    var i = n.node(a), o = n.node(s), l = 0, d;
    if (l += i.width / 2, de.has(i, "labelpos"))
      switch (i.labelpos.toLowerCase()) {
        case "l":
          d = -i.width / 2;
          break;
        case "r":
          d = i.width / 2;
          break;
      }
    if (d && (l += t ? d : -d), d = 0, l += (i.dummy ? r : e) / 2, l += (o.dummy ? r : e) / 2, l += o.width / 2, de.has(o, "labelpos"))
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
function D1(e, r) {
  return e.node(r).width;
}
var ht = Me, yv = tr, F1 = C1.positionX, M1 = L1;
function L1(e) {
  e = yv.asNonCompoundGraph(e), j1(e), ht.forEach(F1(e), function(r, t) {
    e.node(t).x = r;
  });
}
function j1(e) {
  var r = yv.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  ht.forEach(r, function(a) {
    var s = ht.max(ht.map(a, function(i) {
      return e.node(i).height;
    }));
    ht.forEach(a, function(i) {
      e.node(i).y = n + s / 2;
    }), n += s + t;
  });
}
var we = Me, Rp = xw, xp = Hw, z1 = y_, B1 = tr.normalizeRanks, U1 = __, G1 = tr.removeEmptyRanks, Pp = q_, K1 = P_, Ap = O_, V1 = m1, H1 = M1, Fr = tr, W1 = yr.Graph, Q1 = Y1;
function Y1(e, r) {
  var t = r && r.debugTiming ? Fr.time : Fr.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return oI(e);
    });
    t("  runLayout", function() {
      J1(n, t);
    }), t("  updateInputGraph", function() {
      X1(e, n);
    });
  });
}
function J1(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    lI(e);
  }), r("    removeSelfEdges", function() {
    yI(e);
  }), r("    acyclic", function() {
    Rp.run(e);
  }), r("    nestingGraph.run", function() {
    Pp.run(e);
  }), r("    rank", function() {
    z1(Fr.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    uI(e);
  }), r("    removeEmptyRanks", function() {
    G1(e);
  }), r("    nestingGraph.cleanup", function() {
    Pp.cleanup(e);
  }), r("    normalizeRanks", function() {
    B1(e);
  }), r("    assignRankMinMax", function() {
    cI(e);
  }), r("    removeEdgeLabelProxies", function() {
    dI(e);
  }), r("    normalize.run", function() {
    xp.run(e);
  }), r("    parentDummyChains", function() {
    U1(e);
  }), r("    addBorderSegments", function() {
    K1(e);
  }), r("    order", function() {
    V1(e);
  }), r("    insertSelfEdges", function() {
    mI(e);
  }), r("    adjustCoordinateSystem", function() {
    Ap.adjust(e);
  }), r("    position", function() {
    H1(e);
  }), r("    positionSelfEdges", function() {
    bI(e);
  }), r("    removeBorderNodes", function() {
    vI(e);
  }), r("    normalize.undo", function() {
    xp.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    pI(e);
  }), r("    undoCoordinateSystem", function() {
    Ap.undo(e);
  }), r("    translateGraph", function() {
    fI(e);
  }), r("    assignNodeIntersects", function() {
    hI(e);
  }), r("    reversePoints", function() {
    gI(e);
  }), r("    acyclic.undo", function() {
    Rp.undo(e);
  });
}
function X1(e, r) {
  we.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), we.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, we.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var Z1 = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], eI = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, rI = ["acyclicer", "ranker", "rankdir", "align"], tI = ["width", "height"], nI = { width: 0, height: 0 }, aI = ["minlen", "weight", "width", "height", "labeloffset"], iI = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, sI = ["labelpos"];
function oI(e) {
  var r = new W1({ multigraph: !0, compound: !0 }), t = dl(e.graph());
  return r.setGraph(we.merge(
    {},
    eI,
    cl(t, Z1),
    we.pick(t, rI)
  )), we.forEach(e.nodes(), function(n) {
    var a = dl(e.node(n));
    r.setNode(n, we.defaults(cl(a, tI), nI)), r.setParent(n, e.parent(n));
  }), we.forEach(e.edges(), function(n) {
    var a = dl(e.edge(n));
    r.setEdge(n, we.merge(
      {},
      iI,
      cl(a, aI),
      we.pick(a, sI)
    ));
  }), r;
}
function lI(e) {
  var r = e.graph();
  r.ranksep /= 2, we.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function uI(e) {
  we.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), s = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      Fr.addDummyNode(e, "edge-proxy", s, "_ep");
    }
  });
}
function cI(e) {
  var r = 0;
  we.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = we.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function dI(e) {
  we.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function fI(e) {
  var r = Number.POSITIVE_INFINITY, t = 0, n = Number.POSITIVE_INFINITY, a = 0, s = e.graph(), i = s.marginx || 0, o = s.marginy || 0;
  function l(d) {
    var c = d.x, f = d.y, p = d.width, v = d.height;
    r = Math.min(r, c - p / 2), t = Math.max(t, c + p / 2), n = Math.min(n, f - v / 2), a = Math.max(a, f + v / 2);
  }
  we.forEach(e.nodes(), function(d) {
    l(e.node(d));
  }), we.forEach(e.edges(), function(d) {
    var c = e.edge(d);
    we.has(c, "x") && l(c);
  }), r -= i, n -= o, we.forEach(e.nodes(), function(d) {
    var c = e.node(d);
    c.x -= r, c.y -= n;
  }), we.forEach(e.edges(), function(d) {
    var c = e.edge(d);
    we.forEach(c.points, function(f) {
      f.x -= r, f.y -= n;
    }), we.has(c, "x") && (c.x -= r), we.has(c, "y") && (c.y -= n);
  }), s.width = t - r + i, s.height = a - n + o;
}
function hI(e) {
  we.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), s, i;
    t.points ? (s = t.points[0], i = t.points[t.points.length - 1]) : (t.points = [], s = a, i = n), t.points.unshift(Fr.intersectRect(n, s)), t.points.push(Fr.intersectRect(a, i));
  });
}
function pI(e) {
  we.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (we.has(t, "x"))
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
function gI(e) {
  we.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function vI(e) {
  we.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), s = e.node(we.last(t.borderLeft)), i = e.node(we.last(t.borderRight));
      t.width = Math.abs(i.x - s.x), t.height = Math.abs(a.y - n.y), t.x = s.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), we.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function yI(e) {
  we.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function mI(e) {
  var r = Fr.buildLayerMatrix(e);
  we.forEach(r, function(t) {
    var n = 0;
    we.forEach(t, function(a, s) {
      var i = e.node(a);
      i.order = s + n, we.forEach(i.selfEdges, function(o) {
        Fr.addDummyNode(e, "selfedge", {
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
function bI(e) {
  we.forEach(e.nodes(), function(r) {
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
function cl(e, r) {
  return we.mapValues(we.pick(e, r), Number);
}
function dl(e) {
  var r = {};
  return we.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var Pt = Me, wI = tr, _I = yr.Graph, II = {
  debugOrdering: CI
};
function CI(e) {
  var r = wI.buildLayerMatrix(e), t = new _I({ compound: !0, multigraph: !0 }).setGraph({});
  return Pt.forEach(e.nodes(), function(n) {
    t.setNode(n, { label: n }), t.setParent(n, "layer" + e.node(n).rank);
  }), Pt.forEach(e.edges(), function(n) {
    t.setEdge(n.v, n.w, {}, n.name);
  }), Pt.forEach(r, function(n, a) {
    var s = "layer" + a;
    t.setNode(s, { rank: "same" }), Pt.reduce(n, function(i, o) {
      return t.setEdge(i, o, { style: "invis" }), o;
    });
  }), t;
}
var SI = "0.8.5", qI = {
  graphlib: yr,
  layout: Q1,
  debug: II,
  util: {
    time: tr.time,
    notime: tr.notime
  },
  version: SI
};
const Op = /* @__PURE__ */ Ry(qI), gt = 148, vt = 46, Hl = 80, Wl = 44;
function kI(e) {
  if (e.nodes.length === 0) return e;
  const r = new Op.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: gt, height: vt });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  Op.layout(r);
  const t = {};
  for (const n of e.nodes) {
    const a = r.node(n.id);
    t[n.id] = a ? { x: Math.round(a.x - gt / 2), y: Math.round(a.y - vt / 2) } : { x: n.x, y: n.y };
  }
  return {
    ...e,
    nodes: e.nodes.map((n) => ({ ...n, ...t[n.id] })),
    layout: { ...e.layout, positions: t }
  };
}
const mv = (e, r) => Math.abs(e.x - r.x) < gt + Hl && Math.abs(e.y - r.y) < vt + Wl;
function Np(e) {
  const r = [], t = e.nodes.map((a) => {
    let s = Number.isFinite(a.x) ? a.x : 0, i = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((l) => mv({ x: s, y: i }, l)) && o++ < 200; )
      s += gt + Hl, s > 2400 && (s = 80, i += vt + Wl);
    return r.push({ x: s, y: i }), { ...a, x: s, y: i };
  });
  if (t.every((a, s) => a.x === e.nodes[s].x && a.y === e.nodes[s].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function fl(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((s) => mv(n, s)) && a++ < 200; )
    n = { x: n.x + gt + Hl, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + vt + Wl });
  return n;
}
const { Header: TI, Content: EI } = Bv;
function RI({ ctx: e }) {
  var ue, Ye;
  const [r, t] = Uv.useMessage(), [n, a] = C([]), [s, i] = C([]), [o, l] = C([]), [d, c] = C([]), [f, p] = C(""), [v, y] = C(!1), [g, m] = C(1), [P, T] = C(!0), [M, B] = C([]), [I, b] = C(() => $t()), [q, O] = C([]), Y = q[0] ?? null, [H, z] = C(null), [se, ve] = C([]), [ne, N] = C(!1), [Z, he] = C(!0), [ye, D] = C(!1), [R, k] = C(!1), [Q, Te] = C(0), oe = Ue([]), Ke = Ue([]), Se = Ue(null), Le = Ue([]), Xe = Ue(null), [Oe, nr] = C(null), [L, re] = C({}), [ae, qe] = C(0), [V, Ee] = C(!1), [le, ar] = C(!1), Ze = Ue(1), pr = Ue(e);
  pr.current = e;
  const er = Ue(I.trigger);
  $e(() => {
    er.current = I.trigger;
  }, [I.trigger]), $e(() => {
    let w = !0;
    const x = pr.current.hubQuery;
    return Promise.allSettled([
      x("industrial/nodes"),
      x("industrial/workflows"),
      x("industrial/resources")
    ]).then(async ([te, ie, X]) => {
      var Pe;
      if (!w) return;
      const be = [];
      if (te.status === "fulfilled" ? a(Xp(te.value)) : be.push(`节点描述: ${String(te.reason)}`), ie.status === "fulfilled") {
        const pe = eg(ie.value);
        i(pe);
        const fe = new URLSearchParams(window.location.search).get("workflowId"), Ie = fe && pe.some((dr) => dr.workflowId === fe) ? fe : (Pe = pe[0]) == null ? void 0 : Pe.workflowId;
        Ie && ur(Ie);
      } else be.push(`工作流: ${String(ie.reason)}`);
      if (X.status === "fulfilled") {
        const pe = kl(X.value);
        c(pe);
        const fe = pe.map((Ie) => Ie.id);
        l(fe), p((Ie) => Ie || fe[0] || "");
      } else be.push(`资源: ${String(X.reason)}`);
      B(be);
      try {
        const pe = await pr.current.hubQuery("industrial/file-samples");
        w && re((pe == null ? void 0 : pe.data) ?? pe ?? {});
      } catch {
      }
    }).finally(() => {
      w && T(!1);
    }), () => {
      w = !1;
    };
  }, []);
  const me = Nr(
    () => new Map(n.map((w) => [w.nodeTypeId, w])),
    [n]
  ), Fe = I.nodes.find((w) => w.id === Y) ?? null, ke = U((w) => {
    const x = w.filter(Boolean);
    O(x), z(null), x.length && D(!0);
  }, []), ir = U(async (w, x, te) => {
    N(!0);
    try {
      return await rr().api.hubCommand(w, x), r.success(te), !0;
    } catch (ie) {
      return r.error(`${w} failed: ${ie instanceof Error ? ie.message : String(ie)}`), !1;
    } finally {
      N(!1);
    }
  }, [r]), ur = U(async (w) => {
    try {
      const x = await e.hubQuery("industrial/workflow-definitions"), ie = (Ge(x) ?? []).find((pe) => {
        const fe = pe;
        return String((fe == null ? void 0 : fe.workflowId) ?? "") === w;
      }), X = ie === void 0 ? { ...$t(w), name: w } : Tu(ie), be = Np(X);
      b(be), oe.current = [], Ke.current = [], Te((pe) => pe + 1), m(Number(be.layout.lookbackDays ?? 1) || 1);
      const Pe = X.nodes.map((pe) => /^n(\d+)$/.exec(pe.id)).filter(Boolean).reduce((pe, fe) => Math.max(pe, Number(fe[1])), 0);
      Ze.current = Pe + 1, O([]), z(null), nr(null), D(!1), ve([]), k(!1);
      try {
        const pe = await e.hubQuery("industrial/bindings-query", {
          workflowId: w,
          page: "0",
          pageSize: "1"
        }), fe = Ge(pe) ?? {};
        qe(Number((fe == null ? void 0 : fe.total) ?? 0));
      } catch {
        qe(0);
      }
    } catch (x) {
      r.error(`加载工作流失败: ${x instanceof Error ? x.message : String(x)}`);
    }
  }, [e, r]);
  $e(() => {
    I.workflowId && ve(Su(I, me, new Set(d.map((w) => w.id))));
  }, [me, I, d]);
  const mr = U(async () => {
    try {
      const w = Cy(await e.hubQuery("industrial/execution"));
      if (w === null) return;
      nr(w);
    } catch {
    }
  }, [e]), cr = U(async () => {
    var te;
    const w = new Set(I.resourceReferences ?? []);
    for (const ie of I.nodes)
      for (const X of ["resourceId", "targetResourceId"]) {
        const be = (te = ie.config) == null ? void 0 : te[X];
        typeof be == "string" && be.trim() && w.add(be.trim());
      }
    const x = {
      ...I,
      trigger: er.current,
      resourceReferences: [...w],
      layout: { ...I.layout, lookbackDays: g }
    };
    await ir("industrial/save-workflow", x, "已保存") && (b(x), k(!1));
  }, [ir, I, g]), Hr = U(async () => {
    if (R) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await ir("industrial/publish-workflow", { workflowId: I.workflowId }, "已发布") && await mr();
  }, [ir, I.workflowId, R, r, mr]), We = U(async () => {
    if (R) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await ir(
      "industrial/run-workflow",
      { workflowId: I.workflowId, resourceId: f },
      "调试运行已启动"
    ) && await mr();
  }, [ir, I.workflowId, R, r, mr, f]), _e = U((w) => {
    w !== I && (oe.current.length >= 50 && oe.current.shift(), oe.current.push(I), Ke.current = [], Te((x) => x + 1), b(w), k(!0));
  }, [I]), sr = U(() => {
    const w = oe.current.pop();
    w && (Ke.current.push(I), b(w), k(!0), Te((x) => x + 1));
  }, [I]), Qe = U(() => {
    const w = Ke.current.pop();
    w && (oe.current.push(I), b(w), k(!0), Te((x) => x + 1));
  }, [I]), ee = U(() => {
    if (H) {
      const w = I.edges.findIndex((x) => Hp(x) === H);
      w >= 0 && _e(vn(I, w)), z(null);
      return;
    }
    q.length && (_e(q.reduce((w, x) => gn(w, x), I)), ke([]));
  }, [_e, I, ke, H, q]), Ve = U((w) => {
    const x = w === "duplicate" ? I.nodes.filter((X) => q.includes(X.id)) : Le.current;
    if (!x.length) return;
    let te = I;
    const ie = [];
    for (const X of x) {
      const be = gr(me, X.type);
      if (!be) continue;
      const Pe = `n${Ze.current++}`, pe = fl(te, X.x + 40, X.y + 40);
      te = { ...te, nodes: [
        ...te.nodes,
        { ...pn(be, Pe, pe.x, pe.y), config: { ...X.config } }
      ] }, ie.push(Pe);
    }
    ie.length && (_e(te), ke(ie));
  }, [me, _e, I, ke, q]);
  $e(() => {
    const w = (x) => {
      const te = x.target;
      if (te && /INPUT|TEXTAREA|SELECT/.test(te.tagName)) return;
      const ie = x.key.toLowerCase(), X = x.ctrlKey || x.metaKey;
      if (X && ie === "z") {
        x.preventDefault(), x.shiftKey ? Qe() : sr();
        return;
      }
      if (X && ie === "y") {
        x.preventDefault(), Qe();
        return;
      }
      if (x.key === "Escape") {
        ke([]), z(null);
        return;
      }
      if (x.key === "Delete" || x.key === "Backspace") {
        x.preventDefault(), ee();
        return;
      }
      if (X && ie === "a") {
        x.preventDefault(), ke(I.nodes.map((be) => be.id));
        return;
      }
      if (X && ie === "c") {
        Le.current = I.nodes.filter((be) => q.includes(be.id));
        return;
      }
      if (X && ie === "d") {
        x.preventDefault(), Ve("duplicate");
        return;
      }
      if (X && ie === "v") {
        x.preventDefault(), Ve("paste");
        return;
      }
      if (q.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(x.key)) {
        x.preventDefault();
        const be = X ? 10 : 1, Pe = x.key === "ArrowLeft" ? -be : x.key === "ArrowRight" ? be : 0, pe = x.key === "ArrowUp" ? -be : x.key === "ArrowDown" ? be : 0, fe = Object.fromEntries(I.nodes.filter((Ie) => q.includes(Ie.id)).map((Ie) => [Ie.id, { x: Ie.x + Pe, y: Ie.y + pe }]));
        _e(yn(I, fe));
      }
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [Ve, _e, I, ee, Qe, ke, q, sr]);
  const or = U(() => {
    var x, te;
    const w = Oe == null ? void 0 : Oe.nodes.find((ie) => !!ie.error || /fail|error|interrupted/i.test(ie.status ?? ""));
    if (!w) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!I.nodes.some((ie) => ie.id === w.nodeId)) {
      r.warning(`失败节点 ${w.nodeId} 不在当前工作流中`);
      return;
    }
    (te = (x = Se.current) == null ? void 0 : x.focusElement) == null || te.call(x, w.nodeId), ke([w.nodeId]), r.warning(w.error || `节点 ${w.nodeId} 运行失败`);
  }, [I.nodes, Oe, r, ke]), tt = U(() => {
    _e(kI(I)), requestAnimationFrame(() => {
      var w, x;
      return (x = (w = Se.current) == null ? void 0 : w.fitView) == null ? void 0 : x.call(w, { when: "always" });
    });
  }, [_e, I]), Lr = U((w, x, te) => {
    const ie = gr(me, w);
    if (!ie) return;
    const X = `n${Ze.current++}`, be = fl(I, x, te);
    _e({ ...I, nodes: [...I.nodes, pn(ie, X, be.x, be.y)] }), ke([X]), ve([]);
  }, [me, _e, I, ke]), It = U((w) => {
    const x = Ze.current - 1;
    Lr(w, 80 + x % 3 * 190, 80 + Math.floor(x / 3) * 130);
  }, [Lr]), xr = U((w, x) => {
    const te = I.nodes.find((dr) => dr.id === w), ie = I.nodes.find((dr) => dr.id === x);
    if (!te || !ie)
      return r.warning("连线失败：端点不在画布上"), null;
    const X = gr(me, te.type), be = gr(me, ie.type);
    if (!X || !be) return null;
    let Pe = te, pe = ie, fe = Tt(X, be);
    if (!fe) {
      const dr = Tt(be, X);
      if (!dr)
        return r.warning(`端口类型不兼容：${X.name} → ${be.name}`), null;
      Pe = ie, pe = te, fe = dr;
    }
    const Ie = Xv(I, {
      source: Pe.id,
      sourcePort: fe.sourcePort,
      target: pe.id,
      targetPort: fe.targetPort
    }, me);
    return Ie.issue ? (r.warning(`${Ie.issue.code}: ${Ie.issue.message}`), ve((dr) => [...dr, Ie.issue]), null) : Ie.definition === I ? (r.info("这条连线已经存在"), null) : (_e(Ie.definition), fe);
  }, [me, _e, I, r]), Ct = U(() => {
    const w = Su(I, me, new Set(o));
    ve(w), w.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${w.length} 个问题，见属性抽屉定位列表`), D(!0));
  }, [I, me, o, r]), Wr = U((w) => {
    _e(gn(I, w)), q.includes(w) && ke(q.filter((x) => x !== w));
  }, [_e, I, ke, q]), ln = U((w) => {
    const x = I.nodes.find((be) => be.id === w);
    if (!x) return;
    const te = gr(me, x.type);
    if (!te) return;
    const ie = `n${Ze.current++}`, X = fl(I, x.x + 40, x.y + 40);
    _e({ ...I, nodes: [
      ...I.nodes,
      { ...pn(te, ie, X.x, X.y), config: { ...x.config } }
    ] }), ke([ie]);
  }, [me, _e, I, ke]), Qr = U((w) => {
    const x = I.edges.findIndex((te) => `e:${te.source}:${te.sourcePort}>${te.target}:${te.targetPort}` === w);
    x >= 0 && _e(vn(I, x));
  }, [_e, I]), un = U((w, x) => {
    const te = I.nodes.find((fe) => fe.id === x.source), ie = I.nodes.find((fe) => fe.id === x.target), X = te && gr(me, te.type), be = ie && gr(me, ie.type);
    if (!X || !be) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let Pe = x;
    const pe = Tt(X, be);
    if (pe)
      Pe = { ...x, sourcePort: pe.sourcePort, targetPort: pe.targetPort };
    else {
      const fe = Tt(be, X);
      if (!fe) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      Pe = {
        source: x.target,
        sourcePort: fe.sourcePort,
        target: x.source,
        targetPort: fe.targetPort
      };
    }
    if (I.edges.some((fe, Ie) => Ie !== w && Yp(fe, Pe))) {
      r.info("这条连线已经存在");
      return;
    }
    _e({
      ...I,
      edges: I.edges.map((fe, Ie) => Ie === w ? Pe : fe)
    });
  }, [me, _e, I, r]), nt = U(() => {
    if (q.length < 2) return;
    const w = I.nodes.find((x) => x.id === Y);
    w && _e(yn(
      I,
      Object.fromEntries(q.map((x) => [x, { x: w.x, y: w.y }]))
    ));
  }, [_e, I, Y, q]), cn = U(() => {
    const w = {
      ...I,
      trigger: er.current,
      resourceReferences: I.resourceReferences ?? [],
      layout: { ...I.layout, lookbackDays: g }
    }, x = URL.createObjectURL(new Blob(
      [JSON.stringify(w, null, 2)],
      { type: "application/json" }
    )), te = document.createElement("a");
    te.href = x, te.download = `${I.workflowId || "workflow"}.json`, te.click(), URL.revokeObjectURL(x), r.success("设计图 JSON 已导出");
  }, [g, I, r]), St = U(async (w) => {
    if (w)
      try {
        const x = Np(Tu(JSON.parse(await w.text())));
        er.current = x.trigger, b(x), oe.current = [], Ke.current = [], Te((te) => te + 1), m(Number(x.layout.lookbackDays ?? 1) || 1), ke([]), z(null), ve([]), k(!0), r.success("设计图已导入，请检查后保存");
      } catch (x) {
        r.error(`图导入失败: ${x instanceof Error ? x.message : String(x)}`);
      }
  }, [r, ke]);
  return P ? /* @__PURE__ */ u(Gp, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ S("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ S(TI, { className: "industrial-header", children: [
      /* @__PURE__ */ S("div", { className: "industrial-title", children: [
        /* @__PURE__ */ u(
          E,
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
        /* @__PURE__ */ u($.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ u($.Text, { type: "secondary", children: I.name || I.workflowId }),
        R && /* @__PURE__ */ u(He, { color: "orange", children: "未保存" }),
        Oe && /* @__PURE__ */ u(He, { color: Oe.error ? "error" : "success", children: Oe.status })
      ] }),
      /* @__PURE__ */ S("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": Z,
            onClick: () => he((w) => !w),
            children: Z ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => D((w) => !w),
            children: "属性"
          }
        ),
        /* @__PURE__ */ u(E, { size: "small", "data-testid": "open-trigger", onClick: () => Ee(!0), children: "触发器" }),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => ar(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: oe.current.length === 0,
            onClick: sr,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: Ke.current.length === 0,
            onClick: Qe,
            children: "重做"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "designer-align",
            disabled: q.length < 2,
            title: "把选中节点的左边缘对齐到第一个选中节点",
            onClick: nt,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(Oe != null && Oe.nodes.some((w) => !!w.error || /fail|error|interrupted/i.test(w.status ?? ""))),
            onClick: or,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-auto-layout", onClick: tt, children: "自动布局" }),
        /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-export", onClick: cn, children: "导出图" }),
        /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-import", onClick: () => {
          var w;
          return (w = Xe.current) == null ? void 0 : w.click();
        }, children: "导入图" }),
        /* @__PURE__ */ u(
          "input",
          {
            ref: Xe,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (w) => {
              var x;
              St((x = w.target.files) == null ? void 0 : x[0]), w.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ u(
          zv,
          {
            open: v,
            onOpenChange: y,
            trigger: ["click"],
            menu: {
              items: [
                {
                  key: "fit",
                  label: /* @__PURE__ */ u(
                    E,
                    {
                      type: "text",
                      size: "small",
                      block: !0,
                      "data-testid": "designer-fit",
                      title: "缩放并容纳所有节点",
                      onClick: () => {
                        var w, x;
                        (x = (w = Se.current) == null ? void 0 : w.fitView) == null || x.call(w, { when: "always" }), y(!1);
                      },
                      children: "适应画布"
                    }
                  )
                },
                {
                  key: "center",
                  label: /* @__PURE__ */ u(
                    E,
                    {
                      type: "text",
                      size: "small",
                      block: !0,
                      "data-testid": "designer-center",
                      title: "保持当前缩放并把画布居中",
                      onClick: () => {
                        var w, x;
                        (x = (w = Se.current) == null ? void 0 : w.fitCenter) == null || x.call(w), y(!1);
                      },
                      children: "居中"
                    }
                  )
                }
              ]
            },
            children: /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-view-menu", children: "视图" })
          }
        ),
        /* @__PURE__ */ u("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ S(G, { size: 4, children: [
          /* @__PURE__ */ u(E, { size: "small", loading: ne, onClick: () => void cr(), children: "保存" }),
          /* @__PURE__ */ u(E, { size: "small", onClick: Ct, children: "校验" }),
          /* @__PURE__ */ u(E, { size: "small", loading: ne, onClick: () => void Hr(), children: "发布" }),
          /* @__PURE__ */ u(wu, { title: "调试运行：直接按模板运行一次，用于验证图结构与节点配置；生产运行请在采集绑定中执行（含机台、文件配置与业务日期语义）。", children: /* @__PURE__ */ u(
            E,
            {
              size: "small",
              type: "primary",
              loading: ne,
              onClick: () => void We(),
              children: "调试运行"
            }
          ) })
        ] }),
        ae > 0 && /* @__PURE__ */ u(wu, { title: "该模板已被采集绑定引用。绑定运行会应用绑定自身的 FileProfile 映射/校验/目标表配置并覆盖节点同名配置；这里的调试运行不应用 FileProfile。", children: /* @__PURE__ */ S(He, { "data-testid": "designer-binding-usage", color: "blue", style: { cursor: "help" }, children: [
          "被 ",
          ae,
          " 条绑定引用"
        ] }) }),
        /* @__PURE__ */ u(
          ge,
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
          jr,
          {
            className: "industrial-backfill-input",
            size: "small",
            min: 1,
            max: 365,
            value: g,
            onChange: (w) => {
              m(Number(w) || 1), k(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ S(EI, { className: `industrial-body${Z ? "" : " industrial-body--collapsed"}`, children: [
      Z ? /* @__PURE__ */ S("aside", { className: "industrial-palette", children: [
        s.length > 0 && /* @__PURE__ */ u(
          ge,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: I.workflowId,
            placeholder: "选择工作流",
            onChange: (w) => void ur(w),
            options: s.map((w) => ({ value: w.workflowId, label: w.name }))
          }
        ),
        /* @__PURE__ */ u(Yv, { descriptors: n, loading: !1, onAdd: It })
      ] }) : /* @__PURE__ */ u("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ u(E, { type: "text", size: "small", onClick: () => he(!0), children: "节点库" }) }),
      /* @__PURE__ */ S("section", { className: "industrial-center", children: [
        M.length > 0 && /* @__PURE__ */ u(
          De,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: M.join("；")
          }
        ),
        /* @__PURE__ */ u(
          Qv,
          {
            definition: I,
            catalog: me,
            selectedId: Y,
            selectedIds: q,
            execution: Oe,
            onSelect: (w) => ke(w ? [w] : []),
            onDropNode: Lr,
            onCreateEdge: xr,
            onPositions: (w) => _e(yn(I, w)),
            onSelectIds: (w) => ke(w),
            onGraphReady: (w) => {
              Se.current = w;
            },
            onSelectEdge: (w) => z(w),
            onDeleteNodeById: Wr,
            onDuplicateNode: ln,
            onDeleteEdgeById: Qr
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ S(
      jv,
      {
        className: "industrial-properties-drawer",
        title: "节点属性",
        placement: "right",
        width: 420,
        open: ye,
        mask: !1,
        getContainer: !1,
        onClose: () => D(!1),
        children: [
          Oe && /* @__PURE__ */ u(
            De,
            {
              style: { marginBottom: 12 },
              type: Oe.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${Oe.status}`,
              description: /* @__PURE__ */ S(G, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                Oe.error && /* @__PURE__ */ u("span", { children: Oe.error }),
                Oe.executed.length > 0 && /* @__PURE__ */ S("span", { children: [
                  "已执行节点: ",
                  Oe.executed.join(", ")
                ] }),
                Oe.nodes.length > 0 && /* @__PURE__ */ u(
                  ze,
                  {
                    size: "small",
                    pagination: !1,
                    rowKey: "nodeId",
                    dataSource: Oe.nodes,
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
            ly,
            {
              node: Fe,
              descriptor: Fe ? gr(me, Fe.type) ?? null : null,
              nodes: I.nodes,
              edges: I.edges,
              catalog: me,
              resources: d,
              issues: se,
              onApplyConfig: (w) => {
                Y && _e(ey(I, Y, w));
              },
              onDeleteNode: () => {
                Y && _e(gn(I, Y)), ke([]);
              },
              onDeleteEdge: (w) => _e(vn(I, w)),
              onCreateEdge: (w, x) => void xr(w, x),
              onUpdateEdge: un,
              onCreateResource: () => {
                var w;
                return (w = e.navigate) == null ? void 0 : w.call(e, "/industrial/resources");
              },
              selectedEdgeId: H,
              sampleLines: Fe ? L[String(((ue = Fe.config) == null ? void 0 : ue.resourceId) ?? ((Ye = Fe.config) == null ? void 0 : Ye.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (w) => ke([w])
            }
          )
        ]
      }
    ),
    V && /* @__PURE__ */ u(
      ky,
      {
        open: V,
        onClose: () => Ee(!1),
        trigger: I.trigger,
        resourceIds: o,
        workflowId: I.workflowId,
        ctx: e,
        onSave: (w) => {
          er.current = w, _e({ ...I, trigger: w });
        }
      }
    ),
    le && /* @__PURE__ */ u(
      Ey,
      {
        open: le,
        onClose: () => ar(!1),
        ctx: e,
        workflowId: I.workflowId,
        resourceId: f,
        lookbackDays: g
      }
    )
  ] });
}
function xI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(!1), [i, o] = C(""), [l, d] = C(null), [c, f] = C(!1), p = U(async () => {
    try {
      n(eg(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (g) {
      d(g instanceof Error ? g.message : String(g));
    }
  }, [e == null ? void 0 : e.query, r]);
  $e(() => {
    p();
  }, [p]);
  const v = U(async () => {
    var m;
    const g = i.trim();
    if (!g) {
      d("请输入工作流名称");
      return;
    }
    f(!0), d(null);
    try {
      const T = `workflow-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`;
      await r.hubCommand("industrial/save-workflow", {
        ...$t(T),
        name: g,
        layout: { lookbackDays: 1 }
      }), s(!1), o(""), await p(), (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(T)}`);
    } catch (P) {
      d(P instanceof Error ? P.message : String(P));
    } finally {
      f(!1);
    }
  }, [r, p, i]), y = U((g) => {
    var m;
    (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(g)}`);
  }, [r]);
  return /* @__PURE__ */ S(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(G, { style: { width: "100%", justifyContent: "flex-end" }, children: /* @__PURE__ */ u(E, { type: "primary", onClick: () => s(!0), children: "新建工作流" }) }),
    l && /* @__PURE__ */ u($.Text, { type: "danger", children: l }),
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
            render: (g) => /* @__PURE__ */ u(E, { type: "link", style: { padding: 0 }, onClick: () => y(g), children: g })
          },
          { title: "名称", dataIndex: "name" },
          { title: "版本", dataIndex: "version" },
          {
            title: "操作",
            key: "actions",
            render: (g, m) => /* @__PURE__ */ u(
              E,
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
      kr,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: c,
        onCancel: () => s(!1),
        onOk: () => void v(),
        children: /* @__PURE__ */ S(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u($.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ u(
            K,
            {
              "aria-label": "工作流名称",
              placeholder: "例如：每日设备数据采集",
              value: i,
              onChange: (g) => o(g.target.value ?? "")
            }
          ),
          l && /* @__PURE__ */ u($.Text, { type: "danger", children: l })
        ] })
      }
    )
  ] });
}
function J({ label: e, hint: r, required: t, full: n, children: a }) {
  return /* @__PURE__ */ S("div", { style: n ? { gridColumn: "1 / -1" } : void 0, children: [
    /* @__PURE__ */ S("div", { style: { marginBottom: 4 }, children: [
      /* @__PURE__ */ u($.Text, { strong: !0, children: e }),
      t && /* @__PURE__ */ u($.Text, { type: "danger", children: " *" })
    ] }),
    a,
    r && /* @__PURE__ */ u($.Text, { type: "secondary", style: { display: "block", fontSize: 12, marginTop: 2 }, children: r })
  ] });
}
const at = {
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
}, PI = [
  { value: "filesystem.local", label: "本地目录" },
  { value: "filesystem.unc", label: "Windows UNC 共享" },
  { value: "ftp", label: "FTP 服务器" },
  { value: "sqlserver", label: "SQL Server" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "mysql", label: "MySQL" },
  { value: "oracle", label: "Oracle" },
  { value: "sqlite", label: "SQLite" }
], At = {
  "filesystem.local": "local",
  "filesystem.unc": "local",
  ftp: "local",
  sqlserver: "sqlserver",
  postgresql: "postgresql",
  mysql: "mysql",
  oracle: "oracle",
  sqlite: "sqlite"
}, $p = {
  sqlserver: { table: "records" },
  ftp: { port: "21", root: "/" },
  postgresql: { port: "5432" },
  mysql: { port: "3306" },
  oracle: { port: "1521" }
};
function AI(e) {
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
    case "oracle":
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
function OI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [l, d] = C(at), [c, f] = C(!1), [p, v] = C(null), [y, g] = C(!1), m = U(async () => {
    try {
      const [b, q, O] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(yy(b)), s(rg(q)), o(my(O));
    } catch (b) {
      v(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  $e(() => {
    m();
  }, [m]);
  const P = U((b) => {
    const q = (...O) => {
      for (const Y of O) {
        const H = b.config[Y];
        if (H != null && String(H).trim()) return String(H);
      }
      return "";
    };
    d({
      id: b.id,
      name: b.name,
      type: b.type,
      provider: At[b.type] ?? b.provider,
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
  }, []), T = U(async () => {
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
        provider: At[l.type] ?? "manual",
        config: AI(l),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: l.credentialId || null,
        enabled: l.enabled
      }), o((q) => q.filter((O) => O.resourceId !== b)), f(!1), d(at), await m();
    } catch (q) {
      v(q instanceof Error ? q.message : String(q));
    } finally {
      g(!1);
    }
  }, [r, l, m]), M = U(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/test-resource", { id: b });
    } catch (q) {
      v(q instanceof Error ? q.message : String(q));
    }
    await m();
  }, [r, m]), B = U(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/delete-resource", { id: b }), await m();
    } catch (q) {
      v(q instanceof Error ? q.message : String(q));
    }
  }, [r, m]), I = new Map(i.map((b) => [b.resourceId, b]));
  return /* @__PURE__ */ S(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(G, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u($.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ S(G, { children: [
        /* @__PURE__ */ u(E, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ u(E, { type: "primary", onClick: () => {
          const b = $p[at.type] ?? {};
          d({ ...at, ...b, provider: At[at.type] ?? "manual" }), f(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    p && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: p }),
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
              const O = I.get(q.id);
              return O ? /* @__PURE__ */ u($.Text, { type: O.ok ? "success" : "danger", children: O.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (b, q) => /* @__PURE__ */ S(G, { size: 4, children: [
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void M(q.id), children: "测试连接" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => P(q), children: "编辑" }),
              /* @__PURE__ */ u(E, { size: "small", danger: !0, onClick: () => void B(q.id), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      kr,
      {
        open: c,
        title: l.id ? "编辑资源" : "新建资源",
        okText: "保存资源",
        cancelText: "取消",
        confirmLoading: y,
        onCancel: () => f(!1),
        onOk: () => void T(),
        children: /* @__PURE__ */ S(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(J, { label: "资源 ID", required: !0, hint: "保存后作为工作流和绑定的引用键", children: /* @__PURE__ */ u(
            K,
            {
              "aria-label": "资源 ID",
              placeholder: "例如：laser-source",
              value: l.id,
              onChange: (b) => d({ ...l, id: b.target.value })
            }
          ) }),
          /* @__PURE__ */ u(J, { label: "资源名称", children: /* @__PURE__ */ u(
            K,
            {
              "aria-label": "资源名称",
              placeholder: "例如：一号机台日志目录",
              value: l.name,
              onChange: (b) => d({ ...l, name: b.target.value })
            }
          ) }),
          /* @__PURE__ */ u($.Text, { strong: !0, children: "资源类型" }),
          /* @__PURE__ */ u(G, { wrap: !0, children: PI.map((b) => /* @__PURE__ */ u(
            E,
            {
              size: "small",
              type: l.type === b.value ? "primary" : "default",
              onClick: () => {
                const q = $p[b.value] ?? {};
                d({
                  ...l,
                  type: b.value,
                  provider: At[b.value] ?? "manual",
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
          (l.type === "filesystem.local" || l.type === "filesystem.unc") && /* @__PURE__ */ u(J, { label: "目录路径", hint: l.type === "filesystem.unc" ? "填共享根目录，例如 \\\\192.168.2.1\\logs" : "填来源根目录，例如 /data/csv", children: /* @__PURE__ */ u(
            K,
            {
              "aria-label": "目录路径",
              placeholder: l.type === "filesystem.unc" ? "\\\\server\\share" : "/data/csv",
              value: l.root,
              onChange: (b) => d({ ...l, root: b.target.value })
            }
          ) }),
          l.type === "ftp" && /* @__PURE__ */ S(G, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(J, { label: "FTP 主机", children: /* @__PURE__ */ u(
              K,
              {
                "aria-label": "FTP 主机",
                placeholder: "FTP 服务器地址",
                value: l.host,
                onChange: (b) => d({ ...l, host: b.target.value })
              }
            ) }),
            /* @__PURE__ */ S(G, { children: [
              /* @__PURE__ */ u(J, { label: "端口", children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "FTP 端口",
                  placeholder: "默认 21（隐式 FTPS 默认 990）",
                  value: l.port,
                  onChange: (b) => d({ ...l, port: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "远端目录", children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "FTP 目录",
                  placeholder: "例如 /incoming",
                  value: l.root,
                  onChange: (b) => d({ ...l, root: b.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ u(J, { label: "加密方式", children: /* @__PURE__ */ u(
              ge,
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
            /* @__PURE__ */ S(G, { children: [
              /* @__PURE__ */ u(
                pt,
                {
                  "aria-label": "允许无效证书",
                  checked: l.config.allowInvalidCertificate === "true",
                  onChange: (b) => d({
                    ...l,
                    config: { ...l.config, allowInvalidCertificate: b ? "true" : "false" }
                  })
                }
              ),
              /* @__PURE__ */ u($.Text, { children: "允许无效证书（仅受控测试环境）" })
            ] })
          ] }),
          (l.type === "sqlserver" || l.type === "postgresql" || l.type === "mysql" || l.type === "oracle") && /* @__PURE__ */ S(G, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(J, { label: "主机 / 服务器", children: /* @__PURE__ */ u(
              K,
              {
                "aria-label": "主机或服务器",
                placeholder: "主机 / 服务器",
                value: l.host,
                onChange: (b) => d({ ...l, host: b.target.value })
              }
            ) }),
            /* @__PURE__ */ S(G, { children: [
              /* @__PURE__ */ u(J, { label: "数据库", children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "数据库",
                  placeholder: "数据库",
                  value: l.database,
                  onChange: (b) => d({ ...l, database: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "端口", children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "端口",
                  placeholder: l.type === "mysql" ? "默认 3306" : "默认 5432",
                  value: l.port,
                  onChange: (b) => d({ ...l, port: b.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ S(G, { children: [
              /* @__PURE__ */ u(J, { label: "数据表", hint: "文件配置里的目标表名会覆盖", children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "数据表",
                  placeholder: "records",
                  value: l.table,
                  onChange: (b) => d({ ...l, table: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "文件登记表", hint: "配置后启用 file_key 关联", children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files（可选）",
                  value: l.fileTable,
                  onChange: (b) => d({ ...l, fileTable: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "file_key 节点号", hint: "0–65535，多进程部署时唯一；留空随机", children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "file_key 节点号",
                  placeholder: "随机",
                  value: l.fileKeyNode,
                  onChange: (b) => d({ ...l, fileKeyNode: b.target.value })
                }
              ) })
            ] })
          ] }),
          l.type === "sqlite" && /* @__PURE__ */ S(G, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(J, { label: "数据库文件", children: /* @__PURE__ */ u(
              K,
              {
                "aria-label": "数据库文件",
                placeholder: "数据库文件路径",
                value: l.database,
                onChange: (b) => d({ ...l, database: b.target.value })
              }
            ) }),
            /* @__PURE__ */ S(G, { children: [
              /* @__PURE__ */ u(J, { label: "数据表", hint: "文件配置里的目标表名会覆盖", children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "数据表",
                  placeholder: "records",
                  value: l.table,
                  onChange: (b) => d({ ...l, table: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "文件登记表", hint: "配置后启用 file_key 关联", children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files（可选）",
                  value: l.fileTable,
                  onChange: (b) => d({ ...l, fileTable: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "file_key 节点号", hint: "0–65535，多进程部署时唯一；留空随机", children: /* @__PURE__ */ u(
                K,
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
            ge,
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
          /* @__PURE__ */ S(G, { children: [
            /* @__PURE__ */ u(
              pt,
              {
                "aria-label": "启用资源",
                checked: l.enabled,
                onChange: (b) => d({ ...l, enabled: b })
              }
            ),
            /* @__PURE__ */ u($.Text, { children: "启用资源" })
          ] })
        ] })
      }
    )
  ] });
}
const NI = {
  "username-password": "用户名密码",
  "api-token": "API 令牌",
  "domain-account": "域账号"
}, Sl = (e) => NI[e] ?? e, hl = ["username-password", "domain-account", "api-token"];
function $I({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(hl), [i, o] = C(!1), [l, d] = C(""), [c, f] = C(""), [p, v] = C(hl[0]), [y, g] = C(""), [m, P] = C(""), [T, M] = C(""), [B, I] = C(""), [b, q] = C(""), [O, Y] = C(!1), [H, z] = C(null), [se, ve] = C(!1), ne = U(async () => {
    try {
      n(rg(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const k = await r.hubQuery("industrial/credential-types"), Q = Array.isArray(k) ? k : Array.isArray(k == null ? void 0 : k.data) ? k.data : [];
      Q.length && s(Q.map((Te) => Te.kind));
    } catch (k) {
      z(k instanceof Error ? k.message : String(k));
    }
  }, [e == null ? void 0 : e.query, r]);
  $e(() => {
    ne();
  }, [ne]);
  const N = U(() => {
    d(""), f(""), v(hl[0]), g(""), P(""), M(""), I(""), q(""), Y(!1), z(null);
  }, []), Z = U(() => {
    N(), o(!0);
  }, [N]), he = U((k) => {
    N(), d(k.id), f(k.name), a.includes(k.kind) && v(k.kind), Y(!0), o(!0);
  }, [a, N]), ye = U(() => b.trim() ? b.trim() : p === "api-token" ? B.trim() ? JSON.stringify({ token: B.trim() }) : null : !y.trim() || !m.trim() ? null : JSON.stringify(p === "domain-account" ? { username: y.trim(), password: m.trim(), domain: T.trim() } : { username: y.trim(), password: m.trim() }), [T, p, m, b, B, y]), D = U(async () => {
    if (!l.trim()) {
      z("请输入凭证 ID");
      return;
    }
    const k = ye();
    if (!k) {
      z("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    ve(!0), z(null);
    try {
      O ? await r.hubCommand("industrial/rotate-credential", { id: l, secret: k }) : await r.hubCommand("industrial/save-credential", { id: l, name: c || l, kind: p, secret: k }), o(!1), await ne();
    } catch (Q) {
      z(Q instanceof Error ? Q.message : String(Q));
    } finally {
      ve(!1);
    }
  }, [ye, r, l, p, ne, c, O, b]), R = U(async (k) => {
    z(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: k.id }), await ne();
    } catch (Q) {
      z(Q instanceof Error ? Q.message : String(Q));
    }
  }, [r, ne]);
  return /* @__PURE__ */ S(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(G, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u($.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ u(E, { type: "primary", onClick: Z, children: "新建凭证" })
    ] }),
    H && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: H }),
    /* @__PURE__ */ u(
      ze,
      {
        rowKey: "id",
        dataSource: t,
        pagination: !1,
        columns: [
          { title: "ID", dataIndex: "id" },
          { title: "名称", dataIndex: "name" },
          { title: "类型", dataIndex: "kind", render: (k) => Sl(k) },
          { title: "版本", dataIndex: "version" },
          {
            title: "操作",
            key: "actions",
            render: (k, Q) => /* @__PURE__ */ S(G, { children: [
              /* @__PURE__ */ u(E, { size: "small", onClick: () => he(Q), children: "轮换" }),
              /* @__PURE__ */ u(E, { size: "small", danger: !0, onClick: () => void R(Q), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      kr,
      {
        open: i,
        title: O ? "轮换凭证" : "新建凭证",
        okText: O ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: se,
        onCancel: () => o(!1),
        onOk: () => void D(),
        children: /* @__PURE__ */ S(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(J, { label: "凭证 ID", required: !0, hint: "保存后作为资源引用的键", children: /* @__PURE__ */ u(
            K,
            {
              "aria-label": "凭证 ID",
              placeholder: "例如：laser-share",
              value: l,
              disabled: O,
              onChange: (k) => d(k.target.value)
            }
          ) }),
          !O && /* @__PURE__ */ u(J, { label: "凭证名称", children: /* @__PURE__ */ u(
            K,
            {
              "aria-label": "凭证名称",
              placeholder: "显示名称",
              value: c,
              onChange: (k) => f(k.target.value)
            }
          ) }),
          /* @__PURE__ */ u(J, { label: "凭证类型", children: /* @__PURE__ */ u(
            ge,
            {
              "aria-label": "凭证类型",
              style: { width: "100%" },
              value: p,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: (k) => v(k),
              options: a.map((k) => ({ value: k, label: Sl(k) }))
            }
          ) }),
          p === "api-token" ? /* @__PURE__ */ u(J, { label: "令牌", children: /* @__PURE__ */ u(
            K.Password,
            {
              "aria-label": "令牌",
              placeholder: "令牌",
              value: B,
              onChange: (k) => I(k.target.value)
            }
          ) }) : /* @__PURE__ */ S(Cr, { children: [
            /* @__PURE__ */ u(J, { label: "用户名", children: /* @__PURE__ */ u(
              K,
              {
                "aria-label": "用户名",
                placeholder: "用户名",
                value: y,
                onChange: (k) => g(k.target.value)
              }
            ) }),
            /* @__PURE__ */ u(J, { label: "密码", children: /* @__PURE__ */ u(
              K.Password,
              {
                "aria-label": "密码",
                placeholder: "密码",
                value: m,
                onChange: (k) => P(k.target.value)
              }
            ) }),
            p === "domain-account" && /* @__PURE__ */ u(J, { label: "域", children: /* @__PURE__ */ u(
              K,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: T,
                onChange: (k) => M(k.target.value)
              }
            ) })
          ] }),
          /* @__PURE__ */ u(J, { label: "凭证内容", hint: "高级：直接提供凭证内容，优先于上面的字段", children: /* @__PURE__ */ u(
            K.Password,
            {
              "aria-label": "凭证内容",
              placeholder: "高级：直接提供凭证内容（优先）",
              value: b,
              onChange: (k) => q(k.target.value)
            }
          ) }),
          H && /* @__PURE__ */ u($.Text, { type: "danger", children: H })
        ] })
      }
    )
  ] });
}
const DI = 20;
function bv({ page: e, hasNext: r, onPage: t }) {
  return /* @__PURE__ */ S(G, { size: 8, children: [
    /* @__PURE__ */ u(E, { size: "small", disabled: e === 0, onClick: () => t(e - 1), children: "上一页" }),
    /* @__PURE__ */ S($.Text, { type: "secondary", children: [
      "第 ",
      e + 1,
      " 页"
    ] }),
    /* @__PURE__ */ u(
      E,
      {
        size: "small",
        disabled: !r || e >= DI,
        onClick: () => t(e + 1),
        children: "下一页"
      }
    )
  ] });
}
const wv = (e, r) => `${e}/page/${r}`, Dp = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function FI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [l, d] = C(0), [c, f] = C(null), [p, v] = C(null), [y, g] = C(!1), m = U(async () => {
    try {
      const T = wv((e == null ? void 0 : e.query) ?? "industrial/execution-center", l), M = Iy(await r.hubQuery(T));
      n(M.runs), s(M.deliveries);
    } catch (T) {
      f(T instanceof Error ? T.message : String(T));
    }
  }, [e == null ? void 0 : e.query, r, l]);
  $e(() => {
    m();
  }, [m]);
  const P = U(async (T) => {
    g(!0), f(null), v(null);
    try {
      await r.hubCommand("industrial/retry-failed", {
        deliveryId: T.id,
        targetId: T.targetId
      }), v(`已提交目标 ${T.targetId} 的重试`), await m();
    } catch (M) {
      f(M instanceof Error ? M.message : String(M));
    } finally {
      g(!1);
    }
  }, [r, m]);
  return /* @__PURE__ */ S(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u($.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    /* @__PURE__ */ u(
      bv,
      {
        page: l,
        hasNext: t.length > 0 || a.length > 0,
        onPage: d
      }
    ),
    c && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: c }),
    p && /* @__PURE__ */ u(De, { type: "success", showIcon: !0, message: p }),
    i && /* @__PURE__ */ S(G, { children: [
      /* @__PURE__ */ S($.Text, { type: "secondary", children: [
        "来自采集配置：仅显示工作流 ",
        i,
        " 的运行"
      ] }),
      /* @__PURE__ */ u(E, { size: "small", onClick: () => o(""), children: "显示全部运行" })
    ] }),
    /* @__PURE__ */ u(
      ze,
      {
        rowKey: "id",
        dataSource: i ? t.filter((T) => T.workflowId === i) : t,
        pagination: !1,
        locale: { emptyText: /* @__PURE__ */ u(br, { image: br.PRESENTED_IMAGE_SIMPLE, description: "还没有运行记录", children: /* @__PURE__ */ u(
          E,
          {
            type: "primary",
            size: "small",
            onClick: () => {
              var T;
              return (T = r.navigate) == null ? void 0 : T.call(r, "/industrial/workflows");
            },
            children: "打开采集工作流"
          }
        ) }) },
        title: () => "采集运行",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", render: (T) => /* @__PURE__ */ u(He, { color: Dp(T), children: T }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (T) => T ?? "—" },
          { title: "错误", dataIndex: "error", render: (T) => T ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ u(
      ze,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        locale: { emptyText: /* @__PURE__ */ u(br, { image: br.PRESENTED_IMAGE_SIMPLE, description: "还没有交付记录", children: /* @__PURE__ */ u(
          E,
          {
            type: "primary",
            size: "small",
            onClick: () => {
              var T;
              return (T = r.navigate) == null ? void 0 : T.call(r, "/industrial/bindings");
            },
            children: "打开采集绑定"
          }
        ) }) },
        title: () => "交付目标",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "文件 ID", dataIndex: "collectionFileId" },
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (T) => /* @__PURE__ */ u(He, { color: Dp(T), children: T }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (T, M) => M.diagnosis ? /* @__PURE__ */ S(G, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ u($.Text, { children: M.diagnosis.message }),
              /* @__PURE__ */ u($.Text, { type: "secondary", children: M.diagnosis.action })
            ] }) : M.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (T, M) => /* @__PURE__ */ S(G, { size: 4, children: [
              /* @__PURE__ */ u(
                E,
                {
                  size: "small",
                  disabled: !M.runId || !M.collectionFileId,
                  onClick: () => {
                    const B = new URLSearchParams({
                      runId: M.runId,
                      fileId: M.collectionFileId
                    });
                    window.location.href = `/industrial/files?${B.toString()}`;
                  },
                  children: "查看文件"
                }
              ),
              /* @__PURE__ */ u(
                E,
                {
                  size: "small",
                  disabled: y || M.status !== "Failed" && M.status !== "Interrupted",
                  onClick: () => void P(M),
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
const Fp = {
  Mismatch: 5,
  Error: 4,
  Warning: 3,
  Skipped: 2,
  OK: 1
}, Mp = {
  OK: "green",
  Warning: "orange",
  Mismatch: "red",
  Error: "volcano",
  Skipped: "default"
};
function MI(e) {
  return e.checks.reduce((r, t) => r === null || (Fp[t.status] ?? 0) > (Fp[r.status] ?? 0) ? t : r, null);
}
function LI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(0), [i, o] = C(() => {
    const y = new URLSearchParams(window.location.search);
    return { runId: y.get("runId") ?? "", fileId: y.get("fileId") ?? "" };
  }), [l, d] = C(null), c = U(async () => {
    try {
      const g = !!(i.runId || i.fileId) ? await r.hubQuery("industrial/file-details-query", {
        runId: i.runId,
        fileId: i.fileId
      }) : await r.hubQuery(wv((e == null ? void 0 : e.query) ?? "industrial/file-details", a));
      n(_y(g));
    } catch (y) {
      d(y instanceof Error ? y.message : String(y));
    }
  }, [e == null ? void 0 : e.query, i.fileId, i.runId, r, a]);
  $e(() => {
    c();
  }, [c]);
  const f = t, p = !!(i.runId || i.fileId), v = (y) => /* @__PURE__ */ S(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u($.Text, { strong: !0, children: "一致性校验（文件是唯一真源，不改变采集状态）" }),
    y.checks.length === 0 ? /* @__PURE__ */ u($.Text, { type: "secondary", children: "该文件尚未产生校验证据。" }) : /* @__PURE__ */ u(
      ze,
      {
        rowKey: "id",
        dataSource: y.checks,
        pagination: !1,
        size: "small",
        columns: [
          { title: "目标", dataIndex: "targetId" },
          {
            title: "判定",
            dataIndex: "status",
            render: (g) => /* @__PURE__ */ u(He, { color: Mp[g] ?? "default", children: g })
          },
          {
            title: "行（文件/台账/库）",
            key: "rows",
            render: (g, m) => `${m.fileRows} / ${m.parsedRows || "—"} / ${m.databaseRows}`
          },
          {
            title: "列（文件/入库）",
            key: "columns",
            render: (g, m) => `${m.fileColumns} / ${m.storedColumns}`
          },
          { title: "残缺行", dataIndex: "raggedRows" },
          {
            title: "说明",
            dataIndex: "note",
            render: (g) => g || "—"
          }
        ]
      }
    ),
    /* @__PURE__ */ u($.Text, { strong: !0, children: "目标交付" }),
    /* @__PURE__ */ u(
      ze,
      {
        rowKey: "id",
        dataSource: y.deliveries,
        pagination: !1,
        size: "small",
        columns: [
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (g) => /* @__PURE__ */ u(He, { children: g }) },
          { title: "记录", dataIndex: "records" },
          {
            title: "接受/拒绝/警告",
            key: "counts",
            render: (g, m) => `${m.accepted} / ${m.rejected} / ${m.warnings}`
          },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (g, m) => m.diagnosis ? /* @__PURE__ */ S(G, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ u($.Text, { children: m.diagnosis.message }),
              /* @__PURE__ */ u($.Text, { type: "secondary", children: m.diagnosis.action }),
              m.error && /* @__PURE__ */ u($.Text, { type: "secondary", children: m.error })
            ] }) : m.error ?? "—"
          }
        ]
      }
    )
  ] });
  return /* @__PURE__ */ S(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u($.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    !p && /* @__PURE__ */ u(bv, { page: a, hasNext: t.length > 0, onPage: s }),
    l && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: l }),
    p && /* @__PURE__ */ S(G, { children: [
      /* @__PURE__ */ u($.Text, { type: "secondary", children: "来自执行记录：仅显示指定文件" }),
      /* @__PURE__ */ u(E, { size: "small", onClick: () => {
        o({ runId: "", fileId: "" }), s(0);
      }, children: "显示全部文件" })
    ] }),
    /* @__PURE__ */ u(
      ze,
      {
        rowKey: "id",
        dataSource: f,
        pagination: !1,
        locale: { emptyText: /* @__PURE__ */ u(br, { image: br.PRESENTED_IMAGE_SIMPLE, description: "还没有文件处理记录", children: /* @__PURE__ */ u(
          E,
          {
            type: "primary",
            size: "small",
            onClick: () => {
              var y;
              return (y = r.navigate) == null ? void 0 : y.call(r, "/industrial/workflows");
            },
            children: "打开采集工作流"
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
            title: "一致性",
            key: "checks",
            render: (y, g) => {
              const m = MI(g);
              return m ? /* @__PURE__ */ u(He, { color: Mp[m.status] ?? "default", children: m.status }) : "—";
            }
          },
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
const pl = (e) => {
  const r = Ge(e);
  return Array.isArray(r) ? r : [];
}, jI = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function zI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [l, d] = C(null), [c, f] = C(""), [p, v] = C(""), [y, g] = C(), [m, P] = C(""), [T, M] = C(!0), [B, I] = C(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [b, q] = C(null), O = U(async () => {
    try {
      n(pl(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), s(pl(await r.hubQuery("industrial/resources"))), o(pl(await r.hubQuery("industrial/credentials")));
    } catch (N) {
      q(N instanceof Error ? N.message : String(N));
    }
  }, [e == null ? void 0 : e.query, r]);
  $e(() => {
    O();
  }, [O]);
  const Y = U(() => {
    d({ id: jI(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), f(""), v(""), g(void 0), P(""), M(!0), q(null);
  }, []), H = U((N) => {
    d(N), f(N.name), v(N.endpoint), g(N.credentialId ?? void 0), P(N.group ?? ""), M(N.enabled), q(null);
  }, []), z = U(async () => {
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
          enabled: T,
          group: m.trim() || null
        }), d(null), await O();
      } catch (N) {
        q(N instanceof Error ? N.message : String(N));
      }
    }
  }, [r, y, l, p, T, m, O, c]), se = U(async (N) => {
    q(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: N.id }), await O();
    } catch (Z) {
      q(Z instanceof Error ? Z.message : String(Z));
    }
  }, [r, O]), ve = U(async (N, Z) => {
    q(null);
    try {
      await r.hubCommand("industrial/save-machine", {
        id: N.id,
        name: N.name,
        endpoint: N.endpoint,
        credentialId: N.credentialId,
        enabled: Z
      }), await O();
    } catch (he) {
      q(he instanceof Error ? he.message : String(he));
    }
  }, [r, O]), ne = U(async (N, Z) => {
    q(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: N.id,
        machineId: Z || null
      }), await O();
    } catch (he) {
      q(he instanceof Error ? he.message : String(he));
    }
  }, [r, O]);
  return /* @__PURE__ */ S(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(G, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u($.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ u(E, { type: "primary", onClick: Y, children: "新增设备" })
    ] }),
    /* @__PURE__ */ u($.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    b && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: b }),
    B && /* @__PURE__ */ S(G, { children: [
      /* @__PURE__ */ S($.Text, { type: "secondary", children: [
        "来自采集配置：定位设备 ",
        B
      ] }),
      /* @__PURE__ */ u(E, { size: "small", onClick: () => I(""), children: "显示全部设备" })
    ] }),
    /* @__PURE__ */ u(
      ze,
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
              var Z;
              return ((Z = i.find((he) => he.id === N)) == null ? void 0 : Z.name) ?? "—";
            }
          },
          {
            title: "启用",
            dataIndex: "enabled",
            render: (N, Z) => /* @__PURE__ */ u(
              pt,
              {
                "aria-label": `设备 ${Z.name} 启用`,
                checked: N,
                onChange: (he) => void ve(Z, he)
              }
            )
          },
          { title: "操作", key: "actions", render: (N, Z) => /* @__PURE__ */ S(G, { children: [
            /* @__PURE__ */ u(E, { size: "small", onClick: () => H(Z), children: "编辑" }),
            /* @__PURE__ */ u(
              E,
              {
                size: "small",
                onClick: () => {
                  window.location.href = `/industrial/bindings?machineId=${encodeURIComponent(Z.id)}`;
                },
                children: "采集配置"
              }
            ),
            /* @__PURE__ */ u(E, { size: "small", danger: !0, onClick: () => void se(Z), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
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
            render: (N, Z) => /* @__PURE__ */ u(
              ge,
              {
                "aria-label": `资源 ${Z.name} 的设备`,
                style: { width: 220 },
                showSearch: !0,
                optionFilterProp: "label",
                value: Z.machineId ?? void 0,
                allowClear: !0,
                onChange: (he) => void ne(Z, he ?? ""),
                options: t.map((he) => ({ value: he.id, label: he.name }))
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      kr,
      {
        open: l !== null,
        title: l != null && l.name ? "编辑设备" : "新增设备",
        okText: "保存设备",
        cancelText: "取消",
        onCancel: () => d(null),
        onOk: () => void z(),
        children: /* @__PURE__ */ S(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(J, { label: "设备名称", required: !0, children: /* @__PURE__ */ u(
            K,
            {
              "aria-label": "设备名称",
              placeholder: "例如：一号机台",
              value: c,
              onChange: (N) => f(N.target.value)
            }
          ) }),
          /* @__PURE__ */ u(J, { label: "设备分组", hint: "用于批量绑定和分组筛选", children: /* @__PURE__ */ u(
            K,
            {
              "aria-label": "设备分组",
              placeholder: "例如 A车间 / 生产线1",
              value: m,
              onChange: (N) => P(N.target.value)
            }
          ) }),
          /* @__PURE__ */ u(J, { label: "设备地址", hint: "台账地址或 IP，实际连接由资源决定", children: /* @__PURE__ */ u(
            K,
            {
              "aria-label": "设备地址",
              placeholder: "台账地址 / IP",
              value: p,
              onChange: (N) => v(N.target.value)
            }
          ) }),
          /* @__PURE__ */ u(J, { label: "设备凭证", hint: "可选；用于该设备相关的来源资源", children: /* @__PURE__ */ u(
            ge,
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
                label: `${N.name} (${Sl(N.kind)})`
              }))
            }
          ) })
        ] })
      }
    )
  ] });
}
const Lp = ["filesystem.local", "filesystem.unc"], jp = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql", "sink.oracle"];
function BI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C(""), [l, d] = C(""), [c, f] = C("csv"), [p, v] = C([]), [y, g] = C([]), [m, P] = C(""), [T, M] = C("*.csv"), [B, I] = C("records"), [b, q] = C(""), [O, Y] = C(""), [H, z] = C(null), [se, ve] = C(!1);
  $e(() => {
    (async () => {
      try {
        const [D, R, k] = await Promise.all([
          r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
          r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes"),
          r.hubQuery("industrial/file-profiles")
        ]), Q = kl(D);
        n(Q), s(Xp(R));
        const Te = (k == null ? void 0 : k.data) ?? k;
        g(Array.isArray(Te) ? Te : []);
        const oe = Q.filter((Se) => Lp.includes(Se.type));
        d((Se) => {
          var Le;
          return Se || ((Le = oe[0]) == null ? void 0 : Le.id) || "";
        });
        const Ke = Q.filter((Se) => jp.some((Le) => Se.type === Le.split(".")[1]));
        v((Se) => Se.length > 0 ? Se : Ke.length === 1 ? [Ke[0].id] : []);
      } catch (D) {
        z(D instanceof Error ? D.message : String(D));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const ne = t.filter((D) => Lp.includes(D.type)), N = t.filter((D) => jp.some((R) => D.type === R.split(".")[1])), Z = Nr(
    () => new Map(a.map((D) => [D.nodeTypeId, D])),
    [a]
  ), he = U(async () => {
    var D;
    if (!i.trim()) {
      z("请输入任务名称");
      return;
    }
    if (!l) {
      z("请选择数据来源");
      return;
    }
    if (p.length === 0) {
      z("请至少选择一个目标");
      return;
    }
    ve(!0), z(null);
    try {
      const R = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36), k = `quick-${R}`;
      let Q = m;
      Q || (Q = `quick-profile-${R}`, await r.hubCommand("industrial/save-file-profile", {
        id: Q,
        name: `${i.trim()} 文件配置`,
        fileNamePattern: T.trim() || "*.csv",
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
        businessGroup: b.trim(),
        fileTable: O.trim()
      }));
      const oe = `industrial.${t.find((re) => re.id === l).type}`, Ke = `industrial.reader.${c}`, Se = (re, ae, qe, V, Ee) => ({ id: re, type: ae, config: Ee, x: qe, y: V }), Le = (re, ae) => {
        var Ee, le;
        const qe = Z.get(Oe[re]), V = Z.get(Oe[ae]);
        return {
          source: re,
          sourcePort: ((Ee = qe.outputs[0]) == null ? void 0 : Ee.name) ?? "output",
          target: ae,
          targetPort: ((le = V.inputs[0]) == null ? void 0 : le.name) ?? "input"
        };
      }, Xe = [
        Se("src", oe, 80, 120, { resourceId: l }),
        Se("read", Ke, 260, 120, {}),
        Se(
          "map",
          "industrial.transform.mapping",
          420,
          120,
          { mapping: {}, dropUnmapped: !0 }
        ),
        Se(
          "check",
          "industrial.transform.validate",
          540,
          120,
          { required: [], types: {}, onInvalid: "drop" }
        ),
        ...p.map((re, ae) => Se(
          `sink${ae + 1}`,
          `industrial.sink.${t.find((qe) => qe.id === re).type}`,
          680,
          80 + ae * 120,
          { targetResourceId: re }
        ))
      ], Oe = Object.fromEntries(Xe.map((re) => [re.id, re.type])), nr = [
        Le("src", "read"),
        Le("read", "map"),
        Le("map", "check"),
        ...p.map((re, ae) => Le("check", `sink${ae + 1}`))
      ], L = {
        ...$t(k),
        name: i.trim(),
        nodes: Xe,
        edges: nr,
        resourceReferences: [l, ...p],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", L), await r.hubCommand("industrial/publish-workflow", { workflowId: k }), (D = r.navigate) == null || D.call(r, `/industrial/bindings?workflowId=${encodeURIComponent(k)}&fileProfileId=${encodeURIComponent(Q)}`);
    } catch (R) {
      z(R instanceof Error ? R.message : String(R));
    } finally {
      ve(!1);
    }
  }, [
    b,
    r,
    T,
    O,
    c,
    Z,
    i,
    m,
    t,
    l,
    p,
    B
  ]), ye = (D, R, k) => /* @__PURE__ */ S("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
    /* @__PURE__ */ u($.Text, { strong: !0, children: D }),
    k,
    /* @__PURE__ */ u($.Text, { type: "secondary", style: { fontSize: 12 }, children: R })
  ] });
  return /* @__PURE__ */ S(G, { direction: "vertical", size: 14, style: { width: "100%" }, children: [
    /* @__PURE__ */ u($.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ u($.Text, { type: "secondary", children: "选择来源、目标和文件匹配规则，自动生成基础文件配置与标准工作流，创建后直接进入绑定页。" }),
    H && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: H }),
    ne.length === 0 && /* @__PURE__ */ u(
      De,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可用的数据来源",
        description: "先创建本地目录或 Windows UNC 来源资源，再回来创建任务。",
        action: /* @__PURE__ */ u(E, { size: "small", onClick: () => {
          var D;
          return (D = r.navigate) == null ? void 0 : D.call(r, "/industrial/resources");
        }, children: "打开资源管理" })
      }
    ),
    N.length === 0 && /* @__PURE__ */ u(
      De,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可用的目标数据库",
        description: "先创建 SQLite / SQL Server / PostgreSQL / MySQL 目标资源。",
        action: /* @__PURE__ */ u(E, { size: "small", onClick: () => {
          var D;
          return (D = r.navigate) == null ? void 0 : D.call(r, "/industrial/resources");
        }, children: "打开资源管理" })
      }
    ),
    /* @__PURE__ */ S("div", { style: { display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)", gap: 12 }, children: [
      ye(
        "任务名称",
        "用于生成工作流和基础文件配置的名称",
        /* @__PURE__ */ u(
          K,
          {
            "aria-label": "任务名称",
            placeholder: "例如：一号线日报采集",
            value: i,
            onChange: (D) => o(D.target.value)
          }
        )
      ),
      ye(
        "数据格式",
        "决定使用哪个读取器",
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "数据格式",
            value: c,
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (D) => {
              f(D), M(D === "excel" ? "*.xlsx" : D === "json" ? "*.json" : "*.csv");
            },
            options: ["csv", "excel", "json"].map((D) => ({ value: D, label: D.toUpperCase() }))
          }
        )
      ),
      ye(
        "数据来源",
        "来源资源必须已创建并启用",
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "数据来源",
            placeholder: "请选择来源资源",
            showSearch: !0,
            optionFilterProp: "label",
            value: l || void 0,
            onChange: (D) => d(D),
            options: ne.map((D) => ({ value: D.id, label: `${D.name} (${D.type})` }))
          }
        )
      ),
      ye(
        "文件匹配规则",
        "支持通配符，例如 *.csv、aaa_*.log",
        /* @__PURE__ */ u(
          K,
          {
            "aria-label": "文件匹配规则",
            placeholder: "*.csv",
            value: T,
            onChange: (D) => M(D.target.value)
          }
        )
      )
    ] }),
    /* @__PURE__ */ S("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }, children: [
      ye(
        "目标资源",
        "可以同时选择多个目标；每个目标都会收到同一批记录",
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "目标资源 ID 列表",
            mode: "multiple",
            allowClear: !0,
            placeholder: "请选择目标数据库",
            value: p,
            optionFilterProp: "label",
            onChange: (D) => v(D),
            options: N.map((D) => ({ value: D.id, label: `${D.name} (${D.type})` }))
          }
        )
      ),
      ye(
        "文件配置（可选）",
        "留空时自动创建基础配置；已有映射配置请直接选择",
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "文件配置",
            allowClear: !0,
            placeholder: "自动创建基础配置",
            showSearch: !0,
            optionFilterProp: "label",
            value: m || void 0,
            onChange: (D) => P(D ?? ""),
            options: y.map((D) => ({
              value: D.id,
              label: `${D.name} (v${D.version})`
            }))
          }
        )
      ),
      !m && ye(
        "目标表名",
        "每种格式独立表，例如 t_collector_laser_aaa",
        /* @__PURE__ */ u(
          K,
          {
            "aria-label": "目标表名",
            placeholder: "records",
            value: B,
            onChange: (D) => I(D.target.value)
          }
        )
      ),
      !m && ye(
        "业务分组",
        "写入文件登记表，用于区分不同业务",
        /* @__PURE__ */ u(
          K,
          {
            "aria-label": "业务分组",
            placeholder: "例如：laser",
            value: b,
            onChange: (D) => q(D.target.value)
          }
        )
      )
    ] }),
    /* @__PURE__ */ S(G, { children: [
      /* @__PURE__ */ u(E, { type: "primary", loading: se, onClick: () => void he(), children: "创建并发布" }),
      /* @__PURE__ */ u($.Text, { type: "secondary", children: "创建后进入绑定页，选择机台即可开始采集。" })
    ] })
  ] });
}
const UI = ["text", "int", "bigint", "float", "bool", "timestamp", "date"];
function GI({ value: e, onChange: r }) {
  const t = (n, a) => r(e.map((s, i) => i === n ? { ...s, ...a } : s));
  return /* @__PURE__ */ S("div", { "data-testid": "profile-columns", className: "industrial-kv-editor", children: [
    e.map((n, a) => /* @__PURE__ */ S(G, { wrap: !0, size: 4, children: [
      /* @__PURE__ */ u(
        K,
        {
          "aria-label": `目标字段 ${a + 1}`,
          placeholder: "目标列",
          value: n.target,
          onChange: (s) => t(a, { target: s.target.value })
        }
      ),
      /* @__PURE__ */ u(
        K,
        {
          "aria-label": `来源字段 ${a + 1}`,
          placeholder: "文件字段",
          value: n.source,
          onChange: (s) => t(a, { source: s.target.value })
        }
      ),
      /* @__PURE__ */ u(
        ge,
        {
          "aria-label": `字段类型 ${a + 1}`,
          value: n.type,
          options: UI.map((s) => ({ value: s, label: s })),
          onChange: (s) => t(a, { type: s })
        }
      ),
      /* @__PURE__ */ u(
        ge,
        {
          "aria-label": `字段必填 ${a + 1}`,
          value: n.required ? "true" : "false",
          options: [{ value: "true", label: "必填" }, { value: "false", label: "可选" }],
          onChange: (s) => t(a, { required: s === "true" })
        }
      ),
      /* @__PURE__ */ u(
        ge,
        {
          "aria-label": `字段豁免 ${a + 1}`,
          value: n.optional ? "true" : "false",
          options: [{ value: "true", label: "缺列豁免" }, { value: "false", label: "缺列告警" }],
          onChange: (s) => t(a, { optional: s === "true" })
        }
      ),
      /* @__PURE__ */ u(
        K,
        {
          "aria-label": `字段别名 ${a + 1}`,
          placeholder: "别名，逗号分隔",
          value: n.aliases,
          onChange: (s) => t(a, { aliases: s.target.value })
        }
      ),
      /* @__PURE__ */ u(
        jr,
        {
          "aria-label": `重名列序号 ${a + 1}`,
          min: 0,
          value: n.occurrence,
          onChange: (s) => t(a, { occurrence: Number(s) || 0 })
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除字段 ${a + 1}`,
          onClick: () => r(e.filter((s, i) => i !== a)),
          children: "删"
        }
      )
    ] }, a)),
    /* @__PURE__ */ u(E, { size: "small", type: "dashed", block: !0, onClick: () => r([...e, {
      target: "",
      source: "",
      type: "text",
      required: !1,
      optional: !1,
      aliases: "",
      occurrence: 0
    }]), children: "添加字段定义" }),
    e.some((n) => !n.target.trim() || !n.source.trim()) && /* @__PURE__ */ u($.Text, { type: "danger", className: "industrial-editor-error", children: "每个字段都需要目标列和来源字段" })
  ] });
}
function zp({ value: e, onChange: r, includeFrom: t = !1, testId: n, label: a }) {
  const s = (i, o) => r(e.map((l, d) => d === i ? { ...l, ...o } : l));
  return /* @__PURE__ */ S("div", { "data-testid": n, className: "industrial-kv-editor", children: [
    e.map((i, o) => /* @__PURE__ */ S(G, { wrap: !0, size: 4, children: [
      t && /* @__PURE__ */ u(
        K,
        {
          "aria-label": `${a} 来源 ${o + 1}`,
          placeholder: "来源",
          value: i.from ?? "",
          onChange: (l) => s(o, { from: l.target.value })
        }
      ),
      /* @__PURE__ */ u(
        K,
        {
          "aria-label": `${a} 正则 ${o + 1}`,
          placeholder: "正则，命名组用 value",
          value: i.pattern,
          onChange: (l) => s(o, { pattern: l.target.value })
        }
      ),
      /* @__PURE__ */ u(
        K,
        {
          "aria-label": `${a} 字段 ${o + 1}`,
          placeholder: "字段名",
          value: i.key,
          onChange: (l) => s(o, { key: l.target.value })
        }
      ),
      /* @__PURE__ */ u(
        ge,
        {
          "aria-label": `${a} 必填 ${o + 1}`,
          value: i.required ? "true" : "false",
          options: [{ value: "true", label: "必填" }, { value: "false", label: "可选" }],
          onChange: (l) => s(o, { required: l === "true" })
        }
      ),
      /* @__PURE__ */ u(
        E,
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
    /* @__PURE__ */ S(E, { size: "small", type: "dashed", block: !0, onClick: () => r([...e, { from: "", pattern: "", key: "", required: !0 }]), children: [
      "添加",
      a
    ] }),
    e.some((i) => i.pattern.trim() && !i.key.trim()) && /* @__PURE__ */ u($.Text, { type: "danger", className: "industrial-editor-error", children: "每条规则都需要字段名" })
  ] });
}
const KI = (e) => {
  const r = Ge(e);
  return Array.isArray(r) ? r : [];
}, gl = {
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: 12
};
function Ot({ label: e, hint: r, checked: t, onChange: n }) {
  return /* @__PURE__ */ S("div", { style: { display: "flex", alignItems: "flex-start", gap: 8 }, children: [
    /* @__PURE__ */ u(pt, { "aria-label": e, checked: t, onChange: n }),
    /* @__PURE__ */ S("div", { children: [
      /* @__PURE__ */ u($.Text, { children: e }),
      /* @__PURE__ */ u($.Text, { type: "secondary", style: { display: "block", fontSize: 12 }, children: r })
    ] })
  ] });
}
const VI = "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required,directoryPattern,datePattern,flat,metadataRules,table,businessGroup,fileTable", HI = "daily-csv,示例：每日 CSV,*.csv,csv,,true,utf-8,reading=record_value,reading,,,false,filename|(?<value>\\d{8})|date|false,records,laser,laser_files", WI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error), n.readAsDataURL(e);
}), Bp = () => ({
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
  fileTable: "",
  columns: [],
  headerCheck: "warn",
  autoColumns: !1,
  metadataRules: []
});
function QI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(null), [i, o] = C({}), [l, d] = C([]), [c, f] = C("warn"), [p, v] = C(!1), [y, g] = C(""), [m, P] = C([]), [T, M] = C(""), [B, I] = C("0"), [b, q] = C(""), [O, Y] = C({}), [H, z] = C([]), [se, ve] = C(""), [ne, N] = C(null), [Z, he] = C(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [ye, D] = C(null), [R, k] = C(null), [Q, Te] = C(!1), oe = U(async () => {
    try {
      n(KI(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (L) {
      D(L instanceof Error ? L.message : String(L));
    }
  }, [e == null ? void 0 : e.query, r]);
  $e(() => {
    oe();
  }, [oe]);
  const Ke = U(() => {
    const L = `${VI}
${HI}
`, re = URL.createObjectURL(new Blob(["\uFEFF", L], { type: "text/csv;charset=utf-8" })), ae = document.createElement("a");
    ae.href = re, ae.download = "file-profile-template.csv", ae.click(), URL.revokeObjectURL(re);
  }, []), Se = U(async (L) => {
    if (L) {
      Te(!0), D(null), k(null);
      try {
        L.name.toLocaleLowerCase().endsWith(".xlsx") ? await r.hubCommand("industrial/import-file-profiles", { xlsx: await WI(L) }) : await r.hubCommand("industrial/import-file-profiles", {
          csv: (await L.text()).replace(/^\uFEFF/, "")
        }), await oe(), k(`已导入 ${L.name}`);
      } catch (re) {
        D(re instanceof Error ? re.message : String(re));
      } finally {
        Te(!1);
      }
    }
  }, [r, oe]), Le = U((L) => {
    const re = L ? {
      ...L,
      targetTable: L.targetTable || "records",
      businessGroup: L.businessGroup || "",
      fileTable: L.fileTable || ""
    } : Bp();
    s(re), N(null), o({ ...re.mapping ?? {} }), d((re.columns ?? []).map((qe) => ({
      target: qe.target,
      source: qe.source,
      type: qe.type || "text",
      required: !!qe.required,
      optional: !!qe.optional,
      aliases: (qe.aliases ?? []).join(","),
      occurrence: qe.occurrence ?? 0
    }))), f(re.headerCheck || "warn"), v(!!re.autoColumns), g((re.requiredFields ?? []).join(",")), P((re.metadataRules ?? []).map((qe) => ({ ...qe })));
    const ae = re.readerOptions;
    M(((ae == null ? void 0 : ae.extensions) ?? []).join(",")), I(String((ae == null ? void 0 : ae.skipLines) ?? 0)), q((ae == null ? void 0 : ae.commentPrefix) ?? ""), Y({ ...(ae == null ? void 0 : ae.columnMap) ?? {} }), z(((ae == null ? void 0 : ae.contentMetadataRules) ?? []).map((qe) => ({ ...qe }))), D(null);
  }, []), Xe = U(() => {
    Le({
      ...Bp(),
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
      fileTable: "laser_files",
      metadataRules: [
        { from: "filename", pattern: "(?<value>\\d{8})", key: "date", required: !1 }
      ]
    });
  }, [Le]), Oe = U(async () => {
    if (a) {
      if (!a.name.trim()) {
        D("请输入配置名称");
        return;
      }
      D(null);
      try {
        const L = {};
        for (const [V, Ee] of Object.entries(i))
          V.trim() && Ee.trim() && (L[V.trim()] = Ee.trim());
        const re = m.map((V, Ee) => ({
          from: (V.from ?? "").trim(),
          // Normalize Python-style named groups before validating and storing.
          pattern: V.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: V.key.trim(),
          required: V.required
        })).filter((V) => V.from && V.pattern && V.key);
        re.forEach((V, Ee) => {
          try {
            new RegExp(V.pattern);
          } catch (le) {
            throw new Error(`元数据规则第 ${Ee + 1} 行正则无效：${le instanceof Error ? le.message : String(le)}`);
          }
        });
        const ae = {};
        for (const [V, Ee] of Object.entries(O))
          V.trim() && Ee.trim() && (ae[V.trim()] = Ee.trim());
        const qe = H.map((V) => ({
          pattern: V.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: V.key.trim(),
          required: V.required
        })).filter((V) => V.pattern && V.key);
        qe.forEach((V, Ee) => {
          try {
            new RegExp(V.pattern);
          } catch (le) {
            throw new Error(`内容元数据规则第 ${Ee + 1} 行正则无效：${le instanceof Error ? le.message : String(le)}`);
          }
        }), await r.hubCommand("industrial/save-file-profile", {
          id: a.id,
          name: a.name.trim(),
          fileNamePattern: a.fileNamePattern,
          table: a.targetTable || "records",
          businessGroup: a.businessGroup,
          fileTable: a.fileTable,
          columns: l.filter((V) => V.target.trim() && V.source.trim()).map((V) => ({
            target: V.target.trim(),
            source: V.source.trim(),
            type: V.type,
            required: V.required,
            optional: V.optional,
            aliases: V.aliases.split(/[,;]/).map((Ee) => Ee.trim()).filter(Boolean),
            occurrence: V.occurrence
          })),
          headerCheck: c,
          autoColumns: p,
          format: a.format,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          enabled: a.enabled,
          mapping: L,
          required: y.split(/[,;]/).map((V) => V.trim()).filter(Boolean),
          directoryPattern: a.directoryPattern,
          datePattern: a.datePattern,
          flat: a.flat,
          metadataRules: re,
          reader: {
            extensions: T.split(/[,;]/).map((V) => V.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(B, 10) || 0),
            commentPrefix: b,
            columnMap: ae,
            contentMetadataRules: qe
          }
        }), s(null), await oe();
      } catch (L) {
        D(L instanceof Error ? L.message : String(L));
      }
    }
  }, [
    p,
    O,
    l,
    b,
    H,
    r,
    a,
    T,
    c,
    oe,
    i,
    m,
    y,
    B
  ]), nr = U(async () => {
    if (a) {
      D(null), N(null);
      try {
        const L = H.map((ae) => ({
          pattern: ae.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: ae.key.trim(),
          required: ae.required
        })).filter((ae) => ae.pattern && ae.key);
        L.forEach((ae) => {
          try {
            new RegExp(ae.pattern);
          } catch (qe) {
            throw new Error(`内容元数据规则正则无效：${qe instanceof Error ? qe.message : String(qe)}`);
          }
        });
        const re = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `trial-${Date.now()}`;
        await r.hubCommand("industrial/preview-file-profile", {
          requestId: re,
          sample: se,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          skipLines: Math.max(0, Number.parseInt(B, 10) || 0),
          commentPrefix: b,
          columnMap: O,
          contentMetadataRules: L
        }), N(await r.hubQuery(`industrial/preview-result/${re}`));
      } catch (L) {
        D(L instanceof Error ? L.message : String(L));
      }
    }
  }, [O, b, H, r, a, se, B]);
  return /* @__PURE__ */ S(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(G, { style: { width: "100%", justifyContent: "space-between" }, wrap: !0, children: [
      /* @__PURE__ */ u($.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ S(G, { wrap: !0, children: [
        /* @__PURE__ */ u(E, { onClick: Xe, children: "示例配置" }),
        /* @__PURE__ */ u(E, { onClick: Ke, children: "下载 CSV 模板" }),
        /* @__PURE__ */ u(
          st,
          {
            accept: ".csv,.xlsx",
            showUploadList: !1,
            "aria-label": "导入文件配置",
            beforeUpload: (L) => (Se(L), !1),
            children: /* @__PURE__ */ u(E, { loading: Q, children: "导入配置" })
          }
        ),
        /* @__PURE__ */ u(E, { type: "primary", onClick: () => Le(), children: "新建文件配置" })
      ] })
    ] }),
    /* @__PURE__ */ u($.Text, { type: "secondary", style: { display: "block" }, children: "支持 CSV / Excel 批量导入；模板含一行可保存的示例。也可以点“示例配置”直接查看推荐填法。" }),
    ye && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: ye }),
    R && /* @__PURE__ */ u(
      De,
      {
        type: "success",
        showIcon: !0,
        closable: !0,
        message: R,
        onClose: () => k(null)
      }
    ),
    Z && /* @__PURE__ */ S(G, { children: [
      /* @__PURE__ */ S($.Text, { type: "secondary", children: [
        "来自采集配置：定位格式 ",
        Z
      ] }),
      /* @__PURE__ */ u(E, { size: "small", onClick: () => he(""), children: "显示全部格式" })
    ] }),
    /* @__PURE__ */ u(
      ze,
      {
        rowKey: "id",
        dataSource: Z ? t.filter((L) => L.id === Z) : t,
        pagination: !1,
        columns: [
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "目标表", dataIndex: "targetTable" },
          { title: "业务分组", dataIndex: "businessGroup" },
          { title: "文件登记表", dataIndex: "fileTable", render: (L) => L || "目标资源默认" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (L, re) => /* @__PURE__ */ u(E, { size: "small", onClick: () => Le(re), children: "编辑" }) }
        ]
      }
    ),
    /* @__PURE__ */ u(
      kr,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        width: 900,
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => s(null),
        onOk: () => void Oe(),
        styles: { body: { maxHeight: "72vh", overflowY: "auto", paddingRight: 8 } },
        children: a && /* @__PURE__ */ S(G, { direction: "vertical", size: 16, style: { width: "100%" }, children: [
          /* @__PURE__ */ S("div", { children: [
            /* @__PURE__ */ u($.Title, { level: 5, style: { margin: "0 0 8px" }, children: "基本信息" }),
            /* @__PURE__ */ S("div", { style: gl, children: [
              /* @__PURE__ */ u(J, { label: "配置名称", required: !0, children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "配置名称",
                  placeholder: "例如：一号线日报 CSV",
                  value: a.name,
                  onChange: (L) => s({ ...a, name: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "文件格式", hint: "选择用哪个读取器解析文件", children: /* @__PURE__ */ u(
                ge,
                {
                  "aria-label": "文件格式",
                  value: a.format,
                  showSearch: !0,
                  optionFilterProp: "label",
                  onChange: (L) => s({ ...a, format: L }),
                  options: [
                    { value: "csv", label: "CSV / 文本" },
                    { value: "excel", label: "Excel" },
                    { value: "json", label: "JSON" }
                  ]
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "文件匹配规则", hint: "支持通配符，例如 *.csv、*.log", children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "文件匹配规则",
                  placeholder: "*.csv",
                  value: a.fileNamePattern,
                  onChange: (L) => s({ ...a, fileNamePattern: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "分隔符", hint: "CSV 使用；制表符可填 \\t", children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "分隔符",
                  placeholder: ",",
                  value: a.delimiter,
                  onChange: (L) => s({ ...a, delimiter: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "编码", hint: "一般保持 utf-8", children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "编码",
                  placeholder: "utf-8",
                  value: a.encoding,
                  onChange: (L) => s({ ...a, encoding: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "目标表名", hint: "每种格式一张表，例如 laser_aaa、laser_sinsyuku", children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "目标表名",
                  placeholder: "records",
                  value: a.targetTable,
                  onChange: (L) => s({ ...a, targetTable: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "业务分组", hint: "写入文件登记表，用于区分不同业务，例如 laser", children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "业务分组",
                  placeholder: "laser",
                  value: a.businessGroup,
                  onChange: (L) => s({ ...a, businessGroup: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "文件登记表", hint: "不同业务请使用不同表；留空则用目标资源默认", children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files",
                  value: a.fileTable,
                  onChange: (L) => s({ ...a, fileTable: L.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ S("div", { style: { display: "flex", gap: 28, flexWrap: "wrap", marginTop: 12 }, children: [
              /* @__PURE__ */ u(
                Ot,
                {
                  label: "首行为表头",
                  hint: "关闭后按 Column1、Column2 读取",
                  checked: a.hasHeader,
                  onChange: (L) => s({ ...a, hasHeader: L })
                }
              ),
              /* @__PURE__ */ u(
                Ot,
                {
                  label: "单文件模式",
                  hint: "只处理匹配到的单个文件",
                  checked: a.flat,
                  onChange: (L) => s({ ...a, flat: L })
                }
              ),
              /* @__PURE__ */ u(
                Ot,
                {
                  label: "启用配置",
                  hint: "停用后绑定不会使用该格式",
                  checked: a.enabled,
                  onChange: (L) => s({ ...a, enabled: L })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ S("div", { children: [
            /* @__PURE__ */ u($.Title, { level: 5, style: { margin: "0 0 8px" }, children: "文件定位" }),
            /* @__PURE__ */ S("div", { style: gl, children: [
              /* @__PURE__ */ u(J, { label: "日期目录模板", hint: "留空则递归扫描来源目录", children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "日期目录模板",
                  placeholder: "YYYY-MM-DD",
                  value: a.directoryPattern,
                  onChange: (L) => s({ ...a, directoryPattern: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "日期文件模板", hint: "留空则按文件名中的日期解析", children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "日期文件模板",
                  placeholder: "yyyyMMdd-*.csv",
                  value: a.datePattern,
                  onChange: (L) => s({ ...a, datePattern: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "扩展名", hint: "额外识别的扩展名，逗号分隔；例如 .log,.txt", full: !0, children: /* @__PURE__ */ u(
                K,
                {
                  "aria-label": "扩展名",
                  placeholder: ".log,.txt",
                  value: T,
                  onChange: (L) => M(L.target.value)
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ S("div", { children: [
            /* @__PURE__ */ u($.Title, { level: 5, style: { margin: "0 0 8px" }, children: "结构化列定义（优先）" }),
            /* @__PURE__ */ u($.Text, { type: "secondary", style: { display: "block", marginBottom: 6 }, children: "目标列、来源字段、类型、必填/缺列豁免；重名列用 occurrence 选择第几次出现，别名用于表头代际变化。" }),
            /* @__PURE__ */ u(GI, { value: l, onChange: d }),
            /* @__PURE__ */ S(G, { wrap: !0, style: { margin: "8px 0 14px" }, children: [
              /* @__PURE__ */ u(J, { label: "表头校验", hint: "strict 阻断未声明列，warn 只记录", children: /* @__PURE__ */ u(
                ge,
                {
                  "aria-label": "表头校验",
                  value: c,
                  options: [{ value: "warn", label: "warn" }, { value: "strict", label: "strict" }],
                  onChange: (L) => f(L)
                }
              ) }),
              /* @__PURE__ */ u(
                Ot,
                {
                  label: "自动补列",
                  hint: "未声明字段按表头保留为文本列",
                  checked: p,
                  onChange: v
                }
              )
            ] }),
            /* @__PURE__ */ u($.Title, { level: 5, style: { margin: "0 0 8px" }, children: "解析与字段映射（兼容）" }),
            /* @__PURE__ */ S(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(J, { label: "字段映射", hint: "左边填目标字段，右边填文件中的来源字段", children: /* @__PURE__ */ u(
                wl,
                {
                  value: i,
                  onChange: o,
                  testId: "profile-mapping",
                  valueOptions: (ne == null ? void 0 : ne.columns) ?? []
                }
              ) }),
              /* @__PURE__ */ S("div", { style: gl, children: [
                /* @__PURE__ */ u(J, { label: "必填字段", hint: "逗号或分号分隔；缺失时该文件失败", children: /* @__PURE__ */ u(
                  K,
                  {
                    "aria-label": "必填字段",
                    placeholder: "reading,shift",
                    value: y,
                    onChange: (L) => g(L.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(J, { label: "跳过行数", hint: "跳过文件头部的说明行", children: /* @__PURE__ */ u(
                  K,
                  {
                    "aria-label": "跳过行数",
                    placeholder: "0",
                    value: B,
                    onChange: (L) => I(L.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(J, { label: "注释前缀", hint: "以此前缀开头的行会被忽略", children: /* @__PURE__ */ u(
                  K,
                  {
                    "aria-label": "注释前缀",
                    placeholder: "#",
                    value: b,
                    onChange: (L) => q(L.target.value)
                  }
                ) })
              ] }),
              /* @__PURE__ */ u(J, { label: "无表头列映射", hint: "没有表头时，把 Column1、Column2 映射到业务字段", children: /* @__PURE__ */ u(
                wl,
                {
                  value: O,
                  onChange: Y,
                  testId: "profile-column-map",
                  valueOptions: (ne == null ? void 0 : ne.columns) ?? []
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ S("div", { children: [
            /* @__PURE__ */ u($.Title, { level: 5, style: { margin: "0 0 8px" }, children: "元数据规则" }),
            /* @__PURE__ */ S(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(J, { label: "路径 / 文件名元数据", hint: "从目录或文件名中提取日期、工单号等", children: /* @__PURE__ */ u(
                zp,
                {
                  label: "元数据规则",
                  includeFrom: !0,
                  value: m,
                  onChange: P,
                  testId: "profile-metadata-rules"
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "内容元数据", hint: "从文件内容行中提取元数据", children: /* @__PURE__ */ u(
                zp,
                {
                  label: "内容元数据规则",
                  value: H,
                  onChange: z,
                  testId: "profile-content-rules"
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ S("div", { children: [
            /* @__PURE__ */ u($.Title, { level: 5, style: { margin: "0 0 8px" }, children: "试解析样本" }),
            /* @__PURE__ */ S(G, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
              /* @__PURE__ */ u($.Text, { type: "secondary", children: "粘贴真实文件样本，使用生产解析器查看前 20 条结果" }),
              /* @__PURE__ */ u(
                K.TextArea,
                {
                  "aria-label": "文件样本",
                  rows: 3,
                  placeholder: "粘贴 CSV / log / txt 样本",
                  value: se,
                  onChange: (L) => ve(L.target.value)
                }
              ),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void nr(), children: "试解析样本" }),
              ne && /* @__PURE__ */ S("div", { "data-testid": "profile-trial-result", children: [
                /* @__PURE__ */ S(G, { wrap: !0, children: [
                  /* @__PURE__ */ S($.Text, { type: "secondary", children: [
                    "前 20 行中解析 ",
                    ne.count,
                    " 行，告警 ",
                    ne.warnings
                  ] }),
                  /* @__PURE__ */ S($.Text, { type: "secondary", children: [
                    "推荐列：",
                    (ne.columns ?? []).join("、") || "未识别"
                  ] }),
                  ne.detectedHasHeader !== a.hasHeader && /* @__PURE__ */ u(E, { size: "small", onClick: () => s({ ...a, hasHeader: !!ne.detectedHasHeader }), children: "采用推荐表头" })
                ] }),
                /* @__PURE__ */ u(
                  ze,
                  {
                    rowKey: "__index",
                    size: "small",
                    pagination: !1,
                    dataSource: (ne.records ?? []).map((L, re) => ({ ...L, __index: re })),
                    columns: [...new Set((ne.records ?? []).flatMap((L) => Object.keys(L)))].filter((L) => L !== "__index").map((L) => ({ title: L, dataIndex: L, key: L }))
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
const Nt = (e) => {
  const r = Ge(e);
  return Array.isArray(r) ? r : [];
}, YI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
}), Up = [
  { title: "机台", dataIndex: "machineId" },
  { title: "文件格式", dataIndex: "fileProfileId" },
  { title: "来源资源", dataIndex: "sourceResourceId" },
  { title: "来源解析", dataIndex: "sourceResolution" },
  { title: "结果", dataIndex: "status" }
];
function JI({ block: e, ctx: r }) {
  var Zl, eu, ru, tu, nu, au, iu, su, ou, lu, uu, cu, du, fu, hu, pu, gu, vu;
  const [t, n] = C([]), [a, s] = C(0), [i, o] = C(0), [l, d] = C({}), [c, f] = C([]), [p, v] = C([]), [y, g] = C([]), [m, P] = C([]), [T, M] = C([]), [B, I] = C([]), [b, q] = C([]), [O, Y] = C(), [H, z] = C(1), [se, ve] = C("resource-{machine}"), [ne, N] = C([]), [Z, he] = C(""), [ye, D] = C(""), [R, k] = C(null), [Q, Te] = C(""), [oe, Ke] = C(""), [Se, Le] = C(null), [Xe, Oe] = C("manual"), [nr, L] = C(""), [re, ae] = C(""), [qe, V] = C(""), [Ee, le] = C(""), [ar, Ze] = C(""), [pr, er] = C(""), [me, Fe] = C(null), [ke, ir] = C(null), [ur, mr] = C(null), [cr, Hr] = C(1), [We, _e] = C(0), [sr, Qe] = C(""), [ee, Ve] = C(null), [or, tt] = C(null), [Lr, It] = C(""), [xr, Ct] = C(""), [Wr, ln] = C(), [Qr, un] = C(""), [nt, cn] = C("设备维护"), [St, ue] = C(null), [Ye, w] = C(!1), x = Ue(null), te = U(async () => {
    try {
      const h = Nt(await r.hubQuery("industrial/machines"));
      v(h), I((A) => A.filter((j) => h.some((W) => W.id === j))), g(Nt(await r.hubQuery("industrial/file-profiles"))), P(Nt(await r.hubQuery("industrial/workflows"))), M(Nt(await r.hubQuery("industrial/resources")));
      try {
        Le(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (h) {
      ue(h instanceof Error ? h.message : String(h));
    }
  }, [r]), ie = U(async (h, A) => {
    try {
      const j = await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/bindings-query", {
        page: String(Math.max(0, h)),
        pageSize: "20",
        filter: A
      }), W = Ge(j), Ne = Array.isArray(W) ? W : (W == null ? void 0 : W.items) ?? [];
      n(Array.isArray(Ne) ? Ne : []), s(Number((W == null ? void 0 : W.total) ?? Ne.length ?? 0)), o(Number((W == null ? void 0 : W.page) ?? h)), d((W == null ? void 0 : W.summary) ?? {});
    } catch (j) {
      ue(j instanceof Error ? j.message : String(j));
    }
  }, [e == null ? void 0 : e.query, r]), X = U(async () => {
    await Promise.all([te(), ie(0, sr)]);
  }, [sr, ie, te]);
  $e(() => {
    te();
  }, [te]), $e(() => {
    const h = window.setTimeout(() => {
      ie(0, sr);
    }, 250);
    return () => window.clearTimeout(h);
  }, [sr, ie]);
  const be = U(async (h) => {
    try {
      const A = await r.hubQuery("industrial/bindings-query", {
        page: "0",
        pageSize: "50",
        filter: h
      }), j = Ge(A);
      f(Array.isArray(j == null ? void 0 : j.items) ? j.items : []);
    } catch {
    }
  }, [r]);
  $e(() => {
    const h = new URLSearchParams(window.location.search), A = h.get("workflowId");
    A && Y(A);
    const j = h.get("fileProfileId");
    j && q([j]);
    const W = h.get("machineId");
    W && I((Ne) => Ne.includes(W) ? Ne : [...Ne, W]);
  }, []);
  const Pe = (h, A) => `${h}:${A}`, pe = Nr(
    () => B.flatMap((h) => b.map((A) => Pe(h, A))),
    [B, b]
  ), fe = Nr(
    () => new Set(pr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean)),
    [pr]
  ), Ie = Nr(
    () => new Set(pe.filter((h) => !fe.has(h))),
    [pe, fe]
  ), dr = Nr(
    () => [...new Set(p.map((h) => h.group).filter(Boolean))].sort(),
    [p]
  ), Pr = Nr(
    () => p.filter((h) => B.includes(h.id) && (!xr || h.group === xr)),
    [xr, B, p]
  ), Ar = U((h) => {
    const A = [...fe].filter((W) => !pe.includes(W)), j = pe.filter((W) => !h.has(W));
    er([.../* @__PURE__ */ new Set([...A, ...j])].join(","));
  }, [pe, fe]), _v = U((h, A) => {
    const j = new Set(Ie), W = Pe(h, A);
    j.has(W) ? j.delete(W) : j.add(W), Ar(j);
  }, [Ie, Ar]), Iv = U((h) => {
    const A = new Set(Ie), j = b.every((W) => A.has(Pe(h, W)));
    for (const W of b)
      j ? A.delete(Pe(h, W)) : A.add(Pe(h, W));
    Ar(A);
  }, [b, Ie, Ar]), Cv = U((h) => {
    const A = new Set(Ie), j = Pr.every((W) => A.has(Pe(W.id, h)));
    for (const W of Pr)
      j ? A.delete(Pe(W.id, h)) : A.add(Pe(W.id, h));
    Ar(A);
  }, [Ie, Ar, Pr]), dn = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, Sv = U((h) => {
    Ve({ ...h }), It(Object.entries(h.parameters ?? {}).map(([A, j]) => `${A}=${j}`).join(";")), ue(null);
  }, []), qv = U(async () => {
    var h, A, j, W, Ne;
    if (ee) {
      w(!0), ue(null);
      try {
        await r.hubCommand("industrial/save-binding", {
          id: ee.id,
          name: ee.name,
          workflowId: ee.workflowId,
          workflowVersion: Number(ee.workflowVersion) || 1,
          machineId: ee.machineId,
          fileProfileId: ee.fileProfileId,
          fileProfileVersion: Number(ee.fileProfileVersion) || 0,
          sourceResourceId: ee.sourceResourceId,
          targetResourceIds: ee.targetResourceIds ?? [],
          triggerKind: ((h = ee.trigger) == null ? void 0 : h.kind) ?? "manual",
          cron: ((A = ee.trigger) == null ? void 0 : A.cron) ?? null,
          eventName: ((j = ee.trigger) == null ? void 0 : j.eventName) ?? null,
          timezone: ((Ne = (W = ee.trigger) == null ? void 0 : W.config) == null ? void 0 : Ne.timezone) ?? null,
          parameters: Object.fromEntries(Lr.split(";").map((ce) => ce.split("=")).filter((ce) => ce.length === 2 && ce[0].trim() && ce[1].trim()).map((ce) => [ce[0].trim(), ce[1].trim()])),
          enabled: ee.enabled
        }), Ve(null), await X();
      } catch (ce) {
        ue(ce instanceof Error ? ce.message : String(ce));
      } finally {
        w(!1);
      }
    }
  }, [Lr, r, ee, X]), Ql = U(async (h) => {
    if (!Wr || !/^\d{4}-\d{2}-\d{2}$/.test(Qr)) {
      ue("请选择绑定并输入 yyyy-MM-dd 日期");
      return;
    }
    w(!0), ue(null);
    try {
      await r.hubCommand(h, {
        bindingId: Wr,
        date: Qr,
        reason: nt
      }), await X();
    } catch (A) {
      ue(A instanceof Error ? A.message : String(A));
    } finally {
      w(!1);
    }
  }, [r, X, Wr, Qr, nt]), Yl = () => {
    if (Xe !== "schedule") return null;
    const h = nr.trim().split(/\s+/).filter(Boolean);
    if (h.length < 5 || h.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      re.trim() && new Intl.DateTimeFormat("en-US", { timeZone: re.trim() });
    } catch {
      return `无效的时区：${re}`;
    }
    return null;
  }, qt = U(() => ({
    machineIds: B,
    fileProfileIds: b,
    workflowId: O,
    workflowVersion: H,
    sourceResourcePattern: se,
    targetResourceIds: ne,
    triggerKind: Xe,
    cron: nr || null,
    timezone: re || null,
    parameters: Object.fromEntries(ar.split(";").map((h) => h.split("=")).filter((h) => h.length === 2 && h[0].trim() && h[1].trim()).map((h) => [h[0].trim(), h[1].trim()])),
    exclusions: pr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean),
    // Explicit relation set: only checked matrix cells become bindings.
    combinations: [...Ie].map((h) => {
      const [A, j] = h.split(":");
      return { machineId: A, fileProfileId: j };
    })
  }), [
    nr,
    pr,
    B,
    b,
    ar,
    Ie,
    se,
    ne,
    re,
    Xe,
    H,
    O
  ]), kt = U(async (h, A = !1) => {
    var ce;
    const j = JSON.stringify(h);
    if (A && ((ce = x.current) == null ? void 0 : ce.signature) === j)
      return Fe(x.current.report), x.current.report;
    const W = dn();
    await r.hubCommand("industrial/preview-combinations", { ...h, requestId: W });
    const Ne = await r.hubQuery(`industrial/preview-result/${W}`);
    return x.current = { signature: j, report: Ne }, Fe(Ne), Ne;
  }, [r]), kv = U(async () => {
    var j, W, Ne;
    if (!O || B.length === 0 || b.length === 0 || ne.length === 0) {
      ue("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const h = Yl();
    if (h) {
      ue(h);
      return;
    }
    const A = qt();
    w(!0), ue(null);
    try {
      const ce = await kt(A, !0);
      if ((((j = ce == null ? void 0 : ce.errors) == null ? void 0 : j.length) ?? 0) > 0 || (((W = ce == null ? void 0 : ce.missing) == null ? void 0 : W.length) ?? 0) > 0 || (((Ne = ce == null ? void 0 : ce.conflicts) == null ? void 0 : Ne.length) ?? 0) > 0) {
        ue("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((ce == null ? void 0 : ce.create) ?? 0) === 0) {
        ue("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      tt({ payload: A, report: ce });
    } catch (ce) {
      ue(ce instanceof Error ? ce.message : String(ce));
    } finally {
      w(!1);
    }
  }, [qt, B, b, kt, ne, O]), Tv = U(async () => {
    if (or) {
      w(!0), ue(null);
      try {
        await r.hubCommand("industrial/create-combinations", or.payload), tt(null), await X();
      } catch (h) {
        ue(h instanceof Error ? h.message : String(h));
      } finally {
        w(!1);
      }
    }
  }, [r, X, or]), Ev = U(async (h, A) => {
    w(!0), ue(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: h.id, enabled: A }), await X();
    } catch (j) {
      ue(j instanceof Error ? j.message : String(j));
    } finally {
      w(!1);
    }
  }, [r, X]), Jl = U(async (h, A) => {
    w(!0), ue(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: h.id,
        lookbackDays: A
      }), Le(await r.hubQuery("industrial/binding-status"));
    } catch (j) {
      ue(j instanceof Error ? j.message : String(j));
    } finally {
      w(!1);
    }
  }, [r]), Rv = U(async () => {
    w(!0), ue(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: qe }), V(""), await X();
    } catch (h) {
      ue(h instanceof Error ? h.message : String(h));
    } finally {
      w(!1);
    }
  }, [r, X, qe]), xv = U(async () => {
    w(!0), ue(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: Ee }), le(""), await X();
    } catch (h) {
      ue(h instanceof Error ? h.message : String(h));
    } finally {
      w(!1);
    }
  }, [r, X, Ee]), fn = U(async (h, A) => {
    if (A) {
      w(!0), ue(null);
      try {
        const j = h === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${h}`;
        await r.hubCommand(j, { xlsx: await YI(A) }), await X();
      } catch (j) {
        ue(j instanceof Error ? j.message : String(j));
      } finally {
        w(!1);
      }
    }
  }, [r, X]), Pv = U(async () => {
    const h = Yl();
    if (h) {
      ue(h);
      return;
    }
    w(!0), ue(null);
    try {
      await kt(qt(), !0);
    } catch (A) {
      ue(A instanceof Error ? A.message : String(A));
    } finally {
      w(!1);
    }
  }, [qt, kt]), Av = U(async () => {
    w(!0), ue(null);
    try {
      const h = dn();
      await r.hubCommand("industrial/preview-import", { csv: Ee, requestId: h }), ir(await r.hubQuery(`industrial/preview-result/${h}`));
    } catch (h) {
      ue(h instanceof Error ? h.message : String(h));
    } finally {
      w(!1);
    }
  }, [r, Ee]), Ov = U(async () => {
    if (!O) {
      ue("请先选择工作流");
      return;
    }
    w(!0), ue(null);
    try {
      await r.hubCommand(
        "industrial/upgrade-binding-version",
        { workflowId: O, version: cr }
      ), await X();
    } catch (h) {
      ue(h instanceof Error ? h.message : String(h));
    } finally {
      w(!1);
    }
  }, [r, X, cr, O]), Nv = U(async () => {
    w(!0), ue(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: Z }), he(""), await X();
    } catch (h) {
      ue(h instanceof Error ? h.message : String(h));
    } finally {
      w(!1);
    }
  }, [r, Z, X]), $v = U(async () => {
    ue(null);
    try {
      const h = await r.hubQuery("industrial/export-config"), A = (h == null ? void 0 : h.data) ?? h, j = JSON.stringify(A, null, 2);
      D(j), k(A);
      const W = new Blob([j], { type: "application/json" }), Ne = window.URL.createObjectURL(W), ce = document.createElement("a");
      ce.href = Ne, ce.download = `gocordis-industrial-config-v${(A == null ? void 0 : A.formatVersion) ?? 1}.json`, ce.click(), window.URL.revokeObjectURL(Ne);
    } catch (h) {
      ue(h instanceof Error ? h.message : String(h));
    }
  }, [r]), Xl = (h) => {
    const A = {};
    for (const j of h.split(/[\n,;]/)) {
      const [W, Ne] = j.split("=").map((ce) => ce == null ? void 0 : ce.trim());
      W && Ne && (A[W] = Ne);
    }
    return A;
  }, Dv = U(async (h) => {
    if (h) {
      ue(null);
      try {
        const A = await h.text();
        D(A), k(JSON.parse(A));
      } catch (A) {
        ue(A instanceof Error ? A.message : String(A));
      }
    }
  }, []), Fv = U(async () => {
    w(!0), ue(null), mr(null);
    try {
      const h = JSON.parse(ye), A = Xl(Q), j = Xl(oe);
      Object.keys(A).length > 0 && (h.resourceMap = { ...h.resourceMap ?? {}, ...A }), Object.keys(j).length > 0 && (h.credentialMap = { ...h.credentialMap ?? {}, ...j });
      const W = dn();
      await r.hubCommand("industrial/import-config", { ...h, requestId: W }), mr(await r.hubQuery(`industrial/preview-result/${W}`)), await X();
    } catch (h) {
      ue(h instanceof Error ? h.message : String(h));
    } finally {
      w(!1);
    }
  }, [r, oe, X, ye, Q]);
  return /* @__PURE__ */ S(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S($.Title, { level: 4, style: { margin: 0 }, children: [
      "采集绑定",
      /* @__PURE__ */ u(E, { type: "link", href: "/industrial/wizard", style: { marginLeft: 12, fontSize: 13 }, children: "快速创建采集任务" })
    ] }),
    St && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: St }),
    /* @__PURE__ */ S(G, { wrap: !0, children: [
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: We === 0 ? "primary" : "default",
          onClick: () => _e(0),
          children: "1 配置与关系"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: We === 1 ? "primary" : "default",
          onClick: () => _e(1),
          children: "2 预览并创建"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: We === 2 ? "primary" : "default",
          onClick: () => _e(2),
          children: "3 批量导入"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: We === 3 ? "primary" : "default",
          onClick: () => _e(3),
          children: "4 已建立绑定"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: We === 4 ? "primary" : "default",
          onClick: () => _e(4),
          children: "5 业务日期"
        }
      )
    ] }),
    /* @__PURE__ */ S("div", { hidden: We !== 0, children: [
      /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "1. 选择采集配置" }),
      /* @__PURE__ */ S(G, { wrap: !0, children: [
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "选择工作流",
            placeholder: "选择已发布工作流",
            value: O || void 0,
            style: { minWidth: 240 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => {
              Y(h);
              const A = m.find((j) => j.workflowId === h);
              A && z(Number(A.version) || 1);
            },
            options: m.map((h) => ({
              value: h.workflowId,
              label: `${h.name} (v${h.version})`
            }))
          }
        ),
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "选择机台",
            mode: "multiple",
            allowClear: !0,
            placeholder: "选择机台",
            value: B,
            style: { minWidth: 260 },
            optionFilterProp: "label",
            onChange: (h) => I(h),
            options: p.map((h) => ({ value: h.id, label: h.name }))
          }
        ),
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "选择文件格式",
            mode: "multiple",
            allowClear: !0,
            placeholder: "选择文件格式",
            value: b,
            style: { minWidth: 260 },
            optionFilterProp: "label",
            onChange: (h) => q(h),
            options: y.map((h) => ({ value: h.id, label: h.name }))
          }
        )
      ] }),
      /* @__PURE__ */ u($.Text, { type: "secondary", style: { display: "block" }, children: "日常配置请使用上方选择器；下方原始 ID 字段保留给批量粘贴与兼容导入。" }),
      /* @__PURE__ */ S($.Text, { type: "secondary", style: { display: "block" }, children: [
        "影响范围：工作流 ",
        O || "未选择",
        " 当前被 ",
        Number(((Zl = l == null ? void 0 : l.byWorkflow) == null ? void 0 : Zl[O ?? ""]) ?? 0),
        " 条绑定引用； 文件格式 ",
        b.length ? b.join(", ") : "未选择",
        " 当前被 ",
        b.reduce(
          (h, A) => {
            var j;
            return h + Number(((j = l == null ? void 0 : l.byFileProfile) == null ? void 0 : j[A]) ?? 0);
          },
          0
        ),
        " 条绑定使用。"
      ] }),
      (() => {
        const h = b.map((j) => y.find((W) => W.id === j)).filter((j) => j ? Array.isArray(j.requiredFields) && j.requiredFields.length > 0 || Array.isArray(j.columns) && j.columns.length > 0 || j.mapping && Object.keys(j.mapping).length > 0 : !1);
        if (h.length === 0) return null;
        const A = h.map((j) => j.name).join("、");
        return /* @__PURE__ */ u(
          De,
          {
            type: "info",
            showIcon: !0,
            "data-testid": "profile-override-notice",
            message: `绑定运行时「${A}」的映射/校验/目标表/登记表配置会覆盖工作流节点同名配置`,
            description: "设计器里的同名节点配置仅用于调试运行；生产语义以 FileProfile 为准。如需更改请在文件配置中修改。"
          }
        );
      })(),
      /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "2. 设备 × 格式关系（显式组合）" }),
      /* @__PURE__ */ u($.Text, { type: "secondary", style: { display: "block" }, children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
      /* @__PURE__ */ S(G, { wrap: !0, children: [
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "设备分组筛选",
            allowClear: !0,
            placeholder: "全部设备分组",
            value: xr || void 0,
            style: { width: 200 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => Ct(h ?? ""),
            options: dr.map((h) => ({ value: h, label: h }))
          }
        ),
        /* @__PURE__ */ u(E, { size: "small", disabled: !xr, onClick: () => Ct(""), children: "清除分组" }),
        /* @__PURE__ */ u(E, { size: "small", onClick: () => Ar(new Set(pe)), children: "全选关系" }),
        /* @__PURE__ */ u(E, { size: "small", onClick: () => Ar(/* @__PURE__ */ new Set()), children: "清空关系" })
      ] }),
      /* @__PURE__ */ u("div", { "data-testid": "binding-relation-matrix", children: /* @__PURE__ */ u(
        ze,
        {
          size: "small",
          bordered: !0,
          rowKey: "id",
          pagination: !1,
          dataSource: Pr,
          scroll: { x: "max-content" },
          onRow: (h) => ({ "data-testid": `relation-row-${h.id}` }),
          columns: [
            {
              title: "设备 / 格式",
              key: "machine",
              width: 260,
              render: (h, A) => /* @__PURE__ */ S(G, { size: 4, children: [
                /* @__PURE__ */ u(
                  E,
                  {
                    size: "small",
                    type: "text",
                    "aria-label": `${A.name} 整行切换`,
                    onClick: () => Iv(A.id),
                    children: "整行"
                  }
                ),
                /* @__PURE__ */ u("span", { children: A.name }),
                /* @__PURE__ */ S($.Text, { type: "secondary", children: [
                  "(",
                  A.group || "未分组",
                  ")"
                ] })
              ] })
            },
            ...b.map((h) => {
              var A, j;
              return {
                key: h,
                align: "center",
                title: /* @__PURE__ */ S(G, { direction: "vertical", size: 2, children: [
                  /* @__PURE__ */ u(
                    yu,
                    {
                      "aria-label": `全选文件格式 ${((A = y.find((W) => W.id === h)) == null ? void 0 : A.name) ?? h}`,
                      checked: Pr.length > 0 && Pr.every((W) => Ie.has(Pe(W.id, h))),
                      indeterminate: Pr.some((W) => Ie.has(Pe(W.id, h))) && !Pr.every((W) => Ie.has(Pe(W.id, h))),
                      onChange: () => Cv(h)
                    }
                  ),
                  /* @__PURE__ */ u("span", { children: ((j = y.find((W) => W.id === h)) == null ? void 0 : j.name) ?? h })
                ] }),
                render: (W, Ne) => {
                  var ce;
                  return /* @__PURE__ */ u(
                    yu,
                    {
                      "aria-label": `${Ne.name} 使用 ${((ce = y.find((Mv) => Mv.id === h)) == null ? void 0 : ce.name) ?? h}`,
                      checked: Ie.has(Pe(Ne.id, h)),
                      onChange: () => _v(Ne.id, h)
                    }
                  );
                }
              };
            })
          ]
        }
      ) }),
      /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "3. 采集流程与参数" }),
      /* @__PURE__ */ u(mu, { size: "small", items: [{
        key: "advanced-ids",
        label: "高级：原始 ID 与批量字段（兼容/粘贴）",
        children: /* @__PURE__ */ S(G, { wrap: !0, children: [
          /* @__PURE__ */ u(
            K,
            {
              "aria-label": "工作流 ID",
              placeholder: "工作流 ID",
              value: O ?? "",
              onChange: (h) => Y(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            jr,
            {
              "aria-label": "模板版本",
              min: 1,
              value: H,
              onChange: (h) => z(Number(h) || 1)
            }
          ),
          /* @__PURE__ */ u(
            K,
            {
              "aria-label": "机台 ID 列表",
              placeholder: "机台 ID，逗号分隔",
              value: B.join(","),
              onChange: (h) => I(h.target.value.split(",").map((A) => A.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            K,
            {
              "aria-label": "文件配置 ID 列表",
              placeholder: "文件配置 ID，逗号分隔",
              value: b.join(","),
              onChange: (h) => q(h.target.value.split(",").map((A) => A.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            K,
            {
              "aria-label": "目标资源 ID 列表",
              placeholder: "目标资源 ID，逗号分隔",
              value: ne.join(","),
              onChange: (h) => N(h.target.value.split(",").map((A) => A.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            ge,
            {
              "aria-label": "绑定触发策略",
              style: { width: 120 },
              value: Xe,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: Oe,
              options: [{ value: "manual", label: "手动" }, { value: "schedule", label: "定时" }]
            }
          ),
          /* @__PURE__ */ u(
            K,
            {
              "aria-label": "绑定 Cron",
              placeholder: "cron（定时策略）",
              value: nr,
              onChange: (h) => L(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            K,
            {
              "aria-label": "绑定时区",
              placeholder: "时区（可选，如 Asia/Shanghai）",
              value: re,
              onChange: (h) => ae(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            K,
            {
              "aria-label": "来源资源模板",
              placeholder: "来源资源模板，{machine} 占位符",
              value: se,
              onChange: (h) => ve(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            K,
            {
              "aria-label": "运行参数",
              placeholder: "运行参数，如 lookbackDays=7;shift=day",
              value: ar,
              onChange: (h) => Ze(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            K,
            {
              "aria-label": "例外规则",
              placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
              value: pr,
              onChange: (h) => er(h.target.value)
            }
          )
        ] })
      }] })
    ] }),
    /* @__PURE__ */ S("div", { hidden: We !== 1, children: [
      /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "2. 预览并创建" }),
      /* @__PURE__ */ S(G, { wrap: !0, children: [
        /* @__PURE__ */ u(E, { size: "small", onClick: () => {
          I(p.map((h) => h.id)), q(y.map((h) => h.id));
        }, children: "全选范围" }),
        /* @__PURE__ */ u(E, { size: "small", onClick: () => {
          er([...fe].filter((h) => !pe.includes(h)).join(",")), I([]), q([]);
        }, children: "清空范围" })
      ] }),
      /* @__PURE__ */ S(G, { wrap: !0, children: [
        /* @__PURE__ */ u(E, { type: "primary", loading: Ye, onClick: () => void kv(), children: "生成绑定" }),
        /* @__PURE__ */ u(E, { loading: Ye, onClick: () => void Pv(), children: "预览绑定" })
      ] }),
      me && /* @__PURE__ */ u(
        De,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "binding-preview-report",
          message: `批量预览：${me.total} 组合，创建 ${me.create}`,
          description: `冲突 ${((eu = me.conflicts) == null ? void 0 : eu.length) ?? 0}；缺失 ${((ru = me.missing) == null ? void 0 : ru.length) ?? 0}；错误 ${((tu = me.errors) == null ? void 0 : tu.length) ?? 0}`
        }
      ),
      ((nu = me == null ? void 0 : me.items) == null ? void 0 : nu.length) > 0 && /* @__PURE__ */ u(
        ze,
        {
          rowKey: "bindingId",
          size: "small",
          pagination: !1,
          "data-testid": "binding-preview-items",
          dataSource: me.items,
          columns: Up
        }
      ),
      ke && /* @__PURE__ */ u(
        De,
        {
          type: (au = ke.errors) != null && au.length ? "warning" : "success",
          showIcon: !0,
          "data-testid": "import-preview-report",
          message: `导入预览：${ke.valid ?? 0}/${ke.total ?? 0} 行有效`,
          description: (ke.errors ?? []).map((h, A) => /* @__PURE__ */ S("div", { "data-testid": `import-error-row-${h.row}`, children: [
            "第 ",
            h.row,
            " 行：",
            h.message
          ] }, A))
        }
      )
    ] }),
    /* @__PURE__ */ S("div", { hidden: We !== 2, children: [
      /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "3. 批量导入机台（CSV）" }),
      /* @__PURE__ */ u(
        K.TextArea,
        {
          "aria-label": "机台 CSV",
          rows: 4,
          value: Z,
          placeholder: "id,name,endpoint,credentialId,group",
          onChange: (h) => he(h.target.value)
        }
      ),
      /* @__PURE__ */ u(E, { loading: Ye, onClick: () => void Nv(), children: "导入机台" }),
      /* @__PURE__ */ u(mu, { size: "small", items: [{
        key: "advanced-imports",
        label: "更多批量导入：文件格式、采集绑定、Excel 与配置包",
        children: /* @__PURE__ */ S(G, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
          /* @__PURE__ */ u(
            K.TextArea,
            {
              "aria-label": "文件配置 CSV",
              rows: 3,
              value: qe,
              placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
              onChange: (h) => V(h.target.value)
            }
          ),
          /* @__PURE__ */ u(E, { loading: Ye, onClick: () => void Rv(), children: "导入文件配置" }),
          /* @__PURE__ */ u(
            K.TextArea,
            {
              "aria-label": "绑定 CSV",
              rows: 3,
              value: Ee,
              placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
              onChange: (h) => le(h.target.value)
            }
          ),
          /* @__PURE__ */ u(E, { loading: Ye, onClick: () => void Av(), children: "预览导入" }),
          /* @__PURE__ */ u(E, { loading: Ye, onClick: () => void xv(), children: "导入采集绑定" }),
          /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
          /* @__PURE__ */ S(G, { wrap: !0, children: [
            /* @__PURE__ */ u(
              st,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "机台 Excel 文件",
                beforeUpload: (h) => (fn("machines", h), !1),
                children: /* @__PURE__ */ u(E, { children: "机台 Excel" })
              }
            ),
            /* @__PURE__ */ u(
              st,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "文件配置 Excel 文件",
                beforeUpload: (h) => (fn("profiles", h), !1),
                children: /* @__PURE__ */ u(E, { children: "文件配置 Excel" })
              }
            ),
            /* @__PURE__ */ u(
              st,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "绑定 Excel 文件",
                beforeUpload: (h) => (fn("bindings", h), !1),
                children: /* @__PURE__ */ u(E, { children: "采集绑定 Excel" })
              }
            )
          ] }),
          /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
          /* @__PURE__ */ S(G, { wrap: !0, children: [
            /* @__PURE__ */ u(E, { onClick: () => void $v(), children: "导出配置" }),
            /* @__PURE__ */ u(E, { loading: Ye, onClick: () => void Fv(), children: "导入配置" }),
            /* @__PURE__ */ u(
              st,
              {
                accept: ".json,application/json",
                showUploadList: !1,
                "aria-label": "上传配置文件",
                beforeUpload: (h) => (Dv(h), !1),
                children: /* @__PURE__ */ u(E, { children: "上传配置文件" })
              }
            )
          ] }),
          ur && /* @__PURE__ */ u(
            De,
            {
              type: "warning",
              showIcon: !0,
              "data-testid": "config-import-report",
              message: `配置导入：工作流 ${ur.workflows ?? 0} · 机台 ${ur.machines ?? 0} · 资源 ${ur.resources ?? 0} · 绑定 ${ur.bindings ?? 0}`,
              description: ur.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : ur.message
            }
          ),
          (R == null ? void 0 : R.dependencies) && /* @__PURE__ */ u(
            De,
            {
              type: "info",
              showIcon: !0,
              "data-testid": "package-dependencies",
              message: `配置包 v${R.formatVersion ?? 1} · ${R.dependencies.length} 项依赖`,
              description: R.dependencies.map((h, A) => /* @__PURE__ */ S("div", { children: [
                h.kind,
                ": ",
                h.id,
                h.version ? ` @ ${h.version}` : ""
              ] }, A))
            }
          ),
          /* @__PURE__ */ u(
            K,
            {
              "aria-label": "资源 ID 映射",
              placeholder: "旧资源ID=新资源ID，逗号或换行分隔",
              value: Q,
              onChange: (h) => Te(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            K,
            {
              "aria-label": "凭证别名映射",
              placeholder: "旧凭证ID=新凭证ID",
              value: oe,
              onChange: (h) => Ke(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            K.TextArea,
            {
              "aria-label": "配置包",
              rows: 5,
              value: ye,
              placeholder: "导出后可跨环境导入；资源 ID 需自行映射",
              onChange: (h) => D(h.target.value)
            }
          )
        ] })
      }] })
    ] }),
    /* @__PURE__ */ S("div", { hidden: We !== 3, children: [
      /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "4. 已建立的采集配置" }),
      /* @__PURE__ */ S(G, { wrap: !0, children: [
        /* @__PURE__ */ u(
          jr,
          {
            "aria-label": "升级到模板版本",
            min: 1,
            value: cr,
            onChange: (h) => Hr(Number(h) || 1)
          }
        ),
        /* @__PURE__ */ u(E, { loading: Ye, onClick: () => void Ov(), children: "升级当前工作流绑定版本" })
      ] }),
      /* @__PURE__ */ S($.Text, { type: "secondary", children: [
        "全局诊断：最近 ",
        ((iu = Se == null ? void 0 : Se.runs) == null ? void 0 : iu.length) ?? 0,
        " 次运行， 失败交付 ",
        ((Se == null ? void 0 : Se.deliveries) ?? []).filter((h) => h.status === "Failed").length,
        " 条（不按绑定归属拆分）"
      ] }),
      /* @__PURE__ */ u(
        K,
        {
          "aria-label": "绑定筛选",
          placeholder: "按绑定名称/ID筛选",
          value: sr,
          onChange: (h) => Qe(h.target.value)
        }
      ),
      /* @__PURE__ */ S($.Text, { type: "secondary", children: [
        "共 ",
        a,
        " 条绑定；当前显示第 ",
        i + 1,
        " 页（每页 20 条），筛选由服务端执行。"
      ] }),
      /* @__PURE__ */ u(
        ze,
        {
          rowKey: "id",
          dataSource: t,
          pagination: {
            current: i + 1,
            pageSize: 20,
            total: a,
            showSizeChanger: !1,
            onChange: (h) => void ie(h - 1, sr)
          },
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
            { title: "触发", key: "trigger", render: (h, A) => {
              const j = A.trigger;
              return j ? j.kind === "schedule" ? `定时 ${j.cron ?? ""}`.trim() : j.kind === "file" ? "监听文件" : "手动" : "—";
            } },
            { title: "运行参数", key: "parameters", render: (h, A) => /* @__PURE__ */ u("span", { "data-testid": `binding-parameters-${A.id}`, children: Object.entries(A.parameters ?? {}).map(([j, W]) => `${j}=${W}`).join(";") || "—" }) },
            { title: "状态", dataIndex: "enabled", render: (h, A) => /* @__PURE__ */ S(G, { children: [
              /* @__PURE__ */ u(E, { size: "small", onClick: () => Sv(A), children: "编辑" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void Ev(A, !A.enabled), children: A.enabled ? "暂停" : "恢复" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void Jl(A, 7), children: "补采 7 天" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void Jl(A, 1), children: "运行" })
            ] }) },
            { title: "关联对象", key: "links", render: (h, A) => /* @__PURE__ */ S(G, { size: 2, children: [
              /* @__PURE__ */ u(E, { size: "small", onClick: () => {
                window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(A.workflowId)}`;
              }, children: "流程" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => {
                window.location.href = `/industrial/machines?machineId=${encodeURIComponent(A.machineId)}`;
              }, children: "设备" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => {
                window.location.href = `/industrial/file-profiles?profileId=${encodeURIComponent(A.fileProfileId)}`;
              }, children: "格式" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => {
                window.location.href = `/industrial/executions?workflowId=${encodeURIComponent(A.workflowId)}`;
              }, children: "诊断" })
            ] }) },
            { title: "排障", key: "diagnostics", render: (h, A) => {
              const j = ((Se == null ? void 0 : Se.runs) ?? []).filter((W) => W.workflowId === A.workflowId);
              return /* @__PURE__ */ u($.Text, { style: { fontSize: 11 }, children: j.length ? `最近运行 ${j[0].status}` : "暂无运行" });
            } }
          ]
        }
      )
    ] }),
    /* @__PURE__ */ u(
      kr,
      {
        open: or !== null,
        "data-testid": "binding-create-confirm",
        title: "确认创建采集绑定",
        okText: "确认创建",
        cancelText: "取消",
        onCancel: () => tt(null),
        onOk: () => void Tv(),
        width: 880,
        confirmLoading: Ye,
        children: or && /* @__PURE__ */ S(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(
            De,
            {
              type: "info",
              showIcon: !0,
              message: `即将创建 ${((su = or.report) == null ? void 0 : su.create) ?? 0} 条绑定，共 ${((ou = or.report) == null ? void 0 : ou.total) ?? 0} 个组合`,
              description: `冲突 ${((uu = (lu = or.report) == null ? void 0 : lu.conflicts) == null ? void 0 : uu.length) ?? 0}；缺失 ${((du = (cu = or.report) == null ? void 0 : cu.missing) == null ? void 0 : du.length) ?? 0}；错误 ${((hu = (fu = or.report) == null ? void 0 : fu.errors) == null ? void 0 : hu.length) ?? 0}`
            }
          ),
          /* @__PURE__ */ u(
            ze,
            {
              rowKey: "bindingId",
              size: "small",
              pagination: !1,
              "data-testid": "binding-create-items",
              dataSource: ((pu = or.report) == null ? void 0 : pu.items) ?? [],
              columns: Up
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ u(
      kr,
      {
        open: ee !== null,
        title: "编辑采集绑定",
        okText: "保存绑定",
        cancelText: "取消",
        onCancel: () => Ve(null),
        onOk: () => void qv(),
        width: 720,
        confirmLoading: Ye,
        children: ee && /* @__PURE__ */ S(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(J, { label: "绑定名称", required: !0, children: /* @__PURE__ */ u(
            K,
            {
              "aria-label": "绑定名称",
              value: ee.name ?? "",
              onChange: (h) => Ve({ ...ee, name: h.target.value })
            }
          ) }),
          /* @__PURE__ */ S(G, { children: [
            /* @__PURE__ */ u(J, { label: "工作流", children: /* @__PURE__ */ u(
              ge,
              {
                "aria-label": "编辑工作流",
                value: ee.workflowId || void 0,
                showSearch: !0,
                optionFilterProp: "label",
                onChange: (h) => Ve({ ...ee, workflowId: h }),
                options: m.map((h) => ({ value: h.workflowId, label: `${h.name} (v${h.version})` }))
              }
            ) }),
            /* @__PURE__ */ u(J, { label: "工作流版本", children: /* @__PURE__ */ u(
              jr,
              {
                "aria-label": "编辑工作流版本",
                min: 1,
                value: Number(ee.workflowVersion) || 1,
                onChange: (h) => Ve({
                  ...ee,
                  workflowVersion: Number(h) || 1
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(J, { label: "机台", children: /* @__PURE__ */ u(
            ge,
            {
              "aria-label": "编辑机台",
              value: ee.machineId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: p.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => Ve({ ...ee, machineId: h })
            }
          ) }),
          /* @__PURE__ */ S(G, { children: [
            /* @__PURE__ */ u(J, { label: "文件配置", children: /* @__PURE__ */ u(
              ge,
              {
                "aria-label": "编辑文件格式",
                value: ee.fileProfileId || void 0,
                showSearch: !0,
                optionFilterProp: "label",
                options: y.map((h) => ({ value: h.id, label: h.name })),
                onChange: (h) => Ve({ ...ee, fileProfileId: h })
              }
            ) }),
            /* @__PURE__ */ u(J, { label: "格式版本锁定", hint: "0 表示跟随当前版本", children: /* @__PURE__ */ u(
              jr,
              {
                "aria-label": "文件格式版本锁定",
                min: 0,
                value: Number(ee.fileProfileVersion) || 0,
                onChange: (h) => Ve({
                  ...ee,
                  fileProfileVersion: Number(h) || 0
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(J, { label: "来源资源", children: /* @__PURE__ */ u(
            ge,
            {
              "aria-label": "编辑来源资源",
              value: ee.sourceResourceId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: T.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => Ve({ ...ee, sourceResourceId: h })
            }
          ) }),
          /* @__PURE__ */ u(J, { label: "目标资源", hint: "同一批记录可以交付到多个目标", children: /* @__PURE__ */ u(
            ge,
            {
              "aria-label": "编辑目标资源",
              mode: "multiple",
              optionFilterProp: "label",
              value: ee.targetResourceIds ?? [],
              options: T.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => Ve({ ...ee, targetResourceIds: h })
            }
          ) }),
          /* @__PURE__ */ S(G, { children: [
            /* @__PURE__ */ u(J, { label: "触发策略", children: /* @__PURE__ */ u(
              ge,
              {
                "aria-label": "编辑触发策略",
                value: ((gu = ee.trigger) == null ? void 0 : gu.kind) ?? "manual",
                showSearch: !0,
                optionFilterProp: "label",
                onChange: (h) => Ve({
                  ...ee,
                  trigger: { ...ee.trigger, kind: h }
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
              K,
              {
                "aria-label": "编辑 Cron",
                value: ((vu = ee.trigger) == null ? void 0 : vu.cron) ?? "",
                placeholder: "定时策略的 cron",
                onChange: (h) => Ve({
                  ...ee,
                  trigger: { ...ee.trigger, cron: h.target.value || null }
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(J, { label: "运行参数", hint: "key=value，多个用分号分隔", children: /* @__PURE__ */ u(
            K,
            {
              "aria-label": "编辑运行参数",
              value: Lr,
              placeholder: "key=value;key2=value2",
              onChange: (h) => It(h.target.value)
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ S("div", { hidden: We !== 4, children: [
      /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "5. 业务日期（维护与重开）" }),
      /* @__PURE__ */ u($.Text, { type: "secondary", style: { display: "block" }, children: "机台停机或上游没有文件时，把该业务日标记为维护而不是失败；迟到文件到达后可重开该日期。" }),
      /* @__PURE__ */ S(G, { wrap: !0, children: [
        /* @__PURE__ */ u(J, { label: "绑定", children: /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "维护绑定",
            allowClear: !0,
            placeholder: "搜索绑定（服务端按名称/ID）",
            value: Wr,
            style: { minWidth: 220 },
            showSearch: !0,
            filterOption: !1,
            onSearch: (h) => void be(h),
            onChange: (h) => ln(h ?? void 0),
            options: Array.from(new Map(
              [...t, ...c].map((h) => [h.id, h])
            ).values()).map((h) => ({ value: h.id, label: `${h.name} (${h.id})` }))
          }
        ) }),
        /* @__PURE__ */ u(J, { label: "业务日期", children: /* @__PURE__ */ u(
          K,
          {
            "aria-label": "维护日期",
            placeholder: "yyyy-MM-dd",
            value: Qr,
            onChange: (h) => un(h.target.value)
          }
        ) }),
        /* @__PURE__ */ u(J, { label: "原因", children: /* @__PURE__ */ u(
          K,
          {
            "aria-label": "维护原因",
            value: nt,
            onChange: (h) => cn(h.target.value)
          }
        ) }),
        /* @__PURE__ */ S(G, { align: "end", children: [
          /* @__PURE__ */ u(
            E,
            {
              size: "small",
              loading: Ye,
              onClick: () => void Ql("industrial/mark-date-maintenance"),
              children: "标记维护日"
            }
          ),
          /* @__PURE__ */ u(
            E,
            {
              size: "small",
              loading: Ye,
              onClick: () => void Ql("industrial/reopen-date"),
              children: "重开日期"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
const XI = ["sqlite", "sqlserver", "postgresql", "mysql", "oracle"];
function ZI({ ctx: e }) {
  const [r, t] = C([]), [n, a] = C(""), [s, i] = C([]), [o, l] = C(""), [d, c] = C([]), [f, p] = C([]), [v, y] = C(0), [g, m] = C(null), [P, T] = C(!1);
  $e(() => {
    (async () => {
      try {
        const I = kl(await e.hubQuery("industrial/resources")).filter((b) => XI.includes(b.type));
        t(I), a((b) => {
          var q;
          return b || ((q = I[0]) == null ? void 0 : q.id) || "";
        });
      } catch (I) {
        m(I instanceof Error ? I.message : String(I));
      }
    })();
  }, [e]);
  const M = U(async (I, b, q) => {
    var O;
    if (I) {
      T(!0), m(null);
      try {
        const Y = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `target-${Date.now()}`;
        await e.hubCommand("industrial/target-browse", {
          requestId: Y,
          resourceId: I,
          table: b,
          offset: q
        });
        const H = await e.hubQuery(`industrial/preview-result/${Y}`), z = (H == null ? void 0 : H.data) ?? H;
        if (i(Array.isArray(z.tables) ? z.tables : []), c(Array.isArray(z.columns) ? z.columns : []), p(Array.isArray(z.rows) ? z.rows : []), y(q), b) l(b);
        else if ((O = z.tables) != null && O.length) {
          const se = z.tables.includes("records") ? "records" : z.tables[0];
          l(se), await M(I, se, 0);
        }
      } catch (Y) {
        const H = Y instanceof Error ? Y.message : String(Y);
        !H.includes("Failed to fetch") && H !== "The operation was aborted." && m(H);
      } finally {
        T(!1);
      }
    }
  }, [e]), B = Ue(M);
  return B.current = M, $e(() => {
    n && B.current(n, "", 0);
  }, [n]), /* @__PURE__ */ S(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    g && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: g }),
    r.length === 0 ? /* @__PURE__ */ u(
      De,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可浏览的数据库目标",
        description: "先创建 SQLite / SQL Server / PostgreSQL / MySQL 目标资源。",
        action: /* @__PURE__ */ u(E, { size: "small", onClick: () => {
          var I;
          return (I = e.navigate) == null ? void 0 : I.call(e, "/industrial/resources");
        }, children: "打开资源管理" })
      }
    ) : /* @__PURE__ */ S(Cr, { children: [
      /* @__PURE__ */ S(G, { wrap: !0, children: [
        /* @__PURE__ */ u($.Text, { strong: !0, children: "目标资源" }),
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "目标资源",
            style: { minWidth: 260 },
            showSearch: !0,
            optionFilterProp: "label",
            value: n || void 0,
            onChange: (I) => a(I),
            options: r.map((I) => ({
              value: I.id,
              label: `${I.name} (${I.type})`
            }))
          }
        ),
        /* @__PURE__ */ u($.Text, { strong: !0, children: "数据表" }),
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "数据表",
            style: { minWidth: 260 },
            showSearch: !0,
            optionFilterProp: "label",
            value: o || void 0,
            placeholder: "选择数据表",
            onChange: (I) => void M(n, I, 0),
            options: s.map((I) => ({ value: I, label: I }))
          }
        ),
        /* @__PURE__ */ u(E, { loading: P, onClick: () => void M(n, o, v), children: "刷新" })
      ] }),
      /* @__PURE__ */ S(G, { wrap: !0, children: [
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            disabled: v === 0,
            onClick: () => void M(n, o, Math.max(0, v - 200)),
            children: "上一页"
          }
        ),
        /* @__PURE__ */ S($.Text, { type: "secondary", children: [
          "第 ",
          Math.floor(v / 200) + 1,
          " 页 · ",
          f.length,
          " 行"
        ] }),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            disabled: f.length < 200,
            onClick: () => void M(n, o, v + 200),
            children: "下一页"
          }
        )
      ] }),
      /* @__PURE__ */ u(
        ze,
        {
          rowKey: (I, b) => String(b),
          size: "small",
          loading: P,
          dataSource: f,
          pagination: !1,
          scroll: { x: "max-content" },
          locale: { emptyText: /* @__PURE__ */ u(
            br,
            {
              image: br.PRESENTED_IMAGE_SIMPLE,
              description: o ? "该表还没有数据" : "请选择数据表"
            }
          ) },
          columns: d.map((I) => ({
            title: I.title,
            dataIndex: I.key,
            key: I.key,
            render: (b) => b == null ? "—" : String(b)
          }))
        }
      )
    ] })
  ] });
}
const eC = `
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
function rC(e) {
  Lv(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = eC, document.head.appendChild(r));
  const t = ({ ctx: s }) => vl(RI, { ctx: s });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (s, i) => {
    const o = ({ block: l, ctx: d }) => vl(i, { block: l, ctx: d });
    return o.displayName = s, e.blocks.register(s, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", xI),
    n("industrial-resource-console", OI),
    n("industrial-credential-console", $I),
    n("industrial-execution-center", FI),
    n("industrial-file-details", LI),
    n("industrial-machine-console", zI),
    n("industrial-collection-wizard", BI),
    n("industrial-file-profiles", QI),
    n("industrial-binding-console", JI),
    n("industrial-target-browser", ZI)
  ];
  return () => {
    for (const s of a) s == null || s();
    r == null || r.remove();
  };
}
export {
  Ry as g,
  rC as r
};
