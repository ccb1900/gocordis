let it = null;
function Fv(e) {
  it = e;
}
function tr() {
  if (!it && typeof globalThis < "u" && (it = globalThis.__CORDIS_CONSOLE ?? null), !it)
    throw new Error("[industrial-designer] console facade is not available");
  return it;
}
const u = (...e) => tr().jsxRuntime.jsx(...e), S = (...e) => tr().jsxRuntime.jsxs(...e), Ir = (e) => tr().jsxRuntime.jsx(tr().jsxRuntime.Fragment, e), gl = (...e) => tr().React.createElement(...e), B = (...e) => tr().React.useCallback(...e), Ne = (...e) => tr().React.useEffect(...e), Ar = (...e) => tr().React.useMemo(...e), Be = (...e) => tr().React.useRef(...e), C = (...e) => tr().React.useState(...e), xe = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, s) => a == null ? void 0 : a[s], tr().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return gl(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, De = xe("Alert"), R = xe("Button"), vu = xe("Checkbox"), yu = xe("Collapse"), mu = xe("Divider"), Lv = xe("Drawer"), jv = xe("Dropdown"), mr = xe("Empty"), vl = Object.assign(xe("Form"), {
  Item: xe("Form.Item"),
  useForm: (...e) => tr().antd.Form.useForm(...e)
}), G = Object.assign(xe("Input"), {
  Number: xe("InputNumber"),
  TextArea: xe("Input.TextArea"),
  Password: xe("Input.Password")
}), Lr = xe("InputNumber"), zv = Object.assign(xe("Layout"), {
  Header: xe("Layout.Header"),
  Content: xe("Layout.Content")
}), qr = xe("Modal"), ge = xe("Select"), U = xe("Space"), Bp = xe("Spin"), pt = xe("Switch"), je = xe("Table"), Je = xe("Tag"), st = xe("Upload"), $ = Object.assign(xe("Typography"), {
  Title: xe("Typography.Title"),
  Text: xe("Typography.Text"),
  Paragraph: xe("Typography.Paragraph")
}), Bv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = tr().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), Up = 148, Gp = 46, bu = {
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
}, wu = (e) => bu[e] ?? bu[e.split(".")[0]] ?? "#4d6bfe";
function Kp(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function Uv(e, r = /* @__PURE__ */ new Map(), t, n) {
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
          fill: wu(l),
          stroke: s.has(i.id) ? "#ff4d4f" : d ? "#111111" : wu(l),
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
      id: Kp(i),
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
function Vp(e, r, t) {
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
function Gv(e, r) {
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
        size: [Up, Gp],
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
    behaviors: Hp()
  };
}
const Kv = "__industrial_drag_target__", Vv = "__industrial_connect_source__", fn = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, _u = (e, r) => {
  var c, f;
  if (r.targetType !== "node" || !((c = r.target) != null && c.id)) return !1;
  const t = ((f = e.gestureOrigin) == null ? void 0 : f.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((p) => String(p.id) === n), s = a == null ? void 0 : a.style;
  if (typeof (s == null ? void 0 : s.x) != "number" || typeof s.y != "number") return !1;
  const [i, o] = e.graph.getCanvasByClient([t.x, t.y]), l = Math.abs(i - s.x), d = Math.abs(o - s.y);
  return Math.abs(l - Up / 2) <= 14 && d <= Gp / 2 + 10;
};
function Hp(e = {}) {
  const r = e.connectionState ?? { armed: !1 }, t = (n) => {
    var l;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const s = Array.isArray(n) ? n : n ? [String(n)] : void 0, i = a.getNodeData().map((d) => ({
      id: String(d.id),
      data: d.data ?? {},
      style: d.style ?? {}
    })), o = Vp(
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
      enable: (n) => n.targetType === "canvas" || fn(e, n),
      range: 0.9
    },
    {
      type: "drag-element",
      state: Kv,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !_u(e, n) && !fn(e, n),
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
      state: Vv,
      enable: (n) => fn(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : _u(e, n) ? (r.armed = !0, !0) : !1,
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
const Hv = (e) => {
  var t;
  const r = e;
  return (r == null ? void 0 : r.targetType) === "node" ? (t = r.target) == null ? void 0 : t.id : void 0;
};
function Wv(e) {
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
  } = e, m = Be(null), P = Be(null), T = Be(!1), F = Be(!1), z = Be({ armed: !1 }), I = Be(null), [b, q] = C(null), O = Be({ onSelect: i, onDropNode: o, onCreateEdge: l, onPositions: d });
  O.current = { onSelect: i, onDropNode: o, onCreateEdge: l, onPositions: d, onSelectIds: c, onSelectEdge: p };
  const J = a.length ? a : n ? [n] : [], H = Ar(
    () => Uv(r, t, J, s),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, s]
  ), j = Be(H);
  j.current = H;
  const se = Be(/* @__PURE__ */ new Set());
  se.current = new Set(r.nodes.map((N) => N.id)), Ne(() => {
    const N = (ye) => {
      ye.code === "Space" && !ye.repeat && (F.current = !0);
    }, Z = (ye) => {
      ye.code === "Space" && (F.current = !1);
    }, he = () => {
      F.current = !1;
    };
    return window.addEventListener("keydown", N), window.addEventListener("keyup", Z), window.addEventListener("blur", he), () => {
      window.removeEventListener("keydown", N), window.removeEventListener("keyup", Z), window.removeEventListener("blur", he);
    };
  }, []), Ne(() => {
    const N = m.current;
    if (!N || T.current) return;
    let Z = !1;
    return import("./esm-CWzOfpGk.js").then(({ Graph: he }) => {
      if (Z || !m.current || T.current) return;
      const ye = Gv(j.current, N), D = new he({
        ...ye,
        behaviors: Hp({
          graph: {
            getNodeData: () => {
              var x;
              return ((x = P.current) == null ? void 0 : x.getNodeData()) ?? [];
            },
            getCanvasByClient: (x) => {
              var Y;
              const k = ((Y = P.current) == null ? void 0 : Y.getCanvasByClient(x)) ?? x;
              return [k[0], k[1]];
            }
          },
          isPanModifier: () => F.current,
          gestureOrigin: () => I.current,
          connectionState: z.current,
          allowedIds: () => se.current,
          onPositions: (x) => O.current.onPositions(x),
          onSelectIds: (x) => c == null ? void 0 : c(x),
          onCreateEdge: (x, k) => O.current.onCreateEdge(x, k)
        })
      });
      D.on("node:click", (x) => {
        const k = Hv(x);
        k && O.current.onSelect(k);
      }), D.on("edge:click", (x) => {
        var Y, qe, oe;
        const k = x;
        (oe = (qe = O.current).onSelectEdge) == null || oe.call(qe, ((Y = k.target) == null ? void 0 : Y.id) ?? null);
      }), D.on("node:contextmenu", (x) => {
        var Y, qe, oe;
        const k = x;
        (Y = k.target) != null && Y.id && q({
          x: ((qe = k.client) == null ? void 0 : qe.x) ?? 0,
          y: ((oe = k.client) == null ? void 0 : oe.y) ?? 0,
          type: "node",
          id: k.target.id
        });
      }), D.on("edge:contextmenu", (x) => {
        var Y, qe, oe;
        const k = x;
        (Y = k.target) != null && Y.id && q({
          x: ((qe = k.client) == null ? void 0 : qe.x) ?? 0,
          y: ((oe = k.client) == null ? void 0 : oe.y) ?? 0,
          type: "edge",
          id: k.target.id
        });
      }), D.on("canvas:click", () => O.current.onSelect(null)), D.on("pointerdown", (x) => {
        const k = x;
        I.current = k.client ? { x: k.client.x, y: k.client.y } : null;
      }), D.on("pointerup", () => {
        queueMicrotask(() => {
          z.current.armed = !1, I.current = null;
        });
      }), P.current = D, N.__industrialGraph = D, f == null || f(D), T.current = !0, D.render();
    }), () => {
      Z = !0;
    };
  }, []), Ne(() => {
    const N = P.current;
    !N || !T.current || (N.setData(H), N.draw());
  }, [H]), Ne(() => () => {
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
    })), he = Vp({ nodes: Z }, se.current);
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
          const D = ye.getBoundingClientRect(), x = he.getCanvasByViewport([
            N.clientX - D.left,
            N.clientY - D.top
          ]);
          O.current.onDropNode(Z, x[0], x[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    b && /* @__PURE__ */ u("div", { className: "industrial-context-menu", style: { left: b.x, top: b.y }, children: b.type === "node" ? /* @__PURE__ */ S(Ir, { children: [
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
    ] }) : /* @__PURE__ */ S(Ir, { children: [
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
    /* @__PURE__ */ S("div", { className: "industrial-graph-hint", children: [
      "红色节点=最近运行失败 · Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ u(R, { size: "small", "data-testid": "designer-snap", onClick: ve, children: "对齐到网格" })
    ] })
  ] }) });
}
function Qv({ descriptors: e, loading: r, error: t, onAdd: n }) {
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
    r && /* @__PURE__ */ u(Bp, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ u($.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ u(mr, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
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
              /* @__PURE__ */ u(Je, { bordered: !1, color: "blue", children: l.version }),
              /* @__PURE__ */ u($.Text, { type: "secondary", style: { fontSize: 11 }, children: l.nodeTypeId })
            ] }),
            /* @__PURE__ */ S("div", { className: "industrial-palette-node-ports", children: [
              l.inputs.map((d) => /* @__PURE__ */ S(Je, { bordered: !1, color: "default", children: [
                "in ",
                d.name,
                ": ",
                d.type
              ] }, `in-${d.name}`)),
              l.outputs.map((d) => /* @__PURE__ */ S(Je, { bordered: !1, color: "green", children: [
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
function Yv(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function hn(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: Yv(e), x: t, y: n };
}
function gr(e, r) {
  return e.get(r);
}
function Dt(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function Sl(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function Tt(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (Sl(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const Ye = (e, r, t) => ({ path: e, code: r, message: t });
function Wp(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function Jv(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((c) => c.id === r.source), s = e.nodes.find((c) => c.id === r.target);
  if (!a || !s)
    return { definition: e, issue: Ye(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((c) => Wp(c, r)))
    return { definition: e };
  const i = gr(t, a.type), o = gr(t, s.type);
  if (!i || !o)
    return { definition: e, issue: Ye(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const l = Dt(i, r.sourcePort, "outputs"), d = Dt(o, r.targetPort, "inputs");
  return !l || !d ? { definition: e, issue: Ye(n, "PORT_MISSING", "declared port does not exist") } : Sl(l.type, d.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: Ye(
      n,
      "PORT_TYPE_INCOMPATIBLE",
      `${l.type} → ${d.type} is not a legal connection`
    )
  };
}
function pn(e, r) {
  return {
    ...e,
    nodes: e.nodes.filter((t) => t.id !== r),
    edges: e.edges.filter((t) => t.source !== r && t.target !== r)
  };
}
function gn(e, r) {
  return { ...e, edges: e.edges.filter((t, n) => n !== r) };
}
function Xv(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function Zv(e, r, t) {
  return {
    ...e,
    nodes: e.nodes.map((n) => n.id === r ? { ...n, config: t } : n)
  };
}
function vn(e, r) {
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
function ey(e) {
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
function Iu(e, r, t) {
  const n = [];
  e.workflowId.trim() || n.push(Ye("workflow", "INVALID_IDENTITY", "workflowId is required")), e.version < 1 && n.push(Ye("workflow", "INVALID_VERSION", "version must be positive"));
  const a = /* @__PURE__ */ new Map();
  for (const o of e.nodes)
    a.has(o.id) && n.push(Ye(`nodes.${o.id}`, "DUPLICATE_NODE_ID", `duplicate node '${o.id}'`)), a.set(o.id, o);
  const s = /* @__PURE__ */ new Map();
  for (const o of e.nodes) {
    const l = gr(r, o.type);
    if (!l) {
      n.push(Ye(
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
      (f == null || f === "") && n.push(Ye(
        `nodes.${o.id}.config.${c}`,
        "REQUIRED_CONFIG_MISSING",
        `required configuration '${c}' is missing`
      ));
    }
    t && typeof o.config.resourceId == "string" && (t.has(o.config.resourceId) || n.push(Ye(
      `nodes.${o.id}.config.resourceId`,
      "RESOURCE_MISSING",
      `resource '${o.config.resourceId}' does not exist`
    )));
  }
  e.edges.forEach((o, l) => {
    const d = a.get(o.source), c = a.get(o.target);
    if (!d || !c) {
      n.push(Ye(`edges.${l}`, "ENDPOINT_MISSING", "edge endpoint is missing"));
      return;
    }
    const f = s.get(o.source), p = s.get(o.target);
    if (!f || !p) return;
    const v = Dt(f, o.sourcePort, "outputs"), y = Dt(p, o.targetPort, "inputs");
    if (!v || !y) {
      n.push(Ye(`edges.${l}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    Sl(v.type, y.type) || n.push(Ye(
      `edges.${l}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${v.type} → ${y.type} is not a legal connection`
    ));
  });
  for (const o of e.nodes) {
    const l = s.get(o.id);
    if (l)
      for (const d of l.inputs.filter((c) => c.required))
        e.edges.some((c) => c.target === o.id && c.targetPort === d.name && a.has(c.source)) || n.push(Ye(
          `nodes.${o.id}.inputs.${d.name}`,
          "MISSING_INPUT",
          `required input '${d.name}' is not connected`
        ));
  }
  const i = ey(e);
  return i && n.push(Ye(`nodes.${i[0]}`, "GRAPH_CYCLE", `cycle: ${i.join(" → ")}`)), n;
}
const yl = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function ry(e) {
  const r = yl(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function Qp(e) {
  return e.format === "resource" ? "resource" : Array.isArray(e.enum) && e.enum.length > 0 ? "enum" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "boolean" : e.type === "array" && yl(e.items).type === "string" ? "string-list" : e.type === "object" && yl(e.additionalProperties).type === "string" ? "key-value" : e.type === "object" || e.type === "array" ? "json" : "text";
}
function ml(e) {
  return e === null || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, r]) => r != null && typeof r != "object").map(([r, t]) => ({ key: r, value: String(t) }));
}
function Cu(e) {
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
function ty(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const [n, a] of Object.entries(e))
    if (Qp(a) === "key-value")
      for (const s of ml(r[n]))
        s.key.trim() && t.add(s.key.trim());
  return [...t];
}
function bl({
  value: e,
  onChange: r,
  valueOptions: t,
  keyTitle: n = "目标字段",
  valueTitle: a = "来源字段",
  testId: s
}) {
  const i = JSON.stringify(e ?? {}), [o, l] = C(() => ml(e)), [d, c] = C(i);
  Ne(() => {
    i !== d && (l(ml(e)), c(i));
  }, [i, d, e]);
  const f = (v) => {
    l(v), r == null || r(Cu(v).record);
  }, { duplicateKeys: p } = Cu(o);
  return /* @__PURE__ */ S("div", { "data-testid": s, className: "industrial-kv-editor", children: [
    o.length > 0 && /* @__PURE__ */ S("div", { className: "industrial-kv-header", "aria-hidden": "true", children: [
      /* @__PURE__ */ u("span", { children: n }),
      /* @__PURE__ */ u("span", { children: a }),
      /* @__PURE__ */ u("span", {})
    ] }),
    o.map((v, y) => /* @__PURE__ */ S("div", { className: "industrial-kv-row", children: [
      /* @__PURE__ */ u(
        G,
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
        G,
        {
          "aria-label": `${a} ${y + 1}`,
          value: v.value,
          placeholder: a,
          onChange: (g) => f(o.map((m, P) => P === y ? { ...m, value: g.target.value } : m))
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
    p.length > 0 && /* @__PURE__ */ S($.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      p.join("、")
    ] })
  ] });
}
function ny({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(Et(e)), [s, i] = C(() => Et(e)), [o, l] = C(a);
  Ne(() => {
    a !== o && (i(Et(e)), l(a));
  }, [a, o, e]);
  const d = (c) => {
    i(c), r == null || r(Et(c));
  };
  return /* @__PURE__ */ S("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ u("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((c) => /* @__PURE__ */ u("option", { value: c }, c)) }),
    s.map((c, f) => /* @__PURE__ */ S("div", { className: "industrial-list-row", children: [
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
    s.length === 0 && /* @__PURE__ */ u($.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function ay({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = C(t), [s, i] = C(null);
  Ne(() => {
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
    /* @__PURE__ */ u(G.TextArea, { rows: 5, value: n, onChange: (l) => o(l.target.value) }),
    s && /* @__PURE__ */ u($.Text, { type: "danger", style: { fontSize: 11 }, children: s })
  ] });
}
function iy({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: s }) {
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
    /* @__PURE__ */ u(R, { type: "link", size: "small", "data-testid": "resource-picker-create", onClick: s, children: "新建资源" })
  ] });
}
function sy({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: s, config: i, onCreateResource: o }) {
  let l, d = "value";
  switch (Qp(r)) {
    case "resource":
      l = /* @__PURE__ */ u(
        iy,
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
      l = /* @__PURE__ */ u(Lr, { style: { width: "100%" } });
      break;
    case "boolean":
      l = /* @__PURE__ */ u(pt, {}), d = "checked";
      break;
    case "key-value":
      l = /* @__PURE__ */ u(
        bl,
        {
          testId: `field-${e}`,
          valueOptions: ry(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      l = /* @__PURE__ */ u(ny, { testId: `field-${e}`, suggestions: ty(s, i) });
      break;
    case "json":
      l = /* @__PURE__ */ u(ay, {});
      break;
    default:
      l = /* @__PURE__ */ u(G, { placeholder: r.description });
      break;
  }
  return /* @__PURE__ */ u(
    vl.Item,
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
function oy(e) {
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
  } = e, [P] = vl.useForm(), [T, F] = C("{}"), [z, I] = C(null), [b, q] = C(), [O, J] = C(), [H, j] = C(!1), [se, ve] = C(!1);
  Ne(() => {
    P.setFieldsValue((r == null ? void 0 : r.config) ?? {}), F(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), I(null);
  }, [P, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const te = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), N = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), Z = () => {
    if (N.length > 0) {
      P.validateFields().then((x) => l(Xv((r == null ? void 0 : r.config) ?? {}, x)));
      return;
    }
    try {
      const x = JSON.parse(T);
      if (x === null || typeof x != "object" || Array.isArray(x))
        throw new Error("配置必须是 JSON 对象");
      I(null), l(x);
    } catch (x) {
      I(x.message);
    }
  }, ye = (r && !H ? a.map((x, k) => ({ edge: x, index: k })).filter(({ edge: x }) => x.source === r.id || x.target === r.id) : a.map((x, k) => ({ edge: x, index: k }))).map(({ edge: x, index: k }) => ({
    ...x,
    index: k,
    key: `${k}:${x.source}->${x.target}`
  })), D = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (x, k) => /* @__PURE__ */ u(
        ge,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${k.index} 起点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: k.source,
          onChange: (Y) => p(k.index, { ...k, source: Y }),
          options: n.map((Y) => ({ value: Y.id, label: Y.id }))
        }
      )
    },
    {
      title: "终点节点",
      key: "reconnect-target",
      width: 108,
      render: (x, k) => /* @__PURE__ */ u(
        ge,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${k.index} 终点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: k.target,
          onChange: (Y) => p(k.index, { ...k, target: Y }),
          options: n.map((Y) => ({ value: Y.id, label: Y.id }))
        }
      )
    },
    {
      title: "端口",
      key: "ports",
      render: (x, k) => {
        const Y = s.get(k.source), qe = s.get(k.target);
        return /* @__PURE__ */ S("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ u(
            ge,
            {
              size: "small",
              value: k.sourcePort,
              style: { width: 110 },
              onChange: (oe) => p(k.index, { ...k, sourcePort: oe }),
              options: ((Y == null ? void 0 : Y.outputs) ?? []).map((oe) => ({ label: `${oe.name} (${oe.type})`, value: oe.name }))
            }
          ),
          /* @__PURE__ */ u(
            ge,
            {
              size: "small",
              value: k.targetPort,
              style: { width: 110 },
              onChange: (oe) => p(k.index, { ...k, targetPort: oe }),
              options: ((qe == null ? void 0 : qe.inputs) ?? []).map((oe) => ({ label: `${oe.name} (${oe.type})`, value: oe.name }))
            }
          )
        ] });
      }
    },
    {
      title: "",
      key: "actions",
      width: 44,
      render: (x, k) => /* @__PURE__ */ u(R, { danger: !0, size: "small", type: "text", onClick: () => c(k.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ S("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ u(mr, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ S(Ir, { children: [
      /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ u($.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ u($.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ S(U, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ u(Je, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ S(Je, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((x) => /* @__PURE__ */ S(Je, { color: x.required ? "red" : "default", children: [
          "输入 ",
          x.name,
          " · ",
          x.type
        ] }, `in-${x.name}`)),
        t == null ? void 0 : t.outputs.map((x) => /* @__PURE__ */ S(Je, { color: "green", children: [
          "输出 ",
          x.name,
          " · ",
          x.type
        ] }, `out-${x.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && m && m.length > 0 && /* @__PURE__ */ S(Ir, { children: [
        /* @__PURE__ */ u($.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ u("pre", { className: "industrial-sample-preview", children: m.join(`
`) })
      ] }),
      /* @__PURE__ */ u(vl, { form: P, layout: "vertical", size: "small", style: { marginTop: 12 }, children: N.map(([x, k]) => /* @__PURE__ */ u(
        sy,
        {
          name: x,
          schema: k,
          required: te.has(x),
          resources: i,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: y
        },
        x
      )) }),
      N.length === 0 && /* @__PURE__ */ u($.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ u(R, { type: "link", size: "small", onClick: () => ve((x) => !x), children: se ? "收起高级配置" : "高级配置" }),
      se && /* @__PURE__ */ S(Ir, { children: [
        /* @__PURE__ */ u($.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ u(
          G.TextArea,
          {
            rows: 8,
            value: T,
            style: { marginTop: 6 },
            onChange: (x) => F(x.target.value)
          }
        ),
        z && /* @__PURE__ */ u($.Text, { type: "danger", style: { fontSize: 12 }, children: z }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ S($.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ u(R, { type: "primary", block: !0, onClick: Z, children: "应用配置" }),
      /* @__PURE__ */ u(R, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: d, children: "删除节点" })
    ] }),
    g && (() => {
      const x = a.findIndex((Y) => `e:${Y.source}:${Y.sourcePort}>${Y.target}:${Y.targetPort}` === g);
      if (x < 0) return null;
      const k = a[x];
      return /* @__PURE__ */ u(
        De,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${k.source}.${k.sourcePort} → ${k.target}.${k.targetPort}`,
          description: /* @__PURE__ */ u(R, { size: "small", danger: !0, onClick: () => c(x), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ S(mu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      ye.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ u(R, { type: "link", size: "small", onClick: () => j((x) => !x), children: H ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ S(U, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ u(
        ge,
        {
          "aria-label": "连线起点",
          allowClear: !0,
          showSearch: !0,
          optionFilterProp: "label",
          placeholder: "起点节点",
          value: b || void 0,
          onChange: (x) => q(x || void 0),
          options: n.map((x) => ({ value: x.id, label: x.id }))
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
          onChange: (x) => J(x || void 0),
          options: n.map((x) => ({ value: x.id, label: x.id }))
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
    a.length === 0 ? /* @__PURE__ */ u($.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ u(je, { size: "small", columns: D, dataSource: ye, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ S(Ir, { children: [
      /* @__PURE__ */ S(mu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((x, k) => /* @__PURE__ */ S("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ u(Je, { color: "red", children: x.code }),
        /* @__PURE__ */ S(
          $.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const Y = /^nodes\.([^.]+)/.exec(x.path);
              Y && v(Y[1]);
            },
            children: [
              x.path,
              ": ",
              x.message
            ]
          }
        )
      ] }, `${x.path}-${k}`))
    ] })
  ] });
}
const ly = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class uy extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const we = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, Le = (e) => Array.isArray(e) ? e : [], M = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", Re = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, _ = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function Ue(e) {
  const r = we(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new uy(`${r.code}: ${r.message}`);
  return e;
}
function cy(e) {
  const r = M(e).trim().toLowerCase();
  return ly.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function dy(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = we(e), t = M(_(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: cy(_(r, "type", "portType", "dataType")),
    required: _(r, "required", "isRequired") === !0
  } : null;
}
function Su(e) {
  const r = Le(e).map(dy).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const fy = (e) => {
  const r = we(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function hy(e) {
  const r = we(e), t = M(_(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: M(_(r, "name", "title"), t),
    description: M(_(r, "description", "desc")),
    category: M(_(r, "category", "group"), "General"),
    icon: M(_(r, "icon"), "AppstoreOutlined"),
    version: M(_(r, "version"), "1.0.0"),
    inputs: Su(_(r, "inputs", "inputPorts", "input_ports")),
    outputs: Su(_(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: fy(_(r, "configurationSchema", "configSchema", "schema")),
    activityType: M(_(r, "activityType", "activity_type")),
    dependencies: Le(_(r, "dependencies")).map((n) => M(n)).filter(Boolean)
  } : null;
}
function Yp(e) {
  const r = Ue(e), t = Array.isArray(r) ? r : Le(_(we(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(hy).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function ql(e) {
  const r = Ue(e), t = Array.isArray(r) ? r : Le(_(we(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const s = we(a), i = M(_(s, "id")).trim();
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
function Jp(e) {
  const r = we(e), t = M(_(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: M(_(r, "name", "title"), t),
    version: Re(_(r, "version"), 1)
  } : null;
}
function Xp(e) {
  const r = Ue(e);
  return (Array.isArray(r) ? r : Le(_(we(r), "workflows", "items"))).map(Jp).filter((n) => n !== null);
}
function Mt(e) {
  const r = we(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function py(e) {
  const r = we(e), t = M(_(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = we(_(r, "position", "layout"));
  return {
    id: t,
    type: M(_(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: Mt(_(r, "config", "configuration")),
    x: Re(_(r, "x") ?? _(n, "x"), 0),
    y: Re(_(r, "y") ?? _(n, "y"), 0)
  };
}
function gy(e) {
  const r = we(e), t = M(_(r, "source", "from", "sourceId")).trim(), n = M(_(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: M(_(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: M(_(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function qu(e) {
  const r = Ue(e), t = we(r), n = Jp(t) ?? { workflowId: "", name: "", version: 1 }, a = Le(_(t, "nodes")).map(py).filter((l) => l !== null), s = Le(_(t, "edges")).map(gy).filter((l) => l !== null), i = we(_(t, "trigger")), o = {
    kind: M(_(i, "kind", "type"), "manual"),
    cron: _(i, "cron") === void 0 ? null : M(i.cron),
    eventName: _(i, "eventName", "event_name") === void 0 ? null : M(_(i, "eventName", "event_name")),
    config: Mt(_(i, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: s,
    trigger: o,
    resourceReferences: Le(_(t, "resourceReferences", "resource_references")).map((l) => M(l)).filter(Boolean),
    layout: Mt(_(t, "layout"))
  };
}
const Qr = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function vy(e) {
  const r = Ue(e);
  return (Array.isArray(r) ? r : Le(_(we(r), "resources", "items"))).map((n) => {
    const a = we(n), s = _(a, "credentialId", "credential_id");
    return {
      id: M(_(a, "id"), "—"),
      name: M(_(a, "name"), "—"),
      type: M(_(a, "type"), "—"),
      provider: M(_(a, "provider"), "—"),
      enabled: Qr(_(a, "enabled")),
      credentialId: s == null ? null : M(s),
      credentialName: _(a, "credentialName") == null ? null : M(_(a, "credentialName")),
      config: Mt(_(a, "config", "configuration"))
    };
  });
}
function Zp(e) {
  const r = Ue(e);
  return (Array.isArray(r) ? r : Le(_(we(r), "credentials", "items"))).map((n) => {
    const a = we(n);
    return {
      id: M(_(a, "id"), "—"),
      name: M(_(a, "name"), "—"),
      kind: M(_(a, "kind"), "—"),
      version: Re(_(a, "version"))
    };
  });
}
function yy(e) {
  const r = Ue(e);
  return (Array.isArray(r) ? r : Le(_(we(r), "tests", "items"))).map((n) => {
    const a = we(n);
    return {
      resourceId: M(_(a, "resourceId", "resource_id"), "—"),
      ok: Qr(_(a, "ok")),
      detail: M(_(a, "detail"), "")
    };
  });
}
const eg = (e) => {
  if (e == null) return null;
  const r = we(e);
  return Object.keys(r).length === 0 ? null : {
    code: M(_(r, "code"), "OTHER"),
    message: M(_(r, "message"), ""),
    action: M(_(r, "action"), "")
  };
};
function my(e) {
  const r = Ue(e);
  return Le(_(we(r), "triggers", "items")).map((n) => {
    const a = we(n), s = (i) => _(a, i) == null ? null : M(_(a, i));
    return {
      workflowId: M(_(a, "workflowId", "workflow_id"), "—"),
      version: Re(_(a, "version")),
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
      lastFireAttempts: _(a, "lastFireAttempts") == null ? null : Re(_(a, "lastFireAttempts")),
      skippedFires: _(a, "skippedFires") == null ? null : Re(_(a, "skippedFires")),
      backlogTruncated: _(a, "backlogTruncated") == null ? null : _(a, "backlogTruncated") === !0,
      lastError: s("lastError")
    };
  });
}
function by(e) {
  if (e == null) return null;
  const r = Ue(e), t = we(r);
  if (Object.keys(t).length === 0) return null;
  const n = Le(_(t, "files")).map((s) => {
    const i = we(s);
    return {
      path: M(_(i, "path"), "—"),
      sourceDate: M(_(i, "sourceDate"), ""),
      inLedger: Qr(_(i, "inLedger")),
      expectedTargets: Re(_(i, "expectedTargets")),
      succeededTargets: Re(_(i, "succeededTargets")),
      incompleteTargets: Re(_(i, "incompleteTargets")),
      missingTargets: M(_(i, "missingTargets"), ""),
      wouldSkip: Qr(_(i, "wouldSkip")),
      wouldCollect: Qr(_(i, "wouldCollect")),
      duplicateRisk: Qr(_(i, "duplicateRisk"))
    };
  }), a = we(_(t, "summary"));
  return {
    resourceId: M(_(t, "resourceId"), "—"),
    from: M(_(t, "from"), ""),
    to: M(_(t, "to"), ""),
    files: n,
    summary: {
      discovered: Re(_(a, "discovered")),
      alreadyComplete: Re(_(a, "alreadyComplete")),
      needsCollection: Re(_(a, "needsCollection")),
      duplicateRisk: Re(_(a, "duplicateRisk"))
    }
  };
}
function wy(e) {
  const r = Ue(e);
  return (Array.isArray(r) ? r : Le(_(we(r), "files", "items"))).map((n) => {
    const a = we(n);
    return {
      id: M(_(a, "id"), "—"),
      collectionId: M(_(a, "collectionId", "runId"), ""),
      runId: M(_(a, "runId", "collectionId"), ""),
      path: M(_(a, "path"), "—"),
      identityKey: M(_(a, "identityKey"), ""),
      sourceResourceId: M(_(a, "sourceResourceId"), ""),
      length: Re(_(a, "length")),
      sourceDate: M(_(a, "sourceDate"), ""),
      collectedAt: M(_(a, "collectedAt"), ""),
      status: M(_(a, "status"), "—"),
      deliveries: Le(_(a, "deliveries")).map((s) => {
        const i = we(s);
        return {
          id: M(_(i, "id"), "—"),
          collectionFileId: M(_(i, "collectionFileId"), ""),
          runId: M(_(i, "runId"), ""),
          collectionId: M(_(i, "collectionId", "runId"), ""),
          targetId: M(_(i, "targetId"), "—"),
          targetKind: M(_(i, "targetKind"), "record"),
          status: M(_(i, "status"), "—"),
          attempts: Re(_(i, "attempts")),
          records: Re(_(i, "records")),
          error: _(i, "error") == null ? null : M(_(i, "error")),
          accepted: Re(_(i, "accepted")),
          rejected: Re(_(i, "rejected")),
          warnings: Re(_(i, "warnings")),
          diagnosis: eg(_(i, "diagnosis"))
        };
      }),
      checks: Le(_(a, "checks")).map((s) => {
        const i = we(s);
        return {
          id: M(_(i, "id"), "—"),
          targetId: M(_(i, "targetId"), "—"),
          status: M(_(i, "status"), "—"),
          fileRows: Re(_(i, "fileRows")),
          parsedRows: Re(_(i, "parsedRows")),
          databaseRows: Re(_(i, "databaseRows")),
          fileColumns: Re(_(i, "fileColumns")),
          storedColumns: Re(_(i, "storedColumns")),
          raggedRows: Re(_(i, "raggedRows")),
          unmapped: Le(_(i, "unmapped")).map((o) => M(o, "")).filter(Boolean),
          note: M(_(i, "note"), ""),
          checkedAt: M(_(i, "checkedAt"), "")
        };
      })
    };
  });
}
function _y(e) {
  const r = Ue(e), t = we(r), n = Le(_(t, "runs")).map((s) => {
    const i = we(s);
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
  }), a = Le(_(t, "deliveries")).map((s) => {
    const i = we(s);
    return {
      id: M(_(i, "id"), "—"),
      collectionFileId: M(_(i, "collectionFileId", "collection_file_id"), ""),
      runId: M(_(i, "runId"), ""),
      collectionId: M(_(i, "collectionId", "runId"), ""),
      targetId: M(_(i, "targetId", "target_id"), "—"),
      targetKind: M(_(i, "targetKind", "target_kind"), "record"),
      status: M(_(i, "status"), "—"),
      attempts: Re(_(i, "attempts")),
      records: Re(_(i, "records")),
      error: _(i, "error") == null ? null : M(_(i, "error")),
      diagnosis: eg(_(i, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function Iy(e) {
  if (e == null) return null;
  const r = Ue(e), t = we(r);
  if (Object.keys(t).length === 0) return null;
  const n = Le(_(t, "nodes")).slice(0, 64).map((a) => {
    const s = we(a);
    return {
      nodeId: M(_(s, "nodeId", "node_id"), "—"),
      status: M(_(s, "status"), "—"),
      records: Re(_(s, "records")),
      files: Re(_(s, "files")),
      error: _(s, "error") == null ? null : M(_(s, "error"), void 0),
      samples: Le(_(s, "samples")).slice(0, 3).map((i) => M(i))
    };
  });
  return {
    status: M(_(t, "status"), "—"),
    error: _(t, "error") == null ? null : M(_(t, "error"), void 0),
    executed: Le(_(t, "executed")).map((a) => M(a)),
    instanceId: _(t, "instanceId") == null ? null : M(_(t, "instanceId"), void 0),
    definitionId: _(t, "definitionId") == null ? null : M(_(t, "definitionId"), void 0),
    nodes: n
  };
}
const Cy = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], Sy = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function qy({
  open: e,
  onClose: r,
  trigger: t,
  resourceIds: n,
  onSave: a,
  ctx: s,
  workflowId: i
}) {
  const [o, l] = C(t), [d, c] = C([]), [f, p] = C(null);
  Ne(() => {
    l(t);
  }, [t]), Ne(() => {
    e && s.hubQuery("industrial/trigger-status").then((g) => c(my(g))).catch((g) => p(g instanceof Error ? g.message : String(g)));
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
        if (o.kind === "file" && !ku(o)) {
          p("监听单个文件需要选择运行资源");
          return;
        }
        p(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ S(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ S(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u($.Text, { children: "触发方式" }),
          /* @__PURE__ */ u(U, { wrap: !0, children: Cy.map((g) => /* @__PURE__ */ u(
            R,
            {
              type: o.kind === g.value ? "primary" : "default",
              onClick: () => l({ ...o, kind: g.value }),
              children: g.label
            },
            g.value
          )) })
        ] }),
        /* @__PURE__ */ u(U, { wrap: !0, children: /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: ku(o),
            options: n.map((g) => ({ value: g, label: g })),
            onChange: (g) => l({
              ...o,
              config: { ...o.config, resourceId: g ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ S(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u($.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ S(U, { wrap: !0, children: [
            /* @__PURE__ */ u($.Text, { children: "常用" }),
            Sy.map((g) => /* @__PURE__ */ u(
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
              value: ky(o),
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
          /* @__PURE__ */ S($.Text, { type: "secondary", children: [
            "下次运行：",
            (v == null ? void 0 : v.nextRun) ?? "尚未发布定时触发器"
          ] })
        ] }),
        v && /* @__PURE__ */ u(
          je,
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
function ku(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function ky(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function Ty({
  open: e,
  onClose: r,
  ctx: t,
  workflowId: n,
  resourceId: a,
  lookbackDays: s
}) {
  const [i, o] = C(null), [l, d] = C(null), [c, f] = C(!1), p = B(async () => {
    f(!0), d(null);
    try {
      await t.hubCommand("industrial/preview-backfill", {
        workflowId: n,
        resourceId: a,
        lookbackDays: s
      }), o(by(await t.hubQuery("industrial/backfill-preview")));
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
        /* @__PURE__ */ u(R, { loading: c, onClick: () => void p(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ u(R, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ S(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ S(U, { children: [
          /* @__PURE__ */ S(R, { type: "primary", loading: c, onClick: () => void p(), children: [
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
        i && /* @__PURE__ */ S(Ir, { children: [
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
            je,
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
function Ey(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function kl(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var yn, Tu;
function Ry() {
  if (Tu) return yn;
  Tu = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return yn = e, yn;
}
var mn, Eu;
function Yr() {
  if (Eu) return mn;
  Eu = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return mn = e, mn;
}
var bn, Ru;
function Bt() {
  if (Ru) return bn;
  Ru = 1;
  var e = Yr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return bn = r, bn;
}
var wn, xu;
function xy() {
  if (xu) return wn;
  xu = 1;
  var e = Bt(), r = Array.prototype, t = r.splice;
  function n(a) {
    var s = this.__data__, i = e(s, a);
    if (i < 0)
      return !1;
    var o = s.length - 1;
    return i == o ? s.pop() : t.call(s, i, 1), --this.size, !0;
  }
  return wn = n, wn;
}
var _n, Pu;
function Py() {
  if (Pu) return _n;
  Pu = 1;
  var e = Bt();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return _n = r, _n;
}
var In, Au;
function Ay() {
  if (Au) return In;
  Au = 1;
  var e = Bt();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return In = r, In;
}
var Cn, Ou;
function Oy() {
  if (Ou) return Cn;
  Ou = 1;
  var e = Bt();
  function r(t, n) {
    var a = this.__data__, s = e(a, t);
    return s < 0 ? (++this.size, a.push([t, n])) : a[s][1] = n, this;
  }
  return Cn = r, Cn;
}
var Sn, Nu;
function Ut() {
  if (Nu) return Sn;
  Nu = 1;
  var e = Ry(), r = xy(), t = Py(), n = Ay(), a = Oy();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Sn = s, Sn;
}
var qn, $u;
function Ny() {
  if ($u) return qn;
  $u = 1;
  var e = Ut();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return qn = r, qn;
}
var kn, Du;
function $y() {
  if (Du) return kn;
  Du = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return kn = e, kn;
}
var Tn, Mu;
function Dy() {
  if (Mu) return Tn;
  Mu = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return Tn = e, Tn;
}
var En, Fu;
function My() {
  if (Fu) return En;
  Fu = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return En = e, En;
}
var Rn, Lu;
function rg() {
  if (Lu) return Rn;
  Lu = 1;
  var e = typeof Rt == "object" && Rt && Rt.Object === Object && Rt;
  return Rn = e, Rn;
}
var xn, ju;
function vr() {
  if (ju) return xn;
  ju = 1;
  var e = rg(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return xn = t, xn;
}
var Pn, zu;
function Jr() {
  if (zu) return Pn;
  zu = 1;
  var e = vr(), r = e.Symbol;
  return Pn = r, Pn;
}
var An, Bu;
function Fy() {
  if (Bu) return An;
  Bu = 1;
  var e = Jr(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, a = e ? e.toStringTag : void 0;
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
  return An = s, An;
}
var On, Uu;
function Ly() {
  if (Uu) return On;
  Uu = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return On = t, On;
}
var Nn, Gu;
function zr() {
  if (Gu) return Nn;
  Gu = 1;
  var e = Jr(), r = Fy(), t = Ly(), n = "[object Null]", a = "[object Undefined]", s = e ? e.toStringTag : void 0;
  function i(o) {
    return o == null ? o === void 0 ? a : n : s && s in Object(o) ? r(o) : t(o);
  }
  return Nn = i, Nn;
}
var $n, Ku;
function dr() {
  if (Ku) return $n;
  Ku = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return $n = e, $n;
}
var Dn, Vu;
function yt() {
  if (Vu) return Dn;
  Vu = 1;
  var e = zr(), r = dr(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", s = "[object Proxy]";
  function i(o) {
    if (!r(o))
      return !1;
    var l = e(o);
    return l == n || l == a || l == t || l == s;
  }
  return Dn = i, Dn;
}
var Mn, Hu;
function jy() {
  if (Hu) return Mn;
  Hu = 1;
  var e = vr(), r = e["__core-js_shared__"];
  return Mn = r, Mn;
}
var Fn, Wu;
function zy() {
  if (Wu) return Fn;
  Wu = 1;
  var e = jy(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return Fn = t, Fn;
}
var Ln, Qu;
function tg() {
  if (Qu) return Ln;
  Qu = 1;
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
  return Ln = t, Ln;
}
var jn, Yu;
function By() {
  if (Yu) return jn;
  Yu = 1;
  var e = yt(), r = zy(), t = dr(), n = tg(), a = /[\\^$.*+?()[\]{}|]/g, s = /^\[object .+?Constructor\]$/, i = Function.prototype, o = Object.prototype, l = i.toString, d = o.hasOwnProperty, c = RegExp(
    "^" + l.call(d).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function f(p) {
    if (!t(p) || r(p))
      return !1;
    var v = e(p) ? c : s;
    return v.test(n(p));
  }
  return jn = f, jn;
}
var zn, Ju;
function Uy() {
  if (Ju) return zn;
  Ju = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return zn = e, zn;
}
var Bn, Xu;
function Br() {
  if (Xu) return Bn;
  Xu = 1;
  var e = By(), r = Uy();
  function t(n, a) {
    var s = r(n, a);
    return e(s) ? s : void 0;
  }
  return Bn = t, Bn;
}
var Un, Zu;
function Tl() {
  if (Zu) return Un;
  Zu = 1;
  var e = Br(), r = vr(), t = e(r, "Map");
  return Un = t, Un;
}
var Gn, ec;
function Gt() {
  if (ec) return Gn;
  ec = 1;
  var e = Br(), r = e(Object, "create");
  return Gn = r, Gn;
}
var Kn, rc;
function Gy() {
  if (rc) return Kn;
  rc = 1;
  var e = Gt();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Kn = r, Kn;
}
var Vn, tc;
function Ky() {
  if (tc) return Vn;
  tc = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return Vn = e, Vn;
}
var Hn, nc;
function Vy() {
  if (nc) return Hn;
  nc = 1;
  var e = Gt(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    var i = this.__data__;
    if (e) {
      var o = i[s];
      return o === r ? void 0 : o;
    }
    return n.call(i, s) ? i[s] : void 0;
  }
  return Hn = a, Hn;
}
var Wn, ac;
function Hy() {
  if (ac) return Wn;
  ac = 1;
  var e = Gt(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var s = this.__data__;
    return e ? s[a] !== void 0 : t.call(s, a);
  }
  return Wn = n, Wn;
}
var Qn, ic;
function Wy() {
  if (ic) return Qn;
  ic = 1;
  var e = Gt(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var s = this.__data__;
    return this.size += this.has(n) ? 0 : 1, s[n] = e && a === void 0 ? r : a, this;
  }
  return Qn = t, Qn;
}
var Yn, sc;
function Qy() {
  if (sc) return Yn;
  sc = 1;
  var e = Gy(), r = Ky(), t = Vy(), n = Hy(), a = Wy();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Yn = s, Yn;
}
var Jn, oc;
function Yy() {
  if (oc) return Jn;
  oc = 1;
  var e = Qy(), r = Ut(), t = Tl();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return Jn = n, Jn;
}
var Xn, lc;
function Jy() {
  if (lc) return Xn;
  lc = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Xn = e, Xn;
}
var Zn, uc;
function Kt() {
  if (uc) return Zn;
  uc = 1;
  var e = Jy();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Zn = r, Zn;
}
var ea, cc;
function Xy() {
  if (cc) return ea;
  cc = 1;
  var e = Kt();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return ea = r, ea;
}
var ra, dc;
function Zy() {
  if (dc) return ra;
  dc = 1;
  var e = Kt();
  function r(t) {
    return e(this, t).get(t);
  }
  return ra = r, ra;
}
var ta, fc;
function em() {
  if (fc) return ta;
  fc = 1;
  var e = Kt();
  function r(t) {
    return e(this, t).has(t);
  }
  return ta = r, ta;
}
var na, hc;
function rm() {
  if (hc) return na;
  hc = 1;
  var e = Kt();
  function r(t, n) {
    var a = e(this, t), s = a.size;
    return a.set(t, n), this.size += a.size == s ? 0 : 1, this;
  }
  return na = r, na;
}
var aa, pc;
function El() {
  if (pc) return aa;
  pc = 1;
  var e = Yy(), r = Xy(), t = Zy(), n = em(), a = rm();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, aa = s, aa;
}
var ia, gc;
function tm() {
  if (gc) return ia;
  gc = 1;
  var e = Ut(), r = Tl(), t = El(), n = 200;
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
  return ia = a, ia;
}
var sa, vc;
function Vt() {
  if (vc) return sa;
  vc = 1;
  var e = Ut(), r = Ny(), t = $y(), n = Dy(), a = My(), s = tm();
  function i(o) {
    var l = this.__data__ = new e(o);
    this.size = l.size;
  }
  return i.prototype.clear = r, i.prototype.delete = t, i.prototype.get = n, i.prototype.has = a, i.prototype.set = s, sa = i, sa;
}
var oa, yc;
function Rl() {
  if (yc) return oa;
  yc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return oa = e, oa;
}
var la, mc;
function ng() {
  if (mc) return la;
  mc = 1;
  var e = Br(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return la = r, la;
}
var ua, bc;
function Ht() {
  if (bc) return ua;
  bc = 1;
  var e = ng();
  function r(t, n, a) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: a,
      writable: !0
    }) : t[n] = a;
  }
  return ua = r, ua;
}
var ca, wc;
function Wt() {
  if (wc) return ca;
  wc = 1;
  var e = Ht(), r = Yr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o) {
    var l = s[i];
    (!(n.call(s, i) && r(l, o)) || o === void 0 && !(i in s)) && e(s, i, o);
  }
  return ca = a, ca;
}
var da, _c;
function mt() {
  if (_c) return da;
  _c = 1;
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
  return da = t, da;
}
var fa, Ic;
function nm() {
  if (Ic) return fa;
  Ic = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return fa = e, fa;
}
var ha, Cc;
function wr() {
  if (Cc) return ha;
  Cc = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return ha = e, ha;
}
var pa, Sc;
function am() {
  if (Sc) return pa;
  Sc = 1;
  var e = zr(), r = wr(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return pa = n, pa;
}
var ga, qc;
function bt() {
  if (qc) return ga;
  qc = 1;
  var e = am(), r = wr(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, s = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(i) {
    return r(i) && n.call(i, "callee") && !a.call(i, "callee");
  };
  return ga = s, ga;
}
var va, kc;
function ze() {
  if (kc) return va;
  kc = 1;
  var e = Array.isArray;
  return va = e, va;
}
var lt = { exports: {} }, ya, Tc;
function im() {
  if (Tc) return ya;
  Tc = 1;
  function e() {
    return !1;
  }
  return ya = e, ya;
}
lt.exports;
var Ec;
function Xr() {
  return Ec || (Ec = 1, function(e, r) {
    var t = vr(), n = im(), a = r && !r.nodeType && r, s = a && !0 && e && !e.nodeType && e, i = s && s.exports === a, o = i ? t.Buffer : void 0, l = o ? o.isBuffer : void 0, d = l || n;
    e.exports = d;
  }(lt, lt.exports)), lt.exports;
}
var ma, Rc;
function Qt() {
  if (Rc) return ma;
  Rc = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var s = typeof n;
    return a = a ?? e, !!a && (s == "number" || s != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return ma = t, ma;
}
var ba, xc;
function xl() {
  if (xc) return ba;
  xc = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return ba = r, ba;
}
var wa, Pc;
function sm() {
  if (Pc) return wa;
  Pc = 1;
  var e = zr(), r = xl(), t = wr(), n = "[object Arguments]", a = "[object Array]", s = "[object Boolean]", i = "[object Date]", o = "[object Error]", l = "[object Function]", d = "[object Map]", c = "[object Number]", f = "[object Object]", p = "[object RegExp]", v = "[object Set]", y = "[object String]", g = "[object WeakMap]", m = "[object ArrayBuffer]", P = "[object DataView]", T = "[object Float32Array]", F = "[object Float64Array]", z = "[object Int8Array]", I = "[object Int16Array]", b = "[object Int32Array]", q = "[object Uint8Array]", O = "[object Uint8ClampedArray]", J = "[object Uint16Array]", H = "[object Uint32Array]", j = {};
  j[T] = j[F] = j[z] = j[I] = j[b] = j[q] = j[O] = j[J] = j[H] = !0, j[n] = j[a] = j[m] = j[s] = j[P] = j[i] = j[o] = j[l] = j[d] = j[c] = j[f] = j[p] = j[v] = j[y] = j[g] = !1;
  function se(ve) {
    return t(ve) && r(ve.length) && !!j[e(ve)];
  }
  return wa = se, wa;
}
var _a, Ac;
function Yt() {
  if (Ac) return _a;
  Ac = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return _a = e, _a;
}
var ut = { exports: {} };
ut.exports;
var Oc;
function Pl() {
  return Oc || (Oc = 1, function(e, r) {
    var t = rg(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s && t.process, o = function() {
      try {
        var l = a && a.require && a.require("util").types;
        return l || i && i.binding && i.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(ut, ut.exports)), ut.exports;
}
var Ia, Nc;
function wt() {
  if (Nc) return Ia;
  Nc = 1;
  var e = sm(), r = Yt(), t = Pl(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return Ia = a, Ia;
}
var Ca, $c;
function ag() {
  if ($c) return Ca;
  $c = 1;
  var e = nm(), r = bt(), t = ze(), n = Xr(), a = Qt(), s = wt(), i = Object.prototype, o = i.hasOwnProperty;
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
  return Ca = l, Ca;
}
var Sa, Dc;
function Jt() {
  if (Dc) return Sa;
  Dc = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return Sa = r, Sa;
}
var qa, Mc;
function ig() {
  if (Mc) return qa;
  Mc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return qa = e, qa;
}
var ka, Fc;
function om() {
  if (Fc) return ka;
  Fc = 1;
  var e = ig(), r = e(Object.keys, Object);
  return ka = r, ka;
}
var Ta, Lc;
function Al() {
  if (Lc) return Ta;
  Lc = 1;
  var e = Jt(), r = om(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    if (!e(s))
      return r(s);
    var i = [];
    for (var o in Object(s))
      n.call(s, o) && o != "constructor" && i.push(o);
    return i;
  }
  return Ta = a, Ta;
}
var Ea, jc;
function Tr() {
  if (jc) return Ea;
  jc = 1;
  var e = yt(), r = xl();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return Ea = t, Ea;
}
var Ra, zc;
function Dr() {
  if (zc) return Ra;
  zc = 1;
  var e = ag(), r = Al(), t = Tr();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return Ra = n, Ra;
}
var xa, Bc;
function lm() {
  if (Bc) return xa;
  Bc = 1;
  var e = mt(), r = Dr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return xa = t, xa;
}
var Pa, Uc;
function um() {
  if (Uc) return Pa;
  Uc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return Pa = e, Pa;
}
var Aa, Gc;
function cm() {
  if (Gc) return Aa;
  Gc = 1;
  var e = dr(), r = Jt(), t = um(), n = Object.prototype, a = n.hasOwnProperty;
  function s(i) {
    if (!e(i))
      return t(i);
    var o = r(i), l = [];
    for (var d in i)
      d == "constructor" && (o || !a.call(i, d)) || l.push(d);
    return l;
  }
  return Aa = s, Aa;
}
var Oa, Kc;
function Ur() {
  if (Kc) return Oa;
  Kc = 1;
  var e = ag(), r = cm(), t = Tr();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return Oa = n, Oa;
}
var Na, Vc;
function dm() {
  if (Vc) return Na;
  Vc = 1;
  var e = mt(), r = Ur();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return Na = t, Na;
}
var ct = { exports: {} };
ct.exports;
var Hc;
function sg() {
  return Hc || (Hc = 1, function(e, r) {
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
var $a, Wc;
function og() {
  if (Wc) return $a;
  Wc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return $a = e, $a;
}
var Da, Qc;
function lg() {
  if (Qc) return Da;
  Qc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = 0, i = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (i[s++] = o);
    }
    return i;
  }
  return Da = e, Da;
}
var Ma, Yc;
function ug() {
  if (Yc) return Ma;
  Yc = 1;
  function e() {
    return [];
  }
  return Ma = e, Ma;
}
var Fa, Jc;
function Ol() {
  if (Jc) return Fa;
  Jc = 1;
  var e = lg(), r = ug(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, s = a ? function(i) {
    return i == null ? [] : (i = Object(i), e(a(i), function(o) {
      return n.call(i, o);
    }));
  } : r;
  return Fa = s, Fa;
}
var La, Xc;
function fm() {
  if (Xc) return La;
  Xc = 1;
  var e = mt(), r = Ol();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return La = t, La;
}
var ja, Zc;
function Nl() {
  if (Zc) return ja;
  Zc = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, s = r.length; ++n < a; )
      r[s + n] = t[n];
    return r;
  }
  return ja = e, ja;
}
var za, ed;
function Xt() {
  if (ed) return za;
  ed = 1;
  var e = ig(), r = e(Object.getPrototypeOf, Object);
  return za = r, za;
}
var Ba, rd;
function cg() {
  if (rd) return Ba;
  rd = 1;
  var e = Nl(), r = Xt(), t = Ol(), n = ug(), a = Object.getOwnPropertySymbols, s = a ? function(i) {
    for (var o = []; i; )
      e(o, t(i)), i = r(i);
    return o;
  } : n;
  return Ba = s, Ba;
}
var Ua, td;
function hm() {
  if (td) return Ua;
  td = 1;
  var e = mt(), r = cg();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Ua = t, Ua;
}
var Ga, nd;
function dg() {
  if (nd) return Ga;
  nd = 1;
  var e = Nl(), r = ze();
  function t(n, a, s) {
    var i = a(n);
    return r(n) ? i : e(i, s(n));
  }
  return Ga = t, Ga;
}
var Ka, ad;
function fg() {
  if (ad) return Ka;
  ad = 1;
  var e = dg(), r = Ol(), t = Dr();
  function n(a) {
    return e(a, t, r);
  }
  return Ka = n, Ka;
}
var Va, id;
function pm() {
  if (id) return Va;
  id = 1;
  var e = dg(), r = cg(), t = Ur();
  function n(a) {
    return e(a, t, r);
  }
  return Va = n, Va;
}
var Ha, sd;
function gm() {
  if (sd) return Ha;
  sd = 1;
  var e = Br(), r = vr(), t = e(r, "DataView");
  return Ha = t, Ha;
}
var Wa, od;
function vm() {
  if (od) return Wa;
  od = 1;
  var e = Br(), r = vr(), t = e(r, "Promise");
  return Wa = t, Wa;
}
var Qa, ld;
function hg() {
  if (ld) return Qa;
  ld = 1;
  var e = Br(), r = vr(), t = e(r, "Set");
  return Qa = t, Qa;
}
var Ya, ud;
function ym() {
  if (ud) return Ya;
  ud = 1;
  var e = Br(), r = vr(), t = e(r, "WeakMap");
  return Ya = t, Ya;
}
var Ja, cd;
function Zr() {
  if (cd) return Ja;
  cd = 1;
  var e = gm(), r = Tl(), t = vm(), n = hg(), a = ym(), s = zr(), i = tg(), o = "[object Map]", l = "[object Object]", d = "[object Promise]", c = "[object Set]", f = "[object WeakMap]", p = "[object DataView]", v = i(e), y = i(r), g = i(t), m = i(n), P = i(a), T = s;
  return (e && T(new e(new ArrayBuffer(1))) != p || r && T(new r()) != o || t && T(t.resolve()) != d || n && T(new n()) != c || a && T(new a()) != f) && (T = function(F) {
    var z = s(F), I = z == l ? F.constructor : void 0, b = I ? i(I) : "";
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
    return z;
  }), Ja = T, Ja;
}
var Xa, dd;
function mm() {
  if (dd) return Xa;
  dd = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, s = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (s.index = n.index, s.input = n.input), s;
  }
  return Xa = t, Xa;
}
var Za, fd;
function pg() {
  if (fd) return Za;
  fd = 1;
  var e = vr(), r = e.Uint8Array;
  return Za = r, Za;
}
var ei, hd;
function $l() {
  if (hd) return ei;
  hd = 1;
  var e = pg();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return ei = r, ei;
}
var ri, pd;
function bm() {
  if (pd) return ri;
  pd = 1;
  var e = $l();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return ri = r, ri;
}
var ti, gd;
function wm() {
  if (gd) return ti;
  gd = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return ti = r, ti;
}
var ni, vd;
function _m() {
  if (vd) return ni;
  vd = 1;
  var e = Jr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return ni = n, ni;
}
var ai, yd;
function gg() {
  if (yd) return ai;
  yd = 1;
  var e = $l();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return ai = r, ai;
}
var ii, md;
function Im() {
  if (md) return ii;
  md = 1;
  var e = $l(), r = bm(), t = wm(), n = _m(), a = gg(), s = "[object Boolean]", i = "[object Date]", o = "[object Map]", l = "[object Number]", d = "[object RegExp]", c = "[object Set]", f = "[object String]", p = "[object Symbol]", v = "[object ArrayBuffer]", y = "[object DataView]", g = "[object Float32Array]", m = "[object Float64Array]", P = "[object Int8Array]", T = "[object Int16Array]", F = "[object Int32Array]", z = "[object Uint8Array]", I = "[object Uint8ClampedArray]", b = "[object Uint16Array]", q = "[object Uint32Array]";
  function O(J, H, j) {
    var se = J.constructor;
    switch (H) {
      case v:
        return e(J);
      case s:
      case i:
        return new se(+J);
      case y:
        return r(J, j);
      case g:
      case m:
      case P:
      case T:
      case F:
      case z:
      case I:
      case b:
      case q:
        return a(J, j);
      case o:
        return new se();
      case l:
      case f:
        return new se(J);
      case d:
        return t(J);
      case c:
        return new se();
      case p:
        return n(J);
    }
  }
  return ii = O, ii;
}
var si, bd;
function vg() {
  if (bd) return si;
  bd = 1;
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
  return si = t, si;
}
var oi, wd;
function yg() {
  if (wd) return oi;
  wd = 1;
  var e = vg(), r = Xt(), t = Jt();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return oi = n, oi;
}
var li, _d;
function Cm() {
  if (_d) return li;
  _d = 1;
  var e = Zr(), r = wr(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return li = n, li;
}
var ui, Id;
function Sm() {
  if (Id) return ui;
  Id = 1;
  var e = Cm(), r = Yt(), t = Pl(), n = t && t.isMap, a = n ? r(n) : e;
  return ui = a, ui;
}
var ci, Cd;
function qm() {
  if (Cd) return ci;
  Cd = 1;
  var e = Zr(), r = wr(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ci = n, ci;
}
var di, Sd;
function km() {
  if (Sd) return di;
  Sd = 1;
  var e = qm(), r = Yt(), t = Pl(), n = t && t.isSet, a = n ? r(n) : e;
  return di = a, di;
}
var fi, qd;
function mg() {
  if (qd) return fi;
  qd = 1;
  var e = Vt(), r = Rl(), t = Wt(), n = lm(), a = dm(), s = sg(), i = og(), o = fm(), l = hm(), d = fg(), c = pm(), f = Zr(), p = mm(), v = Im(), y = yg(), g = ze(), m = Xr(), P = Sm(), T = dr(), F = km(), z = Dr(), I = Ur(), b = 1, q = 2, O = 4, J = "[object Arguments]", H = "[object Array]", j = "[object Boolean]", se = "[object Date]", ve = "[object Error]", te = "[object Function]", N = "[object GeneratorFunction]", Z = "[object Map]", he = "[object Number]", ye = "[object Object]", D = "[object RegExp]", x = "[object Set]", k = "[object String]", Y = "[object Symbol]", qe = "[object WeakMap]", oe = "[object ArrayBuffer]", Ge = "[object DataView]", _e = "[object Float32Array]", Fe = "[object Float64Array]", Xe = "[object Int8Array]", Pe = "[object Int16Array]", ar = "[object Int32Array]", L = "[object Uint8Array]", ee = "[object Uint8ClampedArray]", ae = "[object Uint16Array]", Ie = "[object Uint32Array]", V = {};
  V[J] = V[H] = V[oe] = V[Ge] = V[j] = V[se] = V[_e] = V[Fe] = V[Xe] = V[Pe] = V[ar] = V[Z] = V[he] = V[ye] = V[D] = V[x] = V[k] = V[Y] = V[L] = V[ee] = V[ae] = V[Ie] = !0, V[ve] = V[te] = V[qe] = !1;
  function ke(ne, Ze, er, Ae, He, pe) {
    var $e, ir = Ze & b, hr = Ze & q, pr = Ze & O;
    if (er && ($e = He ? er(ne, Ae, He, pe) : er(ne)), $e !== void 0)
      return $e;
    if (!T(ne))
      return ne;
    var Mr = g(ne);
    if (Mr) {
      if ($e = p(ne), !ir)
        return i(ne, $e);
    } else {
      var or = f(ne), Ce = or == te || or == N;
      if (m(ne))
        return s(ne, ir);
      if (or == ye || or == J || Ce && !He) {
        if ($e = hr || Ce ? {} : y(ne), !ir)
          return hr ? l(ne, a($e, ne)) : o(ne, n($e, ne));
      } else {
        if (!V[or])
          return He ? ne : {};
        $e = v(ne, or, ir);
      }
    }
    pe || (pe = new e());
    var Ke = pe.get(ne);
    if (Ke)
      return Ke;
    pe.set(ne, $e), F(ne) ? ne.forEach(function(rr) {
      $e.add(ke(rr, Ze, er, rr, ne, pe));
    }) : P(ne) && ne.forEach(function(rr, re) {
      $e.set(re, ke(rr, Ze, er, re, ne, pe));
    });
    var lr = pr ? hr ? c : d : hr ? I : z, ur = Mr ? void 0 : lr(ne);
    return r(ur || ne, function(rr, re) {
      ur && (re = rr, rr = ne[re]), t($e, re, ke(rr, Ze, er, re, ne, pe));
    }), $e;
  }
  return fi = ke, fi;
}
var hi, kd;
function Tm() {
  if (kd) return hi;
  kd = 1;
  var e = mg(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return hi = t, hi;
}
var pi, Td;
function Dl() {
  if (Td) return pi;
  Td = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return pi = e, pi;
}
var gi, Ed;
function Em() {
  if (Ed) return gi;
  Ed = 1;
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
  return gi = e, gi;
}
var vi, Rd;
function Ml() {
  if (Rd) return vi;
  Rd = 1;
  var e = Em(), r = e();
  return vi = r, vi;
}
var yi, xd;
function Fl() {
  if (xd) return yi;
  xd = 1;
  var e = Ml(), r = Dr();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return yi = t, yi;
}
var mi, Pd;
function Rm() {
  if (Pd) return mi;
  Pd = 1;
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
  return mi = r, mi;
}
var bi, Ad;
function Zt() {
  if (Ad) return bi;
  Ad = 1;
  var e = Fl(), r = Rm(), t = r(e);
  return bi = t, bi;
}
var wi, Od;
function Gr() {
  if (Od) return wi;
  Od = 1;
  function e(r) {
    return r;
  }
  return wi = e, wi;
}
var _i, Nd;
function bg() {
  if (Nd) return _i;
  Nd = 1;
  var e = Gr();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return _i = r, _i;
}
var Ii, $d;
function wg() {
  if ($d) return Ii;
  $d = 1;
  var e = Rl(), r = Zt(), t = bg(), n = ze();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i));
  }
  return Ii = a, Ii;
}
var Ci, Dd;
function _g() {
  return Dd || (Dd = 1, Ci = wg()), Ci;
}
var Si, Md;
function xm() {
  if (Md) return Si;
  Md = 1;
  var e = Zt();
  function r(t, n) {
    var a = [];
    return e(t, function(s, i, o) {
      n(s, i, o) && a.push(s);
    }), a;
  }
  return Si = r, Si;
}
var qi, Fd;
function Pm() {
  if (Fd) return qi;
  Fd = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return qi = r, qi;
}
var ki, Ld;
function Am() {
  if (Ld) return ki;
  Ld = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return ki = e, ki;
}
var Ti, jd;
function Ig() {
  if (jd) return Ti;
  jd = 1;
  var e = El(), r = Pm(), t = Am();
  function n(a) {
    var s = -1, i = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++s < i; )
      this.add(a[s]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, Ti = n, Ti;
}
var Ei, zd;
function Om() {
  if (zd) return Ei;
  zd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return Ei = e, Ei;
}
var Ri, Bd;
function Cg() {
  if (Bd) return Ri;
  Bd = 1;
  function e(r, t) {
    return r.has(t);
  }
  return Ri = e, Ri;
}
var xi, Ud;
function Sg() {
  if (Ud) return xi;
  Ud = 1;
  var e = Ig(), r = Om(), t = Cg(), n = 1, a = 2;
  function s(i, o, l, d, c, f) {
    var p = l & n, v = i.length, y = o.length;
    if (v != y && !(p && y > v))
      return !1;
    var g = f.get(i), m = f.get(o);
    if (g && m)
      return g == o && m == i;
    var P = -1, T = !0, F = l & a ? new e() : void 0;
    for (f.set(i, o), f.set(o, i); ++P < v; ) {
      var z = i[P], I = o[P];
      if (d)
        var b = p ? d(I, z, P, o, i, f) : d(z, I, P, i, o, f);
      if (b !== void 0) {
        if (b)
          continue;
        T = !1;
        break;
      }
      if (F) {
        if (!r(o, function(q, O) {
          if (!t(F, O) && (z === q || c(z, q, l, d, f)))
            return F.push(O);
        })) {
          T = !1;
          break;
        }
      } else if (!(z === I || c(z, I, l, d, f))) {
        T = !1;
        break;
      }
    }
    return f.delete(i), f.delete(o), T;
  }
  return xi = s, xi;
}
var Pi, Gd;
function Nm() {
  if (Gd) return Pi;
  Gd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, s) {
      n[++t] = [s, a];
    }), n;
  }
  return Pi = e, Pi;
}
var Ai, Kd;
function Ll() {
  if (Kd) return Ai;
  Kd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return Ai = e, Ai;
}
var Oi, Vd;
function $m() {
  if (Vd) return Oi;
  Vd = 1;
  var e = Jr(), r = pg(), t = Yr(), n = Sg(), a = Nm(), s = Ll(), i = 1, o = 2, l = "[object Boolean]", d = "[object Date]", c = "[object Error]", f = "[object Map]", p = "[object Number]", v = "[object RegExp]", y = "[object Set]", g = "[object String]", m = "[object Symbol]", P = "[object ArrayBuffer]", T = "[object DataView]", F = e ? e.prototype : void 0, z = F ? F.valueOf : void 0;
  function I(b, q, O, J, H, j, se) {
    switch (O) {
      case T:
        if (b.byteLength != q.byteLength || b.byteOffset != q.byteOffset)
          return !1;
        b = b.buffer, q = q.buffer;
      case P:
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
        var ve = a;
      case y:
        var te = J & i;
        if (ve || (ve = s), b.size != q.size && !te)
          return !1;
        var N = se.get(b);
        if (N)
          return N == q;
        J |= o, se.set(b, q);
        var Z = n(ve(b), ve(q), J, H, j, se);
        return se.delete(b), Z;
      case m:
        if (z)
          return z.call(b) == z.call(q);
    }
    return !1;
  }
  return Oi = I, Oi;
}
var Ni, Hd;
function Dm() {
  if (Hd) return Ni;
  Hd = 1;
  var e = fg(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o, l, d, c) {
    var f = o & r, p = e(s), v = p.length, y = e(i), g = y.length;
    if (v != g && !f)
      return !1;
    for (var m = v; m--; ) {
      var P = p[m];
      if (!(f ? P in i : n.call(i, P)))
        return !1;
    }
    var T = c.get(s), F = c.get(i);
    if (T && F)
      return T == i && F == s;
    var z = !0;
    c.set(s, i), c.set(i, s);
    for (var I = f; ++m < v; ) {
      P = p[m];
      var b = s[P], q = i[P];
      if (l)
        var O = f ? l(q, b, P, i, s, c) : l(b, q, P, s, i, c);
      if (!(O === void 0 ? b === q || d(b, q, o, l, c) : O)) {
        z = !1;
        break;
      }
      I || (I = P == "constructor");
    }
    if (z && !I) {
      var J = s.constructor, H = i.constructor;
      J != H && "constructor" in s && "constructor" in i && !(typeof J == "function" && J instanceof J && typeof H == "function" && H instanceof H) && (z = !1);
    }
    return c.delete(s), c.delete(i), z;
  }
  return Ni = a, Ni;
}
var $i, Wd;
function Mm() {
  if (Wd) return $i;
  Wd = 1;
  var e = Vt(), r = Sg(), t = $m(), n = Dm(), a = Zr(), s = ze(), i = Xr(), o = wt(), l = 1, d = "[object Arguments]", c = "[object Array]", f = "[object Object]", p = Object.prototype, v = p.hasOwnProperty;
  function y(g, m, P, T, F, z) {
    var I = s(g), b = s(m), q = I ? c : a(g), O = b ? c : a(m);
    q = q == d ? f : q, O = O == d ? f : O;
    var J = q == f, H = O == f, j = q == O;
    if (j && i(g)) {
      if (!i(m))
        return !1;
      I = !0, J = !1;
    }
    if (j && !J)
      return z || (z = new e()), I || o(g) ? r(g, m, P, T, F, z) : t(g, m, q, P, T, F, z);
    if (!(P & l)) {
      var se = J && v.call(g, "__wrapped__"), ve = H && v.call(m, "__wrapped__");
      if (se || ve) {
        var te = se ? g.value() : g, N = ve ? m.value() : m;
        return z || (z = new e()), F(te, N, P, T, z);
      }
    }
    return j ? (z || (z = new e()), n(g, m, P, T, F, z)) : !1;
  }
  return $i = y, $i;
}
var Di, Qd;
function qg() {
  if (Qd) return Di;
  Qd = 1;
  var e = Mm(), r = wr();
  function t(n, a, s, i, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, s, i, t, o);
  }
  return Di = t, Di;
}
var Mi, Yd;
function Fm() {
  if (Yd) return Mi;
  Yd = 1;
  var e = Vt(), r = qg(), t = 1, n = 2;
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
var Fi, Jd;
function kg() {
  if (Jd) return Fi;
  Jd = 1;
  var e = dr();
  function r(t) {
    return t === t && !e(t);
  }
  return Fi = r, Fi;
}
var Li, Xd;
function Lm() {
  if (Xd) return Li;
  Xd = 1;
  var e = kg(), r = Dr();
  function t(n) {
    for (var a = r(n), s = a.length; s--; ) {
      var i = a[s], o = n[i];
      a[s] = [i, o, e(o)];
    }
    return a;
  }
  return Li = t, Li;
}
var ji, Zd;
function Tg() {
  if (Zd) return ji;
  Zd = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return ji = e, ji;
}
var zi, ef;
function jm() {
  if (ef) return zi;
  ef = 1;
  var e = Fm(), r = Lm(), t = Tg();
  function n(a) {
    var s = r(a);
    return s.length == 1 && s[0][2] ? t(s[0][0], s[0][1]) : function(i) {
      return i === a || e(i, a, s);
    };
  }
  return zi = n, zi;
}
var Bi, rf;
function et() {
  if (rf) return Bi;
  rf = 1;
  var e = zr(), r = wr(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return Bi = n, Bi;
}
var Ui, tf;
function jl() {
  if (tf) return Ui;
  tf = 1;
  var e = ze(), r = et(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(s, i) {
    if (e(s))
      return !1;
    var o = typeof s;
    return o == "number" || o == "symbol" || o == "boolean" || s == null || r(s) ? !0 : n.test(s) || !t.test(s) || i != null && s in Object(i);
  }
  return Ui = a, Ui;
}
var Gi, nf;
function zm() {
  if (nf) return Gi;
  nf = 1;
  var e = El(), r = "Expected a function";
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
  return t.Cache = e, Gi = t, Gi;
}
var Ki, af;
function Bm() {
  if (af) return Ki;
  af = 1;
  var e = zm(), r = 500;
  function t(n) {
    var a = e(n, function(i) {
      return s.size === r && s.clear(), i;
    }), s = a.cache;
    return a;
  }
  return Ki = t, Ki;
}
var Vi, sf;
function Um() {
  if (sf) return Vi;
  sf = 1;
  var e = Bm(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var s = [];
    return a.charCodeAt(0) === 46 && s.push(""), a.replace(r, function(i, o, l, d) {
      s.push(l ? d.replace(t, "$1") : o || i);
    }), s;
  });
  return Vi = n, Vi;
}
var Hi, of;
function en() {
  if (of) return Hi;
  of = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = Array(a); ++n < a; )
      s[n] = t(r[n], n, r);
    return s;
  }
  return Hi = e, Hi;
}
var Wi, lf;
function Gm() {
  if (lf) return Wi;
  lf = 1;
  var e = Jr(), r = en(), t = ze(), n = et(), a = e ? e.prototype : void 0, s = a ? a.toString : void 0;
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
  return Wi = i, Wi;
}
var Qi, uf;
function Eg() {
  if (uf) return Qi;
  uf = 1;
  var e = Gm();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return Qi = r, Qi;
}
var Yi, cf;
function rn() {
  if (cf) return Yi;
  cf = 1;
  var e = ze(), r = jl(), t = Um(), n = Eg();
  function a(s, i) {
    return e(s) ? s : r(s, i) ? [s] : t(n(s));
  }
  return Yi = a, Yi;
}
var Ji, df;
function _t() {
  if (df) return Ji;
  df = 1;
  var e = et();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return Ji = r, Ji;
}
var Xi, ff;
function tn() {
  if (ff) return Xi;
  ff = 1;
  var e = rn(), r = _t();
  function t(n, a) {
    a = e(a, n);
    for (var s = 0, i = a.length; n != null && s < i; )
      n = n[r(a[s++])];
    return s && s == i ? n : void 0;
  }
  return Xi = t, Xi;
}
var Zi, hf;
function Km() {
  if (hf) return Zi;
  hf = 1;
  var e = tn();
  function r(t, n, a) {
    var s = t == null ? void 0 : e(t, n);
    return s === void 0 ? a : s;
  }
  return Zi = r, Zi;
}
var es, pf;
function Vm() {
  if (pf) return es;
  pf = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return es = e, es;
}
var rs, gf;
function Rg() {
  if (gf) return rs;
  gf = 1;
  var e = rn(), r = bt(), t = ze(), n = Qt(), a = xl(), s = _t();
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
  return rs = i, rs;
}
var ts, vf;
function xg() {
  if (vf) return ts;
  vf = 1;
  var e = Vm(), r = Rg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return ts = t, ts;
}
var ns, yf;
function Hm() {
  if (yf) return ns;
  yf = 1;
  var e = qg(), r = Km(), t = xg(), n = jl(), a = kg(), s = Tg(), i = _t(), o = 1, l = 2;
  function d(c, f) {
    return n(c) && a(f) ? s(i(c), f) : function(p) {
      var v = r(p, c);
      return v === void 0 && v === f ? t(p, c) : e(f, v, o | l);
    };
  }
  return ns = d, ns;
}
var as, mf;
function Pg() {
  if (mf) return as;
  mf = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return as = e, as;
}
var is, bf;
function Wm() {
  if (bf) return is;
  bf = 1;
  var e = tn();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return is = r, is;
}
var ss, wf;
function Qm() {
  if (wf) return ss;
  wf = 1;
  var e = Pg(), r = Wm(), t = jl(), n = _t();
  function a(s) {
    return t(s) ? e(n(s)) : r(s);
  }
  return ss = a, ss;
}
var os, _f;
function Er() {
  if (_f) return os;
  _f = 1;
  var e = jm(), r = Hm(), t = Gr(), n = ze(), a = Qm();
  function s(i) {
    return typeof i == "function" ? i : i == null ? t : typeof i == "object" ? n(i) ? r(i[0], i[1]) : e(i) : a(i);
  }
  return os = s, os;
}
var ls, If;
function Ag() {
  if (If) return ls;
  If = 1;
  var e = lg(), r = xm(), t = Er(), n = ze();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i, 3));
  }
  return ls = a, ls;
}
var us, Cf;
function Ym() {
  if (Cf) return us;
  Cf = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return us = t, us;
}
var cs, Sf;
function Og() {
  if (Sf) return cs;
  Sf = 1;
  var e = Ym(), r = Rg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return cs = t, cs;
}
var ds, qf;
function Jm() {
  if (qf) return ds;
  qf = 1;
  var e = Al(), r = Zr(), t = bt(), n = ze(), a = Tr(), s = Xr(), i = Jt(), o = wt(), l = "[object Map]", d = "[object Set]", c = Object.prototype, f = c.hasOwnProperty;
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
  return ds = p, ds;
}
var fs, kf;
function Ng() {
  if (kf) return fs;
  kf = 1;
  function e(r) {
    return r === void 0;
  }
  return fs = e, fs;
}
var hs, Tf;
function $g() {
  if (Tf) return hs;
  Tf = 1;
  var e = Zt(), r = Tr();
  function t(n, a) {
    var s = -1, i = r(n) ? Array(n.length) : [];
    return e(n, function(o, l, d) {
      i[++s] = a(o, l, d);
    }), i;
  }
  return hs = t, hs;
}
var ps, Ef;
function Dg() {
  if (Ef) return ps;
  Ef = 1;
  var e = en(), r = Er(), t = $g(), n = ze();
  function a(s, i) {
    var o = n(s) ? e : t;
    return o(s, r(i, 3));
  }
  return ps = a, ps;
}
var gs, Rf;
function Xm() {
  if (Rf) return gs;
  Rf = 1;
  function e(r, t, n, a) {
    var s = -1, i = r == null ? 0 : r.length;
    for (a && i && (n = r[++s]); ++s < i; )
      n = t(n, r[s], s, r);
    return n;
  }
  return gs = e, gs;
}
var vs, xf;
function Zm() {
  if (xf) return vs;
  xf = 1;
  function e(r, t, n, a, s) {
    return s(r, function(i, o, l) {
      n = a ? (a = !1, i) : t(n, i, o, l);
    }), n;
  }
  return vs = e, vs;
}
var ys, Pf;
function Mg() {
  if (Pf) return ys;
  Pf = 1;
  var e = Xm(), r = Zt(), t = Er(), n = Zm(), a = ze();
  function s(i, o, l) {
    var d = a(i) ? e : n, c = arguments.length < 3;
    return d(i, t(o, 4), l, c, r);
  }
  return ys = s, ys;
}
var ms, Af;
function eb() {
  if (Af) return ms;
  Af = 1;
  var e = zr(), r = ze(), t = wr(), n = "[object String]";
  function a(s) {
    return typeof s == "string" || !r(s) && t(s) && e(s) == n;
  }
  return ms = a, ms;
}
var bs, Of;
function rb() {
  if (Of) return bs;
  Of = 1;
  var e = Pg(), r = e("length");
  return bs = r, bs;
}
var ws, Nf;
function tb() {
  if (Nf) return ws;
  Nf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "\\u200d", o = RegExp("[" + i + e + a + s + "]");
  function l(d) {
    return o.test(d);
  }
  return ws = l, ws;
}
var _s, $f;
function nb() {
  if ($f) return _s;
  $f = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "[" + e + "]", o = "[" + a + "]", l = "\\ud83c[\\udffb-\\udfff]", d = "(?:" + o + "|" + l + ")", c = "[^" + e + "]", f = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", v = "\\u200d", y = d + "?", g = "[" + s + "]?", m = "(?:" + v + "(?:" + [c, f, p].join("|") + ")" + g + y + ")*", P = g + y + m, T = "(?:" + [c + o + "?", o, f, p, i].join("|") + ")", F = RegExp(l + "(?=" + l + ")|" + T + P, "g");
  function z(I) {
    for (var b = F.lastIndex = 0; F.test(I); )
      ++b;
    return b;
  }
  return _s = z, _s;
}
var Is, Df;
function ab() {
  if (Df) return Is;
  Df = 1;
  var e = rb(), r = tb(), t = nb();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return Is = n, Is;
}
var Cs, Mf;
function ib() {
  if (Mf) return Cs;
  Mf = 1;
  var e = Al(), r = Zr(), t = Tr(), n = eb(), a = ab(), s = "[object Map]", i = "[object Set]";
  function o(l) {
    if (l == null)
      return 0;
    if (t(l))
      return n(l) ? a(l) : l.length;
    var d = r(l);
    return d == s || d == i ? l.size : e(l).length;
  }
  return Cs = o, Cs;
}
var Ss, Ff;
function sb() {
  if (Ff) return Ss;
  Ff = 1;
  var e = Rl(), r = vg(), t = Fl(), n = Er(), a = Xt(), s = ze(), i = Xr(), o = yt(), l = dr(), d = wt();
  function c(f, p, v) {
    var y = s(f), g = y || i(f) || d(f);
    if (p = n(p, 4), v == null) {
      var m = f && f.constructor;
      g ? v = y ? new m() : [] : l(f) ? v = o(m) ? r(a(f)) : {} : v = {};
    }
    return (g ? e : t)(f, function(P, T, F) {
      return p(v, P, T, F);
    }), v;
  }
  return Ss = c, Ss;
}
var qs, Lf;
function ob() {
  if (Lf) return qs;
  Lf = 1;
  var e = Jr(), r = bt(), t = ze(), n = e ? e.isConcatSpreadable : void 0;
  function a(s) {
    return t(s) || r(s) || !!(n && s && s[n]);
  }
  return qs = a, qs;
}
var ks, jf;
function zl() {
  if (jf) return ks;
  jf = 1;
  var e = Nl(), r = ob();
  function t(n, a, s, i, o) {
    var l = -1, d = n.length;
    for (s || (s = r), o || (o = []); ++l < d; ) {
      var c = n[l];
      a > 0 && s(c) ? a > 1 ? t(c, a - 1, s, i, o) : e(o, c) : i || (o[o.length] = c);
    }
    return o;
  }
  return ks = t, ks;
}
var Ts, zf;
function lb() {
  if (zf) return Ts;
  zf = 1;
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
  return Ts = e, Ts;
}
var Es, Bf;
function Fg() {
  if (Bf) return Es;
  Bf = 1;
  var e = lb(), r = Math.max;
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
  return Es = t, Es;
}
var Rs, Uf;
function ub() {
  if (Uf) return Rs;
  Uf = 1;
  var e = Dl(), r = ng(), t = Gr(), n = r ? function(a, s) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(s),
      writable: !0
    });
  } : t;
  return Rs = n, Rs;
}
var xs, Gf;
function cb() {
  if (Gf) return xs;
  Gf = 1;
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
  return xs = n, xs;
}
var Ps, Kf;
function Lg() {
  if (Kf) return Ps;
  Kf = 1;
  var e = ub(), r = cb(), t = r(e);
  return Ps = t, Ps;
}
var As, Vf;
function nn() {
  if (Vf) return As;
  Vf = 1;
  var e = Gr(), r = Fg(), t = Lg();
  function n(a, s) {
    return t(r(a, s, e), a + "");
  }
  return As = n, As;
}
var Os, Hf;
function jg() {
  if (Hf) return Os;
  Hf = 1;
  function e(r, t, n, a) {
    for (var s = r.length, i = n + (a ? 1 : -1); a ? i-- : ++i < s; )
      if (t(r[i], i, r))
        return i;
    return -1;
  }
  return Os = e, Os;
}
var Ns, Wf;
function db() {
  if (Wf) return Ns;
  Wf = 1;
  function e(r) {
    return r !== r;
  }
  return Ns = e, Ns;
}
var $s, Qf;
function fb() {
  if (Qf) return $s;
  Qf = 1;
  function e(r, t, n) {
    for (var a = n - 1, s = r.length; ++a < s; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return $s = e, $s;
}
var Ds, Yf;
function hb() {
  if (Yf) return Ds;
  Yf = 1;
  var e = jg(), r = db(), t = fb();
  function n(a, s, i) {
    return s === s ? t(a, s, i) : e(a, r, i);
  }
  return Ds = n, Ds;
}
var Ms, Jf;
function pb() {
  if (Jf) return Ms;
  Jf = 1;
  var e = hb();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return Ms = r, Ms;
}
var Fs, Xf;
function gb() {
  if (Xf) return Fs;
  Xf = 1;
  function e(r, t, n) {
    for (var a = -1, s = r == null ? 0 : r.length; ++a < s; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return Fs = e, Fs;
}
var Ls, Zf;
function vb() {
  if (Zf) return Ls;
  Zf = 1;
  function e() {
  }
  return Ls = e, Ls;
}
var js, eh;
function yb() {
  if (eh) return js;
  eh = 1;
  var e = hg(), r = vb(), t = Ll(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(s) {
    return new e(s);
  } : r;
  return js = a, js;
}
var zs, rh;
function mb() {
  if (rh) return zs;
  rh = 1;
  var e = Ig(), r = pb(), t = gb(), n = Cg(), a = yb(), s = Ll(), i = 200;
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
        var T = l[f], F = d ? d(T) : T;
        if (T = c || T !== 0 ? T : 0, y && F === F) {
          for (var z = m.length; z--; )
            if (m[z] === F)
              continue e;
          d && m.push(F), g.push(T);
        } else p(m, F, c) || (m !== g && m.push(F), g.push(T));
      }
    return g;
  }
  return zs = o, zs;
}
var Bs, th;
function zg() {
  if (th) return Bs;
  th = 1;
  var e = Tr(), r = wr();
  function t(n) {
    return r(n) && e(n);
  }
  return Bs = t, Bs;
}
var Us, nh;
function bb() {
  if (nh) return Us;
  nh = 1;
  var e = zl(), r = nn(), t = mb(), n = zg(), a = r(function(s) {
    return t(e(s, 1, n, !0));
  });
  return Us = a, Us;
}
var Gs, ah;
function wb() {
  if (ah) return Gs;
  ah = 1;
  var e = en();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return Gs = r, Gs;
}
var Ks, ih;
function Bg() {
  if (ih) return Ks;
  ih = 1;
  var e = wb(), r = Dr();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Ks = t, Ks;
}
var Vs, sh;
function fr() {
  if (sh) return Vs;
  sh = 1;
  var e;
  if (typeof kl == "function")
    try {
      e = {
        clone: Tm(),
        constant: Dl(),
        each: _g(),
        filter: Ag(),
        has: Og(),
        isArray: ze(),
        isEmpty: Jm(),
        isFunction: yt(),
        isUndefined: Ng(),
        keys: Dr(),
        map: Dg(),
        reduce: Mg(),
        size: ib(),
        transform: sb(),
        union: bb(),
        values: Bg()
      };
    } catch {
    }
  return e || (e = window._), Vs = e, Vs;
}
var Hs, oh;
function Bl() {
  if (oh) return Hs;
  oh = 1;
  var e = fr();
  Hs = a;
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
  return Hs;
}
var Ws, lh;
function _b() {
  return lh || (lh = 1, Ws = "2.1.8"), Ws;
}
var Qs, uh;
function Ib() {
  return uh || (uh = 1, Qs = {
    Graph: Bl(),
    version: _b()
  }), Qs;
}
var Ys, ch;
function Cb() {
  if (ch) return Ys;
  ch = 1;
  var e = fr(), r = Bl();
  Ys = {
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
  return Ys;
}
var Js, dh;
function Sb() {
  if (dh) return Js;
  dh = 1;
  var e = fr();
  Js = r;
  function r(t) {
    var n = {}, a = [], s;
    function i(o) {
      e.has(n, o) || (n[o] = !0, s.push(o), e.each(t.successors(o), i), e.each(t.predecessors(o), i));
    }
    return e.each(t.nodes(), function(o) {
      s = [], i(o), s.length && a.push(s);
    }), a;
  }
  return Js;
}
var Xs, fh;
function Ug() {
  if (fh) return Xs;
  fh = 1;
  var e = fr();
  Xs = r;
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
  }, Xs;
}
var Zs, hh;
function Gg() {
  if (hh) return Zs;
  hh = 1;
  var e = fr(), r = Ug();
  Zs = n;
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
  return Zs;
}
var eo, ph;
function qb() {
  if (ph) return eo;
  ph = 1;
  var e = Gg(), r = fr();
  eo = t;
  function t(n, a, s) {
    return r.transform(n.nodes(), function(i, o) {
      i[o] = e(n, o, a, s);
    }, {});
  }
  return eo;
}
var ro, gh;
function Kg() {
  if (gh) return ro;
  gh = 1;
  var e = fr();
  ro = r;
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
  return ro;
}
var to, vh;
function kb() {
  if (vh) return to;
  vh = 1;
  var e = fr(), r = Kg();
  to = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return to;
}
var no, yh;
function Tb() {
  if (yh) return no;
  yh = 1;
  var e = fr();
  no = t;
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
  return no;
}
var ao, mh;
function Vg() {
  if (mh) return ao;
  mh = 1;
  var e = fr();
  ao = r, r.CycleException = t;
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
  return t.prototype = new Error(), ao;
}
var io, bh;
function Eb() {
  if (bh) return io;
  bh = 1;
  var e = Vg();
  io = r;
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
  return io;
}
var so, wh;
function Hg() {
  if (wh) return so;
  wh = 1;
  var e = fr();
  so = r;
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
  return so;
}
var oo, _h;
function Rb() {
  if (_h) return oo;
  _h = 1;
  var e = Hg();
  oo = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return oo;
}
var lo, Ih;
function xb() {
  if (Ih) return lo;
  Ih = 1;
  var e = Hg();
  lo = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return lo;
}
var uo, Ch;
function Pb() {
  if (Ch) return uo;
  Ch = 1;
  var e = fr(), r = Bl(), t = Ug();
  uo = n;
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
  return uo;
}
var co, Sh;
function Ab() {
  return Sh || (Sh = 1, co = {
    components: Sb(),
    dijkstra: Gg(),
    dijkstraAll: qb(),
    findCycles: kb(),
    floydWarshall: Tb(),
    isAcyclic: Eb(),
    postorder: Rb(),
    preorder: xb(),
    prim: Pb(),
    tarjan: Kg(),
    topsort: Vg()
  }), co;
}
var fo, qh;
function Ob() {
  if (qh) return fo;
  qh = 1;
  var e = Ib();
  return fo = {
    Graph: e.Graph,
    json: Cb(),
    alg: Ab(),
    version: e.version
  }, fo;
}
var Ft;
if (typeof kl == "function")
  try {
    Ft = Ob();
  } catch {
  }
Ft || (Ft = window.graphlib);
var yr = Ft, ho, kh;
function Nb() {
  if (kh) return ho;
  kh = 1;
  var e = mg(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return ho = n, ho;
}
var po, Th;
function an() {
  if (Th) return po;
  Th = 1;
  var e = Yr(), r = Tr(), t = Qt(), n = dr();
  function a(s, i, o) {
    if (!n(o))
      return !1;
    var l = typeof i;
    return (l == "number" ? r(o) && t(i, o.length) : l == "string" && i in o) ? e(o[i], s) : !1;
  }
  return po = a, po;
}
var go, Eh;
function $b() {
  if (Eh) return go;
  Eh = 1;
  var e = nn(), r = Yr(), t = an(), n = Ur(), a = Object.prototype, s = a.hasOwnProperty, i = e(function(o, l) {
    o = Object(o);
    var d = -1, c = l.length, f = c > 2 ? l[2] : void 0;
    for (f && t(l[0], l[1], f) && (c = 1); ++d < c; )
      for (var p = l[d], v = n(p), y = -1, g = v.length; ++y < g; ) {
        var m = v[y], P = o[m];
        (P === void 0 || r(P, a[m]) && !s.call(o, m)) && (o[m] = p[m]);
      }
    return o;
  });
  return go = i, go;
}
var vo, Rh;
function Db() {
  if (Rh) return vo;
  Rh = 1;
  var e = Er(), r = Tr(), t = Dr();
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
  return vo = n, vo;
}
var yo, xh;
function Mb() {
  if (xh) return yo;
  xh = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return yo = r, yo;
}
var mo, Ph;
function Fb() {
  if (Ph) return mo;
  Ph = 1;
  var e = Mb(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return mo = t, mo;
}
var bo, Ah;
function Lb() {
  if (Ah) return bo;
  Ah = 1;
  var e = Fb(), r = dr(), t = et(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, s = /^0b[01]+$/i, i = /^0o[0-7]+$/i, o = parseInt;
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
  return bo = l, bo;
}
var wo, Oh;
function Wg() {
  if (Oh) return wo;
  Oh = 1;
  var e = Lb(), r = 1 / 0, t = 17976931348623157e292;
  function n(a) {
    if (!a)
      return a === 0 ? a : 0;
    if (a = e(a), a === r || a === -r) {
      var s = a < 0 ? -1 : 1;
      return s * t;
    }
    return a === a ? a : 0;
  }
  return wo = n, wo;
}
var _o, Nh;
function jb() {
  if (Nh) return _o;
  Nh = 1;
  var e = Wg();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return _o = r, _o;
}
var Io, $h;
function zb() {
  if ($h) return Io;
  $h = 1;
  var e = jg(), r = Er(), t = jb(), n = Math.max;
  function a(s, i, o) {
    var l = s == null ? 0 : s.length;
    if (!l)
      return -1;
    var d = o == null ? 0 : t(o);
    return d < 0 && (d = n(l + d, 0)), e(s, r(i, 3), d);
  }
  return Io = a, Io;
}
var Co, Dh;
function Bb() {
  if (Dh) return Co;
  Dh = 1;
  var e = Db(), r = zb(), t = e(r);
  return Co = t, Co;
}
var So, Mh;
function Qg() {
  if (Mh) return So;
  Mh = 1;
  var e = zl();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return So = r, So;
}
var qo, Fh;
function Ub() {
  if (Fh) return qo;
  Fh = 1;
  var e = Ml(), r = bg(), t = Ur();
  function n(a, s) {
    return a == null ? a : e(a, r(s), t);
  }
  return qo = n, qo;
}
var ko, Lh;
function Gb() {
  if (Lh) return ko;
  Lh = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return ko = e, ko;
}
var To, jh;
function Kb() {
  if (jh) return To;
  jh = 1;
  var e = Ht(), r = Fl(), t = Er();
  function n(a, s) {
    var i = {};
    return s = t(s, 3), r(a, function(o, l, d) {
      e(i, l, s(o, l, d));
    }), i;
  }
  return To = n, To;
}
var Eo, zh;
function Ul() {
  if (zh) return Eo;
  zh = 1;
  var e = et();
  function r(t, n, a) {
    for (var s = -1, i = t.length; ++s < i; ) {
      var o = t[s], l = n(o);
      if (l != null && (d === void 0 ? l === l && !e(l) : a(l, d)))
        var d = l, c = o;
    }
    return c;
  }
  return Eo = r, Eo;
}
var Ro, Bh;
function Vb() {
  if (Bh) return Ro;
  Bh = 1;
  function e(r, t) {
    return r > t;
  }
  return Ro = e, Ro;
}
var xo, Uh;
function Hb() {
  if (Uh) return xo;
  Uh = 1;
  var e = Ul(), r = Vb(), t = Gr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return xo = n, xo;
}
var Po, Gh;
function Yg() {
  if (Gh) return Po;
  Gh = 1;
  var e = Ht(), r = Yr();
  function t(n, a, s) {
    (s !== void 0 && !r(n[a], s) || s === void 0 && !(a in n)) && e(n, a, s);
  }
  return Po = t, Po;
}
var Ao, Kh;
function Wb() {
  if (Kh) return Ao;
  Kh = 1;
  var e = zr(), r = Xt(), t = wr(), n = "[object Object]", a = Function.prototype, s = Object.prototype, i = a.toString, o = s.hasOwnProperty, l = i.call(Object);
  function d(c) {
    if (!t(c) || e(c) != n)
      return !1;
    var f = r(c);
    if (f === null)
      return !0;
    var p = o.call(f, "constructor") && f.constructor;
    return typeof p == "function" && p instanceof p && i.call(p) == l;
  }
  return Ao = d, Ao;
}
var Oo, Vh;
function Jg() {
  if (Vh) return Oo;
  Vh = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return Oo = e, Oo;
}
var No, Hh;
function Qb() {
  if (Hh) return No;
  Hh = 1;
  var e = mt(), r = Ur();
  function t(n) {
    return e(n, r(n));
  }
  return No = t, No;
}
var $o, Wh;
function Yb() {
  if (Wh) return $o;
  Wh = 1;
  var e = Yg(), r = sg(), t = gg(), n = og(), a = yg(), s = bt(), i = ze(), o = zg(), l = Xr(), d = yt(), c = dr(), f = Wb(), p = wt(), v = Jg(), y = Qb();
  function g(m, P, T, F, z, I, b) {
    var q = v(m, T), O = v(P, T), J = b.get(O);
    if (J) {
      e(m, T, J);
      return;
    }
    var H = I ? I(q, O, T + "", m, P, b) : void 0, j = H === void 0;
    if (j) {
      var se = i(O), ve = !se && l(O), te = !se && !ve && p(O);
      H = O, se || ve || te ? i(q) ? H = q : o(q) ? H = n(q) : ve ? (j = !1, H = r(O, !0)) : te ? (j = !1, H = t(O, !0)) : H = [] : f(O) || s(O) ? (H = q, s(q) ? H = y(q) : (!c(q) || d(q)) && (H = a(O))) : j = !1;
    }
    j && (b.set(O, H), z(H, O, F, I, b), b.delete(O)), e(m, T, H);
  }
  return $o = g, $o;
}
var Do, Qh;
function Jb() {
  if (Qh) return Do;
  Qh = 1;
  var e = Vt(), r = Yg(), t = Ml(), n = Yb(), a = dr(), s = Ur(), i = Jg();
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
  return Do = o, Do;
}
var Mo, Yh;
function Xb() {
  if (Yh) return Mo;
  Yh = 1;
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
var Fo, Jh;
function Zb() {
  if (Jh) return Fo;
  Jh = 1;
  var e = Jb(), r = Xb(), t = r(function(n, a, s) {
    e(n, a, s);
  });
  return Fo = t, Fo;
}
var Lo, Xh;
function Xg() {
  if (Xh) return Lo;
  Xh = 1;
  function e(r, t) {
    return r < t;
  }
  return Lo = e, Lo;
}
var jo, Zh;
function ew() {
  if (Zh) return jo;
  Zh = 1;
  var e = Ul(), r = Xg(), t = Gr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return jo = n, jo;
}
var zo, ep;
function rw() {
  if (ep) return zo;
  ep = 1;
  var e = Ul(), r = Er(), t = Xg();
  function n(a, s) {
    return a && a.length ? e(a, r(s, 2), t) : void 0;
  }
  return zo = n, zo;
}
var Bo, rp;
function tw() {
  if (rp) return Bo;
  rp = 1;
  var e = vr(), r = function() {
    return e.Date.now();
  };
  return Bo = r, Bo;
}
var Uo, tp;
function nw() {
  if (tp) return Uo;
  tp = 1;
  var e = Wt(), r = rn(), t = Qt(), n = dr(), a = _t();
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
  return Uo = s, Uo;
}
var Go, np;
function aw() {
  if (np) return Go;
  np = 1;
  var e = tn(), r = nw(), t = rn();
  function n(a, s, i) {
    for (var o = -1, l = s.length, d = {}; ++o < l; ) {
      var c = s[o], f = e(a, c);
      i(f, c) && r(d, t(c, a), f);
    }
    return d;
  }
  return Go = n, Go;
}
var Ko, ap;
function iw() {
  if (ap) return Ko;
  ap = 1;
  var e = aw(), r = xg();
  function t(n, a) {
    return e(n, a, function(s, i) {
      return r(n, i);
    });
  }
  return Ko = t, Ko;
}
var Vo, ip;
function sw() {
  if (ip) return Vo;
  ip = 1;
  var e = Qg(), r = Fg(), t = Lg();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return Vo = n, Vo;
}
var Ho, sp;
function ow() {
  if (sp) return Ho;
  sp = 1;
  var e = iw(), r = sw(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return Ho = t, Ho;
}
var Wo, op;
function lw() {
  if (op) return Wo;
  op = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, s, i) {
    for (var o = -1, l = r(e((a - n) / (s || 1)), 0), d = Array(l); l--; )
      d[i ? l : ++o] = n, n += s;
    return d;
  }
  return Wo = t, Wo;
}
var Qo, lp;
function uw() {
  if (lp) return Qo;
  lp = 1;
  var e = lw(), r = an(), t = Wg();
  function n(a) {
    return function(s, i, o) {
      return o && typeof o != "number" && r(s, i, o) && (i = o = void 0), s = t(s), i === void 0 ? (i = s, s = 0) : i = t(i), o = o === void 0 ? s < i ? 1 : -1 : t(o), e(s, i, o, a);
    };
  }
  return Qo = n, Qo;
}
var Yo, up;
function cw() {
  if (up) return Yo;
  up = 1;
  var e = uw(), r = e();
  return Yo = r, Yo;
}
var Jo, cp;
function dw() {
  if (cp) return Jo;
  cp = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return Jo = e, Jo;
}
var Xo, dp;
function fw() {
  if (dp) return Xo;
  dp = 1;
  var e = et();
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
  return Xo = r, Xo;
}
var Zo, fp;
function hw() {
  if (fp) return Zo;
  fp = 1;
  var e = fw();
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
  return Zo = r, Zo;
}
var el, hp;
function pw() {
  if (hp) return el;
  hp = 1;
  var e = en(), r = tn(), t = Er(), n = $g(), a = dw(), s = Yt(), i = hw(), o = Gr(), l = ze();
  function d(c, f, p) {
    f.length ? f = e(f, function(g) {
      return l(g) ? function(m) {
        return r(m, g.length === 1 ? g[0] : g);
      } : g;
    }) : f = [o];
    var v = -1;
    f = e(f, s(t));
    var y = n(c, function(g, m, P) {
      var T = e(f, function(F) {
        return F(g);
      });
      return { criteria: T, index: ++v, value: g };
    });
    return a(y, function(g, m) {
      return i(g, m, p);
    });
  }
  return el = d, el;
}
var rl, pp;
function gw() {
  if (pp) return rl;
  pp = 1;
  var e = zl(), r = pw(), t = nn(), n = an(), a = t(function(s, i) {
    if (s == null)
      return [];
    var o = i.length;
    return o > 1 && n(s, i[0], i[1]) ? i = [] : o > 2 && n(i[0], i[1], i[2]) && (i = [i[0]]), r(s, e(i, 1), []);
  });
  return rl = a, rl;
}
var tl, gp;
function vw() {
  if (gp) return tl;
  gp = 1;
  var e = Eg(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return tl = t, tl;
}
var nl, vp;
function yw() {
  if (vp) return nl;
  vp = 1;
  function e(r, t, n) {
    for (var a = -1, s = r.length, i = t.length, o = {}; ++a < s; ) {
      var l = a < i ? t[a] : void 0;
      n(o, r[a], l);
    }
    return o;
  }
  return nl = e, nl;
}
var al, yp;
function mw() {
  if (yp) return al;
  yp = 1;
  var e = Wt(), r = yw();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return al = t, al;
}
var Lt;
if (typeof kl == "function")
  try {
    Lt = {
      cloneDeep: Nb(),
      constant: Dl(),
      defaults: $b(),
      each: _g(),
      filter: Ag(),
      find: Bb(),
      flatten: Qg(),
      forEach: wg(),
      forIn: Ub(),
      has: Og(),
      isUndefined: Ng(),
      last: Gb(),
      map: Dg(),
      mapValues: Kb(),
      max: Hb(),
      merge: Zb(),
      min: ew(),
      minBy: rw(),
      now: tw(),
      pick: ow(),
      range: cw(),
      reduce: Mg(),
      sortBy: gw(),
      uniqueId: vw(),
      values: Bg(),
      zipObject: mw()
    };
  } catch {
  }
Lt || (Lt = window._);
var Me = Lt, bw = sn;
function sn() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
sn.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return Zg(r), r;
};
sn.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && Zg(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
sn.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, ww)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function Zg(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function ww(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var Cr = Me, _w = yr.Graph, Iw = bw, Cw = qw, Sw = Cr.constant(1);
function qw(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = Tw(e, r || Sw), n = kw(t.graph, t.buckets, t.zeroIdx);
  return Cr.flatten(Cr.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function kw(e, r, t) {
  for (var n = [], a = r[r.length - 1], s = r[0], i; e.nodeCount(); ) {
    for (; i = s.dequeue(); )
      il(e, r, t, i);
    for (; i = a.dequeue(); )
      il(e, r, t, i);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (i = r[o].dequeue(), i) {
          n = n.concat(il(e, r, t, i, !0));
          break;
        }
    }
  }
  return n;
}
function il(e, r, t, n, a) {
  var s = a ? [] : void 0;
  return Cr.forEach(e.inEdges(n.v), function(i) {
    var o = e.edge(i), l = e.node(i.v);
    a && s.push({ v: i.v, w: i.w }), l.out -= o, wl(r, t, l);
  }), Cr.forEach(e.outEdges(n.v), function(i) {
    var o = e.edge(i), l = i.w, d = e.node(l);
    d.in -= o, wl(r, t, d);
  }), e.removeNode(n.v), s;
}
function Tw(e, r) {
  var t = new _w(), n = 0, a = 0;
  Cr.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), Cr.forEach(e.edges(), function(o) {
    var l = t.edge(o.v, o.w) || 0, d = r(o), c = l + d;
    t.setEdge(o.v, o.w, c), a = Math.max(a, t.node(o.v).out += d), n = Math.max(n, t.node(o.w).in += d);
  });
  var s = Cr.range(a + n + 3).map(function() {
    return new Iw();
  }), i = n + 1;
  return Cr.forEach(t.nodes(), function(o) {
    wl(s, i, t.node(o));
  }), { graph: t, buckets: s, zeroIdx: i };
}
function wl(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var jr = Me, Ew = Cw, Rw = {
  run: xw,
  undo: Aw
};
function xw(e) {
  var r = e.graph().acyclicer === "greedy" ? Ew(e, t(e)) : Pw(e);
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
function Pw(e) {
  var r = [], t = {}, n = {};
  function a(s) {
    jr.has(n, s) || (n[s] = !0, t[s] = !0, jr.forEach(e.outEdges(s), function(i) {
      jr.has(t, i.w) ? r.push(i) : a(i.w);
    }), delete t[s]);
  }
  return jr.forEach(e.nodes(), a), r;
}
function Aw(e) {
  jr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var Ee = Me, ev = yr.Graph, nr = {
  addDummyNode: rv,
  simplify: Ow,
  asNonCompoundGraph: Nw,
  successorWeights: $w,
  predecessorWeights: Dw,
  intersectRect: Mw,
  buildLayerMatrix: Fw,
  normalizeRanks: Lw,
  removeEmptyRanks: jw,
  addBorderNode: zw,
  maxRank: tv,
  partition: Bw,
  time: Uw,
  notime: Gw
};
function rv(e, r, t, n) {
  var a;
  do
    a = Ee.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function Ow(e) {
  var r = new ev().setGraph(e.graph());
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
function Nw(e) {
  var r = new ev({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return Ee.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), Ee.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function $w(e) {
  var r = Ee.map(e.nodes(), function(t) {
    var n = {};
    return Ee.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return Ee.zipObject(e.nodes(), r);
}
function Dw(e) {
  var r = Ee.map(e.nodes(), function(t) {
    var n = {};
    return Ee.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return Ee.zipObject(e.nodes(), r);
}
function Mw(e, r) {
  var t = e.x, n = e.y, a = r.x - t, s = r.y - n, i = e.width / 2, o = e.height / 2;
  if (!a && !s)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var l, d;
  return Math.abs(s) * i > Math.abs(a) * o ? (s < 0 && (o = -o), l = o * a / s, d = o) : (a < 0 && (i = -i), l = i, d = i * s / a), { x: t + l, y: n + d };
}
function Fw(e) {
  var r = Ee.map(Ee.range(tv(e) + 1), function() {
    return [];
  });
  return Ee.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    Ee.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function Lw(e) {
  var r = Ee.min(Ee.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  Ee.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    Ee.has(n, "rank") && (n.rank -= r);
  });
}
function jw(e) {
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
function zw(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), rv(e, "border", a, r);
}
function tv(e) {
  return Ee.max(Ee.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!Ee.isUndefined(t))
      return t;
  }));
}
function Bw(e, r) {
  var t = { lhs: [], rhs: [] };
  return Ee.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function Uw(e, r) {
  var t = Ee.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (Ee.now() - t) + "ms");
  }
}
function Gw(e, r) {
  return r();
}
var nv = Me, Kw = nr, Vw = {
  run: Hw,
  undo: Qw
};
function Hw(e) {
  e.graph().dummyChains = [], nv.forEach(e.edges(), function(r) {
    Ww(e, r);
  });
}
function Ww(e, r) {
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
      }, d = Kw.addDummyNode(e, "edge", c, "_d"), n === l && (c.width = o.width, c.height = o.height, c.dummy = "edge-label", c.labelpos = o.labelpos), e.setEdge(t, d, { weight: o.weight }, i), f === 0 && e.graph().dummyChains.push(d), t = d;
    e.setEdge(t, a, { weight: o.weight }, i);
  }
}
function Qw(e) {
  nv.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var xt = Me, on = {
  longestPath: Yw,
  slack: Jw
};
function Yw(e) {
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
function Jw(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var jt = Me, Xw = yr.Graph, zt = on.slack, av = Zw;
function Zw(e) {
  var r = new Xw({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, s; e_(r, e) < n; )
    a = r_(r, e), s = r.hasNode(a.v) ? zt(e, a) : -zt(e, a), t_(r, e, s);
  return r;
}
function e_(e, r) {
  function t(n) {
    jt.forEach(r.nodeEdges(n), function(a) {
      var s = a.v, i = n === s ? a.w : s;
      !e.hasNode(i) && !zt(r, a) && (e.setNode(i, {}), e.setEdge(n, i, {}), t(i));
    });
  }
  return jt.forEach(e.nodes(), t), e.nodeCount();
}
function r_(e, r) {
  return jt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return zt(r, t);
  });
}
function t_(e, r, t) {
  jt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var kr = Me, n_ = av, a_ = on.slack, i_ = on.longestPath, s_ = yr.alg.preorder, o_ = yr.alg.postorder, l_ = nr.simplify, u_ = Kr;
Kr.initLowLimValues = Kl;
Kr.initCutValues = Gl;
Kr.calcCutValue = iv;
Kr.leaveEdge = ov;
Kr.enterEdge = lv;
Kr.exchangeEdges = uv;
function Kr(e) {
  e = l_(e), i_(e);
  var r = n_(e);
  Kl(r), Gl(r, e);
  for (var t, n; t = ov(r); )
    n = lv(r, e, t), uv(r, e, t, n);
}
function Gl(e, r) {
  var t = o_(e, e.nodes());
  t = t.slice(0, t.length - 1), kr.forEach(t, function(n) {
    c_(e, r, n);
  });
}
function c_(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = iv(e, r, t);
}
function iv(e, r, t) {
  var n = e.node(t), a = n.parent, s = !0, i = r.edge(t, a), o = 0;
  return i || (s = !1, i = r.edge(a, t)), o = i.weight, kr.forEach(r.nodeEdges(t), function(l) {
    var d = l.v === t, c = d ? l.w : l.v;
    if (c !== a) {
      var f = d === s, p = r.edge(l).weight;
      if (o += f ? p : -p, f_(e, t, c)) {
        var v = e.edge(t, c).cutvalue;
        o += f ? -v : v;
      }
    }
  }), o;
}
function Kl(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), sv(e, {}, 1, r);
}
function sv(e, r, t, n, a) {
  var s = t, i = e.node(n);
  return r[n] = !0, kr.forEach(e.neighbors(n), function(o) {
    kr.has(r, o) || (t = sv(e, r, t, o, n));
  }), i.low = s, i.lim = t++, a ? i.parent = a : delete i.parent, t;
}
function ov(e) {
  return kr.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function lv(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var s = e.node(n), i = e.node(a), o = s, l = !1;
  s.lim > i.lim && (o = i, l = !0);
  var d = kr.filter(r.edges(), function(c) {
    return l === mp(e, e.node(c.v), o) && l !== mp(e, e.node(c.w), o);
  });
  return kr.minBy(d, function(c) {
    return a_(r, c);
  });
}
function uv(e, r, t, n) {
  var a = t.v, s = t.w;
  e.removeEdge(a, s), e.setEdge(n.v, n.w, {}), Kl(e), Gl(e, r), d_(e, r);
}
function d_(e, r) {
  var t = kr.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = s_(e, t);
  n = n.slice(1), kr.forEach(n, function(a) {
    var s = e.node(a).parent, i = r.edge(a, s), o = !1;
    i || (i = r.edge(s, a), o = !0), r.node(a).rank = r.node(s).rank + (o ? i.minlen : -i.minlen);
  });
}
function f_(e, r, t) {
  return e.hasEdge(r, t);
}
function mp(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var h_ = on, cv = h_.longestPath, p_ = av, g_ = u_, v_ = y_;
function y_(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      bp(e);
      break;
    case "tight-tree":
      b_(e);
      break;
    case "longest-path":
      m_(e);
      break;
    default:
      bp(e);
  }
}
var m_ = cv;
function b_(e) {
  cv(e), p_(e);
}
function bp(e) {
  g_(e);
}
var _l = Me, w_ = __;
function __(e) {
  var r = C_(e);
  _l.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, s = I_(e, r, a.v, a.w), i = s.path, o = s.lca, l = 0, d = i[l], c = !0; t !== a.w; ) {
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
function I_(e, r, t, n) {
  var a = [], s = [], i = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), l, d;
  l = t;
  do
    l = e.parent(l), a.push(l);
  while (l && (r[l].low > i || o > r[l].lim));
  for (d = l, l = n; (l = e.parent(l)) !== d; )
    s.push(l);
  return { path: a.concat(s.reverse()), lca: d };
}
function C_(e) {
  var r = {}, t = 0;
  function n(a) {
    var s = t;
    _l.forEach(e.children(a), n), r[a] = { low: s, lim: t++ };
  }
  return _l.forEach(e.children(), n), r;
}
var Sr = Me, Il = nr, S_ = {
  run: q_,
  cleanup: E_
};
function q_(e) {
  var r = Il.addDummyNode(e, "root", {}, "_root"), t = k_(e), n = Sr.max(Sr.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, Sr.forEach(e.edges(), function(i) {
    e.edge(i).minlen *= a;
  });
  var s = T_(e) + 1;
  Sr.forEach(e.children(), function(i) {
    dv(e, r, a, s, n, t, i);
  }), e.graph().nodeRankFactor = a;
}
function dv(e, r, t, n, a, s, i) {
  var o = e.children(i);
  if (!o.length) {
    i !== r && e.setEdge(r, i, { weight: 0, minlen: t });
    return;
  }
  var l = Il.addBorderNode(e, "_bt"), d = Il.addBorderNode(e, "_bb"), c = e.node(i);
  e.setParent(l, i), c.borderTop = l, e.setParent(d, i), c.borderBottom = d, Sr.forEach(o, function(f) {
    dv(e, r, t, n, a, s, f);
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
function k_(e) {
  var r = {};
  function t(n, a) {
    var s = e.children(n);
    s && s.length && Sr.forEach(s, function(i) {
      t(i, a + 1);
    }), r[n] = a;
  }
  return Sr.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function T_(e) {
  return Sr.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function E_(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, Sr.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var sl = Me, R_ = nr, x_ = P_;
function P_(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && sl.forEach(n, r), sl.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var s = a.minRank, i = a.maxRank + 1; s < i; ++s)
        wp(e, "borderLeft", "_bl", t, a, s), wp(e, "borderRight", "_br", t, a, s);
    }
  }
  sl.forEach(e.children(), r);
}
function wp(e, r, t, n, a, s) {
  var i = { width: 0, height: 0, rank: s, borderType: r }, o = a[r][s - 1], l = R_.addDummyNode(e, "border", i, t);
  a[r][s] = l, e.setParent(l, n), o && e.setEdge(o, l, { weight: 1 });
}
var br = Me, A_ = {
  adjust: O_,
  undo: N_
};
function O_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && fv(e);
}
function N_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && $_(e), (r === "lr" || r === "rl") && (D_(e), fv(e));
}
function fv(e) {
  br.forEach(e.nodes(), function(r) {
    _p(e.node(r));
  }), br.forEach(e.edges(), function(r) {
    _p(e.edge(r));
  });
}
function _p(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function $_(e) {
  br.forEach(e.nodes(), function(r) {
    ol(e.node(r));
  }), br.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    br.forEach(t.points, ol), br.has(t, "y") && ol(t);
  });
}
function ol(e) {
  e.y = -e.y;
}
function D_(e) {
  br.forEach(e.nodes(), function(r) {
    ll(e.node(r));
  }), br.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    br.forEach(t.points, ll), br.has(t, "x") && ll(t);
  });
}
function ll(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var _r = Me, M_ = F_;
function F_(e) {
  var r = {}, t = _r.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = _r.max(_r.map(t, function(o) {
    return e.node(o).rank;
  })), a = _r.map(_r.range(n + 1), function() {
    return [];
  });
  function s(o) {
    if (!_r.has(r, o)) {
      r[o] = !0;
      var l = e.node(o);
      a[l.rank].push(o), _r.forEach(e.successors(o), s);
    }
  }
  var i = _r.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return _r.forEach(i, s), a;
}
var Pr = Me, L_ = j_;
function j_(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += z_(e, r[n - 1], r[n]);
  return t;
}
function z_(e, r, t) {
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
var Ip = Me, B_ = U_;
function U_(e, r) {
  return Ip.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = Ip.reduce(n, function(s, i) {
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
var sr = Me, G_ = K_;
function K_(e, r) {
  var t = {};
  sr.forEach(e, function(a, s) {
    var i = t[a.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [a.v],
      i: s
    };
    sr.isUndefined(a.barycenter) || (i.barycenter = a.barycenter, i.weight = a.weight);
  }), sr.forEach(r.edges(), function(a) {
    var s = t[a.v], i = t[a.w];
    !sr.isUndefined(s) && !sr.isUndefined(i) && (i.indegree++, s.out.push(t[a.w]));
  });
  var n = sr.filter(t, function(a) {
    return !a.indegree;
  });
  return V_(n);
}
function V_(e) {
  var r = [];
  function t(s) {
    return function(i) {
      i.merged || (sr.isUndefined(i.barycenter) || sr.isUndefined(s.barycenter) || i.barycenter >= s.barycenter) && H_(s, i);
    };
  }
  function n(s) {
    return function(i) {
      i.in.push(s), --i.indegree === 0 && e.push(i);
    };
  }
  for (; e.length; ) {
    var a = e.pop();
    r.push(a), sr.forEach(a.in.reverse(), t(a)), sr.forEach(a.out, n(a));
  }
  return sr.map(
    sr.filter(r, function(s) {
      return !s.merged;
    }),
    function(s) {
      return sr.pick(s, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function H_(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var dt = Me, W_ = nr, Q_ = Y_;
function Y_(e, r) {
  var t = W_.partition(e, function(c) {
    return dt.has(c, "barycenter");
  }), n = t.lhs, a = dt.sortBy(t.rhs, function(c) {
    return -c.i;
  }), s = [], i = 0, o = 0, l = 0;
  n.sort(J_(!!r)), l = Cp(s, a, l), dt.forEach(n, function(c) {
    l += c.vs.length, s.push(c.vs), i += c.barycenter * c.weight, o += c.weight, l = Cp(s, a, l);
  });
  var d = { vs: dt.flatten(s, !0) };
  return o && (d.barycenter = i / o, d.weight = o), d;
}
function Cp(e, r, t) {
  for (var n; r.length && (n = dt.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function J_(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Or = Me, X_ = B_, Z_ = G_, e1 = Q_, r1 = hv;
function hv(e, r, t, n) {
  var a = e.children(r), s = e.node(r), i = s ? s.borderLeft : void 0, o = s ? s.borderRight : void 0, l = {};
  i && (a = Or.filter(a, function(y) {
    return y !== i && y !== o;
  }));
  var d = X_(e, a);
  Or.forEach(d, function(y) {
    if (e.children(y.v).length) {
      var g = hv(e, y.v, t, n);
      l[y.v] = g, Or.has(g, "barycenter") && n1(y, g);
    }
  });
  var c = Z_(d, t);
  t1(c, l);
  var f = e1(c, n);
  if (i && (f.vs = Or.flatten([i, f.vs, o], !0), e.predecessors(i).length)) {
    var p = e.node(e.predecessors(i)[0]), v = e.node(e.predecessors(o)[0]);
    Or.has(f, "barycenter") || (f.barycenter = 0, f.weight = 0), f.barycenter = (f.barycenter * f.weight + p.order + v.order) / (f.weight + 2), f.weight += 2;
  }
  return f;
}
function t1(e, r) {
  Or.forEach(e, function(t) {
    t.vs = Or.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function n1(e, r) {
  Or.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var ft = Me, a1 = yr.Graph, i1 = s1;
function s1(e, r, t) {
  var n = o1(e), a = new a1({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(s) {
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
function o1(e) {
  for (var r; e.hasNode(r = ft.uniqueId("_root")); ) ;
  return r;
}
var l1 = Me, u1 = c1;
function c1(e, r, t) {
  var n = {}, a;
  l1.forEach(t, function(s) {
    for (var i = e.parent(s), o, l; i; ) {
      if (o = e.parent(i), o ? (l = n[o], n[o] = i) : (l = a, a = i), l && l !== i) {
        r.setEdge(l, i);
        return;
      }
      i = o;
    }
  });
}
var Nr = Me, d1 = M_, f1 = L_, h1 = r1, p1 = i1, g1 = u1, v1 = yr.Graph, Sp = nr, y1 = m1;
function m1(e) {
  var r = Sp.maxRank(e), t = qp(e, Nr.range(1, r + 1), "inEdges"), n = qp(e, Nr.range(r - 1, -1, -1), "outEdges"), a = d1(e);
  kp(e, a);
  for (var s = Number.POSITIVE_INFINITY, i, o = 0, l = 0; l < 4; ++o, ++l) {
    b1(o % 2 ? t : n, o % 4 >= 2), a = Sp.buildLayerMatrix(e);
    var d = f1(e, a);
    d < s && (l = 0, i = Nr.cloneDeep(a), s = d);
  }
  kp(e, i);
}
function qp(e, r, t) {
  return Nr.map(r, function(n) {
    return p1(e, n, t);
  });
}
function b1(e, r) {
  var t = new v1();
  Nr.forEach(e, function(n) {
    var a = n.graph().root, s = h1(n, a, t, r);
    Nr.forEach(s.vs, function(i, o) {
      n.node(i).order = o;
    }), g1(n, t, s.vs);
  });
}
function kp(e, r) {
  Nr.forEach(r, function(t) {
    Nr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var ce = Me, w1 = yr.Graph, _1 = nr, I1 = {
  positionX: O1
};
function C1(e, r) {
  var t = {};
  function n(a, s) {
    var i = 0, o = 0, l = a.length, d = ce.last(s);
    return ce.forEach(s, function(c, f) {
      var p = q1(e, c), v = p ? e.node(p).order : l;
      (p || c === d) && (ce.forEach(s.slice(o, f + 1), function(y) {
        ce.forEach(e.predecessors(y), function(g) {
          var m = e.node(g), P = m.order;
          (P < i || v < P) && !(m.dummy && e.node(y).dummy) && pv(t, g, y);
        });
      }), o = f + 1, i = v);
    }), s;
  }
  return ce.reduce(r, n), t;
}
function S1(e, r) {
  var t = {};
  function n(s, i, o, l, d) {
    var c;
    ce.forEach(ce.range(i, o), function(f) {
      c = s[f], e.node(c).dummy && ce.forEach(e.predecessors(c), function(p) {
        var v = e.node(p);
        v.dummy && (v.order < l || v.order > d) && pv(t, p, c);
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
function q1(e, r) {
  if (e.node(r).dummy)
    return ce.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function pv(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var a = e[r];
  a || (e[r] = a = {}), a[t] = !0;
}
function k1(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return ce.has(e[r], t);
}
function T1(e, r, t, n) {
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
          s[d] === d && l < i[y] && !k1(t, d, y) && (s[y] = d, s[d] = a[d] = a[y], l = i[y]);
        }
      }
    });
  }), { root: a, align: s };
}
function E1(e, r, t, n, a) {
  var s = {}, i = R1(e, r, t, a), o = a ? "borderLeft" : "borderRight";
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
function R1(e, r, t, n) {
  var a = new w1(), s = e.graph(), i = N1(s.nodesep, s.edgesep, n);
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
function x1(e, r) {
  return ce.minBy(ce.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return ce.forIn(t, function(s, i) {
      var o = $1(e, i) / 2;
      n = Math.max(s + o, n), a = Math.min(s - o, a);
    }), n - a;
  });
}
function P1(e, r) {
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
function A1(e, r) {
  return ce.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = ce.sortBy(ce.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function O1(e) {
  var r = _1.buildLayerMatrix(e), t = ce.merge(
    C1(e, r),
    S1(e, r)
  ), n = {}, a;
  ce.forEach(["u", "d"], function(i) {
    a = i === "u" ? r : ce.values(r).reverse(), ce.forEach(["l", "r"], function(o) {
      o === "r" && (a = ce.map(a, function(f) {
        return ce.values(f).reverse();
      }));
      var l = (i === "u" ? e.predecessors : e.successors).bind(e), d = T1(e, a, t, l), c = E1(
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
  var s = x1(e, n);
  return P1(n, s), A1(n, e.graph().align);
}
function N1(e, r, t) {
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
function $1(e, r) {
  return e.node(r).width;
}
var ht = Me, gv = nr, D1 = I1.positionX, M1 = F1;
function F1(e) {
  e = gv.asNonCompoundGraph(e), L1(e), ht.forEach(D1(e), function(r, t) {
    e.node(t).x = r;
  });
}
function L1(e) {
  var r = gv.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  ht.forEach(r, function(a) {
    var s = ht.max(ht.map(a, function(i) {
      return e.node(i).height;
    }));
    ht.forEach(a, function(i) {
      e.node(i).y = n + s / 2;
    }), n += s + t;
  });
}
var me = Me, Tp = Rw, Ep = Vw, j1 = v_, z1 = nr.normalizeRanks, B1 = w_, U1 = nr.removeEmptyRanks, Rp = S_, G1 = x_, xp = A_, K1 = y1, V1 = M1, $r = nr, H1 = yr.Graph, W1 = Q1;
function Q1(e, r) {
  var t = r && r.debugTiming ? $r.time : $r.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return sI(e);
    });
    t("  runLayout", function() {
      Y1(n, t);
    }), t("  updateInputGraph", function() {
      J1(e, n);
    });
  });
}
function Y1(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    oI(e);
  }), r("    removeSelfEdges", function() {
    vI(e);
  }), r("    acyclic", function() {
    Tp.run(e);
  }), r("    nestingGraph.run", function() {
    Rp.run(e);
  }), r("    rank", function() {
    j1($r.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    lI(e);
  }), r("    removeEmptyRanks", function() {
    U1(e);
  }), r("    nestingGraph.cleanup", function() {
    Rp.cleanup(e);
  }), r("    normalizeRanks", function() {
    z1(e);
  }), r("    assignRankMinMax", function() {
    uI(e);
  }), r("    removeEdgeLabelProxies", function() {
    cI(e);
  }), r("    normalize.run", function() {
    Ep.run(e);
  }), r("    parentDummyChains", function() {
    B1(e);
  }), r("    addBorderSegments", function() {
    G1(e);
  }), r("    order", function() {
    K1(e);
  }), r("    insertSelfEdges", function() {
    yI(e);
  }), r("    adjustCoordinateSystem", function() {
    xp.adjust(e);
  }), r("    position", function() {
    V1(e);
  }), r("    positionSelfEdges", function() {
    mI(e);
  }), r("    removeBorderNodes", function() {
    gI(e);
  }), r("    normalize.undo", function() {
    Ep.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    hI(e);
  }), r("    undoCoordinateSystem", function() {
    xp.undo(e);
  }), r("    translateGraph", function() {
    dI(e);
  }), r("    assignNodeIntersects", function() {
    fI(e);
  }), r("    reversePoints", function() {
    pI(e);
  }), r("    acyclic.undo", function() {
    Tp.undo(e);
  });
}
function J1(e, r) {
  me.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), me.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, me.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var X1 = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], Z1 = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, eI = ["acyclicer", "ranker", "rankdir", "align"], rI = ["width", "height"], tI = { width: 0, height: 0 }, nI = ["minlen", "weight", "width", "height", "labeloffset"], aI = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, iI = ["labelpos"];
function sI(e) {
  var r = new H1({ multigraph: !0, compound: !0 }), t = cl(e.graph());
  return r.setGraph(me.merge(
    {},
    Z1,
    ul(t, X1),
    me.pick(t, eI)
  )), me.forEach(e.nodes(), function(n) {
    var a = cl(e.node(n));
    r.setNode(n, me.defaults(ul(a, rI), tI)), r.setParent(n, e.parent(n));
  }), me.forEach(e.edges(), function(n) {
    var a = cl(e.edge(n));
    r.setEdge(n, me.merge(
      {},
      aI,
      ul(a, nI),
      me.pick(a, iI)
    ));
  }), r;
}
function oI(e) {
  var r = e.graph();
  r.ranksep /= 2, me.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function lI(e) {
  me.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), s = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      $r.addDummyNode(e, "edge-proxy", s, "_ep");
    }
  });
}
function uI(e) {
  var r = 0;
  me.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = me.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function cI(e) {
  me.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function dI(e) {
  var r = Number.POSITIVE_INFINITY, t = 0, n = Number.POSITIVE_INFINITY, a = 0, s = e.graph(), i = s.marginx || 0, o = s.marginy || 0;
  function l(d) {
    var c = d.x, f = d.y, p = d.width, v = d.height;
    r = Math.min(r, c - p / 2), t = Math.max(t, c + p / 2), n = Math.min(n, f - v / 2), a = Math.max(a, f + v / 2);
  }
  me.forEach(e.nodes(), function(d) {
    l(e.node(d));
  }), me.forEach(e.edges(), function(d) {
    var c = e.edge(d);
    me.has(c, "x") && l(c);
  }), r -= i, n -= o, me.forEach(e.nodes(), function(d) {
    var c = e.node(d);
    c.x -= r, c.y -= n;
  }), me.forEach(e.edges(), function(d) {
    var c = e.edge(d);
    me.forEach(c.points, function(f) {
      f.x -= r, f.y -= n;
    }), me.has(c, "x") && (c.x -= r), me.has(c, "y") && (c.y -= n);
  }), s.width = t - r + i, s.height = a - n + o;
}
function fI(e) {
  me.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), s, i;
    t.points ? (s = t.points[0], i = t.points[t.points.length - 1]) : (t.points = [], s = a, i = n), t.points.unshift($r.intersectRect(n, s)), t.points.push($r.intersectRect(a, i));
  });
}
function hI(e) {
  me.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (me.has(t, "x"))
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
function pI(e) {
  me.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function gI(e) {
  me.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), s = e.node(me.last(t.borderLeft)), i = e.node(me.last(t.borderRight));
      t.width = Math.abs(i.x - s.x), t.height = Math.abs(a.y - n.y), t.x = s.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), me.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function vI(e) {
  me.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function yI(e) {
  var r = $r.buildLayerMatrix(e);
  me.forEach(r, function(t) {
    var n = 0;
    me.forEach(t, function(a, s) {
      var i = e.node(a);
      i.order = s + n, me.forEach(i.selfEdges, function(o) {
        $r.addDummyNode(e, "selfedge", {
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
function mI(e) {
  me.forEach(e.nodes(), function(r) {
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
function ul(e, r) {
  return me.mapValues(me.pick(e, r), Number);
}
function cl(e) {
  var r = {};
  return me.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var Pt = Me, bI = nr, wI = yr.Graph, _I = {
  debugOrdering: II
};
function II(e) {
  var r = bI.buildLayerMatrix(e), t = new wI({ compound: !0, multigraph: !0 }).setGraph({});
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
var CI = "0.8.5", SI = {
  graphlib: yr,
  layout: W1,
  debug: _I,
  util: {
    time: nr.time,
    notime: nr.notime
  },
  version: CI
};
const Pp = /* @__PURE__ */ Ey(SI), gt = 148, vt = 46, Vl = 80, Hl = 44;
function qI(e) {
  if (e.nodes.length === 0) return e;
  const r = new Pp.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: gt, height: vt });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  Pp.layout(r);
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
const vv = (e, r) => Math.abs(e.x - r.x) < gt + Vl && Math.abs(e.y - r.y) < vt + Hl;
function Ap(e) {
  const r = [], t = e.nodes.map((a) => {
    let s = Number.isFinite(a.x) ? a.x : 0, i = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((l) => vv({ x: s, y: i }, l)) && o++ < 200; )
      s += gt + Vl, s > 2400 && (s = 80, i += vt + Hl);
    return r.push({ x: s, y: i }), { ...a, x: s, y: i };
  });
  if (t.every((a, s) => a.x === e.nodes[s].x && a.y === e.nodes[s].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function dl(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((s) => vv(n, s)) && a++ < 200; )
    n = { x: n.x + gt + Vl, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + vt + Hl });
  return n;
}
const { Header: kI, Content: TI } = zv;
function EI({ ctx: e }) {
  var St, nt;
  const [r, t] = Bv.useMessage(), [n, a] = C([]), [s, i] = C([]), [o, l] = C([]), [d, c] = C([]), [f, p] = C(""), [v, y] = C(!1), [g, m] = C(1), [P, T] = C(!0), [F, z] = C([]), [I, b] = C(() => $t()), [q, O] = C([]), J = q[0] ?? null, [H, j] = C(null), [se, ve] = C([]), [te, N] = C(!1), [Z, he] = C(!0), [ye, D] = C(!1), [x, k] = C(!1), [Y, qe] = C(0), oe = Be([]), Ge = Be([]), _e = Be(null), Fe = Be([]), Xe = Be(null), [Pe, ar] = C(null), [L, ee] = C({}), [ae, Ie] = C(!1), [V, ke] = C(!1), ne = Be(1), Ze = Be(e);
  Ze.current = e;
  const er = Be(I.trigger);
  Ne(() => {
    er.current = I.trigger;
  }, [I.trigger]), Ne(() => {
    let w = !0;
    const E = Ze.current.hubQuery;
    return Promise.allSettled([
      E("industrial/nodes"),
      E("industrial/workflows"),
      E("industrial/resources")
    ]).then(async ([W, ie, de]) => {
      var be;
      if (!w) return;
      const fe = [];
      if (W.status === "fulfilled" ? a(Yp(W.value)) : fe.push(`节点描述: ${String(W.reason)}`), ie.status === "fulfilled") {
        const Se = Xp(ie.value);
        i(Se);
        const le = new URLSearchParams(window.location.search).get("workflowId"), Te = le && Se.some((Ve) => Ve.workflowId === le) ? le : (be = Se[0]) == null ? void 0 : be.workflowId;
        Te && ir(Te);
      } else fe.push(`工作流: ${String(ie.reason)}`);
      if (de.status === "fulfilled") {
        const Se = ql(de.value);
        c(Se);
        const le = Se.map((Te) => Te.id);
        l(le), p((Te) => Te || le[0] || "");
      } else fe.push(`资源: ${String(de.reason)}`);
      z(fe);
      try {
        const Se = await Ze.current.hubQuery("industrial/file-samples");
        w && ee((Se == null ? void 0 : Se.data) ?? Se ?? {});
      } catch {
      }
    }).finally(() => {
      w && T(!1);
    }), () => {
      w = !1;
    };
  }, []);
  const Ae = Ar(
    () => new Map(n.map((w) => [w.nodeTypeId, w])),
    [n]
  ), He = I.nodes.find((w) => w.id === J) ?? null, pe = B((w) => {
    const E = w.filter(Boolean);
    O(E), j(null), E.length && D(!0);
  }, []), $e = B(async (w, E, W) => {
    N(!0);
    try {
      return await tr().api.hubCommand(w, E), r.success(W), !0;
    } catch (ie) {
      return r.error(`${w} failed: ${ie instanceof Error ? ie.message : String(ie)}`), !1;
    } finally {
      N(!1);
    }
  }, [r]), ir = B(async (w) => {
    try {
      const E = await e.hubQuery("industrial/workflow-definitions"), ie = (Ue(E) ?? []).find((Se) => {
        const le = Se;
        return String((le == null ? void 0 : le.workflowId) ?? "") === w;
      }), de = ie === void 0 ? { ...$t(w), name: w } : qu(ie), fe = Ap(de);
      b(fe), oe.current = [], Ge.current = [], qe((Se) => Se + 1), m(Number(fe.layout.lookbackDays ?? 1) || 1);
      const be = de.nodes.map((Se) => /^n(\d+)$/.exec(Se.id)).filter(Boolean).reduce((Se, le) => Math.max(Se, Number(le[1])), 0);
      ne.current = be + 1, O([]), j(null), ar(null), D(!1), ve([]), k(!1);
    } catch (E) {
      r.error(`加载工作流失败: ${E instanceof Error ? E.message : String(E)}`);
    }
  }, [e, r]);
  Ne(() => {
    I.workflowId && ve(Iu(I, Ae, new Set(d.map((w) => w.id))));
  }, [Ae, I, d]);
  const hr = B(async () => {
    try {
      const w = Iy(await e.hubQuery("industrial/execution"));
      if (w === null) return;
      ar(w);
    } catch {
    }
  }, [e]), pr = B(async () => {
    var W;
    const w = new Set(I.resourceReferences ?? []);
    for (const ie of I.nodes)
      for (const de of ["resourceId", "targetResourceId"]) {
        const fe = (W = ie.config) == null ? void 0 : W[de];
        typeof fe == "string" && fe.trim() && w.add(fe.trim());
      }
    const E = {
      ...I,
      trigger: er.current,
      resourceReferences: [...w],
      layout: { ...I.layout, lookbackDays: g }
    };
    await $e("industrial/save-workflow", E, "已保存") && (b(E), k(!1));
  }, [$e, I, g]), Mr = B(async () => {
    if (x) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await $e("industrial/publish-workflow", { workflowId: I.workflowId }, "已发布") && await hr();
  }, [$e, I.workflowId, x, r, hr]), or = B(async () => {
    if (x) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await $e(
      "industrial/run-workflow",
      { workflowId: I.workflowId, resourceId: f },
      "采集已启动"
    ) && await hr();
  }, [$e, I.workflowId, x, r, hr, f]), Ce = B((w) => {
    w !== I && (oe.current.length >= 50 && oe.current.shift(), oe.current.push(I), Ge.current = [], qe((E) => E + 1), b(w), k(!0));
  }, [I]), Ke = B(() => {
    const w = oe.current.pop();
    w && (Ge.current.push(I), b(w), k(!0), qe((E) => E + 1));
  }, [I]), lr = B(() => {
    const w = Ge.current.pop();
    w && (oe.current.push(I), b(w), k(!0), qe((E) => E + 1));
  }, [I]), ur = B(() => {
    if (H) {
      const w = I.edges.findIndex((E) => Kp(E) === H);
      w >= 0 && Ce(gn(I, w)), j(null);
      return;
    }
    q.length && (Ce(q.reduce((w, E) => pn(w, E), I)), pe([]));
  }, [Ce, I, pe, H, q]), rr = B((w) => {
    const E = w === "duplicate" ? I.nodes.filter((de) => q.includes(de.id)) : Fe.current;
    if (!E.length) return;
    let W = I;
    const ie = [];
    for (const de of E) {
      const fe = gr(Ae, de.type);
      if (!fe) continue;
      const be = `n${ne.current++}`, Se = dl(W, de.x + 40, de.y + 40);
      W = { ...W, nodes: [
        ...W.nodes,
        { ...hn(fe, be, Se.x, Se.y), config: { ...de.config } }
      ] }, ie.push(be);
    }
    ie.length && (Ce(W), pe(ie));
  }, [Ae, Ce, I, pe, q]);
  Ne(() => {
    const w = (E) => {
      const W = E.target;
      if (W && /INPUT|TEXTAREA|SELECT/.test(W.tagName)) return;
      const ie = E.key.toLowerCase(), de = E.ctrlKey || E.metaKey;
      if (de && ie === "z") {
        E.preventDefault(), E.shiftKey ? lr() : Ke();
        return;
      }
      if (de && ie === "y") {
        E.preventDefault(), lr();
        return;
      }
      if (E.key === "Escape") {
        pe([]), j(null);
        return;
      }
      if (E.key === "Delete" || E.key === "Backspace") {
        E.preventDefault(), ur();
        return;
      }
      if (de && ie === "a") {
        E.preventDefault(), pe(I.nodes.map((fe) => fe.id));
        return;
      }
      if (de && ie === "c") {
        Fe.current = I.nodes.filter((fe) => q.includes(fe.id));
        return;
      }
      if (de && ie === "d") {
        E.preventDefault(), rr("duplicate");
        return;
      }
      if (de && ie === "v") {
        E.preventDefault(), rr("paste");
        return;
      }
      if (q.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(E.key)) {
        E.preventDefault();
        const fe = de ? 10 : 1, be = E.key === "ArrowLeft" ? -fe : E.key === "ArrowRight" ? fe : 0, Se = E.key === "ArrowUp" ? -fe : E.key === "ArrowDown" ? fe : 0, le = Object.fromEntries(I.nodes.filter((Te) => q.includes(Te.id)).map((Te) => [Te.id, { x: Te.x + be, y: Te.y + Se }]));
        Ce(vn(I, le));
      }
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [rr, Ce, I, ur, lr, pe, q, Ke]);
  const re = B(() => {
    var E, W;
    const w = Pe == null ? void 0 : Pe.nodes.find((ie) => !!ie.error || /fail|error|interrupted/i.test(ie.status ?? ""));
    if (!w) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!I.nodes.some((ie) => ie.id === w.nodeId)) {
      r.warning(`失败节点 ${w.nodeId} 不在当前工作流中`);
      return;
    }
    (W = (E = _e.current) == null ? void 0 : E.focusElement) == null || W.call(E, w.nodeId), pe([w.nodeId]), r.warning(w.error || `节点 ${w.nodeId} 运行失败`);
  }, [I.nodes, Pe, r, pe]), We = B(() => {
    Ce(qI(I)), requestAnimationFrame(() => {
      var w, E;
      return (E = (w = _e.current) == null ? void 0 : w.fitView) == null ? void 0 : E.call(w, { when: "always" });
    });
  }, [Ce, I]), Qe = B((w, E, W) => {
    const ie = gr(Ae, w);
    if (!ie) return;
    const de = `n${ne.current++}`, fe = dl(I, E, W);
    Ce({ ...I, nodes: [...I.nodes, hn(ie, de, fe.x, fe.y)] }), pe([de]), ve([]);
  }, [Ae, Ce, I, pe]), rt = B((w) => {
    const E = ne.current - 1;
    Qe(w, 80 + E % 3 * 190, 80 + Math.floor(E / 3) * 130);
  }, [Qe]), Vr = B((w, E) => {
    const W = I.nodes.find((Ve) => Ve.id === w), ie = I.nodes.find((Ve) => Ve.id === E);
    if (!W || !ie)
      return r.warning("连线失败：端点不在画布上"), null;
    const de = gr(Ae, W.type), fe = gr(Ae, ie.type);
    if (!de || !fe) return null;
    let be = W, Se = ie, le = Tt(de, fe);
    if (!le) {
      const Ve = Tt(fe, de);
      if (!Ve)
        return r.warning(`端口类型不兼容：${de.name} → ${fe.name}`), null;
      be = ie, Se = W, le = Ve;
    }
    const Te = Jv(I, {
      source: be.id,
      sourcePort: le.sourcePort,
      target: Se.id,
      targetPort: le.targetPort
    }, Ae);
    return Te.issue ? (r.warning(`${Te.issue.code}: ${Te.issue.message}`), ve((Ve) => [...Ve, Te.issue]), null) : Te.definition === I ? (r.info("这条连线已经存在"), null) : (Ce(Te.definition), le);
  }, [Ae, Ce, I, r]), It = B(() => {
    const w = Iu(I, Ae, new Set(o));
    ve(w), w.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${w.length} 个问题，见属性抽屉定位列表`), D(!0));
  }, [I, Ae, o, r]), Fr = B((w) => {
    Ce(pn(I, w)), q.includes(w) && pe(q.filter((E) => E !== w));
  }, [Ce, I, pe, q]), Ct = B((w) => {
    const E = I.nodes.find((fe) => fe.id === w);
    if (!E) return;
    const W = gr(Ae, E.type);
    if (!W) return;
    const ie = `n${ne.current++}`, de = dl(I, E.x + 40, E.y + 40);
    Ce({ ...I, nodes: [
      ...I.nodes,
      { ...hn(W, ie, de.x, de.y), config: { ...E.config } }
    ] }), pe([ie]);
  }, [Ae, Ce, I, pe]), Hr = B((w) => {
    const E = I.edges.findIndex((W) => `e:${W.source}:${W.sourcePort}>${W.target}:${W.targetPort}` === w);
    E >= 0 && Ce(gn(I, E));
  }, [Ce, I]), ln = B((w, E) => {
    const W = I.nodes.find((le) => le.id === E.source), ie = I.nodes.find((le) => le.id === E.target), de = W && gr(Ae, W.type), fe = ie && gr(Ae, ie.type);
    if (!de || !fe) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let be = E;
    const Se = Tt(de, fe);
    if (Se)
      be = { ...E, sourcePort: Se.sourcePort, targetPort: Se.targetPort };
    else {
      const le = Tt(fe, de);
      if (!le) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      be = {
        source: E.target,
        sourcePort: le.sourcePort,
        target: E.source,
        targetPort: le.targetPort
      };
    }
    if (I.edges.some((le, Te) => Te !== w && Wp(le, be))) {
      r.info("这条连线已经存在");
      return;
    }
    Ce({
      ...I,
      edges: I.edges.map((le, Te) => Te === w ? be : le)
    });
  }, [Ae, Ce, I, r]), Wr = B(() => {
    if (q.length < 2) return;
    const w = I.nodes.find((E) => E.id === J);
    w && Ce(vn(
      I,
      Object.fromEntries(q.map((E) => [E, { x: w.x, y: w.y }]))
    ));
  }, [Ce, I, J, q]), un = B(() => {
    const w = {
      ...I,
      trigger: er.current,
      resourceReferences: I.resourceReferences ?? [],
      layout: { ...I.layout, lookbackDays: g }
    }, E = URL.createObjectURL(new Blob(
      [JSON.stringify(w, null, 2)],
      { type: "application/json" }
    )), W = document.createElement("a");
    W.href = E, W.download = `${I.workflowId || "workflow"}.json`, W.click(), URL.revokeObjectURL(E), r.success("设计图 JSON 已导出");
  }, [g, I, r]), tt = B(async (w) => {
    if (w)
      try {
        const E = Ap(qu(JSON.parse(await w.text())));
        er.current = E.trigger, b(E), oe.current = [], Ge.current = [], qe((W) => W + 1), m(Number(E.layout.lookbackDays ?? 1) || 1), pe([]), j(null), ve([]), k(!0), r.success("设计图已导入，请检查后保存");
      } catch (E) {
        r.error(`图导入失败: ${E instanceof Error ? E.message : String(E)}`);
      }
  }, [r, pe]);
  return P ? /* @__PURE__ */ u(Bp, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ S("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ S(kI, { className: "industrial-header", children: [
      /* @__PURE__ */ S("div", { className: "industrial-title", children: [
        /* @__PURE__ */ u(
          R,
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
        x && /* @__PURE__ */ u(Je, { color: "orange", children: "未保存" }),
        Pe && /* @__PURE__ */ u(Je, { color: Pe.error ? "error" : "success", children: Pe.status })
      ] }),
      /* @__PURE__ */ S("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ u(
          R,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": Z,
            onClick: () => he((w) => !w),
            children: Z ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ u(
          R,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => D((w) => !w),
            children: "属性"
          }
        ),
        /* @__PURE__ */ u(R, { size: "small", "data-testid": "open-trigger", onClick: () => Ie(!0), children: "触发器" }),
        /* @__PURE__ */ u(
          R,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => ke(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ u(
          R,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: oe.current.length === 0,
            onClick: Ke,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ u(
          R,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: Ge.current.length === 0,
            onClick: lr,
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
            onClick: Wr,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ u(
          R,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(Pe != null && Pe.nodes.some((w) => !!w.error || /fail|error|interrupted/i.test(w.status ?? ""))),
            onClick: re,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ u(R, { size: "small", "data-testid": "designer-auto-layout", onClick: We, children: "自动布局" }),
        /* @__PURE__ */ u(R, { size: "small", "data-testid": "designer-export", onClick: un, children: "导出图" }),
        /* @__PURE__ */ u(R, { size: "small", "data-testid": "designer-import", onClick: () => {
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
              var E;
              tt((E = w.target.files) == null ? void 0 : E[0]), w.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ u(
          jv,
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
                        var w, E;
                        (E = (w = _e.current) == null ? void 0 : w.fitView) == null || E.call(w, { when: "always" }), y(!1);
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
                        var w, E;
                        (E = (w = _e.current) == null ? void 0 : w.fitCenter) == null || E.call(w), y(!1);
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
        /* @__PURE__ */ S(U, { size: 4, children: [
          /* @__PURE__ */ u(R, { size: "small", loading: te, onClick: () => void pr(), children: "保存" }),
          /* @__PURE__ */ u(R, { size: "small", onClick: It, children: "校验" }),
          /* @__PURE__ */ u(R, { size: "small", loading: te, onClick: () => void Mr(), children: "发布" }),
          /* @__PURE__ */ u(R, { size: "small", type: "primary", loading: te, onClick: () => void or(), children: "运行" })
        ] }),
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
          Lr,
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
    /* @__PURE__ */ S(TI, { className: `industrial-body${Z ? "" : " industrial-body--collapsed"}`, children: [
      Z ? /* @__PURE__ */ S("aside", { className: "industrial-palette", children: [
        s.length > 0 && /* @__PURE__ */ u(
          ge,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: I.workflowId,
            placeholder: "选择工作流",
            onChange: (w) => void ir(w),
            options: s.map((w) => ({ value: w.workflowId, label: w.name }))
          }
        ),
        /* @__PURE__ */ u(Qv, { descriptors: n, loading: !1, onAdd: rt })
      ] }) : /* @__PURE__ */ u("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ u(R, { type: "text", size: "small", onClick: () => he(!0), children: "节点库" }) }),
      /* @__PURE__ */ S("section", { className: "industrial-center", children: [
        F.length > 0 && /* @__PURE__ */ u(
          De,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: F.join("；")
          }
        ),
        /* @__PURE__ */ u(
          Wv,
          {
            definition: I,
            catalog: Ae,
            selectedId: J,
            selectedIds: q,
            execution: Pe,
            onSelect: (w) => pe(w ? [w] : []),
            onDropNode: Qe,
            onCreateEdge: Vr,
            onPositions: (w) => Ce(vn(I, w)),
            onSelectIds: (w) => pe(w),
            onGraphReady: (w) => {
              _e.current = w;
            },
            onSelectEdge: (w) => j(w),
            onDeleteNodeById: Fr,
            onDuplicateNode: Ct,
            onDeleteEdgeById: Hr
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ S(
      Lv,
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
          Pe && /* @__PURE__ */ u(
            De,
            {
              style: { marginBottom: 12 },
              type: Pe.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${Pe.status}`,
              description: /* @__PURE__ */ S(U, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                Pe.error && /* @__PURE__ */ u("span", { children: Pe.error }),
                Pe.executed.length > 0 && /* @__PURE__ */ S("span", { children: [
                  "已执行节点: ",
                  Pe.executed.join(", ")
                ] }),
                Pe.nodes.length > 0 && /* @__PURE__ */ u(
                  je,
                  {
                    size: "small",
                    pagination: !1,
                    rowKey: "nodeId",
                    dataSource: Pe.nodes,
                    columns: [
                      { title: "节点", dataIndex: "nodeId", key: "nodeId" },
                      { title: "状态", dataIndex: "status", key: "status" },
                      { title: "记录", dataIndex: "records", key: "records" },
                      { title: "文件", dataIndex: "files", key: "files" },
                      {
                        title: "错误 / 样本",
                        key: "detail",
                        render: (w, E) => E.error ?? (E.samples.length > 0 ? E.samples.join(", ") : "—")
                      }
                    ]
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ u(
            oy,
            {
              node: He,
              descriptor: He ? gr(Ae, He.type) ?? null : null,
              nodes: I.nodes,
              edges: I.edges,
              catalog: Ae,
              resources: d,
              issues: se,
              onApplyConfig: (w) => {
                J && Ce(Zv(I, J, w));
              },
              onDeleteNode: () => {
                J && Ce(pn(I, J)), pe([]);
              },
              onDeleteEdge: (w) => Ce(gn(I, w)),
              onCreateEdge: (w, E) => void Vr(w, E),
              onUpdateEdge: ln,
              onCreateResource: () => {
                var w;
                return (w = e.navigate) == null ? void 0 : w.call(e, "/industrial/resources");
              },
              selectedEdgeId: H,
              sampleLines: He ? L[String(((St = He.config) == null ? void 0 : St.resourceId) ?? ((nt = He.config) == null ? void 0 : nt.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (w) => pe([w])
            }
          )
        ]
      }
    ),
    ae && /* @__PURE__ */ u(
      qy,
      {
        open: ae,
        onClose: () => Ie(!1),
        trigger: I.trigger,
        resourceIds: o,
        workflowId: I.workflowId,
        ctx: e,
        onSave: (w) => {
          er.current = w, Ce({ ...I, trigger: w });
        }
      }
    ),
    V && /* @__PURE__ */ u(
      Ty,
      {
        open: V,
        onClose: () => ke(!1),
        ctx: e,
        workflowId: I.workflowId,
        resourceId: f,
        lookbackDays: g
      }
    )
  ] });
}
function RI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(!1), [i, o] = C(""), [l, d] = C(null), [c, f] = C(!1), p = B(async () => {
    try {
      n(Xp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (g) {
      d(g instanceof Error ? g.message : String(g));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ne(() => {
    p();
  }, [p]);
  const v = B(async () => {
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
  }, [r, p, i]), y = B((g) => {
    var m;
    (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(g)}`);
  }, [r]);
  return /* @__PURE__ */ S(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(U, { style: { width: "100%", justifyContent: "flex-end" }, children: /* @__PURE__ */ u(R, { type: "primary", onClick: () => s(!0), children: "新建工作流" }) }),
    l && /* @__PURE__ */ u($.Text, { type: "danger", children: l }),
    /* @__PURE__ */ u(
      je,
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
      qr,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: c,
        onCancel: () => s(!1),
        onOk: () => void v(),
        children: /* @__PURE__ */ S(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u($.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ u(
            G,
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
function X({ label: e, hint: r, required: t, full: n, children: a }) {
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
}, xI = [
  { value: "filesystem.local", label: "本地目录" },
  { value: "filesystem.unc", label: "Windows UNC 共享" },
  { value: "ftp", label: "FTP 服务器" },
  { value: "sqlserver", label: "SQL Server" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "mysql", label: "MySQL" },
  { value: "sqlite", label: "SQLite" }
], At = {
  "filesystem.local": "local",
  "filesystem.unc": "local",
  ftp: "local",
  sqlserver: "sqlserver",
  postgresql: "postgresql",
  mysql: "mysql",
  sqlite: "sqlite"
}, Op = {
  sqlserver: { table: "records" },
  ftp: { port: "21", root: "/" },
  postgresql: { port: "5432" },
  mysql: { port: "3306" }
};
function PI(e) {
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
function AI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [l, d] = C(at), [c, f] = C(!1), [p, v] = C(null), [y, g] = C(!1), m = B(async () => {
    try {
      const [b, q, O] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(vy(b)), s(Zp(q)), o(yy(O));
    } catch (b) {
      v(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ne(() => {
    m();
  }, [m]);
  const P = B((b) => {
    const q = (...O) => {
      for (const J of O) {
        const H = b.config[J];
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
  }, []), T = B(async () => {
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
        config: PI(l),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: l.credentialId || null,
        enabled: l.enabled
      }), o((q) => q.filter((O) => O.resourceId !== b)), f(!1), d(at), await m();
    } catch (q) {
      v(q instanceof Error ? q.message : String(q));
    } finally {
      g(!1);
    }
  }, [r, l, m]), F = B(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/test-resource", { id: b });
    } catch (q) {
      v(q instanceof Error ? q.message : String(q));
    }
    await m();
  }, [r, m]), z = B(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/delete-resource", { id: b }), await m();
    } catch (q) {
      v(q instanceof Error ? q.message : String(q));
    }
  }, [r, m]), I = new Map(i.map((b) => [b.resourceId, b]));
  return /* @__PURE__ */ S(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(U, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u($.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ S(U, { children: [
        /* @__PURE__ */ u(R, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ u(R, { type: "primary", onClick: () => {
          const b = Op[at.type] ?? {};
          d({ ...at, ...b, provider: At[at.type] ?? "manual" }), f(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    p && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: p }),
    /* @__PURE__ */ u(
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
            render: (b, q) => {
              const O = I.get(q.id);
              return O ? /* @__PURE__ */ u($.Text, { type: O.ok ? "success" : "danger", children: O.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (b, q) => /* @__PURE__ */ S(U, { size: 4, children: [
              /* @__PURE__ */ u(R, { size: "small", onClick: () => void F(q.id), children: "测试连接" }),
              /* @__PURE__ */ u(R, { size: "small", onClick: () => P(q), children: "编辑" }),
              /* @__PURE__ */ u(R, { size: "small", danger: !0, onClick: () => void z(q.id), children: "删除" })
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
        onOk: () => void T(),
        children: /* @__PURE__ */ S(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(X, { label: "资源 ID", required: !0, hint: "保存后作为工作流和绑定的引用键", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "资源 ID",
              placeholder: "例如：laser-source",
              value: l.id,
              onChange: (b) => d({ ...l, id: b.target.value })
            }
          ) }),
          /* @__PURE__ */ u(X, { label: "资源名称", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "资源名称",
              placeholder: "例如：一号机台日志目录",
              value: l.name,
              onChange: (b) => d({ ...l, name: b.target.value })
            }
          ) }),
          /* @__PURE__ */ u($.Text, { strong: !0, children: "资源类型" }),
          /* @__PURE__ */ u(U, { wrap: !0, children: xI.map((b) => /* @__PURE__ */ u(
            R,
            {
              size: "small",
              type: l.type === b.value ? "primary" : "default",
              onClick: () => {
                const q = Op[b.value] ?? {};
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
          (l.type === "filesystem.local" || l.type === "filesystem.unc") && /* @__PURE__ */ u(X, { label: "目录路径", hint: l.type === "filesystem.unc" ? "填共享根目录，例如 \\\\192.168.2.1\\logs" : "填来源根目录，例如 /data/csv", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "目录路径",
              placeholder: l.type === "filesystem.unc" ? "\\\\server\\share" : "/data/csv",
              value: l.root,
              onChange: (b) => d({ ...l, root: b.target.value })
            }
          ) }),
          l.type === "ftp" && /* @__PURE__ */ S(U, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(X, { label: "FTP 主机", children: /* @__PURE__ */ u(
              G,
              {
                "aria-label": "FTP 主机",
                placeholder: "FTP 服务器地址",
                value: l.host,
                onChange: (b) => d({ ...l, host: b.target.value })
              }
            ) }),
            /* @__PURE__ */ S(U, { children: [
              /* @__PURE__ */ u(X, { label: "端口", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "FTP 端口",
                  placeholder: "默认 21（隐式 FTPS 默认 990）",
                  value: l.port,
                  onChange: (b) => d({ ...l, port: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "远端目录", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "FTP 目录",
                  placeholder: "例如 /incoming",
                  value: l.root,
                  onChange: (b) => d({ ...l, root: b.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ u(X, { label: "加密方式", children: /* @__PURE__ */ u(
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
            /* @__PURE__ */ S(U, { children: [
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
          (l.type === "sqlserver" || l.type === "postgresql" || l.type === "mysql") && /* @__PURE__ */ S(U, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(X, { label: "主机 / 服务器", children: /* @__PURE__ */ u(
              G,
              {
                "aria-label": "主机或服务器",
                placeholder: "主机 / 服务器",
                value: l.host,
                onChange: (b) => d({ ...l, host: b.target.value })
              }
            ) }),
            /* @__PURE__ */ S(U, { children: [
              /* @__PURE__ */ u(X, { label: "数据库", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "数据库",
                  placeholder: "数据库",
                  value: l.database,
                  onChange: (b) => d({ ...l, database: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "端口", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "端口",
                  placeholder: l.type === "mysql" ? "默认 3306" : "默认 5432",
                  value: l.port,
                  onChange: (b) => d({ ...l, port: b.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ S(U, { children: [
              /* @__PURE__ */ u(X, { label: "数据表", hint: "文件配置里的目标表名会覆盖", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "数据表",
                  placeholder: "records",
                  value: l.table,
                  onChange: (b) => d({ ...l, table: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "文件登记表", hint: "配置后启用 file_key 关联", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files（可选）",
                  value: l.fileTable,
                  onChange: (b) => d({ ...l, fileTable: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "file_key 节点号", hint: "0–65535，多进程部署时唯一；留空随机", children: /* @__PURE__ */ u(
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
          l.type === "sqlite" && /* @__PURE__ */ S(U, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(X, { label: "数据库文件", children: /* @__PURE__ */ u(
              G,
              {
                "aria-label": "数据库文件",
                placeholder: "数据库文件路径",
                value: l.database,
                onChange: (b) => d({ ...l, database: b.target.value })
              }
            ) }),
            /* @__PURE__ */ S(U, { children: [
              /* @__PURE__ */ u(X, { label: "数据表", hint: "文件配置里的目标表名会覆盖", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "数据表",
                  placeholder: "records",
                  value: l.table,
                  onChange: (b) => d({ ...l, table: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "文件登记表", hint: "配置后启用 file_key 关联", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files（可选）",
                  value: l.fileTable,
                  onChange: (b) => d({ ...l, fileTable: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "file_key 节点号", hint: "0–65535，多进程部署时唯一；留空随机", children: /* @__PURE__ */ u(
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
          /* @__PURE__ */ u(X, { label: "凭证", hint: "可选；数据库账号和密码保存在凭证库", children: /* @__PURE__ */ u(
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
          /* @__PURE__ */ S(U, { children: [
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
const OI = {
  "username-password": "用户名密码",
  "api-token": "API 令牌",
  "domain-account": "域账号"
}, Cl = (e) => OI[e] ?? e, fl = ["username-password", "domain-account", "api-token"];
function NI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(fl), [i, o] = C(!1), [l, d] = C(""), [c, f] = C(""), [p, v] = C(fl[0]), [y, g] = C(""), [m, P] = C(""), [T, F] = C(""), [z, I] = C(""), [b, q] = C(""), [O, J] = C(!1), [H, j] = C(null), [se, ve] = C(!1), te = B(async () => {
    try {
      n(Zp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const k = await r.hubQuery("industrial/credential-types"), Y = Array.isArray(k) ? k : Array.isArray(k == null ? void 0 : k.data) ? k.data : [];
      Y.length && s(Y.map((qe) => qe.kind));
    } catch (k) {
      j(k instanceof Error ? k.message : String(k));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ne(() => {
    te();
  }, [te]);
  const N = B(() => {
    d(""), f(""), v(fl[0]), g(""), P(""), F(""), I(""), q(""), J(!1), j(null);
  }, []), Z = B(() => {
    N(), o(!0);
  }, [N]), he = B((k) => {
    N(), d(k.id), f(k.name), a.includes(k.kind) && v(k.kind), J(!0), o(!0);
  }, [a, N]), ye = B(() => b.trim() ? b.trim() : p === "api-token" ? z.trim() ? JSON.stringify({ token: z.trim() }) : null : !y.trim() || !m.trim() ? null : JSON.stringify(p === "domain-account" ? { username: y.trim(), password: m.trim(), domain: T.trim() } : { username: y.trim(), password: m.trim() }), [T, p, m, b, z, y]), D = B(async () => {
    if (!l.trim()) {
      j("请输入凭证 ID");
      return;
    }
    const k = ye();
    if (!k) {
      j("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    ve(!0), j(null);
    try {
      O ? await r.hubCommand("industrial/rotate-credential", { id: l, secret: k }) : await r.hubCommand("industrial/save-credential", { id: l, name: c || l, kind: p, secret: k }), o(!1), await te();
    } catch (Y) {
      j(Y instanceof Error ? Y.message : String(Y));
    } finally {
      ve(!1);
    }
  }, [ye, r, l, p, te, c, O, b]), x = B(async (k) => {
    j(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: k.id }), await te();
    } catch (Y) {
      j(Y instanceof Error ? Y.message : String(Y));
    }
  }, [r, te]);
  return /* @__PURE__ */ S(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(U, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u($.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ u(R, { type: "primary", onClick: Z, children: "新建凭证" })
    ] }),
    H && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: H }),
    /* @__PURE__ */ u(
      je,
      {
        rowKey: "id",
        dataSource: t,
        pagination: !1,
        columns: [
          { title: "ID", dataIndex: "id" },
          { title: "名称", dataIndex: "name" },
          { title: "类型", dataIndex: "kind", render: (k) => Cl(k) },
          { title: "版本", dataIndex: "version" },
          {
            title: "操作",
            key: "actions",
            render: (k, Y) => /* @__PURE__ */ S(U, { children: [
              /* @__PURE__ */ u(R, { size: "small", onClick: () => he(Y), children: "轮换" }),
              /* @__PURE__ */ u(R, { size: "small", danger: !0, onClick: () => void x(Y), children: "删除" })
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
        confirmLoading: se,
        onCancel: () => o(!1),
        onOk: () => void D(),
        children: /* @__PURE__ */ S(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(X, { label: "凭证 ID", required: !0, hint: "保存后作为资源引用的键", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "凭证 ID",
              placeholder: "例如：laser-share",
              value: l,
              disabled: O,
              onChange: (k) => d(k.target.value)
            }
          ) }),
          !O && /* @__PURE__ */ u(X, { label: "凭证名称", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "凭证名称",
              placeholder: "显示名称",
              value: c,
              onChange: (k) => f(k.target.value)
            }
          ) }),
          /* @__PURE__ */ u(X, { label: "凭证类型", children: /* @__PURE__ */ u(
            ge,
            {
              "aria-label": "凭证类型",
              style: { width: "100%" },
              value: p,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: (k) => v(k),
              options: a.map((k) => ({ value: k, label: Cl(k) }))
            }
          ) }),
          p === "api-token" ? /* @__PURE__ */ u(X, { label: "令牌", children: /* @__PURE__ */ u(
            G.Password,
            {
              "aria-label": "令牌",
              placeholder: "令牌",
              value: z,
              onChange: (k) => I(k.target.value)
            }
          ) }) : /* @__PURE__ */ S(Ir, { children: [
            /* @__PURE__ */ u(X, { label: "用户名", children: /* @__PURE__ */ u(
              G,
              {
                "aria-label": "用户名",
                placeholder: "用户名",
                value: y,
                onChange: (k) => g(k.target.value)
              }
            ) }),
            /* @__PURE__ */ u(X, { label: "密码", children: /* @__PURE__ */ u(
              G.Password,
              {
                "aria-label": "密码",
                placeholder: "密码",
                value: m,
                onChange: (k) => P(k.target.value)
              }
            ) }),
            p === "domain-account" && /* @__PURE__ */ u(X, { label: "域", children: /* @__PURE__ */ u(
              G,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: T,
                onChange: (k) => F(k.target.value)
              }
            ) })
          ] }),
          /* @__PURE__ */ u(X, { label: "凭证内容", hint: "高级：直接提供凭证内容，优先于上面的字段", children: /* @__PURE__ */ u(
            G.Password,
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
const $I = 20;
function yv({ page: e, hasNext: r, onPage: t }) {
  return /* @__PURE__ */ S(U, { size: 8, children: [
    /* @__PURE__ */ u(R, { size: "small", disabled: e === 0, onClick: () => t(e - 1), children: "上一页" }),
    /* @__PURE__ */ S($.Text, { type: "secondary", children: [
      "第 ",
      e + 1,
      " 页"
    ] }),
    /* @__PURE__ */ u(
      R,
      {
        size: "small",
        disabled: !r || e >= $I,
        onClick: () => t(e + 1),
        children: "下一页"
      }
    )
  ] });
}
const mv = (e, r) => `${e}/page/${r}`, Np = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function DI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [l, d] = C(0), [c, f] = C(null), [p, v] = C(null), [y, g] = C(!1), m = B(async () => {
    try {
      const T = mv((e == null ? void 0 : e.query) ?? "industrial/execution-center", l), F = _y(await r.hubQuery(T));
      n(F.runs), s(F.deliveries);
    } catch (T) {
      f(T instanceof Error ? T.message : String(T));
    }
  }, [e == null ? void 0 : e.query, r, l]);
  Ne(() => {
    m();
  }, [m]);
  const P = B(async (T) => {
    g(!0), f(null), v(null);
    try {
      await r.hubCommand("industrial/retry-failed", {
        deliveryId: T.id,
        targetId: T.targetId
      }), v(`已提交目标 ${T.targetId} 的重试`), await m();
    } catch (F) {
      f(F instanceof Error ? F.message : String(F));
    } finally {
      g(!1);
    }
  }, [r, m]);
  return /* @__PURE__ */ S(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u($.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    /* @__PURE__ */ u(
      yv,
      {
        page: l,
        hasNext: t.length > 0 || a.length > 0,
        onPage: d
      }
    ),
    c && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: c }),
    p && /* @__PURE__ */ u(De, { type: "success", showIcon: !0, message: p }),
    i && /* @__PURE__ */ S(U, { children: [
      /* @__PURE__ */ S($.Text, { type: "secondary", children: [
        "来自采集配置：仅显示工作流 ",
        i,
        " 的运行"
      ] }),
      /* @__PURE__ */ u(R, { size: "small", onClick: () => o(""), children: "显示全部运行" })
    ] }),
    /* @__PURE__ */ u(
      je,
      {
        rowKey: "id",
        dataSource: i ? t.filter((T) => T.workflowId === i) : t,
        pagination: !1,
        locale: { emptyText: /* @__PURE__ */ u(mr, { image: mr.PRESENTED_IMAGE_SIMPLE, description: "还没有运行记录", children: /* @__PURE__ */ u(
          R,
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
          { title: "状态", dataIndex: "status", render: (T) => /* @__PURE__ */ u(Je, { color: Np(T), children: T }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (T) => T ?? "—" },
          { title: "错误", dataIndex: "error", render: (T) => T ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ u(
      je,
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
          { title: "状态", dataIndex: "status", render: (T) => /* @__PURE__ */ u(Je, { color: Np(T), children: T }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (T, F) => F.diagnosis ? /* @__PURE__ */ S(U, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ u($.Text, { children: F.diagnosis.message }),
              /* @__PURE__ */ u($.Text, { type: "secondary", children: F.diagnosis.action })
            ] }) : F.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (T, F) => /* @__PURE__ */ S(U, { size: 4, children: [
              /* @__PURE__ */ u(
                R,
                {
                  size: "small",
                  disabled: !F.runId || !F.collectionFileId,
                  onClick: () => {
                    const z = new URLSearchParams({
                      runId: F.runId,
                      fileId: F.collectionFileId
                    });
                    window.location.href = `/industrial/files?${z.toString()}`;
                  },
                  children: "查看文件"
                }
              ),
              /* @__PURE__ */ u(
                R,
                {
                  size: "small",
                  disabled: y || F.status !== "Failed" && F.status !== "Interrupted",
                  onClick: () => void P(F),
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
const $p = {
  Mismatch: 5,
  Error: 4,
  Warning: 3,
  Skipped: 2,
  OK: 1
}, Dp = {
  OK: "green",
  Warning: "orange",
  Mismatch: "red",
  Error: "volcano",
  Skipped: "default"
};
function MI(e) {
  return e.checks.reduce((r, t) => r === null || ($p[t.status] ?? 0) > ($p[r.status] ?? 0) ? t : r, null);
}
function FI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(0), [i, o] = C(() => {
    const y = new URLSearchParams(window.location.search);
    return { runId: y.get("runId") ?? "", fileId: y.get("fileId") ?? "" };
  }), [l, d] = C(null), c = B(async () => {
    try {
      const g = !!(i.runId || i.fileId) ? (e == null ? void 0 : e.query) ?? "industrial/file-details" : mv((e == null ? void 0 : e.query) ?? "industrial/file-details", a);
      n(wy(await r.hubQuery(g)));
    } catch (y) {
      d(y instanceof Error ? y.message : String(y));
    }
  }, [e == null ? void 0 : e.query, i.fileId, i.runId, r, a]);
  Ne(() => {
    c();
  }, [c]);
  const f = t.filter((y) => (!i.runId || y.runId === i.runId) && (!i.fileId || y.id === i.fileId)), p = !!(i.runId || i.fileId), v = (y) => /* @__PURE__ */ S(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u($.Text, { strong: !0, children: "一致性校验（文件是唯一真源，不改变采集状态）" }),
    y.checks.length === 0 ? /* @__PURE__ */ u($.Text, { type: "secondary", children: "该文件尚未产生校验证据。" }) : /* @__PURE__ */ u(
      je,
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
            render: (g) => /* @__PURE__ */ u(Je, { color: Dp[g] ?? "default", children: g })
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
      je,
      {
        rowKey: "id",
        dataSource: y.deliveries,
        pagination: !1,
        size: "small",
        columns: [
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (g) => /* @__PURE__ */ u(Je, { children: g }) },
          { title: "记录", dataIndex: "records" },
          {
            title: "接受/拒绝/警告",
            key: "counts",
            render: (g, m) => `${m.accepted} / ${m.rejected} / ${m.warnings}`
          },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (g, m) => m.diagnosis ? /* @__PURE__ */ S(U, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ u($.Text, { children: m.diagnosis.message }),
              /* @__PURE__ */ u($.Text, { type: "secondary", children: m.diagnosis.action }),
              m.error && /* @__PURE__ */ u($.Text, { type: "secondary", children: m.error })
            ] }) : m.error ?? "—"
          }
        ]
      }
    )
  ] });
  return /* @__PURE__ */ S(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u($.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    !p && /* @__PURE__ */ u(yv, { page: a, hasNext: t.length > 0, onPage: s }),
    l && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: l }),
    p && /* @__PURE__ */ S(U, { children: [
      /* @__PURE__ */ u($.Text, { type: "secondary", children: "来自执行记录：仅显示指定文件" }),
      /* @__PURE__ */ u(R, { size: "small", onClick: () => {
        o({ runId: "", fileId: "" }), s(0);
      }, children: "显示全部文件" })
    ] }),
    /* @__PURE__ */ u(
      je,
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
              return m ? /* @__PURE__ */ u(Je, { color: Dp[m.status] ?? "default", children: m.status }) : "—";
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
const hl = (e) => {
  const r = Ue(e);
  return Array.isArray(r) ? r : [];
}, LI = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function jI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [l, d] = C(null), [c, f] = C(""), [p, v] = C(""), [y, g] = C(), [m, P] = C(""), [T, F] = C(!0), [z, I] = C(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [b, q] = C(null), O = B(async () => {
    try {
      n(hl(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), s(hl(await r.hubQuery("industrial/resources"))), o(hl(await r.hubQuery("industrial/credentials")));
    } catch (N) {
      q(N instanceof Error ? N.message : String(N));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ne(() => {
    O();
  }, [O]);
  const J = B(() => {
    d({ id: LI(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), f(""), v(""), g(void 0), P(""), F(!0), q(null);
  }, []), H = B((N) => {
    d(N), f(N.name), v(N.endpoint), g(N.credentialId ?? void 0), P(N.group ?? ""), F(N.enabled), q(null);
  }, []), j = B(async () => {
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
  }, [r, y, l, p, T, m, O, c]), se = B(async (N) => {
    q(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: N.id }), await O();
    } catch (Z) {
      q(Z instanceof Error ? Z.message : String(Z));
    }
  }, [r, O]), ve = B(async (N, Z) => {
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
  }, [r, O]), te = B(async (N, Z) => {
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
  return /* @__PURE__ */ S(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(U, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u($.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ u(R, { type: "primary", onClick: J, children: "新增设备" })
    ] }),
    /* @__PURE__ */ u($.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    b && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: b }),
    z && /* @__PURE__ */ S(U, { children: [
      /* @__PURE__ */ S($.Text, { type: "secondary", children: [
        "来自采集配置：定位设备 ",
        z
      ] }),
      /* @__PURE__ */ u(R, { size: "small", onClick: () => I(""), children: "显示全部设备" })
    ] }),
    /* @__PURE__ */ u(
      je,
      {
        rowKey: "id",
        dataSource: z ? t.filter((N) => N.id === z) : t,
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
          { title: "操作", key: "actions", render: (N, Z) => /* @__PURE__ */ S(U, { children: [
            /* @__PURE__ */ u(R, { size: "small", onClick: () => H(Z), children: "编辑" }),
            /* @__PURE__ */ u(
              R,
              {
                size: "small",
                onClick: () => {
                  window.location.href = `/industrial/bindings?machineId=${encodeURIComponent(Z.id)}`;
                },
                children: "采集配置"
              }
            ),
            /* @__PURE__ */ u(R, { size: "small", danger: !0, onClick: () => void se(Z), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ u(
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
            render: (N, Z) => /* @__PURE__ */ u(
              ge,
              {
                "aria-label": `资源 ${Z.name} 的设备`,
                style: { width: 220 },
                showSearch: !0,
                optionFilterProp: "label",
                value: Z.machineId ?? void 0,
                allowClear: !0,
                onChange: (he) => void te(Z, he ?? ""),
                options: t.map((he) => ({ value: he.id, label: he.name }))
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
        onOk: () => void j(),
        children: /* @__PURE__ */ S(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(X, { label: "设备名称", required: !0, children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "设备名称",
              placeholder: "例如：一号机台",
              value: c,
              onChange: (N) => f(N.target.value)
            }
          ) }),
          /* @__PURE__ */ u(X, { label: "设备分组", hint: "用于批量绑定和分组筛选", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "设备分组",
              placeholder: "例如 A车间 / 生产线1",
              value: m,
              onChange: (N) => P(N.target.value)
            }
          ) }),
          /* @__PURE__ */ u(X, { label: "设备地址", hint: "台账地址或 IP，实际连接由资源决定", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "设备地址",
              placeholder: "台账地址 / IP",
              value: p,
              onChange: (N) => v(N.target.value)
            }
          ) }),
          /* @__PURE__ */ u(X, { label: "设备凭证", hint: "可选；用于该设备相关的来源资源", children: /* @__PURE__ */ u(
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
                label: `${N.name} (${Cl(N.kind)})`
              }))
            }
          ) })
        ] })
      }
    )
  ] });
}
const Mp = ["filesystem.local", "filesystem.unc"], Fp = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql"];
function zI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C(""), [l, d] = C(""), [c, f] = C("csv"), [p, v] = C([]), [y, g] = C([]), [m, P] = C(""), [T, F] = C("*.csv"), [z, I] = C("records"), [b, q] = C(""), [O, J] = C(""), [H, j] = C(null), [se, ve] = C(!1);
  Ne(() => {
    (async () => {
      try {
        const [D, x, k] = await Promise.all([
          r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
          r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes"),
          r.hubQuery("industrial/file-profiles")
        ]), Y = ql(D);
        n(Y), s(Yp(x));
        const qe = (k == null ? void 0 : k.data) ?? k;
        g(Array.isArray(qe) ? qe : []);
        const oe = Y.filter((_e) => Mp.includes(_e.type));
        d((_e) => {
          var Fe;
          return _e || ((Fe = oe[0]) == null ? void 0 : Fe.id) || "";
        });
        const Ge = Y.filter((_e) => Fp.some((Fe) => _e.type === Fe.split(".")[1]));
        v((_e) => _e.length > 0 ? _e : Ge.length === 1 ? [Ge[0].id] : []);
      } catch (D) {
        j(D instanceof Error ? D.message : String(D));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const te = t.filter((D) => Mp.includes(D.type)), N = t.filter((D) => Fp.some((x) => D.type === x.split(".")[1])), Z = Ar(
    () => new Map(a.map((D) => [D.nodeTypeId, D])),
    [a]
  ), he = B(async () => {
    var D;
    if (!i.trim()) {
      j("请输入任务名称");
      return;
    }
    if (!l) {
      j("请选择数据来源");
      return;
    }
    if (p.length === 0) {
      j("请至少选择一个目标");
      return;
    }
    ve(!0), j(null);
    try {
      const x = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36), k = `quick-${x}`;
      let Y = m;
      Y || (Y = `quick-profile-${x}`, await r.hubCommand("industrial/save-file-profile", {
        id: Y,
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
        table: z.trim() || "records",
        businessGroup: b.trim(),
        fileTable: O.trim()
      }));
      const oe = `industrial.${t.find((ee) => ee.id === l).type}`, Ge = `industrial.reader.${c}`, _e = (ee, ae, Ie, V, ke) => ({ id: ee, type: ae, config: ke, x: Ie, y: V }), Fe = (ee, ae) => {
        var ke, ne;
        const Ie = Z.get(Pe[ee]), V = Z.get(Pe[ae]);
        return {
          source: ee,
          sourcePort: ((ke = Ie.outputs[0]) == null ? void 0 : ke.name) ?? "output",
          target: ae,
          targetPort: ((ne = V.inputs[0]) == null ? void 0 : ne.name) ?? "input"
        };
      }, Xe = [
        _e("src", oe, 80, 120, { resourceId: l }),
        _e("read", Ge, 260, 120, {}),
        _e(
          "map",
          "industrial.transform.mapping",
          420,
          120,
          { mapping: {}, dropUnmapped: !0 }
        ),
        _e(
          "check",
          "industrial.transform.validate",
          540,
          120,
          { required: [], types: {}, onInvalid: "drop" }
        ),
        ...p.map((ee, ae) => _e(
          `sink${ae + 1}`,
          `industrial.sink.${t.find((Ie) => Ie.id === ee).type}`,
          680,
          80 + ae * 120,
          { targetResourceId: ee }
        ))
      ], Pe = Object.fromEntries(Xe.map((ee) => [ee.id, ee.type])), ar = [
        Fe("src", "read"),
        Fe("read", "map"),
        Fe("map", "check"),
        ...p.map((ee, ae) => Fe("check", `sink${ae + 1}`))
      ], L = {
        ...$t(k),
        name: i.trim(),
        nodes: Xe,
        edges: ar,
        resourceReferences: [l, ...p],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", L), await r.hubCommand("industrial/publish-workflow", { workflowId: k }), (D = r.navigate) == null || D.call(r, `/industrial/bindings?workflowId=${encodeURIComponent(k)}&fileProfileId=${encodeURIComponent(Y)}`);
    } catch (x) {
      j(x instanceof Error ? x.message : String(x));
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
    z
  ]), ye = (D, x, k) => /* @__PURE__ */ S("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
    /* @__PURE__ */ u($.Text, { strong: !0, children: D }),
    k,
    /* @__PURE__ */ u($.Text, { type: "secondary", style: { fontSize: 12 }, children: x })
  ] });
  return /* @__PURE__ */ S(U, { direction: "vertical", size: 14, style: { width: "100%" }, children: [
    /* @__PURE__ */ u($.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ u($.Text, { type: "secondary", children: "选择来源、目标和文件匹配规则，自动生成基础文件配置与标准工作流，创建后直接进入绑定页。" }),
    H && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: H }),
    te.length === 0 && /* @__PURE__ */ u(
      De,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可用的数据来源",
        description: "先创建本地目录或 Windows UNC 来源资源，再回来创建任务。",
        action: /* @__PURE__ */ u(R, { size: "small", onClick: () => {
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
        action: /* @__PURE__ */ u(R, { size: "small", onClick: () => {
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
          G,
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
              f(D), F(D === "excel" ? "*.xlsx" : D === "json" ? "*.json" : "*.csv");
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
            options: te.map((D) => ({ value: D.id, label: `${D.name} (${D.type})` }))
          }
        )
      ),
      ye(
        "文件匹配规则",
        "支持通配符，例如 *.csv、aaa_*.log",
        /* @__PURE__ */ u(
          G,
          {
            "aria-label": "文件匹配规则",
            placeholder: "*.csv",
            value: T,
            onChange: (D) => F(D.target.value)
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
          G,
          {
            "aria-label": "目标表名",
            placeholder: "records",
            value: z,
            onChange: (D) => I(D.target.value)
          }
        )
      ),
      !m && ye(
        "业务分组",
        "写入文件登记表，用于区分不同业务",
        /* @__PURE__ */ u(
          G,
          {
            "aria-label": "业务分组",
            placeholder: "例如：laser",
            value: b,
            onChange: (D) => q(D.target.value)
          }
        )
      )
    ] }),
    /* @__PURE__ */ S(U, { children: [
      /* @__PURE__ */ u(R, { type: "primary", loading: se, onClick: () => void he(), children: "创建并发布" }),
      /* @__PURE__ */ u($.Text, { type: "secondary", children: "创建后进入绑定页，选择机台即可开始采集。" })
    ] })
  ] });
}
const BI = ["text", "int", "bigint", "float", "bool", "timestamp", "date"];
function UI({ value: e, onChange: r }) {
  const t = (n, a) => r(e.map((s, i) => i === n ? { ...s, ...a } : s));
  return /* @__PURE__ */ S("div", { "data-testid": "profile-columns", className: "industrial-kv-editor", children: [
    e.map((n, a) => /* @__PURE__ */ S(U, { wrap: !0, size: 4, children: [
      /* @__PURE__ */ u(
        G,
        {
          "aria-label": `目标字段 ${a + 1}`,
          placeholder: "目标列",
          value: n.target,
          onChange: (s) => t(a, { target: s.target.value })
        }
      ),
      /* @__PURE__ */ u(
        G,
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
          options: BI.map((s) => ({ value: s, label: s })),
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
        G,
        {
          "aria-label": `字段别名 ${a + 1}`,
          placeholder: "别名，逗号分隔",
          value: n.aliases,
          onChange: (s) => t(a, { aliases: s.target.value })
        }
      ),
      /* @__PURE__ */ u(
        Lr,
        {
          "aria-label": `重名列序号 ${a + 1}`,
          min: 0,
          value: n.occurrence,
          onChange: (s) => t(a, { occurrence: Number(s) || 0 })
        }
      ),
      /* @__PURE__ */ u(
        R,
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
    /* @__PURE__ */ u(R, { size: "small", type: "dashed", block: !0, onClick: () => r([...e, {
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
function Lp({ value: e, onChange: r, includeFrom: t = !1, testId: n, label: a }) {
  const s = (i, o) => r(e.map((l, d) => d === i ? { ...l, ...o } : l));
  return /* @__PURE__ */ S("div", { "data-testid": n, className: "industrial-kv-editor", children: [
    e.map((i, o) => /* @__PURE__ */ S(U, { wrap: !0, size: 4, children: [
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
        ge,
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
    /* @__PURE__ */ S(R, { size: "small", type: "dashed", block: !0, onClick: () => r([...e, { from: "", pattern: "", key: "", required: !0 }]), children: [
      "添加",
      a
    ] }),
    e.some((i) => i.pattern.trim() && !i.key.trim()) && /* @__PURE__ */ u($.Text, { type: "danger", className: "industrial-editor-error", children: "每条规则都需要字段名" })
  ] });
}
const GI = (e) => {
  const r = Ue(e);
  return Array.isArray(r) ? r : [];
}, pl = {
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
const KI = "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required,directoryPattern,datePattern,flat,metadataRules,table,businessGroup,fileTable", VI = "daily-csv,示例：每日 CSV,*.csv,csv,,true,utf-8,reading=record_value,reading,,,false,filename|(?<value>\\d{8})|date|false,records,laser,laser_files", HI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error), n.readAsDataURL(e);
}), jp = () => ({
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
function WI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(null), [i, o] = C({}), [l, d] = C([]), [c, f] = C("warn"), [p, v] = C(!1), [y, g] = C(""), [m, P] = C([]), [T, F] = C(""), [z, I] = C("0"), [b, q] = C(""), [O, J] = C({}), [H, j] = C([]), [se, ve] = C(""), [te, N] = C(null), [Z, he] = C(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [ye, D] = C(null), [x, k] = C(null), [Y, qe] = C(!1), oe = B(async () => {
    try {
      n(GI(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (L) {
      D(L instanceof Error ? L.message : String(L));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ne(() => {
    oe();
  }, [oe]);
  const Ge = B(() => {
    const L = `${KI}
${VI}
`, ee = URL.createObjectURL(new Blob(["\uFEFF", L], { type: "text/csv;charset=utf-8" })), ae = document.createElement("a");
    ae.href = ee, ae.download = "file-profile-template.csv", ae.click(), URL.revokeObjectURL(ee);
  }, []), _e = B(async (L) => {
    if (L) {
      qe(!0), D(null), k(null);
      try {
        L.name.toLocaleLowerCase().endsWith(".xlsx") ? await r.hubCommand("industrial/import-file-profiles", { xlsx: await HI(L) }) : await r.hubCommand("industrial/import-file-profiles", {
          csv: (await L.text()).replace(/^\uFEFF/, "")
        }), await oe(), k(`已导入 ${L.name}`);
      } catch (ee) {
        D(ee instanceof Error ? ee.message : String(ee));
      } finally {
        qe(!1);
      }
    }
  }, [r, oe]), Fe = B((L) => {
    const ee = L ? {
      ...L,
      targetTable: L.targetTable || "records",
      businessGroup: L.businessGroup || "",
      fileTable: L.fileTable || ""
    } : jp();
    s(ee), N(null), o({ ...ee.mapping ?? {} }), d((ee.columns ?? []).map((Ie) => ({
      target: Ie.target,
      source: Ie.source,
      type: Ie.type || "text",
      required: !!Ie.required,
      optional: !!Ie.optional,
      aliases: (Ie.aliases ?? []).join(","),
      occurrence: Ie.occurrence ?? 0
    }))), f(ee.headerCheck || "warn"), v(!!ee.autoColumns), g((ee.requiredFields ?? []).join(",")), P((ee.metadataRules ?? []).map((Ie) => ({ ...Ie })));
    const ae = ee.readerOptions;
    F(((ae == null ? void 0 : ae.extensions) ?? []).join(",")), I(String((ae == null ? void 0 : ae.skipLines) ?? 0)), q((ae == null ? void 0 : ae.commentPrefix) ?? ""), J({ ...(ae == null ? void 0 : ae.columnMap) ?? {} }), j(((ae == null ? void 0 : ae.contentMetadataRules) ?? []).map((Ie) => ({ ...Ie }))), D(null);
  }, []), Xe = B(() => {
    Fe({
      ...jp(),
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
  }, [Fe]), Pe = B(async () => {
    if (a) {
      if (!a.name.trim()) {
        D("请输入配置名称");
        return;
      }
      D(null);
      try {
        const L = {};
        for (const [V, ke] of Object.entries(i))
          V.trim() && ke.trim() && (L[V.trim()] = ke.trim());
        const ee = m.map((V, ke) => ({
          from: (V.from ?? "").trim(),
          // Normalize Python-style named groups before validating and storing.
          pattern: V.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: V.key.trim(),
          required: V.required
        })).filter((V) => V.from && V.pattern && V.key);
        ee.forEach((V, ke) => {
          try {
            new RegExp(V.pattern);
          } catch (ne) {
            throw new Error(`元数据规则第 ${ke + 1} 行正则无效：${ne instanceof Error ? ne.message : String(ne)}`);
          }
        });
        const ae = {};
        for (const [V, ke] of Object.entries(O))
          V.trim() && ke.trim() && (ae[V.trim()] = ke.trim());
        const Ie = H.map((V) => ({
          pattern: V.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: V.key.trim(),
          required: V.required
        })).filter((V) => V.pattern && V.key);
        Ie.forEach((V, ke) => {
          try {
            new RegExp(V.pattern);
          } catch (ne) {
            throw new Error(`内容元数据规则第 ${ke + 1} 行正则无效：${ne instanceof Error ? ne.message : String(ne)}`);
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
            aliases: V.aliases.split(/[,;]/).map((ke) => ke.trim()).filter(Boolean),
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
          metadataRules: ee,
          reader: {
            extensions: T.split(/[,;]/).map((V) => V.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(z, 10) || 0),
            commentPrefix: b,
            columnMap: ae,
            contentMetadataRules: Ie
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
    z
  ]), ar = B(async () => {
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
          } catch (Ie) {
            throw new Error(`内容元数据规则正则无效：${Ie instanceof Error ? Ie.message : String(Ie)}`);
          }
        });
        const ee = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `trial-${Date.now()}`;
        await r.hubCommand("industrial/preview-file-profile", {
          requestId: ee,
          sample: se,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          skipLines: Math.max(0, Number.parseInt(z, 10) || 0),
          commentPrefix: b,
          columnMap: O,
          contentMetadataRules: L
        }), N(await r.hubQuery(`industrial/preview-result/${ee}`));
      } catch (L) {
        D(L instanceof Error ? L.message : String(L));
      }
    }
  }, [O, b, H, r, a, se, z]);
  return /* @__PURE__ */ S(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(U, { style: { width: "100%", justifyContent: "space-between" }, wrap: !0, children: [
      /* @__PURE__ */ u($.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ S(U, { wrap: !0, children: [
        /* @__PURE__ */ u(R, { onClick: Xe, children: "示例配置" }),
        /* @__PURE__ */ u(R, { onClick: Ge, children: "下载 CSV 模板" }),
        /* @__PURE__ */ u(
          st,
          {
            accept: ".csv,.xlsx",
            showUploadList: !1,
            "aria-label": "导入文件配置",
            beforeUpload: (L) => (_e(L), !1),
            children: /* @__PURE__ */ u(R, { loading: Y, children: "导入配置" })
          }
        ),
        /* @__PURE__ */ u(R, { type: "primary", onClick: () => Fe(), children: "新建文件配置" })
      ] })
    ] }),
    /* @__PURE__ */ u($.Text, { type: "secondary", style: { display: "block" }, children: "支持 CSV / Excel 批量导入；模板含一行可保存的示例。也可以点“示例配置”直接查看推荐填法。" }),
    ye && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: ye }),
    x && /* @__PURE__ */ u(
      De,
      {
        type: "success",
        showIcon: !0,
        closable: !0,
        message: x,
        onClose: () => k(null)
      }
    ),
    Z && /* @__PURE__ */ S(U, { children: [
      /* @__PURE__ */ S($.Text, { type: "secondary", children: [
        "来自采集配置：定位格式 ",
        Z
      ] }),
      /* @__PURE__ */ u(R, { size: "small", onClick: () => he(""), children: "显示全部格式" })
    ] }),
    /* @__PURE__ */ u(
      je,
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
          { title: "操作", key: "actions", render: (L, ee) => /* @__PURE__ */ u(R, { size: "small", onClick: () => Fe(ee), children: "编辑" }) }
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
        onOk: () => void Pe(),
        styles: { body: { maxHeight: "72vh", overflowY: "auto", paddingRight: 8 } },
        children: a && /* @__PURE__ */ S(U, { direction: "vertical", size: 16, style: { width: "100%" }, children: [
          /* @__PURE__ */ S("div", { children: [
            /* @__PURE__ */ u($.Title, { level: 5, style: { margin: "0 0 8px" }, children: "基本信息" }),
            /* @__PURE__ */ S("div", { style: pl, children: [
              /* @__PURE__ */ u(X, { label: "配置名称", required: !0, children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "配置名称",
                  placeholder: "例如：一号线日报 CSV",
                  value: a.name,
                  onChange: (L) => s({ ...a, name: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "文件格式", hint: "选择用哪个读取器解析文件", children: /* @__PURE__ */ u(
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
              /* @__PURE__ */ u(X, { label: "文件匹配规则", hint: "支持通配符，例如 *.csv、*.log", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "文件匹配规则",
                  placeholder: "*.csv",
                  value: a.fileNamePattern,
                  onChange: (L) => s({ ...a, fileNamePattern: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "分隔符", hint: "CSV 使用；制表符可填 \\t", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "分隔符",
                  placeholder: ",",
                  value: a.delimiter,
                  onChange: (L) => s({ ...a, delimiter: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "编码", hint: "一般保持 utf-8", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "编码",
                  placeholder: "utf-8",
                  value: a.encoding,
                  onChange: (L) => s({ ...a, encoding: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "目标表名", hint: "每种格式一张表，例如 laser_aaa、laser_sinsyuku", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "目标表名",
                  placeholder: "records",
                  value: a.targetTable,
                  onChange: (L) => s({ ...a, targetTable: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "业务分组", hint: "写入文件登记表，用于区分不同业务，例如 laser", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "业务分组",
                  placeholder: "laser",
                  value: a.businessGroup,
                  onChange: (L) => s({ ...a, businessGroup: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "文件登记表", hint: "不同业务请使用不同表；留空则用目标资源默认", children: /* @__PURE__ */ u(
                G,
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
            /* @__PURE__ */ S("div", { style: pl, children: [
              /* @__PURE__ */ u(X, { label: "日期目录模板", hint: "留空则递归扫描来源目录", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "日期目录模板",
                  placeholder: "YYYY-MM-DD",
                  value: a.directoryPattern,
                  onChange: (L) => s({ ...a, directoryPattern: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "日期文件模板", hint: "留空则按文件名中的日期解析", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "日期文件模板",
                  placeholder: "yyyyMMdd-*.csv",
                  value: a.datePattern,
                  onChange: (L) => s({ ...a, datePattern: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "扩展名", hint: "额外识别的扩展名，逗号分隔；例如 .log,.txt", full: !0, children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "扩展名",
                  placeholder: ".log,.txt",
                  value: T,
                  onChange: (L) => F(L.target.value)
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ S("div", { children: [
            /* @__PURE__ */ u($.Title, { level: 5, style: { margin: "0 0 8px" }, children: "结构化列定义（优先）" }),
            /* @__PURE__ */ u($.Text, { type: "secondary", style: { display: "block", marginBottom: 6 }, children: "目标列、来源字段、类型、必填/缺列豁免；重名列用 occurrence 选择第几次出现，别名用于表头代际变化。" }),
            /* @__PURE__ */ u(UI, { value: l, onChange: d }),
            /* @__PURE__ */ S(U, { wrap: !0, style: { margin: "8px 0 14px" }, children: [
              /* @__PURE__ */ u(X, { label: "表头校验", hint: "strict 阻断未声明列，warn 只记录", children: /* @__PURE__ */ u(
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
            /* @__PURE__ */ S(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(X, { label: "字段映射", hint: "左边填目标字段，右边填文件中的来源字段", children: /* @__PURE__ */ u(
                bl,
                {
                  value: i,
                  onChange: o,
                  testId: "profile-mapping",
                  valueOptions: (te == null ? void 0 : te.columns) ?? []
                }
              ) }),
              /* @__PURE__ */ S("div", { style: pl, children: [
                /* @__PURE__ */ u(X, { label: "必填字段", hint: "逗号或分号分隔；缺失时该文件失败", children: /* @__PURE__ */ u(
                  G,
                  {
                    "aria-label": "必填字段",
                    placeholder: "reading,shift",
                    value: y,
                    onChange: (L) => g(L.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(X, { label: "跳过行数", hint: "跳过文件头部的说明行", children: /* @__PURE__ */ u(
                  G,
                  {
                    "aria-label": "跳过行数",
                    placeholder: "0",
                    value: z,
                    onChange: (L) => I(L.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(X, { label: "注释前缀", hint: "以此前缀开头的行会被忽略", children: /* @__PURE__ */ u(
                  G,
                  {
                    "aria-label": "注释前缀",
                    placeholder: "#",
                    value: b,
                    onChange: (L) => q(L.target.value)
                  }
                ) })
              ] }),
              /* @__PURE__ */ u(X, { label: "无表头列映射", hint: "没有表头时，把 Column1、Column2 映射到业务字段", children: /* @__PURE__ */ u(
                bl,
                {
                  value: O,
                  onChange: J,
                  testId: "profile-column-map",
                  valueOptions: (te == null ? void 0 : te.columns) ?? []
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ S("div", { children: [
            /* @__PURE__ */ u($.Title, { level: 5, style: { margin: "0 0 8px" }, children: "元数据规则" }),
            /* @__PURE__ */ S(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(X, { label: "路径 / 文件名元数据", hint: "从目录或文件名中提取日期、工单号等", children: /* @__PURE__ */ u(
                Lp,
                {
                  label: "元数据规则",
                  includeFrom: !0,
                  value: m,
                  onChange: P,
                  testId: "profile-metadata-rules"
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "内容元数据", hint: "从文件内容行中提取元数据", children: /* @__PURE__ */ u(
                Lp,
                {
                  label: "内容元数据规则",
                  value: H,
                  onChange: j,
                  testId: "profile-content-rules"
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ S("div", { children: [
            /* @__PURE__ */ u($.Title, { level: 5, style: { margin: "0 0 8px" }, children: "试解析样本" }),
            /* @__PURE__ */ S(U, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
              /* @__PURE__ */ u($.Text, { type: "secondary", children: "粘贴真实文件样本，使用生产解析器查看前 20 条结果" }),
              /* @__PURE__ */ u(
                G.TextArea,
                {
                  "aria-label": "文件样本",
                  rows: 3,
                  placeholder: "粘贴 CSV / log / txt 样本",
                  value: se,
                  onChange: (L) => ve(L.target.value)
                }
              ),
              /* @__PURE__ */ u(R, { size: "small", onClick: () => void ar(), children: "试解析样本" }),
              te && /* @__PURE__ */ S("div", { "data-testid": "profile-trial-result", children: [
                /* @__PURE__ */ S(U, { wrap: !0, children: [
                  /* @__PURE__ */ S($.Text, { type: "secondary", children: [
                    "前 20 行中解析 ",
                    te.count,
                    " 行，告警 ",
                    te.warnings
                  ] }),
                  /* @__PURE__ */ S($.Text, { type: "secondary", children: [
                    "推荐列：",
                    (te.columns ?? []).join("、") || "未识别"
                  ] }),
                  te.detectedHasHeader !== a.hasHeader && /* @__PURE__ */ u(R, { size: "small", onClick: () => s({ ...a, hasHeader: !!te.detectedHasHeader }), children: "采用推荐表头" })
                ] }),
                /* @__PURE__ */ u(
                  je,
                  {
                    rowKey: "__index",
                    size: "small",
                    pagination: !1,
                    dataSource: (te.records ?? []).map((L, ee) => ({ ...L, __index: ee })),
                    columns: [...new Set((te.records ?? []).flatMap((L) => Object.keys(L)))].filter((L) => L !== "__index").map((L) => ({ title: L, dataIndex: L, key: L }))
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
  const r = Ue(e);
  return Array.isArray(r) ? r : [];
}, QI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
}), zp = [
  { title: "机台", dataIndex: "machineId" },
  { title: "文件格式", dataIndex: "fileProfileId" },
  { title: "来源资源", dataIndex: "sourceResourceId" },
  { title: "来源解析", dataIndex: "sourceResolution" },
  { title: "结果", dataIndex: "status" }
];
function YI({ block: e, ctx: r }) {
  var Xl, Zl, eu, ru, tu, nu, au, iu, su, ou, lu, uu, cu, du, fu, hu, pu, gu;
  const [t, n] = C([]), [a, s] = C(0), [i, o] = C(0), [l, d] = C({}), [c, f] = C([]), [p, v] = C([]), [y, g] = C([]), [m, P] = C([]), [T, F] = C([]), [z, I] = C([]), [b, q] = C([]), [O, J] = C(), [H, j] = C(1), [se, ve] = C("resource-{machine}"), [te, N] = C([]), [Z, he] = C(""), [ye, D] = C(""), [x, k] = C(null), [Y, qe] = C(""), [oe, Ge] = C(""), [_e, Fe] = C(null), [Xe, Pe] = C("manual"), [ar, L] = C(""), [ee, ae] = C(""), [Ie, V] = C(""), [ke, ne] = C(""), [Ze, er] = C(""), [Ae, He] = C(""), [pe, $e] = C(null), [ir, hr] = C(null), [pr, Mr] = C(null), [or, Ce] = C(1), [Ke, lr] = C(0), [ur, rr] = C(""), [re, We] = C(null), [Qe, rt] = C(null), [Vr, It] = C(""), [Fr, Ct] = C(""), [Hr, ln] = C(), [Wr, un] = C(""), [tt, St] = C("设备维护"), [nt, w] = C(null), [E, W] = C(!1), ie = Be(null), de = B(async () => {
    try {
      const h = Nt(await r.hubQuery("industrial/machines"));
      v(h), I((A) => A.filter((K) => h.some((Q) => Q.id === K))), g(Nt(await r.hubQuery("industrial/file-profiles"))), P(Nt(await r.hubQuery("industrial/workflows"))), F(Nt(await r.hubQuery("industrial/resources")));
      try {
        Fe(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (h) {
      w(h instanceof Error ? h.message : String(h));
    }
  }, [r]), fe = B(async (h, A) => {
    try {
      const K = await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/bindings-query", {
        page: String(Math.max(0, h)),
        pageSize: "20",
        filter: A
      }), Q = Ue(K), Oe = Array.isArray(Q) ? Q : (Q == null ? void 0 : Q.items) ?? [];
      n(Array.isArray(Oe) ? Oe : []), s(Number((Q == null ? void 0 : Q.total) ?? Oe.length ?? 0)), o(Number((Q == null ? void 0 : Q.page) ?? h)), d((Q == null ? void 0 : Q.summary) ?? {});
    } catch (K) {
      w(K instanceof Error ? K.message : String(K));
    }
  }, [e == null ? void 0 : e.query, r]), be = B(async () => {
    await Promise.all([de(), fe(0, ur)]);
  }, [ur, fe, de]);
  Ne(() => {
    de();
  }, [de]), Ne(() => {
    const h = window.setTimeout(() => {
      fe(0, ur);
    }, 250);
    return () => window.clearTimeout(h);
  }, [ur, fe]);
  const Se = B(async (h) => {
    try {
      const A = await r.hubQuery("industrial/bindings-query", {
        page: "0",
        pageSize: "50",
        filter: h
      }), K = Ue(A);
      f(Array.isArray(K == null ? void 0 : K.items) ? K.items : []);
    } catch {
    }
  }, [r]);
  Ne(() => {
    const h = new URLSearchParams(window.location.search), A = h.get("workflowId");
    A && J(A);
    const K = h.get("fileProfileId");
    K && q([K]);
    const Q = h.get("machineId");
    Q && I((Oe) => Oe.includes(Q) ? Oe : [...Oe, Q]);
  }, []);
  const le = (h, A) => `${h}:${A}`, Te = Ar(
    () => z.flatMap((h) => b.map((A) => le(h, A))),
    [z, b]
  ), Ve = Ar(
    () => new Set(Ae.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean)),
    [Ae]
  ), cr = Ar(
    () => new Set(Te.filter((h) => !Ve.has(h))),
    [Te, Ve]
  ), bv = Ar(
    () => [...new Set(p.map((h) => h.group).filter(Boolean))].sort(),
    [p]
  ), Rr = Ar(
    () => p.filter((h) => z.includes(h.id) && (!Fr || h.group === Fr)),
    [Fr, z, p]
  ), xr = B((h) => {
    const A = [...Ve].filter((Q) => !Te.includes(Q)), K = Te.filter((Q) => !h.has(Q));
    He([.../* @__PURE__ */ new Set([...A, ...K])].join(","));
  }, [Te, Ve]), wv = B((h, A) => {
    const K = new Set(cr), Q = le(h, A);
    K.has(Q) ? K.delete(Q) : K.add(Q), xr(K);
  }, [cr, xr]), _v = B((h) => {
    const A = new Set(cr), K = b.every((Q) => A.has(le(h, Q)));
    for (const Q of b)
      K ? A.delete(le(h, Q)) : A.add(le(h, Q));
    xr(A);
  }, [b, cr, xr]), Iv = B((h) => {
    const A = new Set(cr), K = Rr.every((Q) => A.has(le(Q.id, h)));
    for (const Q of Rr)
      K ? A.delete(le(Q.id, h)) : A.add(le(Q.id, h));
    xr(A);
  }, [cr, xr, Rr]), cn = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, Cv = B((h) => {
    We({ ...h }), It(Object.entries(h.parameters ?? {}).map(([A, K]) => `${A}=${K}`).join(";")), w(null);
  }, []), Sv = B(async () => {
    var h, A, K, Q, Oe;
    if (re) {
      W(!0), w(null);
      try {
        await r.hubCommand("industrial/save-binding", {
          id: re.id,
          name: re.name,
          workflowId: re.workflowId,
          workflowVersion: Number(re.workflowVersion) || 1,
          machineId: re.machineId,
          fileProfileId: re.fileProfileId,
          fileProfileVersion: Number(re.fileProfileVersion) || 0,
          sourceResourceId: re.sourceResourceId,
          targetResourceIds: re.targetResourceIds ?? [],
          triggerKind: ((h = re.trigger) == null ? void 0 : h.kind) ?? "manual",
          cron: ((A = re.trigger) == null ? void 0 : A.cron) ?? null,
          eventName: ((K = re.trigger) == null ? void 0 : K.eventName) ?? null,
          timezone: ((Oe = (Q = re.trigger) == null ? void 0 : Q.config) == null ? void 0 : Oe.timezone) ?? null,
          parameters: Object.fromEntries(Vr.split(";").map((ue) => ue.split("=")).filter((ue) => ue.length === 2 && ue[0].trim() && ue[1].trim()).map((ue) => [ue[0].trim(), ue[1].trim()])),
          enabled: re.enabled
        }), We(null), await be();
      } catch (ue) {
        w(ue instanceof Error ? ue.message : String(ue));
      } finally {
        W(!1);
      }
    }
  }, [Vr, r, re, be]), Wl = B(async (h) => {
    if (!Hr || !/^\d{4}-\d{2}-\d{2}$/.test(Wr)) {
      w("请选择绑定并输入 yyyy-MM-dd 日期");
      return;
    }
    W(!0), w(null);
    try {
      await r.hubCommand(h, {
        bindingId: Hr,
        date: Wr,
        reason: tt
      }), await be();
    } catch (A) {
      w(A instanceof Error ? A.message : String(A));
    } finally {
      W(!1);
    }
  }, [r, be, Hr, Wr, tt]), Ql = () => {
    if (Xe !== "schedule") return null;
    const h = ar.trim().split(/\s+/).filter(Boolean);
    if (h.length < 5 || h.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      ee.trim() && new Intl.DateTimeFormat("en-US", { timeZone: ee.trim() });
    } catch {
      return `无效的时区：${ee}`;
    }
    return null;
  }, qt = B(() => ({
    machineIds: z,
    fileProfileIds: b,
    workflowId: O,
    workflowVersion: H,
    sourceResourcePattern: se,
    targetResourceIds: te,
    triggerKind: Xe,
    cron: ar || null,
    timezone: ee || null,
    parameters: Object.fromEntries(Ze.split(";").map((h) => h.split("=")).filter((h) => h.length === 2 && h[0].trim() && h[1].trim()).map((h) => [h[0].trim(), h[1].trim()])),
    exclusions: Ae.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean),
    // Explicit relation set: only checked matrix cells become bindings.
    combinations: [...cr].map((h) => {
      const [A, K] = h.split(":");
      return { machineId: A, fileProfileId: K };
    })
  }), [
    ar,
    Ae,
    z,
    b,
    Ze,
    cr,
    se,
    te,
    ee,
    Xe,
    H,
    O
  ]), kt = B(async (h, A = !1) => {
    var ue;
    const K = JSON.stringify(h);
    if (A && ((ue = ie.current) == null ? void 0 : ue.signature) === K)
      return $e(ie.current.report), ie.current.report;
    const Q = cn();
    await r.hubCommand("industrial/preview-combinations", { ...h, requestId: Q });
    const Oe = await r.hubQuery(`industrial/preview-result/${Q}`);
    return ie.current = { signature: K, report: Oe }, $e(Oe), Oe;
  }, [r]), qv = B(async () => {
    var K, Q, Oe;
    if (!O || z.length === 0 || b.length === 0 || te.length === 0) {
      w("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const h = Ql();
    if (h) {
      w(h);
      return;
    }
    const A = qt();
    W(!0), w(null);
    try {
      const ue = await kt(A, !0);
      if ((((K = ue == null ? void 0 : ue.errors) == null ? void 0 : K.length) ?? 0) > 0 || (((Q = ue == null ? void 0 : ue.missing) == null ? void 0 : Q.length) ?? 0) > 0 || (((Oe = ue == null ? void 0 : ue.conflicts) == null ? void 0 : Oe.length) ?? 0) > 0) {
        w("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((ue == null ? void 0 : ue.create) ?? 0) === 0) {
        w("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      rt({ payload: A, report: ue });
    } catch (ue) {
      w(ue instanceof Error ? ue.message : String(ue));
    } finally {
      W(!1);
    }
  }, [qt, z, b, kt, te, O]), kv = B(async () => {
    if (Qe) {
      W(!0), w(null);
      try {
        await r.hubCommand("industrial/create-combinations", Qe.payload), rt(null), await be();
      } catch (h) {
        w(h instanceof Error ? h.message : String(h));
      } finally {
        W(!1);
      }
    }
  }, [r, be, Qe]), Tv = B(async (h, A) => {
    W(!0), w(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: h.id, enabled: A }), await be();
    } catch (K) {
      w(K instanceof Error ? K.message : String(K));
    } finally {
      W(!1);
    }
  }, [r, be]), Yl = B(async (h, A) => {
    W(!0), w(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: h.id,
        lookbackDays: A
      }), Fe(await r.hubQuery("industrial/binding-status"));
    } catch (K) {
      w(K instanceof Error ? K.message : String(K));
    } finally {
      W(!1);
    }
  }, [r]), Ev = B(async () => {
    W(!0), w(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: Ie }), V(""), await be();
    } catch (h) {
      w(h instanceof Error ? h.message : String(h));
    } finally {
      W(!1);
    }
  }, [r, be, Ie]), Rv = B(async () => {
    W(!0), w(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: ke }), ne(""), await be();
    } catch (h) {
      w(h instanceof Error ? h.message : String(h));
    } finally {
      W(!1);
    }
  }, [r, be, ke]), dn = B(async (h, A) => {
    if (A) {
      W(!0), w(null);
      try {
        const K = h === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${h}`;
        await r.hubCommand(K, { xlsx: await QI(A) }), await be();
      } catch (K) {
        w(K instanceof Error ? K.message : String(K));
      } finally {
        W(!1);
      }
    }
  }, [r, be]), xv = B(async () => {
    const h = Ql();
    if (h) {
      w(h);
      return;
    }
    W(!0), w(null);
    try {
      await kt(qt(), !0);
    } catch (A) {
      w(A instanceof Error ? A.message : String(A));
    } finally {
      W(!1);
    }
  }, [qt, kt]), Pv = B(async () => {
    W(!0), w(null);
    try {
      const h = cn();
      await r.hubCommand("industrial/preview-import", { csv: ke, requestId: h }), hr(await r.hubQuery(`industrial/preview-result/${h}`));
    } catch (h) {
      w(h instanceof Error ? h.message : String(h));
    } finally {
      W(!1);
    }
  }, [r, ke]), Av = B(async () => {
    if (!O) {
      w("请先选择工作流");
      return;
    }
    W(!0), w(null);
    try {
      await r.hubCommand(
        "industrial/upgrade-binding-version",
        { workflowId: O, version: or }
      ), await be();
    } catch (h) {
      w(h instanceof Error ? h.message : String(h));
    } finally {
      W(!1);
    }
  }, [r, be, or, O]), Ov = B(async () => {
    W(!0), w(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: Z }), he(""), await be();
    } catch (h) {
      w(h instanceof Error ? h.message : String(h));
    } finally {
      W(!1);
    }
  }, [r, Z, be]), Nv = B(async () => {
    w(null);
    try {
      const h = await r.hubQuery("industrial/export-config"), A = (h == null ? void 0 : h.data) ?? h, K = JSON.stringify(A, null, 2);
      D(K), k(A);
      const Q = new Blob([K], { type: "application/json" }), Oe = window.URL.createObjectURL(Q), ue = document.createElement("a");
      ue.href = Oe, ue.download = `gocordis-industrial-config-v${(A == null ? void 0 : A.formatVersion) ?? 1}.json`, ue.click(), window.URL.revokeObjectURL(Oe);
    } catch (h) {
      w(h instanceof Error ? h.message : String(h));
    }
  }, [r]), Jl = (h) => {
    const A = {};
    for (const K of h.split(/[\n,;]/)) {
      const [Q, Oe] = K.split("=").map((ue) => ue == null ? void 0 : ue.trim());
      Q && Oe && (A[Q] = Oe);
    }
    return A;
  }, $v = B(async (h) => {
    if (h) {
      w(null);
      try {
        const A = await h.text();
        D(A), k(JSON.parse(A));
      } catch (A) {
        w(A instanceof Error ? A.message : String(A));
      }
    }
  }, []), Dv = B(async () => {
    W(!0), w(null), Mr(null);
    try {
      const h = JSON.parse(ye), A = Jl(Y), K = Jl(oe);
      Object.keys(A).length > 0 && (h.resourceMap = { ...h.resourceMap ?? {}, ...A }), Object.keys(K).length > 0 && (h.credentialMap = { ...h.credentialMap ?? {}, ...K });
      const Q = cn();
      await r.hubCommand("industrial/import-config", { ...h, requestId: Q }), Mr(await r.hubQuery(`industrial/preview-result/${Q}`)), await be();
    } catch (h) {
      w(h instanceof Error ? h.message : String(h));
    } finally {
      W(!1);
    }
  }, [r, oe, be, ye, Y]);
  return /* @__PURE__ */ S(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S($.Title, { level: 4, style: { margin: 0 }, children: [
      "采集绑定",
      /* @__PURE__ */ u(R, { type: "link", href: "/industrial/wizard", style: { marginLeft: 12, fontSize: 13 }, children: "快速创建采集任务" })
    ] }),
    nt && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: nt }),
    /* @__PURE__ */ S(U, { wrap: !0, children: [
      /* @__PURE__ */ u(
        R,
        {
          size: "small",
          type: Ke === 0 ? "primary" : "default",
          onClick: () => lr(0),
          children: "1 配置与关系"
        }
      ),
      /* @__PURE__ */ u(
        R,
        {
          size: "small",
          type: Ke === 1 ? "primary" : "default",
          onClick: () => lr(1),
          children: "2 预览并创建"
        }
      ),
      /* @__PURE__ */ u(
        R,
        {
          size: "small",
          type: Ke === 2 ? "primary" : "default",
          onClick: () => lr(2),
          children: "3 批量导入"
        }
      ),
      /* @__PURE__ */ u(
        R,
        {
          size: "small",
          type: Ke === 3 ? "primary" : "default",
          onClick: () => lr(3),
          children: "4 已建立绑定"
        }
      ),
      /* @__PURE__ */ u(
        R,
        {
          size: "small",
          type: Ke === 4 ? "primary" : "default",
          onClick: () => lr(4),
          children: "5 业务日期"
        }
      )
    ] }),
    /* @__PURE__ */ S("div", { hidden: Ke !== 0, children: [
      /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "1. 选择采集配置" }),
      /* @__PURE__ */ S(U, { wrap: !0, children: [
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
              J(h);
              const A = m.find((K) => K.workflowId === h);
              A && j(Number(A.version) || 1);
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
            value: z,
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
        Number(((Xl = l == null ? void 0 : l.byWorkflow) == null ? void 0 : Xl[O ?? ""]) ?? 0),
        " 条绑定引用； 文件格式 ",
        b.length ? b.join(", ") : "未选择",
        " 当前被 ",
        b.reduce(
          (h, A) => {
            var K;
            return h + Number(((K = l == null ? void 0 : l.byFileProfile) == null ? void 0 : K[A]) ?? 0);
          },
          0
        ),
        " 条绑定使用。"
      ] }),
      /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "2. 设备 × 格式关系（显式组合）" }),
      /* @__PURE__ */ u($.Text, { type: "secondary", style: { display: "block" }, children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
      /* @__PURE__ */ S(U, { wrap: !0, children: [
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "设备分组筛选",
            allowClear: !0,
            placeholder: "全部设备分组",
            value: Fr || void 0,
            style: { width: 200 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => Ct(h ?? ""),
            options: bv.map((h) => ({ value: h, label: h }))
          }
        ),
        /* @__PURE__ */ u(R, { size: "small", disabled: !Fr, onClick: () => Ct(""), children: "清除分组" }),
        /* @__PURE__ */ u(R, { size: "small", onClick: () => xr(new Set(Te)), children: "全选关系" }),
        /* @__PURE__ */ u(R, { size: "small", onClick: () => xr(/* @__PURE__ */ new Set()), children: "清空关系" })
      ] }),
      /* @__PURE__ */ u("div", { "data-testid": "binding-relation-matrix", children: /* @__PURE__ */ u(
        je,
        {
          size: "small",
          bordered: !0,
          rowKey: "id",
          pagination: !1,
          dataSource: Rr,
          scroll: { x: "max-content" },
          onRow: (h) => ({ "data-testid": `relation-row-${h.id}` }),
          columns: [
            {
              title: "设备 / 格式",
              key: "machine",
              width: 260,
              render: (h, A) => /* @__PURE__ */ S(U, { size: 4, children: [
                /* @__PURE__ */ u(
                  R,
                  {
                    size: "small",
                    type: "text",
                    "aria-label": `${A.name} 整行切换`,
                    onClick: () => _v(A.id),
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
              var A, K;
              return {
                key: h,
                align: "center",
                title: /* @__PURE__ */ S(U, { direction: "vertical", size: 2, children: [
                  /* @__PURE__ */ u(
                    vu,
                    {
                      "aria-label": `全选文件格式 ${((A = y.find((Q) => Q.id === h)) == null ? void 0 : A.name) ?? h}`,
                      checked: Rr.length > 0 && Rr.every((Q) => cr.has(le(Q.id, h))),
                      indeterminate: Rr.some((Q) => cr.has(le(Q.id, h))) && !Rr.every((Q) => cr.has(le(Q.id, h))),
                      onChange: () => Iv(h)
                    }
                  ),
                  /* @__PURE__ */ u("span", { children: ((K = y.find((Q) => Q.id === h)) == null ? void 0 : K.name) ?? h })
                ] }),
                render: (Q, Oe) => {
                  var ue;
                  return /* @__PURE__ */ u(
                    vu,
                    {
                      "aria-label": `${Oe.name} 使用 ${((ue = y.find((Mv) => Mv.id === h)) == null ? void 0 : ue.name) ?? h}`,
                      checked: cr.has(le(Oe.id, h)),
                      onChange: () => wv(Oe.id, h)
                    }
                  );
                }
              };
            })
          ]
        }
      ) }),
      /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "3. 采集流程与参数" }),
      /* @__PURE__ */ u(yu, { size: "small", items: [{
        key: "advanced-ids",
        label: "高级：原始 ID 与批量字段（兼容/粘贴）",
        children: /* @__PURE__ */ S(U, { wrap: !0, children: [
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "工作流 ID",
              placeholder: "工作流 ID",
              value: O ?? "",
              onChange: (h) => J(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            Lr,
            {
              "aria-label": "模板版本",
              min: 1,
              value: H,
              onChange: (h) => j(Number(h) || 1)
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "机台 ID 列表",
              placeholder: "机台 ID，逗号分隔",
              value: z.join(","),
              onChange: (h) => I(h.target.value.split(",").map((A) => A.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "文件配置 ID 列表",
              placeholder: "文件配置 ID，逗号分隔",
              value: b.join(","),
              onChange: (h) => q(h.target.value.split(",").map((A) => A.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "目标资源 ID 列表",
              placeholder: "目标资源 ID，逗号分隔",
              value: te.join(","),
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
              onChange: Pe,
              options: [{ value: "manual", label: "手动" }, { value: "schedule", label: "定时" }]
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "绑定 Cron",
              placeholder: "cron（定时策略）",
              value: ar,
              onChange: (h) => L(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "绑定时区",
              placeholder: "时区（可选，如 Asia/Shanghai）",
              value: ee,
              onChange: (h) => ae(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "来源资源模板",
              placeholder: "来源资源模板，{machine} 占位符",
              value: se,
              onChange: (h) => ve(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "运行参数",
              placeholder: "运行参数，如 lookbackDays=7;shift=day",
              value: Ze,
              onChange: (h) => er(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "例外规则",
              placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
              value: Ae,
              onChange: (h) => He(h.target.value)
            }
          )
        ] })
      }] })
    ] }),
    /* @__PURE__ */ S("div", { hidden: Ke !== 1, children: [
      /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "2. 预览并创建" }),
      /* @__PURE__ */ S(U, { wrap: !0, children: [
        /* @__PURE__ */ u(R, { size: "small", onClick: () => {
          I(p.map((h) => h.id)), q(y.map((h) => h.id));
        }, children: "全选范围" }),
        /* @__PURE__ */ u(R, { size: "small", onClick: () => {
          He([...Ve].filter((h) => !Te.includes(h)).join(",")), I([]), q([]);
        }, children: "清空范围" })
      ] }),
      /* @__PURE__ */ S(U, { wrap: !0, children: [
        /* @__PURE__ */ u(R, { type: "primary", loading: E, onClick: () => void qv(), children: "生成绑定" }),
        /* @__PURE__ */ u(R, { loading: E, onClick: () => void xv(), children: "预览绑定" })
      ] }),
      pe && /* @__PURE__ */ u(
        De,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "binding-preview-report",
          message: `批量预览：${pe.total} 组合，创建 ${pe.create}`,
          description: `冲突 ${((Zl = pe.conflicts) == null ? void 0 : Zl.length) ?? 0}；缺失 ${((eu = pe.missing) == null ? void 0 : eu.length) ?? 0}；错误 ${((ru = pe.errors) == null ? void 0 : ru.length) ?? 0}`
        }
      ),
      ((tu = pe == null ? void 0 : pe.items) == null ? void 0 : tu.length) > 0 && /* @__PURE__ */ u(
        je,
        {
          rowKey: "bindingId",
          size: "small",
          pagination: !1,
          "data-testid": "binding-preview-items",
          dataSource: pe.items,
          columns: zp
        }
      ),
      ir && /* @__PURE__ */ u(
        De,
        {
          type: (nu = ir.errors) != null && nu.length ? "warning" : "success",
          showIcon: !0,
          "data-testid": "import-preview-report",
          message: `导入预览：${ir.valid ?? 0}/${ir.total ?? 0} 行有效`,
          description: (ir.errors ?? []).map((h, A) => /* @__PURE__ */ S("div", { "data-testid": `import-error-row-${h.row}`, children: [
            "第 ",
            h.row,
            " 行：",
            h.message
          ] }, A))
        }
      )
    ] }),
    /* @__PURE__ */ S("div", { hidden: Ke !== 2, children: [
      /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "3. 批量导入机台（CSV）" }),
      /* @__PURE__ */ u(
        G.TextArea,
        {
          "aria-label": "机台 CSV",
          rows: 4,
          value: Z,
          placeholder: "id,name,endpoint,credentialId,group",
          onChange: (h) => he(h.target.value)
        }
      ),
      /* @__PURE__ */ u(R, { loading: E, onClick: () => void Ov(), children: "导入机台" }),
      /* @__PURE__ */ u(yu, { size: "small", items: [{
        key: "advanced-imports",
        label: "更多批量导入：文件格式、采集绑定、Excel 与配置包",
        children: /* @__PURE__ */ S(U, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
          /* @__PURE__ */ u(
            G.TextArea,
            {
              "aria-label": "文件配置 CSV",
              rows: 3,
              value: Ie,
              placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
              onChange: (h) => V(h.target.value)
            }
          ),
          /* @__PURE__ */ u(R, { loading: E, onClick: () => void Ev(), children: "导入文件配置" }),
          /* @__PURE__ */ u(
            G.TextArea,
            {
              "aria-label": "绑定 CSV",
              rows: 3,
              value: ke,
              placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
              onChange: (h) => ne(h.target.value)
            }
          ),
          /* @__PURE__ */ u(R, { loading: E, onClick: () => void Pv(), children: "预览导入" }),
          /* @__PURE__ */ u(R, { loading: E, onClick: () => void Rv(), children: "导入采集绑定" }),
          /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
          /* @__PURE__ */ S(U, { wrap: !0, children: [
            /* @__PURE__ */ u(
              st,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "机台 Excel 文件",
                beforeUpload: (h) => (dn("machines", h), !1),
                children: /* @__PURE__ */ u(R, { children: "机台 Excel" })
              }
            ),
            /* @__PURE__ */ u(
              st,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "文件配置 Excel 文件",
                beforeUpload: (h) => (dn("profiles", h), !1),
                children: /* @__PURE__ */ u(R, { children: "文件配置 Excel" })
              }
            ),
            /* @__PURE__ */ u(
              st,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "绑定 Excel 文件",
                beforeUpload: (h) => (dn("bindings", h), !1),
                children: /* @__PURE__ */ u(R, { children: "采集绑定 Excel" })
              }
            )
          ] }),
          /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
          /* @__PURE__ */ S(U, { wrap: !0, children: [
            /* @__PURE__ */ u(R, { onClick: () => void Nv(), children: "导出配置" }),
            /* @__PURE__ */ u(R, { loading: E, onClick: () => void Dv(), children: "导入配置" }),
            /* @__PURE__ */ u(
              st,
              {
                accept: ".json,application/json",
                showUploadList: !1,
                "aria-label": "上传配置文件",
                beforeUpload: (h) => ($v(h), !1),
                children: /* @__PURE__ */ u(R, { children: "上传配置文件" })
              }
            )
          ] }),
          pr && /* @__PURE__ */ u(
            De,
            {
              type: "warning",
              showIcon: !0,
              "data-testid": "config-import-report",
              message: `配置导入：工作流 ${pr.workflows ?? 0} · 机台 ${pr.machines ?? 0} · 资源 ${pr.resources ?? 0} · 绑定 ${pr.bindings ?? 0}`,
              description: pr.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : pr.message
            }
          ),
          (x == null ? void 0 : x.dependencies) && /* @__PURE__ */ u(
            De,
            {
              type: "info",
              showIcon: !0,
              "data-testid": "package-dependencies",
              message: `配置包 v${x.formatVersion ?? 1} · ${x.dependencies.length} 项依赖`,
              description: x.dependencies.map((h, A) => /* @__PURE__ */ S("div", { children: [
                h.kind,
                ": ",
                h.id,
                h.version ? ` @ ${h.version}` : ""
              ] }, A))
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "资源 ID 映射",
              placeholder: "旧资源ID=新资源ID，逗号或换行分隔",
              value: Y,
              onChange: (h) => qe(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "凭证别名映射",
              placeholder: "旧凭证ID=新凭证ID",
              value: oe,
              onChange: (h) => Ge(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G.TextArea,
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
    /* @__PURE__ */ S("div", { hidden: Ke !== 3, children: [
      /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "4. 已建立的采集配置" }),
      /* @__PURE__ */ S(U, { wrap: !0, children: [
        /* @__PURE__ */ u(
          Lr,
          {
            "aria-label": "升级到模板版本",
            min: 1,
            value: or,
            onChange: (h) => Ce(Number(h) || 1)
          }
        ),
        /* @__PURE__ */ u(R, { loading: E, onClick: () => void Av(), children: "升级当前工作流绑定版本" })
      ] }),
      /* @__PURE__ */ S($.Text, { type: "secondary", children: [
        "全局诊断：最近 ",
        ((au = _e == null ? void 0 : _e.runs) == null ? void 0 : au.length) ?? 0,
        " 次运行， 失败交付 ",
        ((_e == null ? void 0 : _e.deliveries) ?? []).filter((h) => h.status === "Failed").length,
        " 条（不按绑定归属拆分）"
      ] }),
      /* @__PURE__ */ u(
        G,
        {
          "aria-label": "绑定筛选",
          placeholder: "按绑定名称/ID筛选",
          value: ur,
          onChange: (h) => rr(h.target.value)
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
        je,
        {
          rowKey: "id",
          dataSource: t,
          pagination: {
            current: i + 1,
            pageSize: 20,
            total: a,
            showSizeChanger: !1,
            onChange: (h) => void fe(h - 1, ur)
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
              const K = A.trigger;
              return K ? K.kind === "schedule" ? `定时 ${K.cron ?? ""}`.trim() : K.kind === "file" ? "监听文件" : "手动" : "—";
            } },
            { title: "运行参数", key: "parameters", render: (h, A) => /* @__PURE__ */ u("span", { "data-testid": `binding-parameters-${A.id}`, children: Object.entries(A.parameters ?? {}).map(([K, Q]) => `${K}=${Q}`).join(";") || "—" }) },
            { title: "状态", dataIndex: "enabled", render: (h, A) => /* @__PURE__ */ S(U, { children: [
              /* @__PURE__ */ u(R, { size: "small", onClick: () => Cv(A), children: "编辑" }),
              /* @__PURE__ */ u(R, { size: "small", onClick: () => void Tv(A, !A.enabled), children: A.enabled ? "暂停" : "恢复" }),
              /* @__PURE__ */ u(R, { size: "small", onClick: () => void Yl(A, 7), children: "补采 7 天" }),
              /* @__PURE__ */ u(R, { size: "small", onClick: () => void Yl(A, 1), children: "运行" })
            ] }) },
            { title: "关联对象", key: "links", render: (h, A) => /* @__PURE__ */ S(U, { size: 2, children: [
              /* @__PURE__ */ u(R, { size: "small", onClick: () => {
                window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(A.workflowId)}`;
              }, children: "流程" }),
              /* @__PURE__ */ u(R, { size: "small", onClick: () => {
                window.location.href = `/industrial/machines?machineId=${encodeURIComponent(A.machineId)}`;
              }, children: "设备" }),
              /* @__PURE__ */ u(R, { size: "small", onClick: () => {
                window.location.href = `/industrial/file-profiles?profileId=${encodeURIComponent(A.fileProfileId)}`;
              }, children: "格式" }),
              /* @__PURE__ */ u(R, { size: "small", onClick: () => {
                window.location.href = `/industrial/executions?workflowId=${encodeURIComponent(A.workflowId)}`;
              }, children: "诊断" })
            ] }) },
            { title: "排障", key: "diagnostics", render: (h, A) => {
              const K = ((_e == null ? void 0 : _e.runs) ?? []).filter((Q) => Q.workflowId === A.workflowId);
              return /* @__PURE__ */ u($.Text, { style: { fontSize: 11 }, children: K.length ? `最近运行 ${K[0].status}` : "暂无运行" });
            } }
          ]
        }
      )
    ] }),
    /* @__PURE__ */ u(
      qr,
      {
        open: Qe !== null,
        "data-testid": "binding-create-confirm",
        title: "确认创建采集绑定",
        okText: "确认创建",
        cancelText: "取消",
        onCancel: () => rt(null),
        onOk: () => void kv(),
        width: 880,
        confirmLoading: E,
        children: Qe && /* @__PURE__ */ S(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(
            De,
            {
              type: "info",
              showIcon: !0,
              message: `即将创建 ${((iu = Qe.report) == null ? void 0 : iu.create) ?? 0} 条绑定，共 ${((su = Qe.report) == null ? void 0 : su.total) ?? 0} 个组合`,
              description: `冲突 ${((lu = (ou = Qe.report) == null ? void 0 : ou.conflicts) == null ? void 0 : lu.length) ?? 0}；缺失 ${((cu = (uu = Qe.report) == null ? void 0 : uu.missing) == null ? void 0 : cu.length) ?? 0}；错误 ${((fu = (du = Qe.report) == null ? void 0 : du.errors) == null ? void 0 : fu.length) ?? 0}`
            }
          ),
          /* @__PURE__ */ u(
            je,
            {
              rowKey: "bindingId",
              size: "small",
              pagination: !1,
              "data-testid": "binding-create-items",
              dataSource: ((hu = Qe.report) == null ? void 0 : hu.items) ?? [],
              columns: zp
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ u(
      qr,
      {
        open: re !== null,
        title: "编辑采集绑定",
        okText: "保存绑定",
        cancelText: "取消",
        onCancel: () => We(null),
        onOk: () => void Sv(),
        width: 720,
        confirmLoading: E,
        children: re && /* @__PURE__ */ S(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(X, { label: "绑定名称", required: !0, children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "绑定名称",
              value: re.name ?? "",
              onChange: (h) => We({ ...re, name: h.target.value })
            }
          ) }),
          /* @__PURE__ */ S(U, { children: [
            /* @__PURE__ */ u(X, { label: "工作流", children: /* @__PURE__ */ u(
              ge,
              {
                "aria-label": "编辑工作流",
                value: re.workflowId || void 0,
                showSearch: !0,
                optionFilterProp: "label",
                onChange: (h) => We({ ...re, workflowId: h }),
                options: m.map((h) => ({ value: h.workflowId, label: `${h.name} (v${h.version})` }))
              }
            ) }),
            /* @__PURE__ */ u(X, { label: "工作流版本", children: /* @__PURE__ */ u(
              Lr,
              {
                "aria-label": "编辑工作流版本",
                min: 1,
                value: Number(re.workflowVersion) || 1,
                onChange: (h) => We({
                  ...re,
                  workflowVersion: Number(h) || 1
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(X, { label: "机台", children: /* @__PURE__ */ u(
            ge,
            {
              "aria-label": "编辑机台",
              value: re.machineId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: p.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => We({ ...re, machineId: h })
            }
          ) }),
          /* @__PURE__ */ S(U, { children: [
            /* @__PURE__ */ u(X, { label: "文件配置", children: /* @__PURE__ */ u(
              ge,
              {
                "aria-label": "编辑文件格式",
                value: re.fileProfileId || void 0,
                showSearch: !0,
                optionFilterProp: "label",
                options: y.map((h) => ({ value: h.id, label: h.name })),
                onChange: (h) => We({ ...re, fileProfileId: h })
              }
            ) }),
            /* @__PURE__ */ u(X, { label: "格式版本锁定", hint: "0 表示跟随当前版本", children: /* @__PURE__ */ u(
              Lr,
              {
                "aria-label": "文件格式版本锁定",
                min: 0,
                value: Number(re.fileProfileVersion) || 0,
                onChange: (h) => We({
                  ...re,
                  fileProfileVersion: Number(h) || 0
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(X, { label: "来源资源", children: /* @__PURE__ */ u(
            ge,
            {
              "aria-label": "编辑来源资源",
              value: re.sourceResourceId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: T.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => We({ ...re, sourceResourceId: h })
            }
          ) }),
          /* @__PURE__ */ u(X, { label: "目标资源", hint: "同一批记录可以交付到多个目标", children: /* @__PURE__ */ u(
            ge,
            {
              "aria-label": "编辑目标资源",
              mode: "multiple",
              optionFilterProp: "label",
              value: re.targetResourceIds ?? [],
              options: T.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => We({ ...re, targetResourceIds: h })
            }
          ) }),
          /* @__PURE__ */ S(U, { children: [
            /* @__PURE__ */ u(X, { label: "触发策略", children: /* @__PURE__ */ u(
              ge,
              {
                "aria-label": "编辑触发策略",
                value: ((pu = re.trigger) == null ? void 0 : pu.kind) ?? "manual",
                showSearch: !0,
                optionFilterProp: "label",
                onChange: (h) => We({
                  ...re,
                  trigger: { ...re.trigger, kind: h }
                }),
                options: [
                  { value: "manual", label: "手动" },
                  { value: "schedule", label: "定时" },
                  { value: "event", label: "事件" },
                  { value: "file", label: "监听文件" }
                ]
              }
            ) }),
            /* @__PURE__ */ u(X, { label: "Cron", children: /* @__PURE__ */ u(
              G,
              {
                "aria-label": "编辑 Cron",
                value: ((gu = re.trigger) == null ? void 0 : gu.cron) ?? "",
                placeholder: "定时策略的 cron",
                onChange: (h) => We({
                  ...re,
                  trigger: { ...re.trigger, cron: h.target.value || null }
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(X, { label: "运行参数", hint: "key=value，多个用分号分隔", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "编辑运行参数",
              value: Vr,
              placeholder: "key=value;key2=value2",
              onChange: (h) => It(h.target.value)
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ S("div", { hidden: Ke !== 4, children: [
      /* @__PURE__ */ u($.Title, { level: 5, style: { margin: 0 }, children: "5. 业务日期（维护与重开）" }),
      /* @__PURE__ */ u($.Text, { type: "secondary", style: { display: "block" }, children: "机台停机或上游没有文件时，把该业务日标记为维护而不是失败；迟到文件到达后可重开该日期。" }),
      /* @__PURE__ */ S(U, { wrap: !0, children: [
        /* @__PURE__ */ u(X, { label: "绑定", children: /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "维护绑定",
            allowClear: !0,
            placeholder: "搜索绑定（服务端按名称/ID）",
            value: Hr,
            style: { minWidth: 220 },
            showSearch: !0,
            filterOption: !1,
            onSearch: (h) => void Se(h),
            onChange: (h) => ln(h ?? void 0),
            options: Array.from(new Map(
              [...t, ...c].map((h) => [h.id, h])
            ).values()).map((h) => ({ value: h.id, label: `${h.name} (${h.id})` }))
          }
        ) }),
        /* @__PURE__ */ u(X, { label: "业务日期", children: /* @__PURE__ */ u(
          G,
          {
            "aria-label": "维护日期",
            placeholder: "yyyy-MM-dd",
            value: Wr,
            onChange: (h) => un(h.target.value)
          }
        ) }),
        /* @__PURE__ */ u(X, { label: "原因", children: /* @__PURE__ */ u(
          G,
          {
            "aria-label": "维护原因",
            value: tt,
            onChange: (h) => St(h.target.value)
          }
        ) }),
        /* @__PURE__ */ S(U, { align: "end", children: [
          /* @__PURE__ */ u(
            R,
            {
              size: "small",
              loading: E,
              onClick: () => void Wl("industrial/mark-date-maintenance"),
              children: "标记维护日"
            }
          ),
          /* @__PURE__ */ u(
            R,
            {
              size: "small",
              loading: E,
              onClick: () => void Wl("industrial/reopen-date"),
              children: "重开日期"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
const JI = ["sqlite", "sqlserver", "postgresql", "mysql"];
function XI({ ctx: e }) {
  const [r, t] = C([]), [n, a] = C(""), [s, i] = C([]), [o, l] = C(""), [d, c] = C([]), [f, p] = C([]), [v, y] = C(0), [g, m] = C(null), [P, T] = C(!1);
  Ne(() => {
    (async () => {
      try {
        const I = ql(await e.hubQuery("industrial/resources")).filter((b) => JI.includes(b.type));
        t(I), a((b) => {
          var q;
          return b || ((q = I[0]) == null ? void 0 : q.id) || "";
        });
      } catch (I) {
        m(I instanceof Error ? I.message : String(I));
      }
    })();
  }, [e]);
  const F = B(async (I, b, q) => {
    var O;
    if (I) {
      T(!0), m(null);
      try {
        const J = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `target-${Date.now()}`;
        await e.hubCommand("industrial/target-browse", {
          requestId: J,
          resourceId: I,
          table: b,
          offset: q
        });
        const H = await e.hubQuery(`industrial/preview-result/${J}`), j = (H == null ? void 0 : H.data) ?? H;
        if (i(Array.isArray(j.tables) ? j.tables : []), c(Array.isArray(j.columns) ? j.columns : []), p(Array.isArray(j.rows) ? j.rows : []), y(q), b) l(b);
        else if ((O = j.tables) != null && O.length) {
          const se = j.tables.includes("records") ? "records" : j.tables[0];
          l(se), await F(I, se, 0);
        }
      } catch (J) {
        const H = J instanceof Error ? J.message : String(J);
        !H.includes("Failed to fetch") && H !== "The operation was aborted." && m(H);
      } finally {
        T(!1);
      }
    }
  }, [e]), z = Be(F);
  return z.current = F, Ne(() => {
    n && z.current(n, "", 0);
  }, [n]), /* @__PURE__ */ S(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    g && /* @__PURE__ */ u(De, { type: "error", showIcon: !0, message: g }),
    r.length === 0 ? /* @__PURE__ */ u(
      De,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可浏览的数据库目标",
        description: "先创建 SQLite / SQL Server / PostgreSQL / MySQL 目标资源。",
        action: /* @__PURE__ */ u(R, { size: "small", onClick: () => {
          var I;
          return (I = e.navigate) == null ? void 0 : I.call(e, "/industrial/resources");
        }, children: "打开资源管理" })
      }
    ) : /* @__PURE__ */ S(Ir, { children: [
      /* @__PURE__ */ S(U, { wrap: !0, children: [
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
            onChange: (I) => void F(n, I, 0),
            options: s.map((I) => ({ value: I, label: I }))
          }
        ),
        /* @__PURE__ */ u(R, { loading: P, onClick: () => void F(n, o, v), children: "刷新" })
      ] }),
      /* @__PURE__ */ S(U, { wrap: !0, children: [
        /* @__PURE__ */ u(
          R,
          {
            size: "small",
            disabled: v === 0,
            onClick: () => void F(n, o, Math.max(0, v - 200)),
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
          R,
          {
            size: "small",
            disabled: f.length < 200,
            onClick: () => void F(n, o, v + 200),
            children: "下一页"
          }
        )
      ] }),
      /* @__PURE__ */ u(
        je,
        {
          rowKey: (I, b) => String(b),
          size: "small",
          loading: P,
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
const ZI = `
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
function eC(e) {
  Fv(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = ZI, document.head.appendChild(r));
  const t = ({ ctx: s }) => gl(EI, { ctx: s });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (s, i) => {
    const o = ({ block: l, ctx: d }) => gl(i, { block: l, ctx: d });
    return o.displayName = s, e.blocks.register(s, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", RI),
    n("industrial-resource-console", AI),
    n("industrial-credential-console", NI),
    n("industrial-execution-center", DI),
    n("industrial-file-details", FI),
    n("industrial-machine-console", jI),
    n("industrial-collection-wizard", zI),
    n("industrial-file-profiles", WI),
    n("industrial-binding-console", YI),
    n("industrial-target-browser", XI)
  ];
  return () => {
    for (const s of a) s == null || s();
    r == null || r.remove();
  };
}
export {
  Ey as g,
  eC as r
};
