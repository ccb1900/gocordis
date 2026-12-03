let at = null;
function kv(e) {
  at = e;
}
function ir() {
  if (!at && typeof globalThis < "u" && (at = globalThis.__CORDIS_CONSOLE ?? null), !at)
    throw new Error("[industrial-designer] console facade is not available");
  return at;
}
const u = (...e) => ir().jsxRuntime.jsx(...e), _ = (...e) => ir().jsxRuntime.jsxs(...e), kr = (e) => ir().jsxRuntime.jsx(ir().jsxRuntime.Fragment, e), dl = (...e) => ir().React.createElement(...e), B = (...e) => ir().React.useCallback(...e), Ne = (...e) => ir().React.useEffect(...e), Dr = (...e) => ir().React.useMemo(...e), Ve = (...e) => ir().React.useRef(...e), C = (...e) => ir().React.useState(...e), xe = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, s) => a == null ? void 0 : a[s], ir().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return dl(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, Me = xe("Alert"), E = xe("Button"), cu = xe("Checkbox"), du = xe("Collapse"), fu = xe("Divider"), Tv = xe("Drawer"), Ev = xe("Dropdown"), _r = xe("Empty"), fl = Object.assign(xe("Form"), {
  Item: xe("Form.Item"),
  useForm: (...e) => ir().antd.Form.useForm(...e)
}), G = Object.assign(xe("Input"), {
  Number: xe("InputNumber"),
  TextArea: xe("Input.TextArea"),
  Password: xe("Input.Password")
}), zr = xe("InputNumber"), Rv = Object.assign(xe("Layout"), {
  Header: xe("Layout.Header"),
  Content: xe("Layout.Content")
}), Rr = xe("Modal"), pe = xe("Select"), z = xe("Space"), Dp = xe("Spin"), ht = xe("Switch"), Be = xe("Table"), rr = xe("Tag"), it = xe("Upload"), N = Object.assign(xe("Typography"), {
  Title: xe("Typography.Title"),
  Text: xe("Typography.Text"),
  Paragraph: xe("Typography.Paragraph")
}), xv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = ir().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), Mp = 148, Fp = 46, hu = {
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
}, pu = (e) => hu[e] ?? hu[e.split(".")[0]] ?? "#4d6bfe";
function Lp(e) {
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
          fill: pu(l),
          stroke: s.has(i.id) ? "#ff4d4f" : d ? "#111111" : pu(l),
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
      id: Lp(i),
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
const st = 20;
function jp(e, r, t) {
  const n = t && t.length > 0 ? new Set(t) : null, a = {};
  for (const s of e.nodes) {
    if (!r.has(s.id) || n && !n.has(s.id)) continue;
    const i = s.style.x, o = s.style.y;
    typeof i == "number" && typeof o == "number" && (a[s.id] = {
      x: Math.round(i / st) * st,
      y: Math.round(o / st) * st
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
        size: [Mp, Fp],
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
      { type: "grid-line", size: st, stroke: "#e8edf4" },
      { type: "minimap", size: [180, 110], position: "right-bottom" },
      { type: "snapline", lineWidth: 1, stroke: "#4d6bfe" }
    ],
    behaviors: zp()
  };
}
const Ov = "__industrial_drag_target__", Nv = "__industrial_connect_source__", ln = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, gu = (e, r) => {
  var c, f;
  if (r.targetType !== "node" || !((c = r.target) != null && c.id)) return !1;
  const t = ((f = e.gestureOrigin) == null ? void 0 : f.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((p) => String(p.id) === n), s = a == null ? void 0 : a.style;
  if (typeof (s == null ? void 0 : s.x) != "number" || typeof s.y != "number") return !1;
  const [i, o] = e.graph.getCanvasByClient([t.x, t.y]), l = Math.abs(i - s.x), d = Math.abs(o - s.y);
  return Math.abs(l - Mp / 2) <= 14 && d <= Fp / 2 + 10;
};
function zp(e = {}) {
  const r = e.connectionState ?? { armed: !1 }, t = (n) => {
    var l;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const s = Array.isArray(n) ? n : n ? [String(n)] : void 0, i = a.getNodeData().map((d) => ({
      id: String(d.id),
      data: d.data ?? {},
      style: d.style ?? {}
    })), o = jp(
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
      enable: (n) => n.targetType === "canvas" || ln(e, n),
      range: 0.9
    },
    {
      type: "drag-element",
      state: Ov,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !gu(e, n) && !ln(e, n),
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
      enable: (n) => ln(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : gu(e, n) ? (r.armed = !0, !0) : !1,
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
const $v = (e) => {
  var t;
  const r = e;
  return (r == null ? void 0 : r.targetType) === "node" ? (t = r.target) == null ? void 0 : t.id : void 0;
};
function Dv(e) {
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
    onDuplicateNode: m,
    onDeleteEdgeById: g
  } = e, y = Ve(null), R = Ve(null), T = Ve(!1), F = Ve(!1), U = Ve({ armed: !1 }), I = Ve(null), [b, S] = C(null), $ = Ve({ onSelect: i, onDropNode: o, onCreateEdge: l, onPositions: d });
  $.current = { onSelect: i, onDropNode: o, onCreateEdge: l, onPositions: d, onSelectIds: c, onSelectEdge: p };
  const Y = a.length ? a : n ? [n] : [], V = Dr(
    () => Pv(r, t, Y, s),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, s]
  ), j = Ve(V);
  j.current = V;
  const te = Ve(/* @__PURE__ */ new Set());
  te.current = new Set(r.nodes.map((O) => O.id)), Ne(() => {
    const O = (oe) => {
      oe.code === "Space" && !oe.repeat && (F.current = !0);
    }, J = (oe) => {
      oe.code === "Space" && (F.current = !1);
    }, ge = () => {
      F.current = !1;
    };
    return window.addEventListener("keydown", O), window.addEventListener("keyup", J), window.addEventListener("blur", ge), () => {
      window.removeEventListener("keydown", O), window.removeEventListener("keyup", J), window.removeEventListener("blur", ge);
    };
  }, []), Ne(() => {
    const O = y.current;
    if (!O || T.current) return;
    let J = !1;
    return import("./esm-n5hYap0V.js").then(({ Graph: ge }) => {
      if (J || !y.current || T.current) return;
      const oe = Av(j.current, O), D = new ge({
        ...oe,
        behaviors: zp({
          graph: {
            getNodeData: () => {
              var x;
              return ((x = R.current) == null ? void 0 : x.getNodeData()) ?? [];
            },
            getCanvasByClient: (x) => {
              var W;
              const k = ((W = R.current) == null ? void 0 : W.getCanvasByClient(x)) ?? x;
              return [k[0], k[1]];
            }
          },
          isPanModifier: () => F.current,
          gestureOrigin: () => I.current,
          connectionState: U.current,
          allowedIds: () => te.current,
          onPositions: (x) => $.current.onPositions(x),
          onSelectIds: (x) => c == null ? void 0 : c(x),
          onCreateEdge: (x, k) => $.current.onCreateEdge(x, k)
        })
      });
      D.on("node:click", (x) => {
        const k = $v(x);
        k && $.current.onSelect(k);
      }), D.on("edge:click", (x) => {
        var W, qe, ne;
        const k = x;
        (ne = (qe = $.current).onSelectEdge) == null || ne.call(qe, ((W = k.target) == null ? void 0 : W.id) ?? null);
      }), D.on("node:contextmenu", (x) => {
        var W, qe, ne;
        const k = x;
        (W = k.target) != null && W.id && S({
          x: ((qe = k.client) == null ? void 0 : qe.x) ?? 0,
          y: ((ne = k.client) == null ? void 0 : ne.y) ?? 0,
          type: "node",
          id: k.target.id
        });
      }), D.on("edge:contextmenu", (x) => {
        var W, qe, ne;
        const k = x;
        (W = k.target) != null && W.id && S({
          x: ((qe = k.client) == null ? void 0 : qe.x) ?? 0,
          y: ((ne = k.client) == null ? void 0 : ne.y) ?? 0,
          type: "edge",
          id: k.target.id
        });
      }), D.on("canvas:click", () => $.current.onSelect(null)), D.on("pointerdown", (x) => {
        const k = x;
        I.current = k.client ? { x: k.client.x, y: k.client.y } : null;
      }), D.on("pointerup", () => {
        queueMicrotask(() => {
          U.current.armed = !1, I.current = null;
        });
      }), R.current = D, O.__industrialGraph = D, f == null || f(D), T.current = !0, D.render();
    }), () => {
      J = !0;
    };
  }, []), Ne(() => {
    const O = R.current;
    !O || !T.current || (O.setData(V), O.draw());
  }, [V]), Ne(() => () => {
    var O;
    (O = R.current) == null || O.destroy(), R.current = null, T.current = !1;
  }, []);
  const fe = () => {
    const O = R.current;
    if (!O) return;
    const J = O.getNodeData().map((oe) => ({
      id: String(oe.id),
      data: oe.data ?? {},
      style: oe.style ?? {}
    })), ge = jp({ nodes: J }, te.current);
    $.current.onPositions(ge);
  };
  return /* @__PURE__ */ u("div", { className: "industrial-canvas-wrap", children: /* @__PURE__ */ _("div", { className: "industrial-graph", children: [
    /* @__PURE__ */ u(
      "div",
      {
        ref: y,
        className: "industrial-graph-host",
        onDragOver: (O) => O.preventDefault(),
        onDrop: (O) => {
          O.preventDefault();
          const J = O.dataTransfer.getData("application/x-industrial-node") || O.dataTransfer.getData("text/plain");
          if (!J) return;
          const ge = R.current, oe = y.current;
          if (!ge || !oe) return;
          const D = oe.getBoundingClientRect(), x = ge.getCanvasByViewport([
            O.clientX - D.left,
            O.clientY - D.top
          ]);
          $.current.onDropNode(J, x[0], x[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    b && /* @__PURE__ */ u("div", { className: "industrial-context-menu", style: { left: b.x, top: b.y }, children: b.type === "node" ? /* @__PURE__ */ _(kr, { children: [
      /* @__PURE__ */ u(
        E,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            m == null || m(b.id), S(null);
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
            v == null || v(b.id), S(null);
          },
          children: "删除节点"
        }
      )
    ] }) : /* @__PURE__ */ _(kr, { children: [
      /* @__PURE__ */ u(
        E,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            p == null || p(b.id), S(null);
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
            g == null || g(b.id), S(null);
          },
          children: "删除连线"
        }
      )
    ] }) }),
    /* @__PURE__ */ _("div", { className: "industrial-graph-hint", children: [
      "红色节点=最近运行失败 · Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-snap", onClick: fe, children: "对齐到网格" })
    ] })
  ] }) });
}
function Mv({ descriptors: e, loading: r, error: t, onAdd: n }) {
  const a = /* @__PURE__ */ new Map();
  for (const i of e) {
    const o = i.category.split(".")[0] || "General", l = a.get(o) ?? [];
    l.push(i), a.set(o, l);
  }
  const s = (i, o) => {
    i.dataTransfer.setData("application/x-industrial-node", o.nodeTypeId), i.dataTransfer.setData("text/plain", o.nodeTypeId), i.dataTransfer.effectAllowed = "copy";
  };
  return /* @__PURE__ */ _("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ u(N.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ u(Dp, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ u(N.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ u(_r, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([i, o]) => /* @__PURE__ */ _("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ u(N.Text, { strong: !0, style: { fontSize: 12 }, children: i }),
      o.map((l) => /* @__PURE__ */ _(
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
            /* @__PURE__ */ _("div", { className: "industrial-palette-node-meta", children: [
              /* @__PURE__ */ u(rr, { bordered: !1, color: "blue", children: l.version }),
              /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 11 }, children: l.nodeTypeId })
            ] }),
            /* @__PURE__ */ _("div", { className: "industrial-palette-node-ports", children: [
              l.inputs.map((d) => /* @__PURE__ */ _(rr, { bordered: !1, color: "default", children: [
                "in ",
                d.name,
                ": ",
                d.type
              ] }, `in-${d.name}`)),
              l.outputs.map((d) => /* @__PURE__ */ _(rr, { bordered: !1, color: "green", children: [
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
const Pt = (e = "daily-collection") => ({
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
function un(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: Fv(e), x: t, y: n };
}
function gr(e, r) {
  return e.get(r);
}
function At(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function wl(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function qt(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (wl(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const er = (e, r, t) => ({ path: e, code: r, message: t });
function Bp(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function Lv(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((c) => c.id === r.source), s = e.nodes.find((c) => c.id === r.target);
  if (!a || !s)
    return { definition: e, issue: er(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((c) => Bp(c, r)))
    return { definition: e };
  const i = gr(t, a.type), o = gr(t, s.type);
  if (!i || !o)
    return { definition: e, issue: er(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const l = At(i, r.sourcePort, "outputs"), d = At(o, r.targetPort, "inputs");
  return !l || !d ? { definition: e, issue: er(n, "PORT_MISSING", "declared port does not exist") } : wl(l.type, d.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: er(
      n,
      "PORT_TYPE_INCOMPATIBLE",
      `${l.type} → ${d.type} is not a legal connection`
    )
  };
}
function cn(e, r) {
  return {
    ...e,
    nodes: e.nodes.filter((t) => t.id !== r),
    edges: e.edges.filter((t) => t.source !== r && t.target !== r)
  };
}
function dn(e, r) {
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
function fn(e, r) {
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
function vu(e, r, t) {
  const n = [];
  e.workflowId.trim() || n.push(er("workflow", "INVALID_IDENTITY", "workflowId is required")), e.version < 1 && n.push(er("workflow", "INVALID_VERSION", "version must be positive"));
  const a = /* @__PURE__ */ new Map();
  for (const o of e.nodes)
    a.has(o.id) && n.push(er(`nodes.${o.id}`, "DUPLICATE_NODE_ID", `duplicate node '${o.id}'`)), a.set(o.id, o);
  const s = /* @__PURE__ */ new Map();
  for (const o of e.nodes) {
    const l = gr(r, o.type);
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
    const v = At(f, o.sourcePort, "outputs"), m = At(p, o.targetPort, "inputs");
    if (!v || !m) {
      n.push(er(`edges.${l}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    wl(v.type, m.type) || n.push(er(
      `edges.${l}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${v.type} → ${m.type} is not a legal connection`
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
function Uv(e) {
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
function mu(e) {
  const r = {}, t = [];
  for (const n of e) {
    const a = n.key.trim();
    a && (Object.prototype.hasOwnProperty.call(r, a) && t.push(a), r[a] = n.value);
  }
  return { record: r, duplicateKeys: t };
}
function St(e) {
  if (!Array.isArray(e)) return [];
  const r = /* @__PURE__ */ new Set(), t = [];
  for (const n of e) {
    if (typeof n != "string") continue;
    const a = n.trim();
    !a || r.has(a) || (r.add(a), t.push(a));
  }
  return t;
}
function Gv(e, r) {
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
  const i = JSON.stringify(e ?? {}), [o, l] = C(() => pl(e)), [d, c] = C(i);
  Ne(() => {
    i !== d && (l(pl(e)), c(i));
  }, [i, d, e]);
  const f = (v) => {
    l(v), r == null || r(mu(v).record);
  }, { duplicateKeys: p } = mu(o);
  return /* @__PURE__ */ _("div", { "data-testid": s, className: "industrial-kv-editor", children: [
    o.length > 0 && /* @__PURE__ */ _("div", { className: "industrial-kv-header", "aria-hidden": "true", children: [
      /* @__PURE__ */ u("span", { children: n }),
      /* @__PURE__ */ u("span", { children: a }),
      /* @__PURE__ */ u("span", {})
    ] }),
    o.map((v, m) => /* @__PURE__ */ _("div", { className: "industrial-kv-row", children: [
      /* @__PURE__ */ u(
        G,
        {
          "aria-label": `${n} ${m + 1}`,
          value: v.key,
          placeholder: n,
          onChange: (g) => f(o.map((y, R) => R === m ? { ...y, key: g.target.value } : y))
        }
      ),
      t && t.length > 0 ? /* @__PURE__ */ u(
        pe,
        {
          "aria-label": `${a} ${m + 1}`,
          value: v.value || void 0,
          placeholder: a,
          options: t.map((g) => ({ label: g, value: g })),
          onChange: (g) => f(o.map((y, R) => R === m ? { ...y, value: g ?? "" } : y))
        }
      ) : /* @__PURE__ */ u(
        G,
        {
          "aria-label": `${a} ${m + 1}`,
          value: v.value,
          placeholder: a,
          onChange: (g) => f(o.map((y, R) => R === m ? { ...y, value: g.target.value } : y))
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除 ${m + 1}`,
          onClick: () => f(o.filter((g, y) => y !== m)),
          children: "删"
        }
      )
    ] }, m)),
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
    p.length > 0 && /* @__PURE__ */ _(N.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      p.join("、")
    ] })
  ] });
}
function Kv({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(St(e)), [s, i] = C(() => St(e)), [o, l] = C(a);
  Ne(() => {
    a !== o && (i(St(e)), l(a));
  }, [a, o, e]);
  const d = (c) => {
    i(c), r == null || r(St(c));
  };
  return /* @__PURE__ */ _("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ u("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((c) => /* @__PURE__ */ u("option", { value: c }, c)) }),
    s.map((c, f) => /* @__PURE__ */ _("div", { className: "industrial-list-row", children: [
      /* @__PURE__ */ u(
        G,
        {
          "aria-label": `字段 ${f + 1}`,
          value: c,
          list: `${n ?? "list"}-suggestions`,
          onChange: (p) => d(s.map((v, m) => m === f ? p.target.value : v))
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
    s.length === 0 && /* @__PURE__ */ u(N.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function Vv({ value: e, onChange: r }) {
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
  return /* @__PURE__ */ _("div", { children: [
    /* @__PURE__ */ u(G.TextArea, { rows: 5, value: n, onChange: (l) => o(l.target.value) }),
    s && /* @__PURE__ */ u(N.Text, { type: "danger", style: { fontSize: 11 }, children: s })
  ] });
}
function Hv({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: s }) {
  const i = t.filter((l) => l.enabled !== !1 && (!n || l.type === n)).map((l) => ({
    value: l.id,
    label: `${l.name} (${l.type})`
  })), o = t.find((l) => l.id === e);
  return /* @__PURE__ */ _("div", { children: [
    /* @__PURE__ */ u(
      pe,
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
    o && /* @__PURE__ */ _(
      N.Text,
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
        pe,
        {
          allowClear: !0,
          options: (r.enum ?? []).map((c) => ({ label: String(c), value: c }))
        }
      );
      break;
    case "number":
      l = /* @__PURE__ */ u(zr, { style: { width: "100%" } });
      break;
    case "boolean":
      l = /* @__PURE__ */ u(ht, {}), d = "checked";
      break;
    case "key-value":
      l = /* @__PURE__ */ u(
        gl,
        {
          testId: `field-${e}`,
          valueOptions: Uv(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      l = /* @__PURE__ */ u(Kv, { testId: `field-${e}`, suggestions: Gv(s, i) });
      break;
    case "json":
      l = /* @__PURE__ */ u(Vv, {});
      break;
    default:
      l = /* @__PURE__ */ u(G, { placeholder: r.description });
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
    onCreateResource: m,
    selectedEdgeId: g,
    sampleLines: y
  } = e, [R] = fl.useForm(), [T, F] = C("{}"), [U, I] = C(null), [b, S] = C(), [$, Y] = C(), [V, j] = C(!1), [te, fe] = C(!1);
  Ne(() => {
    R.setFieldsValue((r == null ? void 0 : r.config) ?? {}), F(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), I(null);
  }, [R, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const se = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), O = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), J = () => {
    if (O.length > 0) {
      R.validateFields().then((x) => l(jv((r == null ? void 0 : r.config) ?? {}, x)));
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
  }, oe = (r && !V ? a.map((x, k) => ({ edge: x, index: k })).filter(({ edge: x }) => x.source === r.id || x.target === r.id) : a.map((x, k) => ({ edge: x, index: k }))).map(({ edge: x, index: k }) => ({
    ...x,
    index: k,
    key: `${k}:${x.source}->${x.target}`
  })), D = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (x, k) => /* @__PURE__ */ u(
        pe,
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
      render: (x, k) => /* @__PURE__ */ u(
        pe,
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
      render: (x, k) => {
        const W = s.get(k.source), qe = s.get(k.target);
        return /* @__PURE__ */ _("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ u(
            pe,
            {
              size: "small",
              value: k.sourcePort,
              style: { width: 110 },
              onChange: (ne) => p(k.index, { ...k, sourcePort: ne }),
              options: ((W == null ? void 0 : W.outputs) ?? []).map((ne) => ({ label: `${ne.name} (${ne.type})`, value: ne.name }))
            }
          ),
          /* @__PURE__ */ u(
            pe,
            {
              size: "small",
              value: k.targetPort,
              style: { width: 110 },
              onChange: (ne) => p(k.index, { ...k, targetPort: ne }),
              options: ((qe == null ? void 0 : qe.inputs) ?? []).map((ne) => ({ label: `${ne.name} (${ne.type})`, value: ne.name }))
            }
          )
        ] });
      }
    },
    {
      title: "",
      key: "actions",
      width: 44,
      render: (x, k) => /* @__PURE__ */ u(E, { danger: !0, size: "small", type: "text", onClick: () => c(k.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ _("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ u(_r, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ _(kr, { children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ u(N.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ _(z, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ u(rr, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ _(rr, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((x) => /* @__PURE__ */ _(rr, { color: x.required ? "red" : "default", children: [
          "输入 ",
          x.name,
          " · ",
          x.type
        ] }, `in-${x.name}`)),
        t == null ? void 0 : t.outputs.map((x) => /* @__PURE__ */ _(rr, { color: "green", children: [
          "输出 ",
          x.name,
          " · ",
          x.type
        ] }, `out-${x.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && y && y.length > 0 && /* @__PURE__ */ _(kr, { children: [
        /* @__PURE__ */ u(N.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ u("pre", { className: "industrial-sample-preview", children: y.join(`
`) })
      ] }),
      /* @__PURE__ */ u(fl, { form: R, layout: "vertical", size: "small", style: { marginTop: 12 }, children: O.map(([x, k]) => /* @__PURE__ */ u(
        Wv,
        {
          name: x,
          schema: k,
          required: se.has(x),
          resources: i,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: m
        },
        x
      )) }),
      O.length === 0 && /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ u(E, { type: "link", size: "small", onClick: () => fe((x) => !x), children: te ? "收起高级配置" : "高级配置" }),
      te && /* @__PURE__ */ _(kr, { children: [
        /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ u(
          G.TextArea,
          {
            rows: 8,
            value: T,
            style: { marginTop: 6 },
            onChange: (x) => F(x.target.value)
          }
        ),
        U && /* @__PURE__ */ u(N.Text, { type: "danger", style: { fontSize: 12 }, children: U }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ _(N.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ u(E, { type: "primary", block: !0, onClick: J, children: "应用配置" }),
      /* @__PURE__ */ u(E, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: d, children: "删除节点" })
    ] }),
    g && (() => {
      const x = a.findIndex((W) => `e:${W.source}:${W.sourcePort}>${W.target}:${W.targetPort}` === g);
      if (x < 0) return null;
      const k = a[x];
      return /* @__PURE__ */ u(
        Me,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${k.source}.${k.sourcePort} → ${k.target}.${k.targetPort}`,
          description: /* @__PURE__ */ u(E, { size: "small", danger: !0, onClick: () => c(x), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ _(fu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      oe.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ u(E, { type: "link", size: "small", onClick: () => j((x) => !x), children: V ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ _(z, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ u(
        pe,
        {
          "aria-label": "连线起点",
          allowClear: !0,
          showSearch: !0,
          optionFilterProp: "label",
          placeholder: "起点节点",
          value: b || void 0,
          onChange: (x) => S(x || void 0),
          options: n.map((x) => ({ value: x.id, label: x.id }))
        }
      ),
      /* @__PURE__ */ u(
        pe,
        {
          "aria-label": "连线终点",
          allowClear: !0,
          showSearch: !0,
          optionFilterProp: "label",
          placeholder: "终点节点",
          value: $ || void 0,
          onChange: (x) => Y(x || void 0),
          options: n.map((x) => ({ value: x.id, label: x.id }))
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          disabled: !b || !$ || b === $,
          onClick: () => {
            b && $ && f(b, $);
          },
          children: "添加连线"
        }
      )
    ] }),
    a.length === 0 ? /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ u(Be, { size: "small", columns: D, dataSource: oe, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ _(kr, { children: [
      /* @__PURE__ */ _(fu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((x, k) => /* @__PURE__ */ _("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ u(rr, { color: "red", children: x.code }),
        /* @__PURE__ */ _(
          N.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const W = /^nodes\.([^.]+)/.exec(x.path);
              W && v(W[1]);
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
const we = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, ze = (e) => Array.isArray(e) ? e : [], M = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", Re = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, w = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function Ye(e) {
  const r = we(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new Jv(`${r.code}: ${r.message}`);
  return e;
}
function Xv(e) {
  const r = M(e).trim().toLowerCase();
  return Yv.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function Zv(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = we(e), t = M(w(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: Xv(w(r, "type", "portType", "dataType")),
    required: w(r, "required", "isRequired") === !0
  } : null;
}
function yu(e) {
  const r = ze(e).map(Zv).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const em = (e) => {
  const r = we(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function rm(e) {
  const r = we(e), t = M(w(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: M(w(r, "name", "title"), t),
    description: M(w(r, "description", "desc")),
    category: M(w(r, "category", "group"), "General"),
    icon: M(w(r, "icon"), "AppstoreOutlined"),
    version: M(w(r, "version"), "1.0.0"),
    inputs: yu(w(r, "inputs", "inputPorts", "input_ports")),
    outputs: yu(w(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: em(w(r, "configurationSchema", "configSchema", "schema")),
    activityType: M(w(r, "activityType", "activity_type")),
    dependencies: ze(w(r, "dependencies")).map((n) => M(n)).filter(Boolean)
  } : null;
}
function Gp(e) {
  const r = Ye(e), t = Array.isArray(r) ? r : ze(w(we(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(rm).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function _l(e) {
  const r = Ye(e), t = Array.isArray(r) ? r : ze(w(we(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const s = we(a), i = M(w(s, "id")).trim();
    return !i || n.has(i) ? null : (n.add(i), {
      id: i,
      name: M(w(s, "name"), i),
      type: M(w(s, "type"), "unknown"),
      enabled: s.enabled !== !1,
      credentialId: typeof s.credentialId == "string" ? s.credentialId : null,
      credentialName: typeof s.credentialName == "string" ? s.credentialName : null
    });
  }).filter((a) => a !== null);
}
function Kp(e) {
  const r = we(e), t = M(w(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: M(w(r, "name", "title"), t),
    version: Re(w(r, "version"), 1)
  } : null;
}
function Vp(e) {
  const r = Ye(e);
  return (Array.isArray(r) ? r : ze(w(we(r), "workflows", "items"))).map(Kp).filter((n) => n !== null);
}
function Ot(e) {
  const r = we(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function tm(e) {
  const r = we(e), t = M(w(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = we(w(r, "position", "layout"));
  return {
    id: t,
    type: M(w(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: Ot(w(r, "config", "configuration")),
    x: Re(w(r, "x") ?? w(n, "x"), 0),
    y: Re(w(r, "y") ?? w(n, "y"), 0)
  };
}
function nm(e) {
  const r = we(e), t = M(w(r, "source", "from", "sourceId")).trim(), n = M(w(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: M(w(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: M(w(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function bu(e) {
  const r = Ye(e), t = we(r), n = Kp(t) ?? { workflowId: "", name: "", version: 1 }, a = ze(w(t, "nodes")).map(tm).filter((l) => l !== null), s = ze(w(t, "edges")).map(nm).filter((l) => l !== null), i = we(w(t, "trigger")), o = {
    kind: M(w(i, "kind", "type"), "manual"),
    cron: w(i, "cron") === void 0 ? null : M(i.cron),
    eventName: w(i, "eventName", "event_name") === void 0 ? null : M(w(i, "eventName", "event_name")),
    config: Ot(w(i, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: s,
    trigger: o,
    resourceReferences: ze(w(t, "resourceReferences", "resource_references")).map((l) => M(l)).filter(Boolean),
    layout: Ot(w(t, "layout"))
  };
}
const Yr = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function am(e) {
  const r = Ye(e);
  return (Array.isArray(r) ? r : ze(w(we(r), "resources", "items"))).map((n) => {
    const a = we(n), s = w(a, "credentialId", "credential_id");
    return {
      id: M(w(a, "id"), "—"),
      name: M(w(a, "name"), "—"),
      type: M(w(a, "type"), "—"),
      provider: M(w(a, "provider"), "—"),
      enabled: Yr(w(a, "enabled")),
      credentialId: s == null ? null : M(s),
      credentialName: w(a, "credentialName") == null ? null : M(w(a, "credentialName")),
      config: Ot(w(a, "config", "configuration"))
    };
  });
}
function Hp(e) {
  const r = Ye(e);
  return (Array.isArray(r) ? r : ze(w(we(r), "credentials", "items"))).map((n) => {
    const a = we(n);
    return {
      id: M(w(a, "id"), "—"),
      name: M(w(a, "name"), "—"),
      kind: M(w(a, "kind"), "—"),
      version: Re(w(a, "version"))
    };
  });
}
function im(e) {
  const r = Ye(e);
  return (Array.isArray(r) ? r : ze(w(we(r), "tests", "items"))).map((n) => {
    const a = we(n);
    return {
      resourceId: M(w(a, "resourceId", "resource_id"), "—"),
      ok: Yr(w(a, "ok")),
      detail: M(w(a, "detail"), "")
    };
  });
}
const Wp = (e) => {
  if (e == null) return null;
  const r = we(e);
  return Object.keys(r).length === 0 ? null : {
    code: M(w(r, "code"), "OTHER"),
    message: M(w(r, "message"), ""),
    action: M(w(r, "action"), "")
  };
};
function sm(e) {
  const r = Ye(e);
  return ze(w(we(r), "triggers", "items")).map((n) => {
    const a = we(n), s = (i) => w(a, i) == null ? null : M(w(a, i));
    return {
      workflowId: M(w(a, "workflowId", "workflow_id"), "—"),
      version: Re(w(a, "version")),
      kind: M(w(a, "kind"), "manual"),
      cron: s("cron"),
      eventName: s("eventName"),
      timezone: s("timezone"),
      resourceId: s("resourceId"),
      nextRun: s("nextRun"),
      lastStatus: s("lastStatus"),
      lastStartedAt: s("lastStartedAt"),
      lastFireStatus: s("lastFireStatus"),
      lastFireDueAt: s("lastFireDueAt"),
      lastFireAttempts: w(a, "lastFireAttempts") == null ? null : Re(w(a, "lastFireAttempts")),
      skippedFires: w(a, "skippedFires") == null ? null : Re(w(a, "skippedFires")),
      backlogTruncated: w(a, "backlogTruncated") == null ? null : w(a, "backlogTruncated") === !0,
      lastError: s("lastError")
    };
  });
}
function om(e) {
  if (e == null) return null;
  const r = Ye(e), t = we(r);
  if (Object.keys(t).length === 0) return null;
  const n = ze(w(t, "files")).map((s) => {
    const i = we(s);
    return {
      path: M(w(i, "path"), "—"),
      sourceDate: M(w(i, "sourceDate"), ""),
      inLedger: Yr(w(i, "inLedger")),
      expectedTargets: Re(w(i, "expectedTargets")),
      succeededTargets: Re(w(i, "succeededTargets")),
      incompleteTargets: Re(w(i, "incompleteTargets")),
      missingTargets: M(w(i, "missingTargets"), ""),
      wouldSkip: Yr(w(i, "wouldSkip")),
      wouldCollect: Yr(w(i, "wouldCollect")),
      duplicateRisk: Yr(w(i, "duplicateRisk"))
    };
  }), a = we(w(t, "summary"));
  return {
    resourceId: M(w(t, "resourceId"), "—"),
    from: M(w(t, "from"), ""),
    to: M(w(t, "to"), ""),
    files: n,
    summary: {
      discovered: Re(w(a, "discovered")),
      alreadyComplete: Re(w(a, "alreadyComplete")),
      needsCollection: Re(w(a, "needsCollection")),
      duplicateRisk: Re(w(a, "duplicateRisk"))
    }
  };
}
function lm(e) {
  const r = Ye(e);
  return (Array.isArray(r) ? r : ze(w(we(r), "files", "items"))).map((n) => {
    const a = we(n);
    return {
      id: M(w(a, "id"), "—"),
      collectionId: M(w(a, "collectionId", "runId"), ""),
      runId: M(w(a, "runId", "collectionId"), ""),
      path: M(w(a, "path"), "—"),
      identityKey: M(w(a, "identityKey"), ""),
      sourceResourceId: M(w(a, "sourceResourceId"), ""),
      length: Re(w(a, "length")),
      sourceDate: M(w(a, "sourceDate"), ""),
      collectedAt: M(w(a, "collectedAt"), ""),
      status: M(w(a, "status"), "—"),
      deliveries: ze(w(a, "deliveries")).map((s) => {
        const i = we(s);
        return {
          id: M(w(i, "id"), "—"),
          collectionFileId: M(w(i, "collectionFileId"), ""),
          runId: M(w(i, "runId"), ""),
          collectionId: M(w(i, "collectionId", "runId"), ""),
          targetId: M(w(i, "targetId"), "—"),
          targetKind: M(w(i, "targetKind"), "record"),
          status: M(w(i, "status"), "—"),
          attempts: Re(w(i, "attempts")),
          records: Re(w(i, "records")),
          error: w(i, "error") == null ? null : M(w(i, "error")),
          accepted: Re(w(i, "accepted")),
          rejected: Re(w(i, "rejected")),
          warnings: Re(w(i, "warnings")),
          diagnosis: Wp(w(i, "diagnosis"))
        };
      }),
      checks: ze(w(a, "checks")).map((s) => {
        const i = we(s);
        return {
          id: M(w(i, "id"), "—"),
          targetId: M(w(i, "targetId"), "—"),
          status: M(w(i, "status"), "—"),
          fileRows: Re(w(i, "fileRows")),
          parsedRows: Re(w(i, "parsedRows")),
          databaseRows: Re(w(i, "databaseRows")),
          fileColumns: Re(w(i, "fileColumns")),
          storedColumns: Re(w(i, "storedColumns")),
          raggedRows: Re(w(i, "raggedRows")),
          unmapped: ze(w(i, "unmapped")).map((o) => M(o, "")).filter(Boolean),
          note: M(w(i, "note"), ""),
          checkedAt: M(w(i, "checkedAt"), "")
        };
      })
    };
  });
}
function um(e) {
  const r = Ye(e), t = we(r), n = ze(w(t, "runs")).map((s) => {
    const i = we(s);
    return {
      id: M(w(i, "id"), "—"),
      runId: M(w(i, "runId", "id"), "—"),
      collectionId: M(w(i, "collectionId", "id"), "—"),
      workflowId: M(w(i, "workflowId", "workflow_id"), "—"),
      status: M(w(i, "status"), "—"),
      startedAt: M(w(i, "startedAt", "started_at"), ""),
      finishedAt: w(i, "finishedAt", "finished_at") == null ? null : M(w(i, "finishedAt", "finished_at")),
      error: w(i, "error") == null ? null : M(w(i, "error"))
    };
  }), a = ze(w(t, "deliveries")).map((s) => {
    const i = we(s);
    return {
      id: M(w(i, "id"), "—"),
      collectionFileId: M(w(i, "collectionFileId", "collection_file_id"), ""),
      runId: M(w(i, "runId"), ""),
      collectionId: M(w(i, "collectionId", "runId"), ""),
      targetId: M(w(i, "targetId", "target_id"), "—"),
      targetKind: M(w(i, "targetKind", "target_kind"), "record"),
      status: M(w(i, "status"), "—"),
      attempts: Re(w(i, "attempts")),
      records: Re(w(i, "records")),
      error: w(i, "error") == null ? null : M(w(i, "error")),
      diagnosis: Wp(w(i, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function cm(e) {
  if (e == null) return null;
  const r = Ye(e), t = we(r);
  if (Object.keys(t).length === 0) return null;
  const n = ze(w(t, "nodes")).slice(0, 64).map((a) => {
    const s = we(a);
    return {
      nodeId: M(w(s, "nodeId", "node_id"), "—"),
      status: M(w(s, "status"), "—"),
      records: Re(w(s, "records")),
      files: Re(w(s, "files")),
      error: w(s, "error") == null ? null : M(w(s, "error"), void 0),
      samples: ze(w(s, "samples")).slice(0, 3).map((i) => M(i))
    };
  });
  return {
    status: M(w(t, "status"), "—"),
    error: w(t, "error") == null ? null : M(w(t, "error"), void 0),
    executed: ze(w(t, "executed")).map((a) => M(a)),
    instanceId: w(t, "instanceId") == null ? null : M(w(t, "instanceId"), void 0),
    definitionId: w(t, "definitionId") == null ? null : M(w(t, "definitionId"), void 0),
    nodes: n
  };
}
const dm = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], fm = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function hm({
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
    e && s.hubQuery("industrial/trigger-status").then((g) => c(sm(g))).catch((g) => p(g instanceof Error ? g.message : String(g)));
  }, [s, e]);
  const v = d.find((g) => g.workflowId === i);
  return /* @__PURE__ */ u(
    Rr,
    {
      open: e,
      title: "触发器配置",
      okText: "保存触发器",
      cancelText: "取消",
      onCancel: r,
      onOk: () => {
        var g, y;
        if (o.kind === "schedule" && !((g = o.cron) != null && g.trim())) {
          p("定时运行需要填写 cron 表达式");
          return;
        }
        if (o.kind === "event" && !((y = o.eventName) != null && y.trim())) {
          p("事件触发需要填写事件名称");
          return;
        }
        if (o.kind === "file" && !wu(o)) {
          p("监听单个文件需要选择运行资源");
          return;
        }
        p(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ _(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ _(z, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(N.Text, { children: "触发方式" }),
          /* @__PURE__ */ u(z, { wrap: !0, children: dm.map((g) => /* @__PURE__ */ u(
            E,
            {
              type: o.kind === g.value ? "primary" : "default",
              onClick: () => l({ ...o, kind: g.value }),
              children: g.label
            },
            g.value
          )) })
        ] }),
        /* @__PURE__ */ u(z, { wrap: !0, children: /* @__PURE__ */ u(
          pe,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: wu(o),
            options: n.map((g) => ({ value: g, label: g })),
            onChange: (g) => l({
              ...o,
              config: { ...o.config, resourceId: g ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ _(z, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(N.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ _(z, { wrap: !0, children: [
            /* @__PURE__ */ u(N.Text, { children: "常用" }),
            fm.map((g) => /* @__PURE__ */ u(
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
              value: pm(o),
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
          /* @__PURE__ */ _(N.Text, { type: "secondary", children: [
            "下次运行：",
            (v == null ? void 0 : v.nextRun) ?? "尚未发布定时触发器"
          ] })
        ] }),
        v && /* @__PURE__ */ u(
          Be,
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
                render: (g, y) => y.lastFireStatus ? `${y.lastFireStatus} · ${y.lastFireDueAt ?? "—"} · ${y.lastFireAttempts ?? 0} 次` + (y.skippedFires ? ` · 跳过≥${y.skippedFires}` : "") + (y.backlogTruncated ? " · 积压扫描截断" : "") : "—"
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
function wu(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function pm(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function gm({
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
      }), o(om(await t.hubQuery("industrial/backfill-preview")));
    } catch (v) {
      d(v instanceof Error ? v.message : String(v));
    } finally {
      f(!1);
    }
  }, [t, s, a, n]);
  return /* @__PURE__ */ u(
    Rr,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ u(E, { loading: c, onClick: () => void p(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ u(E, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ _(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ _(z, { children: [
          /* @__PURE__ */ _(E, { type: "primary", loading: c, onClick: () => void p(), children: [
            "扫描最近 ",
            s,
            " 天"
          ] }),
          /* @__PURE__ */ _(N.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        l && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: l }),
        i && /* @__PURE__ */ _(kr, { children: [
          /* @__PURE__ */ _(N.Text, { children: [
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
            Be,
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
                  render: (v, m) => m.wouldSkip ? "跳过" : m.duplicateRisk ? "仅补缺失目标" : "采集"
                }
              ]
            }
          )
        ] })
      ] })
    }
  );
}
var kt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function vm(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Il(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var hn, _u;
function mm() {
  if (_u) return hn;
  _u = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return hn = e, hn;
}
var pn, Iu;
function Jr() {
  if (Iu) return pn;
  Iu = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return pn = e, pn;
}
var gn, Cu;
function Ft() {
  if (Cu) return gn;
  Cu = 1;
  var e = Jr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return gn = r, gn;
}
var vn, qu;
function ym() {
  if (qu) return vn;
  qu = 1;
  var e = Ft(), r = Array.prototype, t = r.splice;
  function n(a) {
    var s = this.__data__, i = e(s, a);
    if (i < 0)
      return !1;
    var o = s.length - 1;
    return i == o ? s.pop() : t.call(s, i, 1), --this.size, !0;
  }
  return vn = n, vn;
}
var mn, Su;
function bm() {
  if (Su) return mn;
  Su = 1;
  var e = Ft();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return mn = r, mn;
}
var yn, ku;
function wm() {
  if (ku) return yn;
  ku = 1;
  var e = Ft();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return yn = r, yn;
}
var bn, Tu;
function _m() {
  if (Tu) return bn;
  Tu = 1;
  var e = Ft();
  function r(t, n) {
    var a = this.__data__, s = e(a, t);
    return s < 0 ? (++this.size, a.push([t, n])) : a[s][1] = n, this;
  }
  return bn = r, bn;
}
var wn, Eu;
function Lt() {
  if (Eu) return wn;
  Eu = 1;
  var e = mm(), r = ym(), t = bm(), n = wm(), a = _m();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, wn = s, wn;
}
var _n, Ru;
function Im() {
  if (Ru) return _n;
  Ru = 1;
  var e = Lt();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return _n = r, _n;
}
var In, xu;
function Cm() {
  if (xu) return In;
  xu = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return In = e, In;
}
var Cn, Pu;
function qm() {
  if (Pu) return Cn;
  Pu = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return Cn = e, Cn;
}
var qn, Au;
function Sm() {
  if (Au) return qn;
  Au = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return qn = e, qn;
}
var Sn, Ou;
function Qp() {
  if (Ou) return Sn;
  Ou = 1;
  var e = typeof kt == "object" && kt && kt.Object === Object && kt;
  return Sn = e, Sn;
}
var kn, Nu;
function vr() {
  if (Nu) return kn;
  Nu = 1;
  var e = Qp(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return kn = t, kn;
}
var Tn, $u;
function Xr() {
  if ($u) return Tn;
  $u = 1;
  var e = vr(), r = e.Symbol;
  return Tn = r, Tn;
}
var En, Du;
function km() {
  if (Du) return En;
  Du = 1;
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
  return En = s, En;
}
var Rn, Mu;
function Tm() {
  if (Mu) return Rn;
  Mu = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return Rn = t, Rn;
}
var xn, Fu;
function Ur() {
  if (Fu) return xn;
  Fu = 1;
  var e = Xr(), r = km(), t = Tm(), n = "[object Null]", a = "[object Undefined]", s = e ? e.toStringTag : void 0;
  function i(o) {
    return o == null ? o === void 0 ? a : n : s && s in Object(o) ? r(o) : t(o);
  }
  return xn = i, xn;
}
var Pn, Lu;
function dr() {
  if (Lu) return Pn;
  Lu = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return Pn = e, Pn;
}
var An, ju;
function vt() {
  if (ju) return An;
  ju = 1;
  var e = Ur(), r = dr(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", s = "[object Proxy]";
  function i(o) {
    if (!r(o))
      return !1;
    var l = e(o);
    return l == n || l == a || l == t || l == s;
  }
  return An = i, An;
}
var On, zu;
function Em() {
  if (zu) return On;
  zu = 1;
  var e = vr(), r = e["__core-js_shared__"];
  return On = r, On;
}
var Nn, Bu;
function Rm() {
  if (Bu) return Nn;
  Bu = 1;
  var e = Em(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return Nn = t, Nn;
}
var $n, Uu;
function Yp() {
  if (Uu) return $n;
  Uu = 1;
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
  return $n = t, $n;
}
var Dn, Gu;
function xm() {
  if (Gu) return Dn;
  Gu = 1;
  var e = vt(), r = Rm(), t = dr(), n = Yp(), a = /[\\^$.*+?()[\]{}|]/g, s = /^\[object .+?Constructor\]$/, i = Function.prototype, o = Object.prototype, l = i.toString, d = o.hasOwnProperty, c = RegExp(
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
var Mn, Ku;
function Pm() {
  if (Ku) return Mn;
  Ku = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return Mn = e, Mn;
}
var Fn, Vu;
function Gr() {
  if (Vu) return Fn;
  Vu = 1;
  var e = xm(), r = Pm();
  function t(n, a) {
    var s = r(n, a);
    return e(s) ? s : void 0;
  }
  return Fn = t, Fn;
}
var Ln, Hu;
function Cl() {
  if (Hu) return Ln;
  Hu = 1;
  var e = Gr(), r = vr(), t = e(r, "Map");
  return Ln = t, Ln;
}
var jn, Wu;
function jt() {
  if (Wu) return jn;
  Wu = 1;
  var e = Gr(), r = e(Object, "create");
  return jn = r, jn;
}
var zn, Qu;
function Am() {
  if (Qu) return zn;
  Qu = 1;
  var e = jt();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return zn = r, zn;
}
var Bn, Yu;
function Om() {
  if (Yu) return Bn;
  Yu = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return Bn = e, Bn;
}
var Un, Ju;
function Nm() {
  if (Ju) return Un;
  Ju = 1;
  var e = jt(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    var i = this.__data__;
    if (e) {
      var o = i[s];
      return o === r ? void 0 : o;
    }
    return n.call(i, s) ? i[s] : void 0;
  }
  return Un = a, Un;
}
var Gn, Xu;
function $m() {
  if (Xu) return Gn;
  Xu = 1;
  var e = jt(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var s = this.__data__;
    return e ? s[a] !== void 0 : t.call(s, a);
  }
  return Gn = n, Gn;
}
var Kn, Zu;
function Dm() {
  if (Zu) return Kn;
  Zu = 1;
  var e = jt(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var s = this.__data__;
    return this.size += this.has(n) ? 0 : 1, s[n] = e && a === void 0 ? r : a, this;
  }
  return Kn = t, Kn;
}
var Vn, ec;
function Mm() {
  if (ec) return Vn;
  ec = 1;
  var e = Am(), r = Om(), t = Nm(), n = $m(), a = Dm();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Vn = s, Vn;
}
var Hn, rc;
function Fm() {
  if (rc) return Hn;
  rc = 1;
  var e = Mm(), r = Lt(), t = Cl();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return Hn = n, Hn;
}
var Wn, tc;
function Lm() {
  if (tc) return Wn;
  tc = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Wn = e, Wn;
}
var Qn, nc;
function zt() {
  if (nc) return Qn;
  nc = 1;
  var e = Lm();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Qn = r, Qn;
}
var Yn, ac;
function jm() {
  if (ac) return Yn;
  ac = 1;
  var e = zt();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return Yn = r, Yn;
}
var Jn, ic;
function zm() {
  if (ic) return Jn;
  ic = 1;
  var e = zt();
  function r(t) {
    return e(this, t).get(t);
  }
  return Jn = r, Jn;
}
var Xn, sc;
function Bm() {
  if (sc) return Xn;
  sc = 1;
  var e = zt();
  function r(t) {
    return e(this, t).has(t);
  }
  return Xn = r, Xn;
}
var Zn, oc;
function Um() {
  if (oc) return Zn;
  oc = 1;
  var e = zt();
  function r(t, n) {
    var a = e(this, t), s = a.size;
    return a.set(t, n), this.size += a.size == s ? 0 : 1, this;
  }
  return Zn = r, Zn;
}
var ea, lc;
function ql() {
  if (lc) return ea;
  lc = 1;
  var e = Fm(), r = jm(), t = zm(), n = Bm(), a = Um();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, ea = s, ea;
}
var ra, uc;
function Gm() {
  if (uc) return ra;
  uc = 1;
  var e = Lt(), r = Cl(), t = ql(), n = 200;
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
  return ra = a, ra;
}
var ta, cc;
function Bt() {
  if (cc) return ta;
  cc = 1;
  var e = Lt(), r = Im(), t = Cm(), n = qm(), a = Sm(), s = Gm();
  function i(o) {
    var l = this.__data__ = new e(o);
    this.size = l.size;
  }
  return i.prototype.clear = r, i.prototype.delete = t, i.prototype.get = n, i.prototype.has = a, i.prototype.set = s, ta = i, ta;
}
var na, dc;
function Sl() {
  if (dc) return na;
  dc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return na = e, na;
}
var aa, fc;
function Jp() {
  if (fc) return aa;
  fc = 1;
  var e = Gr(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return aa = r, aa;
}
var ia, hc;
function Ut() {
  if (hc) return ia;
  hc = 1;
  var e = Jp();
  function r(t, n, a) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: a,
      writable: !0
    }) : t[n] = a;
  }
  return ia = r, ia;
}
var sa, pc;
function Gt() {
  if (pc) return sa;
  pc = 1;
  var e = Ut(), r = Jr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o) {
    var l = s[i];
    (!(n.call(s, i) && r(l, o)) || o === void 0 && !(i in s)) && e(s, i, o);
  }
  return sa = a, sa;
}
var oa, gc;
function mt() {
  if (gc) return oa;
  gc = 1;
  var e = Gt(), r = Ut();
  function t(n, a, s, i) {
    var o = !s;
    s || (s = {});
    for (var l = -1, d = a.length; ++l < d; ) {
      var c = a[l], f = i ? i(s[c], n[c], c, s, n) : void 0;
      f === void 0 && (f = n[c]), o ? r(s, c, f) : e(s, c, f);
    }
    return s;
  }
  return oa = t, oa;
}
var la, vc;
function Km() {
  if (vc) return la;
  vc = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return la = e, la;
}
var ua, mc;
function Cr() {
  if (mc) return ua;
  mc = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return ua = e, ua;
}
var ca, yc;
function Vm() {
  if (yc) return ca;
  yc = 1;
  var e = Ur(), r = Cr(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ca = n, ca;
}
var da, bc;
function yt() {
  if (bc) return da;
  bc = 1;
  var e = Vm(), r = Cr(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, s = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(i) {
    return r(i) && n.call(i, "callee") && !a.call(i, "callee");
  };
  return da = s, da;
}
var fa, wc;
function Ge() {
  if (wc) return fa;
  wc = 1;
  var e = Array.isArray;
  return fa = e, fa;
}
var ot = { exports: {} }, ha, _c;
function Hm() {
  if (_c) return ha;
  _c = 1;
  function e() {
    return !1;
  }
  return ha = e, ha;
}
ot.exports;
var Ic;
function Zr() {
  return Ic || (Ic = 1, function(e, r) {
    var t = vr(), n = Hm(), a = r && !r.nodeType && r, s = a && !0 && e && !e.nodeType && e, i = s && s.exports === a, o = i ? t.Buffer : void 0, l = o ? o.isBuffer : void 0, d = l || n;
    e.exports = d;
  }(ot, ot.exports)), ot.exports;
}
var pa, Cc;
function Kt() {
  if (Cc) return pa;
  Cc = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var s = typeof n;
    return a = a ?? e, !!a && (s == "number" || s != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return pa = t, pa;
}
var ga, qc;
function kl() {
  if (qc) return ga;
  qc = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return ga = r, ga;
}
var va, Sc;
function Wm() {
  if (Sc) return va;
  Sc = 1;
  var e = Ur(), r = kl(), t = Cr(), n = "[object Arguments]", a = "[object Array]", s = "[object Boolean]", i = "[object Date]", o = "[object Error]", l = "[object Function]", d = "[object Map]", c = "[object Number]", f = "[object Object]", p = "[object RegExp]", v = "[object Set]", m = "[object String]", g = "[object WeakMap]", y = "[object ArrayBuffer]", R = "[object DataView]", T = "[object Float32Array]", F = "[object Float64Array]", U = "[object Int8Array]", I = "[object Int16Array]", b = "[object Int32Array]", S = "[object Uint8Array]", $ = "[object Uint8ClampedArray]", Y = "[object Uint16Array]", V = "[object Uint32Array]", j = {};
  j[T] = j[F] = j[U] = j[I] = j[b] = j[S] = j[$] = j[Y] = j[V] = !0, j[n] = j[a] = j[y] = j[s] = j[R] = j[i] = j[o] = j[l] = j[d] = j[c] = j[f] = j[p] = j[v] = j[m] = j[g] = !1;
  function te(fe) {
    return t(fe) && r(fe.length) && !!j[e(fe)];
  }
  return va = te, va;
}
var ma, kc;
function Vt() {
  if (kc) return ma;
  kc = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return ma = e, ma;
}
var lt = { exports: {} };
lt.exports;
var Tc;
function Tl() {
  return Tc || (Tc = 1, function(e, r) {
    var t = Qp(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s && t.process, o = function() {
      try {
        var l = a && a.require && a.require("util").types;
        return l || i && i.binding && i.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(lt, lt.exports)), lt.exports;
}
var ya, Ec;
function bt() {
  if (Ec) return ya;
  Ec = 1;
  var e = Wm(), r = Vt(), t = Tl(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return ya = a, ya;
}
var ba, Rc;
function Xp() {
  if (Rc) return ba;
  Rc = 1;
  var e = Km(), r = yt(), t = Ge(), n = Zr(), a = Kt(), s = bt(), i = Object.prototype, o = i.hasOwnProperty;
  function l(d, c) {
    var f = t(d), p = !f && r(d), v = !f && !p && n(d), m = !f && !p && !v && s(d), g = f || p || v || m, y = g ? e(d.length, String) : [], R = y.length;
    for (var T in d)
      (c || o.call(d, T)) && !(g && // Safari 9 has enumerable `arguments.length` in strict mode.
      (T == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      v && (T == "offset" || T == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      m && (T == "buffer" || T == "byteLength" || T == "byteOffset") || // Skip index properties.
      a(T, R))) && y.push(T);
    return y;
  }
  return ba = l, ba;
}
var wa, xc;
function Ht() {
  if (xc) return wa;
  xc = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return wa = r, wa;
}
var _a, Pc;
function Zp() {
  if (Pc) return _a;
  Pc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return _a = e, _a;
}
var Ia, Ac;
function Qm() {
  if (Ac) return Ia;
  Ac = 1;
  var e = Zp(), r = e(Object.keys, Object);
  return Ia = r, Ia;
}
var Ca, Oc;
function El() {
  if (Oc) return Ca;
  Oc = 1;
  var e = Ht(), r = Qm(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    if (!e(s))
      return r(s);
    var i = [];
    for (var o in Object(s))
      n.call(s, o) && o != "constructor" && i.push(o);
    return i;
  }
  return Ca = a, Ca;
}
var qa, Nc;
function Pr() {
  if (Nc) return qa;
  Nc = 1;
  var e = vt(), r = kl();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return qa = t, qa;
}
var Sa, $c;
function jr() {
  if ($c) return Sa;
  $c = 1;
  var e = Xp(), r = El(), t = Pr();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return Sa = n, Sa;
}
var ka, Dc;
function Ym() {
  if (Dc) return ka;
  Dc = 1;
  var e = mt(), r = jr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return ka = t, ka;
}
var Ta, Mc;
function Jm() {
  if (Mc) return Ta;
  Mc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return Ta = e, Ta;
}
var Ea, Fc;
function Xm() {
  if (Fc) return Ea;
  Fc = 1;
  var e = dr(), r = Ht(), t = Jm(), n = Object.prototype, a = n.hasOwnProperty;
  function s(i) {
    if (!e(i))
      return t(i);
    var o = r(i), l = [];
    for (var d in i)
      d == "constructor" && (o || !a.call(i, d)) || l.push(d);
    return l;
  }
  return Ea = s, Ea;
}
var Ra, Lc;
function Kr() {
  if (Lc) return Ra;
  Lc = 1;
  var e = Xp(), r = Xm(), t = Pr();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return Ra = n, Ra;
}
var xa, jc;
function Zm() {
  if (jc) return xa;
  jc = 1;
  var e = mt(), r = Kr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return xa = t, xa;
}
var ut = { exports: {} };
ut.exports;
var zc;
function eg() {
  return zc || (zc = 1, function(e, r) {
    var t = vr(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s ? t.Buffer : void 0, o = i ? i.allocUnsafe : void 0;
    function l(d, c) {
      if (c)
        return d.slice();
      var f = d.length, p = o ? o(f) : new d.constructor(f);
      return d.copy(p), p;
    }
    e.exports = l;
  }(ut, ut.exports)), ut.exports;
}
var Pa, Bc;
function rg() {
  if (Bc) return Pa;
  Bc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return Pa = e, Pa;
}
var Aa, Uc;
function tg() {
  if (Uc) return Aa;
  Uc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = 0, i = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (i[s++] = o);
    }
    return i;
  }
  return Aa = e, Aa;
}
var Oa, Gc;
function ng() {
  if (Gc) return Oa;
  Gc = 1;
  function e() {
    return [];
  }
  return Oa = e, Oa;
}
var Na, Kc;
function Rl() {
  if (Kc) return Na;
  Kc = 1;
  var e = tg(), r = ng(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, s = a ? function(i) {
    return i == null ? [] : (i = Object(i), e(a(i), function(o) {
      return n.call(i, o);
    }));
  } : r;
  return Na = s, Na;
}
var $a, Vc;
function ey() {
  if (Vc) return $a;
  Vc = 1;
  var e = mt(), r = Rl();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return $a = t, $a;
}
var Da, Hc;
function xl() {
  if (Hc) return Da;
  Hc = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, s = r.length; ++n < a; )
      r[s + n] = t[n];
    return r;
  }
  return Da = e, Da;
}
var Ma, Wc;
function Wt() {
  if (Wc) return Ma;
  Wc = 1;
  var e = Zp(), r = e(Object.getPrototypeOf, Object);
  return Ma = r, Ma;
}
var Fa, Qc;
function ag() {
  if (Qc) return Fa;
  Qc = 1;
  var e = xl(), r = Wt(), t = Rl(), n = ng(), a = Object.getOwnPropertySymbols, s = a ? function(i) {
    for (var o = []; i; )
      e(o, t(i)), i = r(i);
    return o;
  } : n;
  return Fa = s, Fa;
}
var La, Yc;
function ry() {
  if (Yc) return La;
  Yc = 1;
  var e = mt(), r = ag();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return La = t, La;
}
var ja, Jc;
function ig() {
  if (Jc) return ja;
  Jc = 1;
  var e = xl(), r = Ge();
  function t(n, a, s) {
    var i = a(n);
    return r(n) ? i : e(i, s(n));
  }
  return ja = t, ja;
}
var za, Xc;
function sg() {
  if (Xc) return za;
  Xc = 1;
  var e = ig(), r = Rl(), t = jr();
  function n(a) {
    return e(a, t, r);
  }
  return za = n, za;
}
var Ba, Zc;
function ty() {
  if (Zc) return Ba;
  Zc = 1;
  var e = ig(), r = ag(), t = Kr();
  function n(a) {
    return e(a, t, r);
  }
  return Ba = n, Ba;
}
var Ua, ed;
function ny() {
  if (ed) return Ua;
  ed = 1;
  var e = Gr(), r = vr(), t = e(r, "DataView");
  return Ua = t, Ua;
}
var Ga, rd;
function ay() {
  if (rd) return Ga;
  rd = 1;
  var e = Gr(), r = vr(), t = e(r, "Promise");
  return Ga = t, Ga;
}
var Ka, td;
function og() {
  if (td) return Ka;
  td = 1;
  var e = Gr(), r = vr(), t = e(r, "Set");
  return Ka = t, Ka;
}
var Va, nd;
function iy() {
  if (nd) return Va;
  nd = 1;
  var e = Gr(), r = vr(), t = e(r, "WeakMap");
  return Va = t, Va;
}
var Ha, ad;
function et() {
  if (ad) return Ha;
  ad = 1;
  var e = ny(), r = Cl(), t = ay(), n = og(), a = iy(), s = Ur(), i = Yp(), o = "[object Map]", l = "[object Object]", d = "[object Promise]", c = "[object Set]", f = "[object WeakMap]", p = "[object DataView]", v = i(e), m = i(r), g = i(t), y = i(n), R = i(a), T = s;
  return (e && T(new e(new ArrayBuffer(1))) != p || r && T(new r()) != o || t && T(t.resolve()) != d || n && T(new n()) != c || a && T(new a()) != f) && (T = function(F) {
    var U = s(F), I = U == l ? F.constructor : void 0, b = I ? i(I) : "";
    if (b)
      switch (b) {
        case v:
          return p;
        case m:
          return o;
        case g:
          return d;
        case y:
          return c;
        case R:
          return f;
      }
    return U;
  }), Ha = T, Ha;
}
var Wa, id;
function sy() {
  if (id) return Wa;
  id = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, s = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (s.index = n.index, s.input = n.input), s;
  }
  return Wa = t, Wa;
}
var Qa, sd;
function lg() {
  if (sd) return Qa;
  sd = 1;
  var e = vr(), r = e.Uint8Array;
  return Qa = r, Qa;
}
var Ya, od;
function Pl() {
  if (od) return Ya;
  od = 1;
  var e = lg();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Ya = r, Ya;
}
var Ja, ld;
function oy() {
  if (ld) return Ja;
  ld = 1;
  var e = Pl();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return Ja = r, Ja;
}
var Xa, ud;
function ly() {
  if (ud) return Xa;
  ud = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Xa = r, Xa;
}
var Za, cd;
function uy() {
  if (cd) return Za;
  cd = 1;
  var e = Xr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return Za = n, Za;
}
var ei, dd;
function ug() {
  if (dd) return ei;
  dd = 1;
  var e = Pl();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return ei = r, ei;
}
var ri, fd;
function cy() {
  if (fd) return ri;
  fd = 1;
  var e = Pl(), r = oy(), t = ly(), n = uy(), a = ug(), s = "[object Boolean]", i = "[object Date]", o = "[object Map]", l = "[object Number]", d = "[object RegExp]", c = "[object Set]", f = "[object String]", p = "[object Symbol]", v = "[object ArrayBuffer]", m = "[object DataView]", g = "[object Float32Array]", y = "[object Float64Array]", R = "[object Int8Array]", T = "[object Int16Array]", F = "[object Int32Array]", U = "[object Uint8Array]", I = "[object Uint8ClampedArray]", b = "[object Uint16Array]", S = "[object Uint32Array]";
  function $(Y, V, j) {
    var te = Y.constructor;
    switch (V) {
      case v:
        return e(Y);
      case s:
      case i:
        return new te(+Y);
      case m:
        return r(Y, j);
      case g:
      case y:
      case R:
      case T:
      case F:
      case U:
      case I:
      case b:
      case S:
        return a(Y, j);
      case o:
        return new te();
      case l:
      case f:
        return new te(Y);
      case d:
        return t(Y);
      case c:
        return new te();
      case p:
        return n(Y);
    }
  }
  return ri = $, ri;
}
var ti, hd;
function cg() {
  if (hd) return ti;
  hd = 1;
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
  return ti = t, ti;
}
var ni, pd;
function dg() {
  if (pd) return ni;
  pd = 1;
  var e = cg(), r = Wt(), t = Ht();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return ni = n, ni;
}
var ai, gd;
function dy() {
  if (gd) return ai;
  gd = 1;
  var e = et(), r = Cr(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ai = n, ai;
}
var ii, vd;
function fy() {
  if (vd) return ii;
  vd = 1;
  var e = dy(), r = Vt(), t = Tl(), n = t && t.isMap, a = n ? r(n) : e;
  return ii = a, ii;
}
var si, md;
function hy() {
  if (md) return si;
  md = 1;
  var e = et(), r = Cr(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return si = n, si;
}
var oi, yd;
function py() {
  if (yd) return oi;
  yd = 1;
  var e = hy(), r = Vt(), t = Tl(), n = t && t.isSet, a = n ? r(n) : e;
  return oi = a, oi;
}
var li, bd;
function fg() {
  if (bd) return li;
  bd = 1;
  var e = Bt(), r = Sl(), t = Gt(), n = Ym(), a = Zm(), s = eg(), i = rg(), o = ey(), l = ry(), d = sg(), c = ty(), f = et(), p = sy(), v = cy(), m = dg(), g = Ge(), y = Zr(), R = fy(), T = dr(), F = py(), U = jr(), I = Kr(), b = 1, S = 2, $ = 4, Y = "[object Arguments]", V = "[object Array]", j = "[object Boolean]", te = "[object Date]", fe = "[object Error]", se = "[object Function]", O = "[object GeneratorFunction]", J = "[object Map]", ge = "[object Number]", oe = "[object Object]", D = "[object RegExp]", x = "[object Set]", k = "[object String]", W = "[object Symbol]", qe = "[object WeakMap]", ne = "[object ArrayBuffer]", Qe = "[object DataView]", Pe = "[object Float32Array]", je = "[object Float64Array]", Je = "[object Int8Array]", Te = "[object Int16Array]", cr = "[object Int32Array]", L = "[object Uint8Array]", ae = "[object Uint8ClampedArray]", re = "[object Uint16Array]", ve = "[object Uint32Array]", K = {};
  K[Y] = K[V] = K[ne] = K[Qe] = K[j] = K[te] = K[Pe] = K[je] = K[Je] = K[Te] = K[cr] = K[J] = K[ge] = K[oe] = K[D] = K[x] = K[k] = K[W] = K[L] = K[ae] = K[re] = K[ve] = !0, K[fe] = K[se] = K[qe] = !1;
  function Se(ie, He, Xe, Oe, or, he) {
    var Ae, yr = He & b, hr = He & S, le = He & $;
    if (Xe && (Ae = or ? Xe(ie, Oe, or, he) : Xe(ie)), Ae !== void 0)
      return Ae;
    if (!T(ie))
      return ie;
    var We = g(ie);
    if (We) {
      if (Ae = p(ie), !yr)
        return i(ie, Ae);
    } else {
      var Ue = f(ie), _e = Ue == se || Ue == O;
      if (y(ie))
        return s(ie, yr);
      if (Ue == oe || Ue == Y || _e && !or) {
        if (Ae = hr || _e ? {} : m(ie), !yr)
          return hr ? l(ie, a(Ae, ie)) : o(ie, n(Ae, ie));
      } else {
        if (!K[Ue])
          return or ? ie : {};
        Ae = v(ie, Ue, yr);
      }
    }
    he || (he = new e());
    var br = he.get(ie);
    if (br)
      return br;
    he.set(ie, Ae), F(ie) ? ie.forEach(function(Ze) {
      Ae.add(Se(Ze, He, Xe, Ze, ie, he));
    }) : R(ie) && ie.forEach(function(Ze, tr) {
      Ae.set(tr, Se(Ze, He, Xe, tr, ie, he));
    });
    var qr = le ? hr ? c : d : hr ? I : U, pr = We ? void 0 : qr(ie);
    return r(pr || ie, function(Ze, tr) {
      pr && (tr = Ze, Ze = ie[tr]), t(Ae, tr, Se(Ze, He, Xe, tr, ie, he));
    }), Ae;
  }
  return li = Se, li;
}
var ui, wd;
function gy() {
  if (wd) return ui;
  wd = 1;
  var e = fg(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return ui = t, ui;
}
var ci, _d;
function Al() {
  if (_d) return ci;
  _d = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return ci = e, ci;
}
var di, Id;
function vy() {
  if (Id) return di;
  Id = 1;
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
  return di = e, di;
}
var fi, Cd;
function Ol() {
  if (Cd) return fi;
  Cd = 1;
  var e = vy(), r = e();
  return fi = r, fi;
}
var hi, qd;
function Nl() {
  if (qd) return hi;
  qd = 1;
  var e = Ol(), r = jr();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return hi = t, hi;
}
var pi, Sd;
function my() {
  if (Sd) return pi;
  Sd = 1;
  var e = Pr();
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
  return pi = r, pi;
}
var gi, kd;
function Qt() {
  if (kd) return gi;
  kd = 1;
  var e = Nl(), r = my(), t = r(e);
  return gi = t, gi;
}
var vi, Td;
function Vr() {
  if (Td) return vi;
  Td = 1;
  function e(r) {
    return r;
  }
  return vi = e, vi;
}
var mi, Ed;
function hg() {
  if (Ed) return mi;
  Ed = 1;
  var e = Vr();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return mi = r, mi;
}
var yi, Rd;
function pg() {
  if (Rd) return yi;
  Rd = 1;
  var e = Sl(), r = Qt(), t = hg(), n = Ge();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i));
  }
  return yi = a, yi;
}
var bi, xd;
function gg() {
  return xd || (xd = 1, bi = pg()), bi;
}
var wi, Pd;
function yy() {
  if (Pd) return wi;
  Pd = 1;
  var e = Qt();
  function r(t, n) {
    var a = [];
    return e(t, function(s, i, o) {
      n(s, i, o) && a.push(s);
    }), a;
  }
  return wi = r, wi;
}
var _i, Ad;
function by() {
  if (Ad) return _i;
  Ad = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return _i = r, _i;
}
var Ii, Od;
function wy() {
  if (Od) return Ii;
  Od = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return Ii = e, Ii;
}
var Ci, Nd;
function vg() {
  if (Nd) return Ci;
  Nd = 1;
  var e = ql(), r = by(), t = wy();
  function n(a) {
    var s = -1, i = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++s < i; )
      this.add(a[s]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, Ci = n, Ci;
}
var qi, $d;
function _y() {
  if ($d) return qi;
  $d = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return qi = e, qi;
}
var Si, Dd;
function mg() {
  if (Dd) return Si;
  Dd = 1;
  function e(r, t) {
    return r.has(t);
  }
  return Si = e, Si;
}
var ki, Md;
function yg() {
  if (Md) return ki;
  Md = 1;
  var e = vg(), r = _y(), t = mg(), n = 1, a = 2;
  function s(i, o, l, d, c, f) {
    var p = l & n, v = i.length, m = o.length;
    if (v != m && !(p && m > v))
      return !1;
    var g = f.get(i), y = f.get(o);
    if (g && y)
      return g == o && y == i;
    var R = -1, T = !0, F = l & a ? new e() : void 0;
    for (f.set(i, o), f.set(o, i); ++R < v; ) {
      var U = i[R], I = o[R];
      if (d)
        var b = p ? d(I, U, R, o, i, f) : d(U, I, R, i, o, f);
      if (b !== void 0) {
        if (b)
          continue;
        T = !1;
        break;
      }
      if (F) {
        if (!r(o, function(S, $) {
          if (!t(F, $) && (U === S || c(U, S, l, d, f)))
            return F.push($);
        })) {
          T = !1;
          break;
        }
      } else if (!(U === I || c(U, I, l, d, f))) {
        T = !1;
        break;
      }
    }
    return f.delete(i), f.delete(o), T;
  }
  return ki = s, ki;
}
var Ti, Fd;
function Iy() {
  if (Fd) return Ti;
  Fd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, s) {
      n[++t] = [s, a];
    }), n;
  }
  return Ti = e, Ti;
}
var Ei, Ld;
function $l() {
  if (Ld) return Ei;
  Ld = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return Ei = e, Ei;
}
var Ri, jd;
function Cy() {
  if (jd) return Ri;
  jd = 1;
  var e = Xr(), r = lg(), t = Jr(), n = yg(), a = Iy(), s = $l(), i = 1, o = 2, l = "[object Boolean]", d = "[object Date]", c = "[object Error]", f = "[object Map]", p = "[object Number]", v = "[object RegExp]", m = "[object Set]", g = "[object String]", y = "[object Symbol]", R = "[object ArrayBuffer]", T = "[object DataView]", F = e ? e.prototype : void 0, U = F ? F.valueOf : void 0;
  function I(b, S, $, Y, V, j, te) {
    switch ($) {
      case T:
        if (b.byteLength != S.byteLength || b.byteOffset != S.byteOffset)
          return !1;
        b = b.buffer, S = S.buffer;
      case R:
        return !(b.byteLength != S.byteLength || !j(new r(b), new r(S)));
      case l:
      case d:
      case p:
        return t(+b, +S);
      case c:
        return b.name == S.name && b.message == S.message;
      case v:
      case g:
        return b == S + "";
      case f:
        var fe = a;
      case m:
        var se = Y & i;
        if (fe || (fe = s), b.size != S.size && !se)
          return !1;
        var O = te.get(b);
        if (O)
          return O == S;
        Y |= o, te.set(b, S);
        var J = n(fe(b), fe(S), Y, V, j, te);
        return te.delete(b), J;
      case y:
        if (U)
          return U.call(b) == U.call(S);
    }
    return !1;
  }
  return Ri = I, Ri;
}
var xi, zd;
function qy() {
  if (zd) return xi;
  zd = 1;
  var e = sg(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o, l, d, c) {
    var f = o & r, p = e(s), v = p.length, m = e(i), g = m.length;
    if (v != g && !f)
      return !1;
    for (var y = v; y--; ) {
      var R = p[y];
      if (!(f ? R in i : n.call(i, R)))
        return !1;
    }
    var T = c.get(s), F = c.get(i);
    if (T && F)
      return T == i && F == s;
    var U = !0;
    c.set(s, i), c.set(i, s);
    for (var I = f; ++y < v; ) {
      R = p[y];
      var b = s[R], S = i[R];
      if (l)
        var $ = f ? l(S, b, R, i, s, c) : l(b, S, R, s, i, c);
      if (!($ === void 0 ? b === S || d(b, S, o, l, c) : $)) {
        U = !1;
        break;
      }
      I || (I = R == "constructor");
    }
    if (U && !I) {
      var Y = s.constructor, V = i.constructor;
      Y != V && "constructor" in s && "constructor" in i && !(typeof Y == "function" && Y instanceof Y && typeof V == "function" && V instanceof V) && (U = !1);
    }
    return c.delete(s), c.delete(i), U;
  }
  return xi = a, xi;
}
var Pi, Bd;
function Sy() {
  if (Bd) return Pi;
  Bd = 1;
  var e = Bt(), r = yg(), t = Cy(), n = qy(), a = et(), s = Ge(), i = Zr(), o = bt(), l = 1, d = "[object Arguments]", c = "[object Array]", f = "[object Object]", p = Object.prototype, v = p.hasOwnProperty;
  function m(g, y, R, T, F, U) {
    var I = s(g), b = s(y), S = I ? c : a(g), $ = b ? c : a(y);
    S = S == d ? f : S, $ = $ == d ? f : $;
    var Y = S == f, V = $ == f, j = S == $;
    if (j && i(g)) {
      if (!i(y))
        return !1;
      I = !0, Y = !1;
    }
    if (j && !Y)
      return U || (U = new e()), I || o(g) ? r(g, y, R, T, F, U) : t(g, y, S, R, T, F, U);
    if (!(R & l)) {
      var te = Y && v.call(g, "__wrapped__"), fe = V && v.call(y, "__wrapped__");
      if (te || fe) {
        var se = te ? g.value() : g, O = fe ? y.value() : y;
        return U || (U = new e()), F(se, O, R, T, U);
      }
    }
    return j ? (U || (U = new e()), n(g, y, R, T, F, U)) : !1;
  }
  return Pi = m, Pi;
}
var Ai, Ud;
function bg() {
  if (Ud) return Ai;
  Ud = 1;
  var e = Sy(), r = Cr();
  function t(n, a, s, i, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, s, i, t, o);
  }
  return Ai = t, Ai;
}
var Oi, Gd;
function ky() {
  if (Gd) return Oi;
  Gd = 1;
  var e = Bt(), r = bg(), t = 1, n = 2;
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
      var v = p[0], m = s[v], g = p[1];
      if (f && p[2]) {
        if (m === void 0 && !(v in s))
          return !1;
      } else {
        var y = new e();
        if (l)
          var R = l(m, g, v, s, i, y);
        if (!(R === void 0 ? r(g, m, t | n, l, y) : R))
          return !1;
      }
    }
    return !0;
  }
  return Oi = a, Oi;
}
var Ni, Kd;
function wg() {
  if (Kd) return Ni;
  Kd = 1;
  var e = dr();
  function r(t) {
    return t === t && !e(t);
  }
  return Ni = r, Ni;
}
var $i, Vd;
function Ty() {
  if (Vd) return $i;
  Vd = 1;
  var e = wg(), r = jr();
  function t(n) {
    for (var a = r(n), s = a.length; s--; ) {
      var i = a[s], o = n[i];
      a[s] = [i, o, e(o)];
    }
    return a;
  }
  return $i = t, $i;
}
var Di, Hd;
function _g() {
  if (Hd) return Di;
  Hd = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return Di = e, Di;
}
var Mi, Wd;
function Ey() {
  if (Wd) return Mi;
  Wd = 1;
  var e = ky(), r = Ty(), t = _g();
  function n(a) {
    var s = r(a);
    return s.length == 1 && s[0][2] ? t(s[0][0], s[0][1]) : function(i) {
      return i === a || e(i, a, s);
    };
  }
  return Mi = n, Mi;
}
var Fi, Qd;
function rt() {
  if (Qd) return Fi;
  Qd = 1;
  var e = Ur(), r = Cr(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return Fi = n, Fi;
}
var Li, Yd;
function Dl() {
  if (Yd) return Li;
  Yd = 1;
  var e = Ge(), r = rt(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(s, i) {
    if (e(s))
      return !1;
    var o = typeof s;
    return o == "number" || o == "symbol" || o == "boolean" || s == null || r(s) ? !0 : n.test(s) || !t.test(s) || i != null && s in Object(i);
  }
  return Li = a, Li;
}
var ji, Jd;
function Ry() {
  if (Jd) return ji;
  Jd = 1;
  var e = ql(), r = "Expected a function";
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
  return t.Cache = e, ji = t, ji;
}
var zi, Xd;
function xy() {
  if (Xd) return zi;
  Xd = 1;
  var e = Ry(), r = 500;
  function t(n) {
    var a = e(n, function(i) {
      return s.size === r && s.clear(), i;
    }), s = a.cache;
    return a;
  }
  return zi = t, zi;
}
var Bi, Zd;
function Py() {
  if (Zd) return Bi;
  Zd = 1;
  var e = xy(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var s = [];
    return a.charCodeAt(0) === 46 && s.push(""), a.replace(r, function(i, o, l, d) {
      s.push(l ? d.replace(t, "$1") : o || i);
    }), s;
  });
  return Bi = n, Bi;
}
var Ui, ef;
function Yt() {
  if (ef) return Ui;
  ef = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = Array(a); ++n < a; )
      s[n] = t(r[n], n, r);
    return s;
  }
  return Ui = e, Ui;
}
var Gi, rf;
function Ay() {
  if (rf) return Gi;
  rf = 1;
  var e = Xr(), r = Yt(), t = Ge(), n = rt(), a = e ? e.prototype : void 0, s = a ? a.toString : void 0;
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
var Ki, tf;
function Ig() {
  if (tf) return Ki;
  tf = 1;
  var e = Ay();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return Ki = r, Ki;
}
var Vi, nf;
function Jt() {
  if (nf) return Vi;
  nf = 1;
  var e = Ge(), r = Dl(), t = Py(), n = Ig();
  function a(s, i) {
    return e(s) ? s : r(s, i) ? [s] : t(n(s));
  }
  return Vi = a, Vi;
}
var Hi, af;
function wt() {
  if (af) return Hi;
  af = 1;
  var e = rt();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return Hi = r, Hi;
}
var Wi, sf;
function Xt() {
  if (sf) return Wi;
  sf = 1;
  var e = Jt(), r = wt();
  function t(n, a) {
    a = e(a, n);
    for (var s = 0, i = a.length; n != null && s < i; )
      n = n[r(a[s++])];
    return s && s == i ? n : void 0;
  }
  return Wi = t, Wi;
}
var Qi, of;
function Oy() {
  if (of) return Qi;
  of = 1;
  var e = Xt();
  function r(t, n, a) {
    var s = t == null ? void 0 : e(t, n);
    return s === void 0 ? a : s;
  }
  return Qi = r, Qi;
}
var Yi, lf;
function Ny() {
  if (lf) return Yi;
  lf = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Yi = e, Yi;
}
var Ji, uf;
function Cg() {
  if (uf) return Ji;
  uf = 1;
  var e = Jt(), r = yt(), t = Ge(), n = Kt(), a = kl(), s = wt();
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
  return Ji = i, Ji;
}
var Xi, cf;
function qg() {
  if (cf) return Xi;
  cf = 1;
  var e = Ny(), r = Cg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Xi = t, Xi;
}
var Zi, df;
function $y() {
  if (df) return Zi;
  df = 1;
  var e = bg(), r = Oy(), t = qg(), n = Dl(), a = wg(), s = _g(), i = wt(), o = 1, l = 2;
  function d(c, f) {
    return n(c) && a(f) ? s(i(c), f) : function(p) {
      var v = r(p, c);
      return v === void 0 && v === f ? t(p, c) : e(f, v, o | l);
    };
  }
  return Zi = d, Zi;
}
var es, ff;
function Sg() {
  if (ff) return es;
  ff = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return es = e, es;
}
var rs, hf;
function Dy() {
  if (hf) return rs;
  hf = 1;
  var e = Xt();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return rs = r, rs;
}
var ts, pf;
function My() {
  if (pf) return ts;
  pf = 1;
  var e = Sg(), r = Dy(), t = Dl(), n = wt();
  function a(s) {
    return t(s) ? e(n(s)) : r(s);
  }
  return ts = a, ts;
}
var ns, gf;
function Ar() {
  if (gf) return ns;
  gf = 1;
  var e = Ey(), r = $y(), t = Vr(), n = Ge(), a = My();
  function s(i) {
    return typeof i == "function" ? i : i == null ? t : typeof i == "object" ? n(i) ? r(i[0], i[1]) : e(i) : a(i);
  }
  return ns = s, ns;
}
var as, vf;
function kg() {
  if (vf) return as;
  vf = 1;
  var e = tg(), r = yy(), t = Ar(), n = Ge();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i, 3));
  }
  return as = a, as;
}
var is, mf;
function Fy() {
  if (mf) return is;
  mf = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return is = t, is;
}
var ss, yf;
function Tg() {
  if (yf) return ss;
  yf = 1;
  var e = Fy(), r = Cg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return ss = t, ss;
}
var os, bf;
function Ly() {
  if (bf) return os;
  bf = 1;
  var e = El(), r = et(), t = yt(), n = Ge(), a = Pr(), s = Zr(), i = Ht(), o = bt(), l = "[object Map]", d = "[object Set]", c = Object.prototype, f = c.hasOwnProperty;
  function p(v) {
    if (v == null)
      return !0;
    if (a(v) && (n(v) || typeof v == "string" || typeof v.splice == "function" || s(v) || o(v) || t(v)))
      return !v.length;
    var m = r(v);
    if (m == l || m == d)
      return !v.size;
    if (i(v))
      return !e(v).length;
    for (var g in v)
      if (f.call(v, g))
        return !1;
    return !0;
  }
  return os = p, os;
}
var ls, wf;
function Eg() {
  if (wf) return ls;
  wf = 1;
  function e(r) {
    return r === void 0;
  }
  return ls = e, ls;
}
var us, _f;
function Rg() {
  if (_f) return us;
  _f = 1;
  var e = Qt(), r = Pr();
  function t(n, a) {
    var s = -1, i = r(n) ? Array(n.length) : [];
    return e(n, function(o, l, d) {
      i[++s] = a(o, l, d);
    }), i;
  }
  return us = t, us;
}
var cs, If;
function xg() {
  if (If) return cs;
  If = 1;
  var e = Yt(), r = Ar(), t = Rg(), n = Ge();
  function a(s, i) {
    var o = n(s) ? e : t;
    return o(s, r(i, 3));
  }
  return cs = a, cs;
}
var ds, Cf;
function jy() {
  if (Cf) return ds;
  Cf = 1;
  function e(r, t, n, a) {
    var s = -1, i = r == null ? 0 : r.length;
    for (a && i && (n = r[++s]); ++s < i; )
      n = t(n, r[s], s, r);
    return n;
  }
  return ds = e, ds;
}
var fs, qf;
function zy() {
  if (qf) return fs;
  qf = 1;
  function e(r, t, n, a, s) {
    return s(r, function(i, o, l) {
      n = a ? (a = !1, i) : t(n, i, o, l);
    }), n;
  }
  return fs = e, fs;
}
var hs, Sf;
function Pg() {
  if (Sf) return hs;
  Sf = 1;
  var e = jy(), r = Qt(), t = Ar(), n = zy(), a = Ge();
  function s(i, o, l) {
    var d = a(i) ? e : n, c = arguments.length < 3;
    return d(i, t(o, 4), l, c, r);
  }
  return hs = s, hs;
}
var ps, kf;
function By() {
  if (kf) return ps;
  kf = 1;
  var e = Ur(), r = Ge(), t = Cr(), n = "[object String]";
  function a(s) {
    return typeof s == "string" || !r(s) && t(s) && e(s) == n;
  }
  return ps = a, ps;
}
var gs, Tf;
function Uy() {
  if (Tf) return gs;
  Tf = 1;
  var e = Sg(), r = e("length");
  return gs = r, gs;
}
var vs, Ef;
function Gy() {
  if (Ef) return vs;
  Ef = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "\\u200d", o = RegExp("[" + i + e + a + s + "]");
  function l(d) {
    return o.test(d);
  }
  return vs = l, vs;
}
var ms, Rf;
function Ky() {
  if (Rf) return ms;
  Rf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "[" + e + "]", o = "[" + a + "]", l = "\\ud83c[\\udffb-\\udfff]", d = "(?:" + o + "|" + l + ")", c = "[^" + e + "]", f = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", v = "\\u200d", m = d + "?", g = "[" + s + "]?", y = "(?:" + v + "(?:" + [c, f, p].join("|") + ")" + g + m + ")*", R = g + m + y, T = "(?:" + [c + o + "?", o, f, p, i].join("|") + ")", F = RegExp(l + "(?=" + l + ")|" + T + R, "g");
  function U(I) {
    for (var b = F.lastIndex = 0; F.test(I); )
      ++b;
    return b;
  }
  return ms = U, ms;
}
var ys, xf;
function Vy() {
  if (xf) return ys;
  xf = 1;
  var e = Uy(), r = Gy(), t = Ky();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return ys = n, ys;
}
var bs, Pf;
function Hy() {
  if (Pf) return bs;
  Pf = 1;
  var e = El(), r = et(), t = Pr(), n = By(), a = Vy(), s = "[object Map]", i = "[object Set]";
  function o(l) {
    if (l == null)
      return 0;
    if (t(l))
      return n(l) ? a(l) : l.length;
    var d = r(l);
    return d == s || d == i ? l.size : e(l).length;
  }
  return bs = o, bs;
}
var ws, Af;
function Wy() {
  if (Af) return ws;
  Af = 1;
  var e = Sl(), r = cg(), t = Nl(), n = Ar(), a = Wt(), s = Ge(), i = Zr(), o = vt(), l = dr(), d = bt();
  function c(f, p, v) {
    var m = s(f), g = m || i(f) || d(f);
    if (p = n(p, 4), v == null) {
      var y = f && f.constructor;
      g ? v = m ? new y() : [] : l(f) ? v = o(y) ? r(a(f)) : {} : v = {};
    }
    return (g ? e : t)(f, function(R, T, F) {
      return p(v, R, T, F);
    }), v;
  }
  return ws = c, ws;
}
var _s, Of;
function Qy() {
  if (Of) return _s;
  Of = 1;
  var e = Xr(), r = yt(), t = Ge(), n = e ? e.isConcatSpreadable : void 0;
  function a(s) {
    return t(s) || r(s) || !!(n && s && s[n]);
  }
  return _s = a, _s;
}
var Is, Nf;
function Ml() {
  if (Nf) return Is;
  Nf = 1;
  var e = xl(), r = Qy();
  function t(n, a, s, i, o) {
    var l = -1, d = n.length;
    for (s || (s = r), o || (o = []); ++l < d; ) {
      var c = n[l];
      a > 0 && s(c) ? a > 1 ? t(c, a - 1, s, i, o) : e(o, c) : i || (o[o.length] = c);
    }
    return o;
  }
  return Is = t, Is;
}
var Cs, $f;
function Yy() {
  if ($f) return Cs;
  $f = 1;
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
  return Cs = e, Cs;
}
var qs, Df;
function Ag() {
  if (Df) return qs;
  Df = 1;
  var e = Yy(), r = Math.max;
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
  return qs = t, qs;
}
var Ss, Mf;
function Jy() {
  if (Mf) return Ss;
  Mf = 1;
  var e = Al(), r = Jp(), t = Vr(), n = r ? function(a, s) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(s),
      writable: !0
    });
  } : t;
  return Ss = n, Ss;
}
var ks, Ff;
function Xy() {
  if (Ff) return ks;
  Ff = 1;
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
  return ks = n, ks;
}
var Ts, Lf;
function Og() {
  if (Lf) return Ts;
  Lf = 1;
  var e = Jy(), r = Xy(), t = r(e);
  return Ts = t, Ts;
}
var Es, jf;
function Zt() {
  if (jf) return Es;
  jf = 1;
  var e = Vr(), r = Ag(), t = Og();
  function n(a, s) {
    return t(r(a, s, e), a + "");
  }
  return Es = n, Es;
}
var Rs, zf;
function Ng() {
  if (zf) return Rs;
  zf = 1;
  function e(r, t, n, a) {
    for (var s = r.length, i = n + (a ? 1 : -1); a ? i-- : ++i < s; )
      if (t(r[i], i, r))
        return i;
    return -1;
  }
  return Rs = e, Rs;
}
var xs, Bf;
function Zy() {
  if (Bf) return xs;
  Bf = 1;
  function e(r) {
    return r !== r;
  }
  return xs = e, xs;
}
var Ps, Uf;
function eb() {
  if (Uf) return Ps;
  Uf = 1;
  function e(r, t, n) {
    for (var a = n - 1, s = r.length; ++a < s; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return Ps = e, Ps;
}
var As, Gf;
function rb() {
  if (Gf) return As;
  Gf = 1;
  var e = Ng(), r = Zy(), t = eb();
  function n(a, s, i) {
    return s === s ? t(a, s, i) : e(a, r, i);
  }
  return As = n, As;
}
var Os, Kf;
function tb() {
  if (Kf) return Os;
  Kf = 1;
  var e = rb();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return Os = r, Os;
}
var Ns, Vf;
function nb() {
  if (Vf) return Ns;
  Vf = 1;
  function e(r, t, n) {
    for (var a = -1, s = r == null ? 0 : r.length; ++a < s; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return Ns = e, Ns;
}
var $s, Hf;
function ab() {
  if (Hf) return $s;
  Hf = 1;
  function e() {
  }
  return $s = e, $s;
}
var Ds, Wf;
function ib() {
  if (Wf) return Ds;
  Wf = 1;
  var e = og(), r = ab(), t = $l(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(s) {
    return new e(s);
  } : r;
  return Ds = a, Ds;
}
var Ms, Qf;
function sb() {
  if (Qf) return Ms;
  Qf = 1;
  var e = vg(), r = tb(), t = nb(), n = mg(), a = ib(), s = $l(), i = 200;
  function o(l, d, c) {
    var f = -1, p = r, v = l.length, m = !0, g = [], y = g;
    if (c)
      m = !1, p = t;
    else if (v >= i) {
      var R = d ? null : a(l);
      if (R)
        return s(R);
      m = !1, p = n, y = new e();
    } else
      y = d ? [] : g;
    e:
      for (; ++f < v; ) {
        var T = l[f], F = d ? d(T) : T;
        if (T = c || T !== 0 ? T : 0, m && F === F) {
          for (var U = y.length; U--; )
            if (y[U] === F)
              continue e;
          d && y.push(F), g.push(T);
        } else p(y, F, c) || (y !== g && y.push(F), g.push(T));
      }
    return g;
  }
  return Ms = o, Ms;
}
var Fs, Yf;
function $g() {
  if (Yf) return Fs;
  Yf = 1;
  var e = Pr(), r = Cr();
  function t(n) {
    return r(n) && e(n);
  }
  return Fs = t, Fs;
}
var Ls, Jf;
function ob() {
  if (Jf) return Ls;
  Jf = 1;
  var e = Ml(), r = Zt(), t = sb(), n = $g(), a = r(function(s) {
    return t(e(s, 1, n, !0));
  });
  return Ls = a, Ls;
}
var js, Xf;
function lb() {
  if (Xf) return js;
  Xf = 1;
  var e = Yt();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return js = r, js;
}
var zs, Zf;
function Dg() {
  if (Zf) return zs;
  Zf = 1;
  var e = lb(), r = jr();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return zs = t, zs;
}
var Bs, eh;
function fr() {
  if (eh) return Bs;
  eh = 1;
  var e;
  if (typeof Il == "function")
    try {
      e = {
        clone: gy(),
        constant: Al(),
        each: gg(),
        filter: kg(),
        has: Tg(),
        isArray: Ge(),
        isEmpty: Ly(),
        isFunction: vt(),
        isUndefined: Eg(),
        keys: jr(),
        map: xg(),
        reduce: Pg(),
        size: Hy(),
        transform: Wy(),
        union: ob(),
        values: Dg()
      };
    } catch {
    }
  return e || (e = window._), Bs = e, Bs;
}
var Us, rh;
function Fl() {
  if (rh) return Us;
  rh = 1;
  var e = fr();
  Us = a;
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
    return e.each(c, function(m) {
      p.length > 1 ? v.setNode(m, f) : v.setNode(m);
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
    e.each(this._nodes, function(g, y) {
      c(y) && f.setNode(y, g);
    }), e.each(this._edgeObjs, function(g) {
      f.hasNode(g.v) && f.hasNode(g.w) && f.setEdge(g, p.edge(g));
    });
    var v = {};
    function m(g) {
      var y = p.parent(g);
      return y === void 0 || f.hasNode(y) ? (v[g] = y, y) : y in v ? v[y] : m(y);
    }
    return this._isCompound && e.each(f.nodes(), function(g) {
      f.setParent(g, m(g));
    }), f;
  }, a.prototype.setDefaultEdgeLabel = function(c) {
    return e.isFunction(c) || (c = e.constant(c)), this._defaultEdgeLabelFn = c, this;
  }, a.prototype.edgeCount = function() {
    return this._edgeCount;
  }, a.prototype.edges = function() {
    return e.values(this._edgeObjs);
  }, a.prototype.setPath = function(c, f) {
    var p = this, v = arguments;
    return e.reduce(c, function(m, g) {
      return v.length > 1 ? p.setEdge(m, g, f) : p.setEdge(m, g), g;
    }), this;
  }, a.prototype.setEdge = function() {
    var c, f, p, v, m = !1, g = arguments[0];
    typeof g == "object" && g !== null && "v" in g ? (c = g.v, f = g.w, p = g.name, arguments.length === 2 && (v = arguments[1], m = !0)) : (c = g, f = arguments[1], p = arguments[3], arguments.length > 2 && (v = arguments[2], m = !0)), c = "" + c, f = "" + f, e.isUndefined(p) || (p = "" + p);
    var y = o(this._isDirected, c, f, p);
    if (e.has(this._edgeLabels, y))
      return m && (this._edgeLabels[y] = v), this;
    if (!e.isUndefined(p) && !this._isMultigraph)
      throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(c), this.setNode(f), this._edgeLabels[y] = m ? v : this._defaultEdgeLabelFn(c, f, p);
    var R = l(this._isDirected, c, f, p);
    return c = R.v, f = R.w, Object.freeze(R), this._edgeObjs[y] = R, s(this._preds[f], c), s(this._sucs[c], f), this._in[f][y] = R, this._out[c][y] = R, this._edgeCount++, this;
  }, a.prototype.edge = function(c, f, p) {
    var v = arguments.length === 1 ? d(this._isDirected, arguments[0]) : o(this._isDirected, c, f, p);
    return this._edgeLabels[v];
  }, a.prototype.hasEdge = function(c, f, p) {
    var v = arguments.length === 1 ? d(this._isDirected, arguments[0]) : o(this._isDirected, c, f, p);
    return e.has(this._edgeLabels, v);
  }, a.prototype.removeEdge = function(c, f, p) {
    var v = arguments.length === 1 ? d(this._isDirected, arguments[0]) : o(this._isDirected, c, f, p), m = this._edgeObjs[v];
    return m && (c = m.v, f = m.w, delete this._edgeLabels[v], delete this._edgeObjs[v], i(this._preds[f], c), i(this._sucs[c], f), delete this._in[f][v], delete this._out[c][v], this._edgeCount--), this;
  }, a.prototype.inEdges = function(c, f) {
    var p = this._in[c];
    if (p) {
      var v = e.values(p);
      return f ? e.filter(v, function(m) {
        return m.v === f;
      }) : v;
    }
  }, a.prototype.outEdges = function(c, f) {
    var p = this._out[c];
    if (p) {
      var v = e.values(p);
      return f ? e.filter(v, function(m) {
        return m.w === f;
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
    var m = "" + f, g = "" + p;
    if (!c && m > g) {
      var y = m;
      m = g, g = y;
    }
    return m + n + g + n + (e.isUndefined(v) ? r : v);
  }
  function l(c, f, p, v) {
    var m = "" + f, g = "" + p;
    if (!c && m > g) {
      var y = m;
      m = g, g = y;
    }
    var R = { v: m, w: g };
    return v && (R.name = v), R;
  }
  function d(c, f) {
    return o(c, f.v, f.w, f.name);
  }
  return Us;
}
var Gs, th;
function ub() {
  return th || (th = 1, Gs = "2.1.8"), Gs;
}
var Ks, nh;
function cb() {
  return nh || (nh = 1, Ks = {
    Graph: Fl(),
    version: ub()
  }), Ks;
}
var Vs, ah;
function db() {
  if (ah) return Vs;
  ah = 1;
  var e = fr(), r = Fl();
  Vs = {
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
  return Vs;
}
var Hs, ih;
function fb() {
  if (ih) return Hs;
  ih = 1;
  var e = fr();
  Hs = r;
  function r(t) {
    var n = {}, a = [], s;
    function i(o) {
      e.has(n, o) || (n[o] = !0, s.push(o), e.each(t.successors(o), i), e.each(t.predecessors(o), i));
    }
    return e.each(t.nodes(), function(o) {
      s = [], i(o), s.length && a.push(s);
    }), a;
  }
  return Hs;
}
var Ws, sh;
function Mg() {
  if (sh) return Ws;
  sh = 1;
  var e = fr();
  Ws = r;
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
  }, Ws;
}
var Qs, oh;
function Fg() {
  if (oh) return Qs;
  oh = 1;
  var e = fr(), r = Mg();
  Qs = n;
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
    var d = {}, c = new r(), f, p, v = function(m) {
      var g = m.v !== f ? m.v : m.w, y = d[g], R = o(m), T = p.distance + R;
      if (R < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + m + " Weight: " + R);
      T < y.distance && (y.distance = T, y.predecessor = f, c.decrease(g, T));
    };
    for (s.nodes().forEach(function(m) {
      var g = m === i ? 0 : Number.POSITIVE_INFINITY;
      d[m] = { distance: g }, c.add(m, g);
    }); c.size() > 0 && (f = c.removeMin(), p = d[f], p.distance !== Number.POSITIVE_INFINITY); )
      l(f).forEach(v);
    return d;
  }
  return Qs;
}
var Ys, lh;
function hb() {
  if (lh) return Ys;
  lh = 1;
  var e = Fg(), r = fr();
  Ys = t;
  function t(n, a, s) {
    return r.transform(n.nodes(), function(i, o) {
      i[o] = e(n, o, a, s);
    }, {});
  }
  return Ys;
}
var Js, uh;
function Lg() {
  if (uh) return Js;
  uh = 1;
  var e = fr();
  Js = r;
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
  return Js;
}
var Xs, ch;
function pb() {
  if (ch) return Xs;
  ch = 1;
  var e = fr(), r = Lg();
  Xs = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return Xs;
}
var Zs, dh;
function gb() {
  if (dh) return Zs;
  dh = 1;
  var e = fr();
  Zs = t;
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
          var m = p[d], g = c[v], y = p[v], R = m.distance + g.distance;
          R < y.distance && (y.distance = R, y.predecessor = g.predecessor);
        });
      });
    }), o;
  }
  return Zs;
}
var eo, fh;
function jg() {
  if (fh) return eo;
  fh = 1;
  var e = fr();
  eo = r, r.CycleException = t;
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
  return t.prototype = new Error(), eo;
}
var ro, hh;
function vb() {
  if (hh) return ro;
  hh = 1;
  var e = jg();
  ro = r;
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
  return ro;
}
var to, ph;
function zg() {
  if (ph) return to;
  ph = 1;
  var e = fr();
  to = r;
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
  return to;
}
var no, gh;
function mb() {
  if (gh) return no;
  gh = 1;
  var e = zg();
  no = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return no;
}
var ao, vh;
function yb() {
  if (vh) return ao;
  vh = 1;
  var e = zg();
  ao = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return ao;
}
var io, mh;
function bb() {
  if (mh) return io;
  mh = 1;
  var e = fr(), r = Fl(), t = Mg();
  io = n;
  function n(a, s) {
    var i = new r(), o = {}, l = new t(), d;
    function c(p) {
      var v = p.v === d ? p.w : p.v, m = l.priority(v);
      if (m !== void 0) {
        var g = s(p);
        g < m && (o[v] = d, l.decrease(v, g));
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
  return io;
}
var so, yh;
function wb() {
  return yh || (yh = 1, so = {
    components: fb(),
    dijkstra: Fg(),
    dijkstraAll: hb(),
    findCycles: pb(),
    floydWarshall: gb(),
    isAcyclic: vb(),
    postorder: mb(),
    preorder: yb(),
    prim: bb(),
    tarjan: Lg(),
    topsort: jg()
  }), so;
}
var oo, bh;
function _b() {
  if (bh) return oo;
  bh = 1;
  var e = cb();
  return oo = {
    Graph: e.Graph,
    json: db(),
    alg: wb(),
    version: e.version
  }, oo;
}
var Nt;
if (typeof Il == "function")
  try {
    Nt = _b();
  } catch {
  }
Nt || (Nt = window.graphlib);
var mr = Nt, lo, wh;
function Ib() {
  if (wh) return lo;
  wh = 1;
  var e = fg(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return lo = n, lo;
}
var uo, _h;
function en() {
  if (_h) return uo;
  _h = 1;
  var e = Jr(), r = Pr(), t = Kt(), n = dr();
  function a(s, i, o) {
    if (!n(o))
      return !1;
    var l = typeof i;
    return (l == "number" ? r(o) && t(i, o.length) : l == "string" && i in o) ? e(o[i], s) : !1;
  }
  return uo = a, uo;
}
var co, Ih;
function Cb() {
  if (Ih) return co;
  Ih = 1;
  var e = Zt(), r = Jr(), t = en(), n = Kr(), a = Object.prototype, s = a.hasOwnProperty, i = e(function(o, l) {
    o = Object(o);
    var d = -1, c = l.length, f = c > 2 ? l[2] : void 0;
    for (f && t(l[0], l[1], f) && (c = 1); ++d < c; )
      for (var p = l[d], v = n(p), m = -1, g = v.length; ++m < g; ) {
        var y = v[m], R = o[y];
        (R === void 0 || r(R, a[y]) && !s.call(o, y)) && (o[y] = p[y]);
      }
    return o;
  });
  return co = i, co;
}
var fo, Ch;
function qb() {
  if (Ch) return fo;
  Ch = 1;
  var e = Ar(), r = Pr(), t = jr();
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
  return fo = n, fo;
}
var ho, qh;
function Sb() {
  if (qh) return ho;
  qh = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return ho = r, ho;
}
var po, Sh;
function kb() {
  if (Sh) return po;
  Sh = 1;
  var e = Sb(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return po = t, po;
}
var go, kh;
function Tb() {
  if (kh) return go;
  kh = 1;
  var e = kb(), r = dr(), t = rt(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, s = /^0b[01]+$/i, i = /^0o[0-7]+$/i, o = parseInt;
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
  return go = l, go;
}
var vo, Th;
function Bg() {
  if (Th) return vo;
  Th = 1;
  var e = Tb(), r = 1 / 0, t = 17976931348623157e292;
  function n(a) {
    if (!a)
      return a === 0 ? a : 0;
    if (a = e(a), a === r || a === -r) {
      var s = a < 0 ? -1 : 1;
      return s * t;
    }
    return a === a ? a : 0;
  }
  return vo = n, vo;
}
var mo, Eh;
function Eb() {
  if (Eh) return mo;
  Eh = 1;
  var e = Bg();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return mo = r, mo;
}
var yo, Rh;
function Rb() {
  if (Rh) return yo;
  Rh = 1;
  var e = Ng(), r = Ar(), t = Eb(), n = Math.max;
  function a(s, i, o) {
    var l = s == null ? 0 : s.length;
    if (!l)
      return -1;
    var d = o == null ? 0 : t(o);
    return d < 0 && (d = n(l + d, 0)), e(s, r(i, 3), d);
  }
  return yo = a, yo;
}
var bo, xh;
function xb() {
  if (xh) return bo;
  xh = 1;
  var e = qb(), r = Rb(), t = e(r);
  return bo = t, bo;
}
var wo, Ph;
function Ug() {
  if (Ph) return wo;
  Ph = 1;
  var e = Ml();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return wo = r, wo;
}
var _o, Ah;
function Pb() {
  if (Ah) return _o;
  Ah = 1;
  var e = Ol(), r = hg(), t = Kr();
  function n(a, s) {
    return a == null ? a : e(a, r(s), t);
  }
  return _o = n, _o;
}
var Io, Oh;
function Ab() {
  if (Oh) return Io;
  Oh = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return Io = e, Io;
}
var Co, Nh;
function Ob() {
  if (Nh) return Co;
  Nh = 1;
  var e = Ut(), r = Nl(), t = Ar();
  function n(a, s) {
    var i = {};
    return s = t(s, 3), r(a, function(o, l, d) {
      e(i, l, s(o, l, d));
    }), i;
  }
  return Co = n, Co;
}
var qo, $h;
function Ll() {
  if ($h) return qo;
  $h = 1;
  var e = rt();
  function r(t, n, a) {
    for (var s = -1, i = t.length; ++s < i; ) {
      var o = t[s], l = n(o);
      if (l != null && (d === void 0 ? l === l && !e(l) : a(l, d)))
        var d = l, c = o;
    }
    return c;
  }
  return qo = r, qo;
}
var So, Dh;
function Nb() {
  if (Dh) return So;
  Dh = 1;
  function e(r, t) {
    return r > t;
  }
  return So = e, So;
}
var ko, Mh;
function $b() {
  if (Mh) return ko;
  Mh = 1;
  var e = Ll(), r = Nb(), t = Vr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return ko = n, ko;
}
var To, Fh;
function Gg() {
  if (Fh) return To;
  Fh = 1;
  var e = Ut(), r = Jr();
  function t(n, a, s) {
    (s !== void 0 && !r(n[a], s) || s === void 0 && !(a in n)) && e(n, a, s);
  }
  return To = t, To;
}
var Eo, Lh;
function Db() {
  if (Lh) return Eo;
  Lh = 1;
  var e = Ur(), r = Wt(), t = Cr(), n = "[object Object]", a = Function.prototype, s = Object.prototype, i = a.toString, o = s.hasOwnProperty, l = i.call(Object);
  function d(c) {
    if (!t(c) || e(c) != n)
      return !1;
    var f = r(c);
    if (f === null)
      return !0;
    var p = o.call(f, "constructor") && f.constructor;
    return typeof p == "function" && p instanceof p && i.call(p) == l;
  }
  return Eo = d, Eo;
}
var Ro, jh;
function Kg() {
  if (jh) return Ro;
  jh = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return Ro = e, Ro;
}
var xo, zh;
function Mb() {
  if (zh) return xo;
  zh = 1;
  var e = mt(), r = Kr();
  function t(n) {
    return e(n, r(n));
  }
  return xo = t, xo;
}
var Po, Bh;
function Fb() {
  if (Bh) return Po;
  Bh = 1;
  var e = Gg(), r = eg(), t = ug(), n = rg(), a = dg(), s = yt(), i = Ge(), o = $g(), l = Zr(), d = vt(), c = dr(), f = Db(), p = bt(), v = Kg(), m = Mb();
  function g(y, R, T, F, U, I, b) {
    var S = v(y, T), $ = v(R, T), Y = b.get($);
    if (Y) {
      e(y, T, Y);
      return;
    }
    var V = I ? I(S, $, T + "", y, R, b) : void 0, j = V === void 0;
    if (j) {
      var te = i($), fe = !te && l($), se = !te && !fe && p($);
      V = $, te || fe || se ? i(S) ? V = S : o(S) ? V = n(S) : fe ? (j = !1, V = r($, !0)) : se ? (j = !1, V = t($, !0)) : V = [] : f($) || s($) ? (V = S, s(S) ? V = m(S) : (!c(S) || d(S)) && (V = a($))) : j = !1;
    }
    j && (b.set($, V), U(V, $, F, I, b), b.delete($)), e(y, T, V);
  }
  return Po = g, Po;
}
var Ao, Uh;
function Lb() {
  if (Uh) return Ao;
  Uh = 1;
  var e = Bt(), r = Gg(), t = Ol(), n = Fb(), a = dr(), s = Kr(), i = Kg();
  function o(l, d, c, f, p) {
    l !== d && t(d, function(v, m) {
      if (p || (p = new e()), a(v))
        n(l, d, m, c, o, f, p);
      else {
        var g = f ? f(i(l, m), v, m + "", l, d, p) : void 0;
        g === void 0 && (g = v), r(l, m, g);
      }
    }, s);
  }
  return Ao = o, Ao;
}
var Oo, Gh;
function jb() {
  if (Gh) return Oo;
  Gh = 1;
  var e = Zt(), r = en();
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
  return Oo = t, Oo;
}
var No, Kh;
function zb() {
  if (Kh) return No;
  Kh = 1;
  var e = Lb(), r = jb(), t = r(function(n, a, s) {
    e(n, a, s);
  });
  return No = t, No;
}
var $o, Vh;
function Vg() {
  if (Vh) return $o;
  Vh = 1;
  function e(r, t) {
    return r < t;
  }
  return $o = e, $o;
}
var Do, Hh;
function Bb() {
  if (Hh) return Do;
  Hh = 1;
  var e = Ll(), r = Vg(), t = Vr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return Do = n, Do;
}
var Mo, Wh;
function Ub() {
  if (Wh) return Mo;
  Wh = 1;
  var e = Ll(), r = Ar(), t = Vg();
  function n(a, s) {
    return a && a.length ? e(a, r(s, 2), t) : void 0;
  }
  return Mo = n, Mo;
}
var Fo, Qh;
function Gb() {
  if (Qh) return Fo;
  Qh = 1;
  var e = vr(), r = function() {
    return e.Date.now();
  };
  return Fo = r, Fo;
}
var Lo, Yh;
function Kb() {
  if (Yh) return Lo;
  Yh = 1;
  var e = Gt(), r = Jt(), t = Kt(), n = dr(), a = wt();
  function s(i, o, l, d) {
    if (!n(i))
      return i;
    o = r(o, i);
    for (var c = -1, f = o.length, p = f - 1, v = i; v != null && ++c < f; ) {
      var m = a(o[c]), g = l;
      if (m === "__proto__" || m === "constructor" || m === "prototype")
        return i;
      if (c != p) {
        var y = v[m];
        g = d ? d(y, m, v) : void 0, g === void 0 && (g = n(y) ? y : t(o[c + 1]) ? [] : {});
      }
      e(v, m, g), v = v[m];
    }
    return i;
  }
  return Lo = s, Lo;
}
var jo, Jh;
function Vb() {
  if (Jh) return jo;
  Jh = 1;
  var e = Xt(), r = Kb(), t = Jt();
  function n(a, s, i) {
    for (var o = -1, l = s.length, d = {}; ++o < l; ) {
      var c = s[o], f = e(a, c);
      i(f, c) && r(d, t(c, a), f);
    }
    return d;
  }
  return jo = n, jo;
}
var zo, Xh;
function Hb() {
  if (Xh) return zo;
  Xh = 1;
  var e = Vb(), r = qg();
  function t(n, a) {
    return e(n, a, function(s, i) {
      return r(n, i);
    });
  }
  return zo = t, zo;
}
var Bo, Zh;
function Wb() {
  if (Zh) return Bo;
  Zh = 1;
  var e = Ug(), r = Ag(), t = Og();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return Bo = n, Bo;
}
var Uo, ep;
function Qb() {
  if (ep) return Uo;
  ep = 1;
  var e = Hb(), r = Wb(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return Uo = t, Uo;
}
var Go, rp;
function Yb() {
  if (rp) return Go;
  rp = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, s, i) {
    for (var o = -1, l = r(e((a - n) / (s || 1)), 0), d = Array(l); l--; )
      d[i ? l : ++o] = n, n += s;
    return d;
  }
  return Go = t, Go;
}
var Ko, tp;
function Jb() {
  if (tp) return Ko;
  tp = 1;
  var e = Yb(), r = en(), t = Bg();
  function n(a) {
    return function(s, i, o) {
      return o && typeof o != "number" && r(s, i, o) && (i = o = void 0), s = t(s), i === void 0 ? (i = s, s = 0) : i = t(i), o = o === void 0 ? s < i ? 1 : -1 : t(o), e(s, i, o, a);
    };
  }
  return Ko = n, Ko;
}
var Vo, np;
function Xb() {
  if (np) return Vo;
  np = 1;
  var e = Jb(), r = e();
  return Vo = r, Vo;
}
var Ho, ap;
function Zb() {
  if (ap) return Ho;
  ap = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return Ho = e, Ho;
}
var Wo, ip;
function ew() {
  if (ip) return Wo;
  ip = 1;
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
  return Wo = r, Wo;
}
var Qo, sp;
function rw() {
  if (sp) return Qo;
  sp = 1;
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
  return Qo = r, Qo;
}
var Yo, op;
function tw() {
  if (op) return Yo;
  op = 1;
  var e = Yt(), r = Xt(), t = Ar(), n = Rg(), a = Zb(), s = Vt(), i = rw(), o = Vr(), l = Ge();
  function d(c, f, p) {
    f.length ? f = e(f, function(g) {
      return l(g) ? function(y) {
        return r(y, g.length === 1 ? g[0] : g);
      } : g;
    }) : f = [o];
    var v = -1;
    f = e(f, s(t));
    var m = n(c, function(g, y, R) {
      var T = e(f, function(F) {
        return F(g);
      });
      return { criteria: T, index: ++v, value: g };
    });
    return a(m, function(g, y) {
      return i(g, y, p);
    });
  }
  return Yo = d, Yo;
}
var Jo, lp;
function nw() {
  if (lp) return Jo;
  lp = 1;
  var e = Ml(), r = tw(), t = Zt(), n = en(), a = t(function(s, i) {
    if (s == null)
      return [];
    var o = i.length;
    return o > 1 && n(s, i[0], i[1]) ? i = [] : o > 2 && n(i[0], i[1], i[2]) && (i = [i[0]]), r(s, e(i, 1), []);
  });
  return Jo = a, Jo;
}
var Xo, up;
function aw() {
  if (up) return Xo;
  up = 1;
  var e = Ig(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return Xo = t, Xo;
}
var Zo, cp;
function iw() {
  if (cp) return Zo;
  cp = 1;
  function e(r, t, n) {
    for (var a = -1, s = r.length, i = t.length, o = {}; ++a < s; ) {
      var l = a < i ? t[a] : void 0;
      n(o, r[a], l);
    }
    return o;
  }
  return Zo = e, Zo;
}
var el, dp;
function sw() {
  if (dp) return el;
  dp = 1;
  var e = Gt(), r = iw();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return el = t, el;
}
var $t;
if (typeof Il == "function")
  try {
    $t = {
      cloneDeep: Ib(),
      constant: Al(),
      defaults: Cb(),
      each: gg(),
      filter: kg(),
      find: xb(),
      flatten: Ug(),
      forEach: pg(),
      forIn: Pb(),
      has: Tg(),
      isUndefined: Eg(),
      last: Ab(),
      map: xg(),
      mapValues: Ob(),
      max: $b(),
      merge: zb(),
      min: Bb(),
      minBy: Ub(),
      now: Gb(),
      pick: Qb(),
      range: Xb(),
      reduce: Pg(),
      sortBy: nw(),
      uniqueId: aw(),
      values: Dg(),
      zipObject: sw()
    };
  } catch {
  }
$t || ($t = window._);
var Fe = $t, ow = rn;
function rn() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
rn.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return Hg(r), r;
};
rn.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && Hg(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
rn.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, lw)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function Hg(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function lw(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var Tr = Fe, uw = mr.Graph, cw = ow, dw = hw, fw = Tr.constant(1);
function hw(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = gw(e, r || fw), n = pw(t.graph, t.buckets, t.zeroIdx);
  return Tr.flatten(Tr.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function pw(e, r, t) {
  for (var n = [], a = r[r.length - 1], s = r[0], i; e.nodeCount(); ) {
    for (; i = s.dequeue(); )
      rl(e, r, t, i);
    for (; i = a.dequeue(); )
      rl(e, r, t, i);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (i = r[o].dequeue(), i) {
          n = n.concat(rl(e, r, t, i, !0));
          break;
        }
    }
  }
  return n;
}
function rl(e, r, t, n, a) {
  var s = a ? [] : void 0;
  return Tr.forEach(e.inEdges(n.v), function(i) {
    var o = e.edge(i), l = e.node(i.v);
    a && s.push({ v: i.v, w: i.w }), l.out -= o, vl(r, t, l);
  }), Tr.forEach(e.outEdges(n.v), function(i) {
    var o = e.edge(i), l = i.w, d = e.node(l);
    d.in -= o, vl(r, t, d);
  }), e.removeNode(n.v), s;
}
function gw(e, r) {
  var t = new uw(), n = 0, a = 0;
  Tr.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), Tr.forEach(e.edges(), function(o) {
    var l = t.edge(o.v, o.w) || 0, d = r(o), c = l + d;
    t.setEdge(o.v, o.w, c), a = Math.max(a, t.node(o.v).out += d), n = Math.max(n, t.node(o.w).in += d);
  });
  var s = Tr.range(a + n + 3).map(function() {
    return new cw();
  }), i = n + 1;
  return Tr.forEach(t.nodes(), function(o) {
    vl(s, i, t.node(o));
  }), { graph: t, buckets: s, zeroIdx: i };
}
function vl(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var Br = Fe, vw = dw, mw = {
  run: yw,
  undo: ww
};
function yw(e) {
  var r = e.graph().acyclicer === "greedy" ? vw(e, t(e)) : bw(e);
  Br.forEach(r, function(n) {
    var a = e.edge(n);
    e.removeEdge(n), a.forwardName = n.name, a.reversed = !0, e.setEdge(n.w, n.v, a, Br.uniqueId("rev"));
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
    Br.has(n, s) || (n[s] = !0, t[s] = !0, Br.forEach(e.outEdges(s), function(i) {
      Br.has(t, i.w) ? r.push(i) : a(i.w);
    }), delete t[s]);
  }
  return Br.forEach(e.nodes(), a), r;
}
function ww(e) {
  Br.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var ke = Fe, Wg = mr.Graph, sr = {
  addDummyNode: Qg,
  simplify: _w,
  asNonCompoundGraph: Iw,
  successorWeights: Cw,
  predecessorWeights: qw,
  intersectRect: Sw,
  buildLayerMatrix: kw,
  normalizeRanks: Tw,
  removeEmptyRanks: Ew,
  addBorderNode: Rw,
  maxRank: Yg,
  partition: xw,
  time: Pw,
  notime: Aw
};
function Qg(e, r, t, n) {
  var a;
  do
    a = ke.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function _w(e) {
  var r = new Wg().setGraph(e.graph());
  return ke.forEach(e.nodes(), function(t) {
    r.setNode(t, e.node(t));
  }), ke.forEach(e.edges(), function(t) {
    var n = r.edge(t.v, t.w) || { weight: 0, minlen: 1 }, a = e.edge(t);
    r.setEdge(t.v, t.w, {
      weight: n.weight + a.weight,
      minlen: Math.max(n.minlen, a.minlen)
    });
  }), r;
}
function Iw(e) {
  var r = new Wg({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return ke.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), ke.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function Cw(e) {
  var r = ke.map(e.nodes(), function(t) {
    var n = {};
    return ke.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return ke.zipObject(e.nodes(), r);
}
function qw(e) {
  var r = ke.map(e.nodes(), function(t) {
    var n = {};
    return ke.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return ke.zipObject(e.nodes(), r);
}
function Sw(e, r) {
  var t = e.x, n = e.y, a = r.x - t, s = r.y - n, i = e.width / 2, o = e.height / 2;
  if (!a && !s)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var l, d;
  return Math.abs(s) * i > Math.abs(a) * o ? (s < 0 && (o = -o), l = o * a / s, d = o) : (a < 0 && (i = -i), l = i, d = i * s / a), { x: t + l, y: n + d };
}
function kw(e) {
  var r = ke.map(ke.range(Yg(e) + 1), function() {
    return [];
  });
  return ke.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    ke.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function Tw(e) {
  var r = ke.min(ke.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  ke.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    ke.has(n, "rank") && (n.rank -= r);
  });
}
function Ew(e) {
  var r = ke.min(ke.map(e.nodes(), function(s) {
    return e.node(s).rank;
  })), t = [];
  ke.forEach(e.nodes(), function(s) {
    var i = e.node(s).rank - r;
    t[i] || (t[i] = []), t[i].push(s);
  });
  var n = 0, a = e.graph().nodeRankFactor;
  ke.forEach(t, function(s, i) {
    ke.isUndefined(s) && i % a !== 0 ? --n : n && ke.forEach(s, function(o) {
      e.node(o).rank += n;
    });
  });
}
function Rw(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), Qg(e, "border", a, r);
}
function Yg(e) {
  return ke.max(ke.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!ke.isUndefined(t))
      return t;
  }));
}
function xw(e, r) {
  var t = { lhs: [], rhs: [] };
  return ke.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function Pw(e, r) {
  var t = ke.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (ke.now() - t) + "ms");
  }
}
function Aw(e, r) {
  return r();
}
var Jg = Fe, Ow = sr, Nw = {
  run: $w,
  undo: Mw
};
function $w(e) {
  e.graph().dummyChains = [], Jg.forEach(e.edges(), function(r) {
    Dw(e, r);
  });
}
function Dw(e, r) {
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
function Mw(e) {
  Jg.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var Tt = Fe, tn = {
  longestPath: Fw,
  slack: Lw
};
function Fw(e) {
  var r = {};
  function t(n) {
    var a = e.node(n);
    if (Tt.has(r, n))
      return a.rank;
    r[n] = !0;
    var s = Tt.min(Tt.map(e.outEdges(n), function(i) {
      return t(i.w) - e.edge(i).minlen;
    }));
    return (s === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    s === void 0 || // return value of _.map([]) for Lodash 4
    s === null) && (s = 0), a.rank = s;
  }
  Tt.forEach(e.sources(), t);
}
function Lw(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var Dt = Fe, jw = mr.Graph, Mt = tn.slack, Xg = zw;
function zw(e) {
  var r = new jw({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, s; Bw(r, e) < n; )
    a = Uw(r, e), s = r.hasNode(a.v) ? Mt(e, a) : -Mt(e, a), Gw(r, e, s);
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
function Uw(e, r) {
  return Dt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return Mt(r, t);
  });
}
function Gw(e, r, t) {
  Dt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var xr = Fe, Kw = Xg, Vw = tn.slack, Hw = tn.longestPath, Ww = mr.alg.preorder, Qw = mr.alg.postorder, Yw = sr.simplify, Jw = Hr;
Hr.initLowLimValues = zl;
Hr.initCutValues = jl;
Hr.calcCutValue = Zg;
Hr.leaveEdge = rv;
Hr.enterEdge = tv;
Hr.exchangeEdges = nv;
function Hr(e) {
  e = Yw(e), Hw(e);
  var r = Kw(e);
  zl(r), jl(r, e);
  for (var t, n; t = rv(r); )
    n = tv(r, e, t), nv(r, e, t, n);
}
function jl(e, r) {
  var t = Qw(e, e.nodes());
  t = t.slice(0, t.length - 1), xr.forEach(t, function(n) {
    Xw(e, r, n);
  });
}
function Xw(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = Zg(e, r, t);
}
function Zg(e, r, t) {
  var n = e.node(t), a = n.parent, s = !0, i = r.edge(t, a), o = 0;
  return i || (s = !1, i = r.edge(a, t)), o = i.weight, xr.forEach(r.nodeEdges(t), function(l) {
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
  arguments.length < 2 && (r = e.nodes()[0]), ev(e, {}, 1, r);
}
function ev(e, r, t, n, a) {
  var s = t, i = e.node(n);
  return r[n] = !0, xr.forEach(e.neighbors(n), function(o) {
    xr.has(r, o) || (t = ev(e, r, t, o, n));
  }), i.low = s, i.lim = t++, a ? i.parent = a : delete i.parent, t;
}
function rv(e) {
  return xr.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function tv(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var s = e.node(n), i = e.node(a), o = s, l = !1;
  s.lim > i.lim && (o = i, l = !0);
  var d = xr.filter(r.edges(), function(c) {
    return l === fp(e, e.node(c.v), o) && l !== fp(e, e.node(c.w), o);
  });
  return xr.minBy(d, function(c) {
    return Vw(r, c);
  });
}
function nv(e, r, t, n) {
  var a = t.v, s = t.w;
  e.removeEdge(a, s), e.setEdge(n.v, n.w, {}), zl(e), jl(e, r), Zw(e, r);
}
function Zw(e, r) {
  var t = xr.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = Ww(e, t);
  n = n.slice(1), xr.forEach(n, function(a) {
    var s = e.node(a).parent, i = r.edge(a, s), o = !1;
    i || (i = r.edge(s, a), o = !0), r.node(a).rank = r.node(s).rank + (o ? i.minlen : -i.minlen);
  });
}
function e_(e, r, t) {
  return e.hasEdge(r, t);
}
function fp(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var r_ = tn, av = r_.longestPath, t_ = Xg, n_ = Jw, a_ = i_;
function i_(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      hp(e);
      break;
    case "tight-tree":
      o_(e);
      break;
    case "longest-path":
      s_(e);
      break;
    default:
      hp(e);
  }
}
var s_ = av;
function o_(e) {
  av(e), t_(e);
}
function hp(e) {
  n_(e);
}
var ml = Fe, l_ = u_;
function u_(e) {
  var r = d_(e);
  ml.forEach(e.graph().dummyChains, function(t) {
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
    ml.forEach(e.children(a), n), r[a] = { low: s, lim: t++ };
  }
  return ml.forEach(e.children(), n), r;
}
var Er = Fe, yl = sr, f_ = {
  run: h_,
  cleanup: v_
};
function h_(e) {
  var r = yl.addDummyNode(e, "root", {}, "_root"), t = p_(e), n = Er.max(Er.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, Er.forEach(e.edges(), function(i) {
    e.edge(i).minlen *= a;
  });
  var s = g_(e) + 1;
  Er.forEach(e.children(), function(i) {
    iv(e, r, a, s, n, t, i);
  }), e.graph().nodeRankFactor = a;
}
function iv(e, r, t, n, a, s, i) {
  var o = e.children(i);
  if (!o.length) {
    i !== r && e.setEdge(r, i, { weight: 0, minlen: t });
    return;
  }
  var l = yl.addBorderNode(e, "_bt"), d = yl.addBorderNode(e, "_bb"), c = e.node(i);
  e.setParent(l, i), c.borderTop = l, e.setParent(d, i), c.borderBottom = d, Er.forEach(o, function(f) {
    iv(e, r, t, n, a, s, f);
    var p = e.node(f), v = p.borderTop ? p.borderTop : f, m = p.borderBottom ? p.borderBottom : f, g = p.borderTop ? n : 2 * n, y = v !== m ? 1 : a - s[i] + 1;
    e.setEdge(l, v, {
      weight: g,
      minlen: y,
      nestingEdge: !0
    }), e.setEdge(m, d, {
      weight: g,
      minlen: y,
      nestingEdge: !0
    });
  }), e.parent(i) || e.setEdge(r, l, { weight: 0, minlen: a + s[i] });
}
function p_(e) {
  var r = {};
  function t(n, a) {
    var s = e.children(n);
    s && s.length && Er.forEach(s, function(i) {
      t(i, a + 1);
    }), r[n] = a;
  }
  return Er.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function g_(e) {
  return Er.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function v_(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, Er.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var tl = Fe, m_ = sr, y_ = b_;
function b_(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && tl.forEach(n, r), tl.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var s = a.minRank, i = a.maxRank + 1; s < i; ++s)
        pp(e, "borderLeft", "_bl", t, a, s), pp(e, "borderRight", "_br", t, a, s);
    }
  }
  tl.forEach(e.children(), r);
}
function pp(e, r, t, n, a, s) {
  var i = { width: 0, height: 0, rank: s, borderType: r }, o = a[r][s - 1], l = m_.addDummyNode(e, "border", i, t);
  a[r][s] = l, e.setParent(l, n), o && e.setEdge(o, l, { weight: 1 });
}
var Ir = Fe, w_ = {
  adjust: __,
  undo: I_
};
function __(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && sv(e);
}
function I_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && C_(e), (r === "lr" || r === "rl") && (q_(e), sv(e));
}
function sv(e) {
  Ir.forEach(e.nodes(), function(r) {
    gp(e.node(r));
  }), Ir.forEach(e.edges(), function(r) {
    gp(e.edge(r));
  });
}
function gp(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function C_(e) {
  Ir.forEach(e.nodes(), function(r) {
    nl(e.node(r));
  }), Ir.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    Ir.forEach(t.points, nl), Ir.has(t, "y") && nl(t);
  });
}
function nl(e) {
  e.y = -e.y;
}
function q_(e) {
  Ir.forEach(e.nodes(), function(r) {
    al(e.node(r));
  }), Ir.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    Ir.forEach(t.points, al), Ir.has(t, "x") && al(t);
  });
}
function al(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var Sr = Fe, S_ = k_;
function k_(e) {
  var r = {}, t = Sr.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = Sr.max(Sr.map(t, function(o) {
    return e.node(o).rank;
  })), a = Sr.map(Sr.range(n + 1), function() {
    return [];
  });
  function s(o) {
    if (!Sr.has(r, o)) {
      r[o] = !0;
      var l = e.node(o);
      a[l.rank].push(o), Sr.forEach(e.successors(o), s);
    }
  }
  var i = Sr.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return Sr.forEach(i, s), a;
}
var $r = Fe, T_ = E_;
function E_(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += R_(e, r[n - 1], r[n]);
  return t;
}
function R_(e, r, t) {
  for (var n = $r.zipObject(
    t,
    $r.map(t, function(d, c) {
      return c;
    })
  ), a = $r.flatten($r.map(r, function(d) {
    return $r.sortBy($r.map(e.outEdges(d), function(c) {
      return { pos: n[c.w], weight: e.edge(c).weight };
    }), "pos");
  }), !0), s = 1; s < t.length; ) s <<= 1;
  var i = 2 * s - 1;
  s -= 1;
  var o = $r.map(new Array(i), function() {
    return 0;
  }), l = 0;
  return $r.forEach(a.forEach(function(d) {
    var c = d.pos + s;
    o[c] += d.weight;
    for (var f = 0; c > 0; )
      c % 2 && (f += o[c + 1]), c = c - 1 >> 1, o[c] += d.weight;
    l += d.weight * f;
  })), l;
}
var vp = Fe, x_ = P_;
function P_(e, r) {
  return vp.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = vp.reduce(n, function(s, i) {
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
var ur = Fe, A_ = O_;
function O_(e, r) {
  var t = {};
  ur.forEach(e, function(a, s) {
    var i = t[a.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [a.v],
      i: s
    };
    ur.isUndefined(a.barycenter) || (i.barycenter = a.barycenter, i.weight = a.weight);
  }), ur.forEach(r.edges(), function(a) {
    var s = t[a.v], i = t[a.w];
    !ur.isUndefined(s) && !ur.isUndefined(i) && (i.indegree++, s.out.push(t[a.w]));
  });
  var n = ur.filter(t, function(a) {
    return !a.indegree;
  });
  return N_(n);
}
function N_(e) {
  var r = [];
  function t(s) {
    return function(i) {
      i.merged || (ur.isUndefined(i.barycenter) || ur.isUndefined(s.barycenter) || i.barycenter >= s.barycenter) && $_(s, i);
    };
  }
  function n(s) {
    return function(i) {
      i.in.push(s), --i.indegree === 0 && e.push(i);
    };
  }
  for (; e.length; ) {
    var a = e.pop();
    r.push(a), ur.forEach(a.in.reverse(), t(a)), ur.forEach(a.out, n(a));
  }
  return ur.map(
    ur.filter(r, function(s) {
      return !s.merged;
    }),
    function(s) {
      return ur.pick(s, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function $_(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var ct = Fe, D_ = sr, M_ = F_;
function F_(e, r) {
  var t = D_.partition(e, function(c) {
    return ct.has(c, "barycenter");
  }), n = t.lhs, a = ct.sortBy(t.rhs, function(c) {
    return -c.i;
  }), s = [], i = 0, o = 0, l = 0;
  n.sort(L_(!!r)), l = mp(s, a, l), ct.forEach(n, function(c) {
    l += c.vs.length, s.push(c.vs), i += c.barycenter * c.weight, o += c.weight, l = mp(s, a, l);
  });
  var d = { vs: ct.flatten(s, !0) };
  return o && (d.barycenter = i / o, d.weight = o), d;
}
function mp(e, r, t) {
  for (var n; r.length && (n = ct.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function L_(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Mr = Fe, j_ = x_, z_ = A_, B_ = M_, U_ = ov;
function ov(e, r, t, n) {
  var a = e.children(r), s = e.node(r), i = s ? s.borderLeft : void 0, o = s ? s.borderRight : void 0, l = {};
  i && (a = Mr.filter(a, function(m) {
    return m !== i && m !== o;
  }));
  var d = j_(e, a);
  Mr.forEach(d, function(m) {
    if (e.children(m.v).length) {
      var g = ov(e, m.v, t, n);
      l[m.v] = g, Mr.has(g, "barycenter") && K_(m, g);
    }
  });
  var c = z_(d, t);
  G_(c, l);
  var f = B_(c, n);
  if (i && (f.vs = Mr.flatten([i, f.vs, o], !0), e.predecessors(i).length)) {
    var p = e.node(e.predecessors(i)[0]), v = e.node(e.predecessors(o)[0]);
    Mr.has(f, "barycenter") || (f.barycenter = 0, f.weight = 0), f.barycenter = (f.barycenter * f.weight + p.order + v.order) / (f.weight + 2), f.weight += 2;
  }
  return f;
}
function G_(e, r) {
  Mr.forEach(e, function(t) {
    t.vs = Mr.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function K_(e, r) {
  Mr.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var dt = Fe, V_ = mr.Graph, H_ = W_;
function W_(e, r, t) {
  var n = Q_(e), a = new V_({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(s) {
    return e.node(s);
  });
  return dt.forEach(e.nodes(), function(s) {
    var i = e.node(s), o = e.parent(s);
    (i.rank === r || i.minRank <= r && r <= i.maxRank) && (a.setNode(s), a.setParent(s, o || n), dt.forEach(e[t](s), function(l) {
      var d = l.v === s ? l.w : l.v, c = a.edge(d, s), f = dt.isUndefined(c) ? 0 : c.weight;
      a.setEdge(d, s, { weight: e.edge(l).weight + f });
    }), dt.has(i, "minRank") && a.setNode(s, {
      borderLeft: i.borderLeft[r],
      borderRight: i.borderRight[r]
    }));
  }), a;
}
function Q_(e) {
  for (var r; e.hasNode(r = dt.uniqueId("_root")); ) ;
  return r;
}
var Y_ = Fe, J_ = X_;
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
var Fr = Fe, Z_ = S_, e1 = T_, r1 = U_, t1 = H_, n1 = J_, a1 = mr.Graph, yp = sr, i1 = s1;
function s1(e) {
  var r = yp.maxRank(e), t = bp(e, Fr.range(1, r + 1), "inEdges"), n = bp(e, Fr.range(r - 1, -1, -1), "outEdges"), a = Z_(e);
  wp(e, a);
  for (var s = Number.POSITIVE_INFINITY, i, o = 0, l = 0; l < 4; ++o, ++l) {
    o1(o % 2 ? t : n, o % 4 >= 2), a = yp.buildLayerMatrix(e);
    var d = e1(e, a);
    d < s && (l = 0, i = Fr.cloneDeep(a), s = d);
  }
  wp(e, i);
}
function bp(e, r, t) {
  return Fr.map(r, function(n) {
    return t1(e, n, t);
  });
}
function o1(e, r) {
  var t = new a1();
  Fr.forEach(e, function(n) {
    var a = n.graph().root, s = r1(n, a, t, r);
    Fr.forEach(s.vs, function(i, o) {
      n.node(i).order = o;
    }), n1(n, t, s.vs);
  });
}
function wp(e, r) {
  Fr.forEach(r, function(t) {
    Fr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var ce = Fe, l1 = mr.Graph, u1 = sr, c1 = {
  positionX: _1
};
function d1(e, r) {
  var t = {};
  function n(a, s) {
    var i = 0, o = 0, l = a.length, d = ce.last(s);
    return ce.forEach(s, function(c, f) {
      var p = h1(e, c), v = p ? e.node(p).order : l;
      (p || c === d) && (ce.forEach(s.slice(o, f + 1), function(m) {
        ce.forEach(e.predecessors(m), function(g) {
          var y = e.node(g), R = y.order;
          (R < i || v < R) && !(y.dummy && e.node(m).dummy) && lv(t, g, m);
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
        v.dummy && (v.order < l || v.order > d) && lv(t, p, c);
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
function lv(e, r, t) {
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
          var m = c[p];
          s[d] === d && l < i[m] && !p1(t, d, m) && (s[m] = d, s[d] = a[d] = a[m], l = i[m]);
        }
      }
    });
  }), { root: a, align: s };
}
function v1(e, r, t, n, a) {
  var s = {}, i = m1(e, r, t, a), o = a ? "borderLeft" : "borderRight";
  function l(f, p) {
    for (var v = i.nodes(), m = v.pop(), g = {}; m; )
      g[m] ? f(m) : (g[m] = !0, v.push(m), v = v.concat(p(m))), m = v.pop();
  }
  function d(f) {
    s[f] = i.inEdges(f).reduce(function(p, v) {
      return Math.max(p, s[v.v] + i.edge(v));
    }, 0);
  }
  function c(f) {
    var p = i.outEdges(f).reduce(function(m, g) {
      return Math.min(m, s[g.w] - i.edge(g));
    }, Number.POSITIVE_INFINITY), v = e.node(f);
    p !== Number.POSITIVE_INFINITY && v.borderType !== o && (s[f] = Math.max(s[f], p));
  }
  return l(d, i.predecessors.bind(i)), l(c, i.successors.bind(i)), ce.forEach(n, function(f) {
    s[f] = s[t[f]];
  }), s;
}
function m1(e, r, t, n) {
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
function y1(e, r) {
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
  var s = y1(e, n);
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
var ft = Fe, uv = sr, q1 = c1.positionX, S1 = k1;
function k1(e) {
  e = uv.asNonCompoundGraph(e), T1(e), ft.forEach(q1(e), function(r, t) {
    e.node(t).x = r;
  });
}
function T1(e) {
  var r = uv.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  ft.forEach(r, function(a) {
    var s = ft.max(ft.map(a, function(i) {
      return e.node(i).height;
    }));
    ft.forEach(a, function(i) {
      e.node(i).y = n + s / 2;
    }), n += s + t;
  });
}
var be = Fe, _p = mw, Ip = Nw, E1 = a_, R1 = sr.normalizeRanks, x1 = l_, P1 = sr.removeEmptyRanks, Cp = f_, A1 = y_, qp = w_, O1 = i1, N1 = S1, Lr = sr, $1 = mr.Graph, D1 = M1;
function M1(e, r) {
  var t = r && r.debugTiming ? Lr.time : Lr.notime;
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
    _p.run(e);
  }), r("    nestingGraph.run", function() {
    Cp.run(e);
  }), r("    rank", function() {
    E1(Lr.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    Y1(e);
  }), r("    removeEmptyRanks", function() {
    P1(e);
  }), r("    nestingGraph.cleanup", function() {
    Cp.cleanup(e);
  }), r("    normalizeRanks", function() {
    R1(e);
  }), r("    assignRankMinMax", function() {
    J1(e);
  }), r("    removeEdgeLabelProxies", function() {
    X1(e);
  }), r("    normalize.run", function() {
    Ip.run(e);
  }), r("    parentDummyChains", function() {
    x1(e);
  }), r("    addBorderSegments", function() {
    A1(e);
  }), r("    order", function() {
    O1(e);
  }), r("    insertSelfEdges", function() {
    iI(e);
  }), r("    adjustCoordinateSystem", function() {
    qp.adjust(e);
  }), r("    position", function() {
    N1(e);
  }), r("    positionSelfEdges", function() {
    sI(e);
  }), r("    removeBorderNodes", function() {
    nI(e);
  }), r("    normalize.undo", function() {
    Ip.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    rI(e);
  }), r("    undoCoordinateSystem", function() {
    qp.undo(e);
  }), r("    translateGraph", function() {
    Z1(e);
  }), r("    assignNodeIntersects", function() {
    eI(e);
  }), r("    reversePoints", function() {
    tI(e);
  }), r("    acyclic.undo", function() {
    _p.undo(e);
  });
}
function L1(e, r) {
  be.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), be.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, be.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var j1 = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], z1 = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, B1 = ["acyclicer", "ranker", "rankdir", "align"], U1 = ["width", "height"], G1 = { width: 0, height: 0 }, K1 = ["minlen", "weight", "width", "height", "labeloffset"], V1 = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, H1 = ["labelpos"];
function W1(e) {
  var r = new $1({ multigraph: !0, compound: !0 }), t = sl(e.graph());
  return r.setGraph(be.merge(
    {},
    z1,
    il(t, j1),
    be.pick(t, B1)
  )), be.forEach(e.nodes(), function(n) {
    var a = sl(e.node(n));
    r.setNode(n, be.defaults(il(a, U1), G1)), r.setParent(n, e.parent(n));
  }), be.forEach(e.edges(), function(n) {
    var a = sl(e.edge(n));
    r.setEdge(n, be.merge(
      {},
      V1,
      il(a, K1),
      be.pick(a, H1)
    ));
  }), r;
}
function Q1(e) {
  var r = e.graph();
  r.ranksep /= 2, be.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function Y1(e) {
  be.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), s = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      Lr.addDummyNode(e, "edge-proxy", s, "_ep");
    }
  });
}
function J1(e) {
  var r = 0;
  be.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = be.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function X1(e) {
  be.forEach(e.nodes(), function(r) {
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
  be.forEach(e.nodes(), function(d) {
    l(e.node(d));
  }), be.forEach(e.edges(), function(d) {
    var c = e.edge(d);
    be.has(c, "x") && l(c);
  }), r -= i, n -= o, be.forEach(e.nodes(), function(d) {
    var c = e.node(d);
    c.x -= r, c.y -= n;
  }), be.forEach(e.edges(), function(d) {
    var c = e.edge(d);
    be.forEach(c.points, function(f) {
      f.x -= r, f.y -= n;
    }), be.has(c, "x") && (c.x -= r), be.has(c, "y") && (c.y -= n);
  }), s.width = t - r + i, s.height = a - n + o;
}
function eI(e) {
  be.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), s, i;
    t.points ? (s = t.points[0], i = t.points[t.points.length - 1]) : (t.points = [], s = a, i = n), t.points.unshift(Lr.intersectRect(n, s)), t.points.push(Lr.intersectRect(a, i));
  });
}
function rI(e) {
  be.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (be.has(t, "x"))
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
  be.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function nI(e) {
  be.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), s = e.node(be.last(t.borderLeft)), i = e.node(be.last(t.borderRight));
      t.width = Math.abs(i.x - s.x), t.height = Math.abs(a.y - n.y), t.x = s.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), be.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function aI(e) {
  be.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function iI(e) {
  var r = Lr.buildLayerMatrix(e);
  be.forEach(r, function(t) {
    var n = 0;
    be.forEach(t, function(a, s) {
      var i = e.node(a);
      i.order = s + n, be.forEach(i.selfEdges, function(o) {
        Lr.addDummyNode(e, "selfedge", {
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
  be.forEach(e.nodes(), function(r) {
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
function il(e, r) {
  return be.mapValues(be.pick(e, r), Number);
}
function sl(e) {
  var r = {};
  return be.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var Et = Fe, oI = sr, lI = mr.Graph, uI = {
  debugOrdering: cI
};
function cI(e) {
  var r = oI.buildLayerMatrix(e), t = new lI({ compound: !0, multigraph: !0 }).setGraph({});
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
var dI = "0.8.5", fI = {
  graphlib: mr,
  layout: D1,
  debug: uI,
  util: {
    time: sr.time,
    notime: sr.notime
  },
  version: dI
};
const Sp = /* @__PURE__ */ vm(fI), pt = 148, gt = 46, Bl = 80, Ul = 44;
function hI(e) {
  if (e.nodes.length === 0) return e;
  const r = new Sp.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: pt, height: gt });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  Sp.layout(r);
  const t = {};
  for (const n of e.nodes) {
    const a = r.node(n.id);
    t[n.id] = a ? { x: Math.round(a.x - pt / 2), y: Math.round(a.y - gt / 2) } : { x: n.x, y: n.y };
  }
  return {
    ...e,
    nodes: e.nodes.map((n) => ({ ...n, ...t[n.id] })),
    layout: { ...e.layout, positions: t }
  };
}
const cv = (e, r) => Math.abs(e.x - r.x) < pt + Bl && Math.abs(e.y - r.y) < gt + Ul;
function kp(e) {
  const r = [], t = e.nodes.map((a) => {
    let s = Number.isFinite(a.x) ? a.x : 0, i = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((l) => cv({ x: s, y: i }, l)) && o++ < 200; )
      s += pt + Bl, s > 2400 && (s = 80, i += gt + Ul);
    return r.push({ x: s, y: i }), { ...a, x: s, y: i };
  });
  if (t.every((a, s) => a.x === e.nodes[s].x && a.y === e.nodes[s].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function ol(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((s) => cv(n, s)) && a++ < 200; )
    n = { x: n.x + pt + Bl, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + gt + Ul });
  return n;
}
const { Header: pI, Content: gI } = Rv;
function vI({ ctx: e }) {
  var wr, Nr;
  const [r, t] = xv.useMessage(), [n, a] = C([]), [s, i] = C([]), [o, l] = C([]), [d, c] = C([]), [f, p] = C(""), [v, m] = C(!1), [g, y] = C(1), [R, T] = C(!0), [F, U] = C([]), [I, b] = C(() => Pt()), [S, $] = C([]), Y = S[0] ?? null, [V, j] = C(null), [te, fe] = C([]), [se, O] = C(!1), [J, ge] = C(!0), [oe, D] = C(!1), [x, k] = C(!1), [W, qe] = C(0), ne = Ve([]), Qe = Ve([]), Pe = Ve(null), je = Ve([]), Je = Ve(null), [Te, cr] = C(null), [L, ae] = C({}), [re, ve] = C(!1), [K, Se] = C(!1), ie = Ve(1), He = Ve(e);
  He.current = e;
  const Xe = Ve(I.trigger);
  Ne(() => {
    Xe.current = I.trigger;
  }, [I.trigger]), Ne(() => {
    let q = !0;
    const P = He.current.hubQuery;
    return Promise.allSettled([
      P("industrial/nodes"),
      P("industrial/workflows"),
      P("industrial/resources")
    ]).then(async ([Z, ee, me]) => {
      var Ke;
      if (!q) return;
      const ye = [];
      if (Z.status === "fulfilled" ? a(Gp(Z.value)) : ye.push(`节点描述: ${String(Z.reason)}`), ee.status === "fulfilled") {
        const Ie = Vp(ee.value);
        i(Ie);
        const Ce = new URLSearchParams(window.location.search).get("workflowId"), $e = Ce && Ie.some((lr) => lr.workflowId === Ce) ? Ce : (Ke = Ie[0]) == null ? void 0 : Ke.workflowId;
        $e && yr($e);
      } else ye.push(`工作流: ${String(ee.reason)}`);
      if (me.status === "fulfilled") {
        const Ie = _l(me.value);
        c(Ie);
        const Ce = Ie.map(($e) => $e.id);
        l(Ce), p(($e) => $e || Ce[0] || "");
      } else ye.push(`资源: ${String(me.reason)}`);
      U(ye);
      try {
        const Ie = await He.current.hubQuery("industrial/file-samples");
        q && ae((Ie == null ? void 0 : Ie.data) ?? Ie ?? {});
      } catch {
      }
    }).finally(() => {
      q && T(!1);
    }), () => {
      q = !1;
    };
  }, []);
  const Oe = Dr(
    () => new Map(n.map((q) => [q.nodeTypeId, q])),
    [n]
  ), or = I.nodes.find((q) => q.id === Y) ?? null, he = B((q) => {
    const P = q.filter(Boolean);
    $(P), j(null), P.length && D(!0);
  }, []), Ae = B(async (q, P, Z) => {
    O(!0);
    try {
      return await ir().api.hubCommand(q, P), r.success(Z), !0;
    } catch (ee) {
      return r.error(`${q} failed: ${ee instanceof Error ? ee.message : String(ee)}`), !1;
    } finally {
      O(!1);
    }
  }, [r]), yr = B(async (q) => {
    try {
      const P = await e.hubQuery("industrial/workflow-definitions"), ee = (Ye(P) ?? []).find((Ie) => {
        const Ce = Ie;
        return String((Ce == null ? void 0 : Ce.workflowId) ?? "") === q;
      }), me = ee === void 0 ? { ...Pt(q), name: q } : bu(ee), ye = kp(me);
      b(ye), ne.current = [], Qe.current = [], qe((Ie) => Ie + 1), y(Number(ye.layout.lookbackDays ?? 1) || 1);
      const Ke = me.nodes.map((Ie) => /^n(\d+)$/.exec(Ie.id)).filter(Boolean).reduce((Ie, Ce) => Math.max(Ie, Number(Ce[1])), 0);
      ie.current = Ke + 1, $([]), j(null), cr(null), D(!1), fe([]), k(!1);
    } catch (P) {
      r.error(`加载工作流失败: ${P instanceof Error ? P.message : String(P)}`);
    }
  }, [e, r]);
  Ne(() => {
    I.workflowId && fe(vu(I, Oe, new Set(d.map((q) => q.id))));
  }, [Oe, I, d]);
  const hr = B(async () => {
    try {
      const q = cm(await e.hubQuery("industrial/execution"));
      if (q === null) return;
      cr(q);
    } catch {
    }
  }, [e]), le = B(async () => {
    var Z;
    const q = new Set(I.resourceReferences ?? []);
    for (const ee of I.nodes)
      for (const me of ["resourceId", "targetResourceId"]) {
        const ye = (Z = ee.config) == null ? void 0 : Z[me];
        typeof ye == "string" && ye.trim() && q.add(ye.trim());
      }
    const P = {
      ...I,
      trigger: Xe.current,
      resourceReferences: [...q],
      layout: { ...I.layout, lookbackDays: g }
    };
    await Ae("industrial/save-workflow", P, "已保存") && (b(P), k(!1));
  }, [Ae, I, g]), We = B(async () => {
    if (x) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await Ae("industrial/publish-workflow", { workflowId: I.workflowId }, "已发布") && await hr();
  }, [Ae, I.workflowId, x, r, hr]), Ue = B(async () => {
    if (x) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await Ae(
      "industrial/run-workflow",
      { workflowId: I.workflowId, resourceId: f },
      "采集已启动"
    ) && await hr();
  }, [Ae, I.workflowId, x, r, hr, f]), _e = B((q) => {
    q !== I && (ne.current.length >= 50 && ne.current.shift(), ne.current.push(I), Qe.current = [], qe((P) => P + 1), b(q), k(!0));
  }, [I]), br = B(() => {
    const q = ne.current.pop();
    q && (Qe.current.push(I), b(q), k(!0), qe((P) => P + 1));
  }, [I]), qr = B(() => {
    const q = Qe.current.pop();
    q && (ne.current.push(I), b(q), k(!0), qe((P) => P + 1));
  }, [I]), pr = B(() => {
    if (V) {
      const q = I.edges.findIndex((P) => Lp(P) === V);
      q >= 0 && _e(dn(I, q)), j(null);
      return;
    }
    S.length && (_e(S.reduce((q, P) => cn(q, P), I)), he([]));
  }, [_e, I, he, V, S]), Ze = B((q) => {
    const P = q === "duplicate" ? I.nodes.filter((me) => S.includes(me.id)) : je.current;
    if (!P.length) return;
    let Z = I;
    const ee = [];
    for (const me of P) {
      const ye = gr(Oe, me.type);
      if (!ye) continue;
      const Ke = `n${ie.current++}`, Ie = ol(Z, me.x + 40, me.y + 40);
      Z = { ...Z, nodes: [
        ...Z.nodes,
        { ...un(ye, Ke, Ie.x, Ie.y), config: { ...me.config } }
      ] }, ee.push(Ke);
    }
    ee.length && (_e(Z), he(ee));
  }, [Oe, _e, I, he, S]);
  Ne(() => {
    const q = (P) => {
      const Z = P.target;
      if (Z && /INPUT|TEXTAREA|SELECT/.test(Z.tagName)) return;
      const ee = P.key.toLowerCase(), me = P.ctrlKey || P.metaKey;
      if (me && ee === "z") {
        P.preventDefault(), P.shiftKey ? qr() : br();
        return;
      }
      if (me && ee === "y") {
        P.preventDefault(), qr();
        return;
      }
      if (P.key === "Escape") {
        he([]), j(null);
        return;
      }
      if (P.key === "Delete" || P.key === "Backspace") {
        P.preventDefault(), pr();
        return;
      }
      if (me && ee === "a") {
        P.preventDefault(), he(I.nodes.map((ye) => ye.id));
        return;
      }
      if (me && ee === "c") {
        je.current = I.nodes.filter((ye) => S.includes(ye.id));
        return;
      }
      if (me && ee === "d") {
        P.preventDefault(), Ze("duplicate");
        return;
      }
      if (me && ee === "v") {
        P.preventDefault(), Ze("paste");
        return;
      }
      if (S.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(P.key)) {
        P.preventDefault();
        const ye = me ? 10 : 1, Ke = P.key === "ArrowLeft" ? -ye : P.key === "ArrowRight" ? ye : 0, Ie = P.key === "ArrowUp" ? -ye : P.key === "ArrowDown" ? ye : 0, Ce = Object.fromEntries(I.nodes.filter(($e) => S.includes($e.id)).map(($e) => [$e.id, { x: $e.x + Ke, y: $e.y + Ie }]));
        _e(fn(I, Ce));
      }
    };
    return window.addEventListener("keydown", q), () => window.removeEventListener("keydown", q);
  }, [Ze, _e, I, pr, qr, he, S, br]);
  const tr = B(() => {
    var P, Z;
    const q = Te == null ? void 0 : Te.nodes.find((ee) => !!ee.error || /fail|error|interrupted/i.test(ee.status ?? ""));
    if (!q) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!I.nodes.some((ee) => ee.id === q.nodeId)) {
      r.warning(`失败节点 ${q.nodeId} 不在当前工作流中`);
      return;
    }
    (Z = (P = Pe.current) == null ? void 0 : P.focusElement) == null || Z.call(P, q.nodeId), he([q.nodeId]), r.warning(q.error || `节点 ${q.nodeId} 运行失败`);
  }, [I.nodes, Te, r, he]), nn = B(() => {
    _e(hI(I)), requestAnimationFrame(() => {
      var q, P;
      return (P = (q = Pe.current) == null ? void 0 : q.fitView) == null ? void 0 : P.call(q, { when: "always" });
    });
  }, [_e, I]), Or = B((q, P, Z) => {
    const ee = gr(Oe, q);
    if (!ee) return;
    const me = `n${ie.current++}`, ye = ol(I, P, Z);
    _e({ ...I, nodes: [...I.nodes, un(ee, me, ye.x, ye.y)] }), he([me]), fe([]);
  }, [Oe, _e, I, he]), an = B((q) => {
    const P = ie.current - 1;
    Or(q, 80 + P % 3 * 190, 80 + Math.floor(P / 3) * 130);
  }, [Or]), Wr = B((q, P) => {
    const Z = I.nodes.find((lr) => lr.id === q), ee = I.nodes.find((lr) => lr.id === P);
    if (!Z || !ee)
      return r.warning("连线失败：端点不在画布上"), null;
    const me = gr(Oe, Z.type), ye = gr(Oe, ee.type);
    if (!me || !ye) return null;
    let Ke = Z, Ie = ee, Ce = qt(me, ye);
    if (!Ce) {
      const lr = qt(ye, me);
      if (!lr)
        return r.warning(`端口类型不兼容：${me.name} → ${ye.name}`), null;
      Ke = ee, Ie = Z, Ce = lr;
    }
    const $e = Lv(I, {
      source: Ke.id,
      sourcePort: Ce.sourcePort,
      target: Ie.id,
      targetPort: Ce.targetPort
    }, Oe);
    return $e.issue ? (r.warning(`${$e.issue.code}: ${$e.issue.message}`), fe((lr) => [...lr, $e.issue]), null) : $e.definition === I ? (r.info("这条连线已经存在"), null) : (_e($e.definition), Ce);
  }, [Oe, _e, I, r]), sn = B(() => {
    const q = vu(I, Oe, new Set(o));
    fe(q), q.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${q.length} 个问题，见属性抽屉定位列表`), D(!0));
  }, [I, Oe, o, r]), _t = B((q) => {
    _e(cn(I, q)), S.includes(q) && he(S.filter((P) => P !== q));
  }, [_e, I, he, S]), de = B((q) => {
    const P = I.nodes.find((ye) => ye.id === q);
    if (!P) return;
    const Z = gr(Oe, P.type);
    if (!Z) return;
    const ee = `n${ie.current++}`, me = ol(I, P.x + 40, P.y + 40);
    _e({ ...I, nodes: [
      ...I.nodes,
      { ...un(Z, ee, me.x, me.y), config: { ...P.config } }
    ] }), he([ee]);
  }, [Oe, _e, I, he]), nr = B((q) => {
    const P = I.edges.findIndex((Z) => `e:${Z.source}:${Z.sourcePort}>${Z.target}:${Z.targetPort}` === q);
    P >= 0 && _e(dn(I, P));
  }, [_e, I]), Ee = B((q, P) => {
    const Z = I.nodes.find((Ce) => Ce.id === P.source), ee = I.nodes.find((Ce) => Ce.id === P.target), me = Z && gr(Oe, Z.type), ye = ee && gr(Oe, ee.type);
    if (!me || !ye) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let Ke = P;
    const Ie = qt(me, ye);
    if (Ie)
      Ke = { ...P, sourcePort: Ie.sourcePort, targetPort: Ie.targetPort };
    else {
      const Ce = qt(ye, me);
      if (!Ce) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      Ke = {
        source: P.target,
        sourcePort: Ce.sourcePort,
        target: P.source,
        targetPort: Ce.targetPort
      };
    }
    if (I.edges.some((Ce, $e) => $e !== q && Bp(Ce, Ke))) {
      r.info("这条连线已经存在");
      return;
    }
    _e({
      ...I,
      edges: I.edges.map((Ce, $e) => $e === q ? Ke : Ce)
    });
  }, [Oe, _e, I, r]), Qr = B(() => {
    if (S.length < 2) return;
    const q = I.nodes.find((P) => P.id === Y);
    q && _e(fn(
      I,
      Object.fromEntries(S.map((P) => [P, { x: q.x, y: q.y }]))
    ));
  }, [_e, I, Y, S]), De = B(() => {
    const q = {
      ...I,
      trigger: Xe.current,
      resourceReferences: I.resourceReferences ?? [],
      layout: { ...I.layout, lookbackDays: g }
    }, P = URL.createObjectURL(new Blob(
      [JSON.stringify(q, null, 2)],
      { type: "application/json" }
    )), Z = document.createElement("a");
    Z.href = P, Z.download = `${I.workflowId || "workflow"}.json`, Z.click(), URL.revokeObjectURL(P), r.success("设计图 JSON 已导出");
  }, [g, I, r]), ar = B(async (q) => {
    if (q)
      try {
        const P = kp(bu(JSON.parse(await q.text())));
        Xe.current = P.trigger, b(P), ne.current = [], Qe.current = [], qe((Z) => Z + 1), y(Number(P.layout.lookbackDays ?? 1) || 1), he([]), j(null), fe([]), k(!0), r.success("设计图已导入，请检查后保存");
      } catch (P) {
        r.error(`图导入失败: ${P instanceof Error ? P.message : String(P)}`);
      }
  }, [r, he]);
  return R ? /* @__PURE__ */ u(Dp, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ _("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ _(pI, { className: "industrial-header", children: [
      /* @__PURE__ */ _("div", { className: "industrial-title", children: [
        /* @__PURE__ */ u(
          E,
          {
            type: "link",
            size: "small",
            "data-testid": "designer-back-to-workflows",
            onClick: () => {
              var q;
              return (q = e.navigate) == null ? void 0 : q.call(e, "/industrial/workflows");
            },
            children: "返回工作流"
          }
        ),
        /* @__PURE__ */ u(N.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ u(N.Text, { type: "secondary", children: I.name || I.workflowId }),
        x && /* @__PURE__ */ u(rr, { color: "orange", children: "未保存" }),
        Te && /* @__PURE__ */ u(rr, { color: Te.error ? "error" : "success", children: Te.status })
      ] }),
      /* @__PURE__ */ _("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": J,
            onClick: () => ge((q) => !q),
            children: J ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => D((q) => !q),
            children: "属性"
          }
        ),
        /* @__PURE__ */ u(E, { size: "small", "data-testid": "open-trigger", onClick: () => ve(!0), children: "触发器" }),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => Se(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: ne.current.length === 0,
            onClick: br,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: Qe.current.length === 0,
            onClick: qr,
            children: "重做"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "designer-align",
            disabled: S.length < 2,
            title: "把选中节点的左边缘对齐到第一个选中节点",
            onClick: Qr,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(Te != null && Te.nodes.some((q) => !!q.error || /fail|error|interrupted/i.test(q.status ?? ""))),
            onClick: tr,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-auto-layout", onClick: nn, children: "自动布局" }),
        /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-export", onClick: De, children: "导出图" }),
        /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-import", onClick: () => {
          var q;
          return (q = Je.current) == null ? void 0 : q.click();
        }, children: "导入图" }),
        /* @__PURE__ */ u(
          "input",
          {
            ref: Je,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (q) => {
              var P;
              ar((P = q.target.files) == null ? void 0 : P[0]), q.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ u(
          Ev,
          {
            open: v,
            onOpenChange: m,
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
                        var q, P;
                        (P = (q = Pe.current) == null ? void 0 : q.fitView) == null || P.call(q, { when: "always" }), m(!1);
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
                        var q, P;
                        (P = (q = Pe.current) == null ? void 0 : q.fitCenter) == null || P.call(q), m(!1);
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
        /* @__PURE__ */ _(z, { size: 4, children: [
          /* @__PURE__ */ u(E, { size: "small", loading: se, onClick: () => void le(), children: "保存" }),
          /* @__PURE__ */ u(E, { size: "small", onClick: sn, children: "校验" }),
          /* @__PURE__ */ u(E, { size: "small", loading: se, onClick: () => void We(), children: "发布" }),
          /* @__PURE__ */ u(E, { size: "small", type: "primary", loading: se, onClick: () => void Ue(), children: "运行" })
        ] }),
        /* @__PURE__ */ u(
          pe,
          {
            className: "industrial-resource-select",
            size: "small",
            "aria-label": "运行资源",
            placeholder: "运行资源",
            allowClear: !0,
            showSearch: !0,
            optionFilterProp: "label",
            value: f || void 0,
            onChange: (q) => p(q ?? ""),
            options: o.map((q) => ({ value: q, label: q }))
          }
        ),
        /* @__PURE__ */ u(
          zr,
          {
            className: "industrial-backfill-input",
            size: "small",
            min: 1,
            max: 365,
            value: g,
            onChange: (q) => {
              y(Number(q) || 1), k(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ _(gI, { className: `industrial-body${J ? "" : " industrial-body--collapsed"}`, children: [
      J ? /* @__PURE__ */ _("aside", { className: "industrial-palette", children: [
        s.length > 0 && /* @__PURE__ */ u(
          pe,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: I.workflowId,
            placeholder: "选择工作流",
            onChange: (q) => void yr(q),
            options: s.map((q) => ({ value: q.workflowId, label: q.name }))
          }
        ),
        /* @__PURE__ */ u(Mv, { descriptors: n, loading: !1, onAdd: an })
      ] }) : /* @__PURE__ */ u("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ u(E, { type: "text", size: "small", onClick: () => ge(!0), children: "节点库" }) }),
      /* @__PURE__ */ _("section", { className: "industrial-center", children: [
        F.length > 0 && /* @__PURE__ */ u(
          Me,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: F.join("；")
          }
        ),
        /* @__PURE__ */ u(
          Dv,
          {
            definition: I,
            catalog: Oe,
            selectedId: Y,
            selectedIds: S,
            execution: Te,
            onSelect: (q) => he(q ? [q] : []),
            onDropNode: Or,
            onCreateEdge: Wr,
            onPositions: (q) => _e(fn(I, q)),
            onSelectIds: (q) => he(q),
            onGraphReady: (q) => {
              Pe.current = q;
            },
            onSelectEdge: (q) => j(q),
            onDeleteNodeById: _t,
            onDuplicateNode: de,
            onDeleteEdgeById: nr
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ _(
      Tv,
      {
        className: "industrial-properties-drawer",
        title: "节点属性",
        placement: "right",
        width: 420,
        open: oe,
        mask: !1,
        getContainer: !1,
        onClose: () => D(!1),
        children: [
          Te && /* @__PURE__ */ u(
            Me,
            {
              style: { marginBottom: 12 },
              type: Te.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${Te.status}`,
              description: /* @__PURE__ */ _(z, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                Te.error && /* @__PURE__ */ u("span", { children: Te.error }),
                Te.executed.length > 0 && /* @__PURE__ */ _("span", { children: [
                  "已执行节点: ",
                  Te.executed.join(", ")
                ] }),
                Te.nodes.length > 0 && /* @__PURE__ */ u(
                  Be,
                  {
                    size: "small",
                    pagination: !1,
                    rowKey: "nodeId",
                    dataSource: Te.nodes,
                    columns: [
                      { title: "节点", dataIndex: "nodeId", key: "nodeId" },
                      { title: "状态", dataIndex: "status", key: "status" },
                      { title: "记录", dataIndex: "records", key: "records" },
                      { title: "文件", dataIndex: "files", key: "files" },
                      {
                        title: "错误 / 样本",
                        key: "detail",
                        render: (q, P) => P.error ?? (P.samples.length > 0 ? P.samples.join(", ") : "—")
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
              node: or,
              descriptor: or ? gr(Oe, or.type) ?? null : null,
              nodes: I.nodes,
              edges: I.edges,
              catalog: Oe,
              resources: d,
              issues: te,
              onApplyConfig: (q) => {
                Y && _e(zv(I, Y, q));
              },
              onDeleteNode: () => {
                Y && _e(cn(I, Y)), he([]);
              },
              onDeleteEdge: (q) => _e(dn(I, q)),
              onCreateEdge: (q, P) => void Wr(q, P),
              onUpdateEdge: Ee,
              onCreateResource: () => {
                var q;
                return (q = e.navigate) == null ? void 0 : q.call(e, "/industrial/resources");
              },
              selectedEdgeId: V,
              sampleLines: or ? L[String(((wr = or.config) == null ? void 0 : wr.resourceId) ?? ((Nr = or.config) == null ? void 0 : Nr.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (q) => he([q])
            }
          )
        ]
      }
    ),
    re && /* @__PURE__ */ u(
      hm,
      {
        open: re,
        onClose: () => ve(!1),
        trigger: I.trigger,
        resourceIds: o,
        workflowId: I.workflowId,
        ctx: e,
        onSave: (q) => {
          Xe.current = q, _e({ ...I, trigger: q });
        }
      }
    ),
    K && /* @__PURE__ */ u(
      gm,
      {
        open: K,
        onClose: () => Se(!1),
        ctx: e,
        workflowId: I.workflowId,
        resourceId: f,
        lookbackDays: g
      }
    )
  ] });
}
function mI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(!1), [i, o] = C(""), [l, d] = C(null), [c, f] = C(!1), p = B(async () => {
    try {
      n(Vp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (g) {
      d(g instanceof Error ? g.message : String(g));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ne(() => {
    p();
  }, [p]);
  const v = B(async () => {
    var y;
    const g = i.trim();
    if (!g) {
      d("请输入工作流名称");
      return;
    }
    f(!0), d(null);
    try {
      const T = `workflow-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`;
      await r.hubCommand("industrial/save-workflow", {
        ...Pt(T),
        name: g,
        layout: { lookbackDays: 1 }
      }), s(!1), o(""), await p(), (y = r.navigate) == null || y.call(r, `/industrial/designer?workflowId=${encodeURIComponent(T)}`);
    } catch (R) {
      d(R instanceof Error ? R.message : String(R));
    } finally {
      f(!1);
    }
  }, [r, p, i]), m = B((g) => {
    var y;
    (y = r.navigate) == null || y.call(r, `/industrial/designer?workflowId=${encodeURIComponent(g)}`);
  }, [r]);
  return /* @__PURE__ */ _(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(z, { style: { width: "100%", justifyContent: "flex-end" }, children: /* @__PURE__ */ u(E, { type: "primary", onClick: () => s(!0), children: "新建工作流" }) }),
    l && /* @__PURE__ */ u(N.Text, { type: "danger", children: l }),
    /* @__PURE__ */ u(
      Be,
      {
        rowKey: "workflowId",
        dataSource: t,
        pagination: !1,
        columns: [
          {
            title: "ID",
            dataIndex: "workflowId",
            render: (g) => /* @__PURE__ */ u(E, { type: "link", style: { padding: 0 }, onClick: () => m(g), children: g })
          },
          { title: "名称", dataIndex: "name" },
          { title: "版本", dataIndex: "version" },
          {
            title: "操作",
            key: "actions",
            render: (g, y) => /* @__PURE__ */ u(
              E,
              {
                size: "small",
                "data-testid": "workflow-open-designer",
                onClick: () => m(y.workflowId),
                children: "设计"
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      Rr,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: c,
        onCancel: () => s(!1),
        onOk: () => void v(),
        children: /* @__PURE__ */ _(z, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(N.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "工作流名称",
              placeholder: "例如：每日设备数据采集",
              value: i,
              onChange: (g) => o(g.target.value ?? "")
            }
          ),
          l && /* @__PURE__ */ u(N.Text, { type: "danger", children: l })
        ] })
      }
    )
  ] });
}
function Q({ label: e, hint: r, required: t, full: n, children: a }) {
  return /* @__PURE__ */ _("div", { style: n ? { gridColumn: "1 / -1" } : void 0, children: [
    /* @__PURE__ */ _("div", { style: { marginBottom: 4 }, children: [
      /* @__PURE__ */ u(N.Text, { strong: !0, children: e }),
      t && /* @__PURE__ */ u(N.Text, { type: "danger", children: " *" })
    ] }),
    a,
    r && /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block", fontSize: 12, marginTop: 2 }, children: r })
  ] });
}
const tt = {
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
}, yI = [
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
}, Tp = {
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
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [l, d] = C(tt), [c, f] = C(!1), [p, v] = C(null), [m, g] = C(!1), y = B(async () => {
    try {
      const [b, S, $] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(am(b)), s(Hp(S)), o(im($));
    } catch (b) {
      v(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ne(() => {
    y();
  }, [y]);
  const R = B((b) => {
    const S = (...$) => {
      for (const Y of $) {
        const V = b.config[Y];
        if (V != null && String(V).trim()) return String(V);
      }
      return "";
    };
    d({
      id: b.id,
      name: b.name,
      type: b.type,
      provider: Rt[b.type] ?? b.provider,
      root: S("root", "path"),
      host: S("server", "host", "dataSource", "data_source"),
      database: S("database", "initialCatalog", "initial_catalog", "path"),
      port: S("port"),
      table: S("table"),
      fileTable: S("fileTable"),
      fileKeyNode: S("fileKeyNode"),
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
        provider: Rt[l.type] ?? "manual",
        config: bI(l),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: l.credentialId || null,
        enabled: l.enabled
      }), o((S) => S.filter(($) => $.resourceId !== b)), f(!1), d(tt), await y();
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    } finally {
      g(!1);
    }
  }, [r, l, y]), F = B(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/test-resource", { id: b });
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    }
    await y();
  }, [r, y]), U = B(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/delete-resource", { id: b }), await y();
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    }
  }, [r, y]), I = new Map(i.map((b) => [b.resourceId, b]));
  return /* @__PURE__ */ _(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ _(z, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ _(z, { children: [
        /* @__PURE__ */ u(E, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ u(E, { type: "primary", onClick: () => {
          const b = Tp[tt.type] ?? {};
          d({ ...tt, ...b, provider: Rt[tt.type] ?? "manual" }), f(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    p && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: p }),
    /* @__PURE__ */ u(
      Be,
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
              const $ = I.get(S.id);
              return $ ? /* @__PURE__ */ u(N.Text, { type: $.ok ? "success" : "danger", children: $.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (b, S) => /* @__PURE__ */ _(z, { size: 4, children: [
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void F(S.id), children: "测试连接" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => R(S), children: "编辑" }),
              /* @__PURE__ */ u(E, { size: "small", danger: !0, onClick: () => void U(S.id), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      Rr,
      {
        open: c,
        title: l.id ? "编辑资源" : "新建资源",
        okText: "保存资源",
        cancelText: "取消",
        confirmLoading: m,
        onCancel: () => f(!1),
        onOk: () => void T(),
        children: /* @__PURE__ */ _(z, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(Q, { label: "资源 ID", required: !0, hint: "保存后作为工作流和绑定的引用键", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "资源 ID",
              placeholder: "例如：laser-source",
              value: l.id,
              onChange: (b) => d({ ...l, id: b.target.value })
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "资源名称", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "资源名称",
              placeholder: "例如：一号机台日志目录",
              value: l.name,
              onChange: (b) => d({ ...l, name: b.target.value })
            }
          ) }),
          /* @__PURE__ */ u(N.Text, { strong: !0, children: "资源类型" }),
          /* @__PURE__ */ u(z, { wrap: !0, children: yI.map((b) => /* @__PURE__ */ u(
            E,
            {
              size: "small",
              type: l.type === b.value ? "primary" : "default",
              onClick: () => {
                const S = Tp[b.value] ?? {};
                d({
                  ...l,
                  type: b.value,
                  provider: Rt[b.value] ?? "manual",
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
          (l.type === "filesystem.local" || l.type === "filesystem.unc") && /* @__PURE__ */ u(Q, { label: "目录路径", hint: l.type === "filesystem.unc" ? "填共享根目录，例如 \\\\192.168.2.1\\logs" : "填来源根目录，例如 /data/csv", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "目录路径",
              placeholder: l.type === "filesystem.unc" ? "\\\\server\\share" : "/data/csv",
              value: l.root,
              onChange: (b) => d({ ...l, root: b.target.value })
            }
          ) }),
          l.type === "ftp" && /* @__PURE__ */ _(z, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(Q, { label: "FTP 主机", children: /* @__PURE__ */ u(
              G,
              {
                "aria-label": "FTP 主机",
                placeholder: "FTP 服务器地址",
                value: l.host,
                onChange: (b) => d({ ...l, host: b.target.value })
              }
            ) }),
            /* @__PURE__ */ _(z, { children: [
              /* @__PURE__ */ u(Q, { label: "端口", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "FTP 端口",
                  placeholder: "默认 21（隐式 FTPS 默认 990）",
                  value: l.port,
                  onChange: (b) => d({ ...l, port: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "远端目录", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "FTP 目录",
                  placeholder: "例如 /incoming",
                  value: l.root,
                  onChange: (b) => d({ ...l, root: b.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ u(Q, { label: "加密方式", children: /* @__PURE__ */ u(
              pe,
              {
                "aria-label": "FTP 加密方式",
                placeholder: "加密方式",
                showSearch: !0,
                optionFilterProp: "label",
                value: l.config.encryption ?? "explicit",
                onChange: (b) => {
                  const S = b === "implicit" && (!l.port || l.port === "21") ? "990" : b !== "implicit" && l.port === "990" ? "21" : l.port;
                  d({
                    ...l,
                    port: S,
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
            /* @__PURE__ */ _(z, { children: [
              /* @__PURE__ */ u(
                ht,
                {
                  "aria-label": "允许无效证书",
                  checked: l.config.allowInvalidCertificate === "true",
                  onChange: (b) => d({
                    ...l,
                    config: { ...l.config, allowInvalidCertificate: b ? "true" : "false" }
                  })
                }
              ),
              /* @__PURE__ */ u(N.Text, { children: "允许无效证书（仅受控测试环境）" })
            ] })
          ] }),
          (l.type === "sqlserver" || l.type === "postgresql" || l.type === "mysql") && /* @__PURE__ */ _(z, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(Q, { label: "主机 / 服务器", children: /* @__PURE__ */ u(
              G,
              {
                "aria-label": "主机或服务器",
                placeholder: "主机 / 服务器",
                value: l.host,
                onChange: (b) => d({ ...l, host: b.target.value })
              }
            ) }),
            /* @__PURE__ */ _(z, { children: [
              /* @__PURE__ */ u(Q, { label: "数据库", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "数据库",
                  placeholder: "数据库",
                  value: l.database,
                  onChange: (b) => d({ ...l, database: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "端口", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "端口",
                  placeholder: l.type === "mysql" ? "默认 3306" : "默认 5432",
                  value: l.port,
                  onChange: (b) => d({ ...l, port: b.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ _(z, { children: [
              /* @__PURE__ */ u(Q, { label: "数据表", hint: "文件配置里的目标表名会覆盖", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "数据表",
                  placeholder: "records",
                  value: l.table,
                  onChange: (b) => d({ ...l, table: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "文件登记表", hint: "配置后启用 file_key 关联", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files（可选）",
                  value: l.fileTable,
                  onChange: (b) => d({ ...l, fileTable: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "file_key 节点号", hint: "0–65535，多进程部署时唯一；留空随机", children: /* @__PURE__ */ u(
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
          l.type === "sqlite" && /* @__PURE__ */ _(z, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(Q, { label: "数据库文件", children: /* @__PURE__ */ u(
              G,
              {
                "aria-label": "数据库文件",
                placeholder: "数据库文件路径",
                value: l.database,
                onChange: (b) => d({ ...l, database: b.target.value })
              }
            ) }),
            /* @__PURE__ */ _(z, { children: [
              /* @__PURE__ */ u(Q, { label: "数据表", hint: "文件配置里的目标表名会覆盖", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "数据表",
                  placeholder: "records",
                  value: l.table,
                  onChange: (b) => d({ ...l, table: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "文件登记表", hint: "配置后启用 file_key 关联", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files（可选）",
                  value: l.fileTable,
                  onChange: (b) => d({ ...l, fileTable: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "file_key 节点号", hint: "0–65535，多进程部署时唯一；留空随机", children: /* @__PURE__ */ u(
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
          /* @__PURE__ */ u(Q, { label: "凭证", hint: "可选；数据库账号和密码保存在凭证库", children: /* @__PURE__ */ u(
            pe,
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
          /* @__PURE__ */ _(z, { children: [
            /* @__PURE__ */ u(
              ht,
              {
                "aria-label": "启用资源",
                checked: l.enabled,
                onChange: (b) => d({ ...l, enabled: b })
              }
            ),
            /* @__PURE__ */ u(N.Text, { children: "启用资源" })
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
}, bl = (e) => _I[e] ?? e, ll = ["username-password", "domain-account", "api-token"];
function II({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(ll), [i, o] = C(!1), [l, d] = C(""), [c, f] = C(""), [p, v] = C(ll[0]), [m, g] = C(""), [y, R] = C(""), [T, F] = C(""), [U, I] = C(""), [b, S] = C(""), [$, Y] = C(!1), [V, j] = C(null), [te, fe] = C(!1), se = B(async () => {
    try {
      n(Hp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const k = await r.hubQuery("industrial/credential-types"), W = Array.isArray(k) ? k : Array.isArray(k == null ? void 0 : k.data) ? k.data : [];
      W.length && s(W.map((qe) => qe.kind));
    } catch (k) {
      j(k instanceof Error ? k.message : String(k));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ne(() => {
    se();
  }, [se]);
  const O = B(() => {
    d(""), f(""), v(ll[0]), g(""), R(""), F(""), I(""), S(""), Y(!1), j(null);
  }, []), J = B(() => {
    O(), o(!0);
  }, [O]), ge = B((k) => {
    O(), d(k.id), f(k.name), a.includes(k.kind) && v(k.kind), Y(!0), o(!0);
  }, [a, O]), oe = B(() => b.trim() ? b.trim() : p === "api-token" ? U.trim() ? JSON.stringify({ token: U.trim() }) : null : !m.trim() || !y.trim() ? null : JSON.stringify(p === "domain-account" ? { username: m.trim(), password: y.trim(), domain: T.trim() } : { username: m.trim(), password: y.trim() }), [T, p, y, b, U, m]), D = B(async () => {
    if (!l.trim()) {
      j("请输入凭证 ID");
      return;
    }
    const k = oe();
    if (!k) {
      j("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    fe(!0), j(null);
    try {
      $ ? await r.hubCommand("industrial/rotate-credential", { id: l, secret: k }) : await r.hubCommand("industrial/save-credential", { id: l, name: c || l, kind: p, secret: k }), o(!1), await se();
    } catch (W) {
      j(W instanceof Error ? W.message : String(W));
    } finally {
      fe(!1);
    }
  }, [oe, r, l, p, se, c, $, b]), x = B(async (k) => {
    j(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: k.id }), await se();
    } catch (W) {
      j(W instanceof Error ? W.message : String(W));
    }
  }, [r, se]);
  return /* @__PURE__ */ _(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ _(z, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ u(E, { type: "primary", onClick: J, children: "新建凭证" })
    ] }),
    V && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: V }),
    /* @__PURE__ */ u(
      Be,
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
            render: (k, W) => /* @__PURE__ */ _(z, { children: [
              /* @__PURE__ */ u(E, { size: "small", onClick: () => ge(W), children: "轮换" }),
              /* @__PURE__ */ u(E, { size: "small", danger: !0, onClick: () => void x(W), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      Rr,
      {
        open: i,
        title: $ ? "轮换凭证" : "新建凭证",
        okText: $ ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: te,
        onCancel: () => o(!1),
        onOk: () => void D(),
        children: /* @__PURE__ */ _(z, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(Q, { label: "凭证 ID", required: !0, hint: "保存后作为资源引用的键", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "凭证 ID",
              placeholder: "例如：laser-share",
              value: l,
              disabled: $,
              onChange: (k) => d(k.target.value)
            }
          ) }),
          !$ && /* @__PURE__ */ u(Q, { label: "凭证名称", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "凭证名称",
              placeholder: "显示名称",
              value: c,
              onChange: (k) => f(k.target.value)
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "凭证类型", children: /* @__PURE__ */ u(
            pe,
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
            G.Password,
            {
              "aria-label": "令牌",
              placeholder: "令牌",
              value: U,
              onChange: (k) => I(k.target.value)
            }
          ) }) : /* @__PURE__ */ _(kr, { children: [
            /* @__PURE__ */ u(Q, { label: "用户名", children: /* @__PURE__ */ u(
              G,
              {
                "aria-label": "用户名",
                placeholder: "用户名",
                value: m,
                onChange: (k) => g(k.target.value)
              }
            ) }),
            /* @__PURE__ */ u(Q, { label: "密码", children: /* @__PURE__ */ u(
              G.Password,
              {
                "aria-label": "密码",
                placeholder: "密码",
                value: y,
                onChange: (k) => R(k.target.value)
              }
            ) }),
            p === "domain-account" && /* @__PURE__ */ u(Q, { label: "域", children: /* @__PURE__ */ u(
              G,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: T,
                onChange: (k) => F(k.target.value)
              }
            ) })
          ] }),
          /* @__PURE__ */ u(Q, { label: "凭证内容", hint: "高级：直接提供凭证内容，优先于上面的字段", children: /* @__PURE__ */ u(
            G.Password,
            {
              "aria-label": "凭证内容",
              placeholder: "高级：直接提供凭证内容（优先）",
              value: b,
              onChange: (k) => S(k.target.value)
            }
          ) }),
          V && /* @__PURE__ */ u(N.Text, { type: "danger", children: V })
        ] })
      }
    )
  ] });
}
const CI = 20;
function dv({ page: e, hasNext: r, onPage: t }) {
  return /* @__PURE__ */ _(z, { size: 8, children: [
    /* @__PURE__ */ u(E, { size: "small", disabled: e === 0, onClick: () => t(e - 1), children: "上一页" }),
    /* @__PURE__ */ _(N.Text, { type: "secondary", children: [
      "第 ",
      e + 1,
      " 页"
    ] }),
    /* @__PURE__ */ u(
      E,
      {
        size: "small",
        disabled: !r || e >= CI,
        onClick: () => t(e + 1),
        children: "下一页"
      }
    )
  ] });
}
const fv = (e, r) => `${e}/page/${r}`, Ep = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function qI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [l, d] = C(0), [c, f] = C(null), [p, v] = C(null), [m, g] = C(!1), y = B(async () => {
    try {
      const T = fv((e == null ? void 0 : e.query) ?? "industrial/execution-center", l), F = um(await r.hubQuery(T));
      n(F.runs), s(F.deliveries);
    } catch (T) {
      f(T instanceof Error ? T.message : String(T));
    }
  }, [e == null ? void 0 : e.query, r, l]);
  Ne(() => {
    y();
  }, [y]);
  const R = B(async (T) => {
    g(!0), f(null), v(null);
    try {
      await r.hubCommand("industrial/retry-failed", {
        deliveryId: T.id,
        targetId: T.targetId
      }), v(`已提交目标 ${T.targetId} 的重试`), await y();
    } catch (F) {
      f(F instanceof Error ? F.message : String(F));
    } finally {
      g(!1);
    }
  }, [r, y]);
  return /* @__PURE__ */ _(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    /* @__PURE__ */ u(
      dv,
      {
        page: l,
        hasNext: t.length > 0 || a.length > 0,
        onPage: d
      }
    ),
    c && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: c }),
    p && /* @__PURE__ */ u(Me, { type: "success", showIcon: !0, message: p }),
    i && /* @__PURE__ */ _(z, { children: [
      /* @__PURE__ */ _(N.Text, { type: "secondary", children: [
        "来自采集配置：仅显示工作流 ",
        i,
        " 的运行"
      ] }),
      /* @__PURE__ */ u(E, { size: "small", onClick: () => o(""), children: "显示全部运行" })
    ] }),
    /* @__PURE__ */ u(
      Be,
      {
        rowKey: "id",
        dataSource: i ? t.filter((T) => T.workflowId === i) : t,
        pagination: !1,
        locale: { emptyText: /* @__PURE__ */ u(_r, { image: _r.PRESENTED_IMAGE_SIMPLE, description: "还没有运行记录", children: /* @__PURE__ */ u(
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
          { title: "状态", dataIndex: "status", render: (T) => /* @__PURE__ */ u(rr, { color: Ep(T), children: T }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (T) => T ?? "—" },
          { title: "错误", dataIndex: "error", render: (T) => T ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ u(
      Be,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        locale: { emptyText: /* @__PURE__ */ u(_r, { image: _r.PRESENTED_IMAGE_SIMPLE, description: "还没有交付记录", children: /* @__PURE__ */ u(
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
          { title: "状态", dataIndex: "status", render: (T) => /* @__PURE__ */ u(rr, { color: Ep(T), children: T }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (T, F) => F.diagnosis ? /* @__PURE__ */ _(z, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ u(N.Text, { children: F.diagnosis.message }),
              /* @__PURE__ */ u(N.Text, { type: "secondary", children: F.diagnosis.action })
            ] }) : F.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (T, F) => /* @__PURE__ */ _(z, { size: 4, children: [
              /* @__PURE__ */ u(
                E,
                {
                  size: "small",
                  disabled: !F.runId || !F.collectionFileId,
                  onClick: () => {
                    const U = new URLSearchParams({
                      runId: F.runId,
                      fileId: F.collectionFileId
                    });
                    window.location.href = `/industrial/files?${U.toString()}`;
                  },
                  children: "查看文件"
                }
              ),
              /* @__PURE__ */ u(
                E,
                {
                  size: "small",
                  disabled: m || F.status !== "Failed" && F.status !== "Interrupted",
                  onClick: () => void R(F),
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
const Rp = {
  Mismatch: 5,
  Error: 4,
  Warning: 3,
  Skipped: 2,
  OK: 1
}, xp = {
  OK: "green",
  Warning: "orange",
  Mismatch: "red",
  Error: "volcano",
  Skipped: "default"
};
function SI(e) {
  return e.checks.reduce((r, t) => r === null || (Rp[t.status] ?? 0) > (Rp[r.status] ?? 0) ? t : r, null);
}
function kI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(0), [i, o] = C(() => {
    const m = new URLSearchParams(window.location.search);
    return { runId: m.get("runId") ?? "", fileId: m.get("fileId") ?? "" };
  }), [l, d] = C(null), c = B(async () => {
    try {
      const g = !!(i.runId || i.fileId) ? (e == null ? void 0 : e.query) ?? "industrial/file-details" : fv((e == null ? void 0 : e.query) ?? "industrial/file-details", a);
      n(lm(await r.hubQuery(g)));
    } catch (m) {
      d(m instanceof Error ? m.message : String(m));
    }
  }, [e == null ? void 0 : e.query, i.fileId, i.runId, r, a]);
  Ne(() => {
    c();
  }, [c]);
  const f = t.filter((m) => (!i.runId || m.runId === i.runId) && (!i.fileId || m.id === i.fileId)), p = !!(i.runId || i.fileId), v = (m) => /* @__PURE__ */ _(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(N.Text, { strong: !0, children: "一致性校验（文件是唯一真源，不改变采集状态）" }),
    m.checks.length === 0 ? /* @__PURE__ */ u(N.Text, { type: "secondary", children: "该文件尚未产生校验证据。" }) : /* @__PURE__ */ u(
      Be,
      {
        rowKey: "id",
        dataSource: m.checks,
        pagination: !1,
        size: "small",
        columns: [
          { title: "目标", dataIndex: "targetId" },
          {
            title: "判定",
            dataIndex: "status",
            render: (g) => /* @__PURE__ */ u(rr, { color: xp[g] ?? "default", children: g })
          },
          {
            title: "行（文件/台账/库）",
            key: "rows",
            render: (g, y) => `${y.fileRows} / ${y.parsedRows || "—"} / ${y.databaseRows}`
          },
          {
            title: "列（文件/入库）",
            key: "columns",
            render: (g, y) => `${y.fileColumns} / ${y.storedColumns}`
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
    /* @__PURE__ */ u(N.Text, { strong: !0, children: "目标交付" }),
    /* @__PURE__ */ u(
      Be,
      {
        rowKey: "id",
        dataSource: m.deliveries,
        pagination: !1,
        size: "small",
        columns: [
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (g) => /* @__PURE__ */ u(rr, { children: g }) },
          { title: "记录", dataIndex: "records" },
          {
            title: "接受/拒绝/警告",
            key: "counts",
            render: (g, y) => `${y.accepted} / ${y.rejected} / ${y.warnings}`
          },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (g, y) => y.diagnosis ? /* @__PURE__ */ _(z, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ u(N.Text, { children: y.diagnosis.message }),
              /* @__PURE__ */ u(N.Text, { type: "secondary", children: y.diagnosis.action }),
              y.error && /* @__PURE__ */ u(N.Text, { type: "secondary", children: y.error })
            ] }) : y.error ?? "—"
          }
        ]
      }
    )
  ] });
  return /* @__PURE__ */ _(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    !p && /* @__PURE__ */ u(dv, { page: a, hasNext: t.length > 0, onPage: s }),
    l && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: l }),
    p && /* @__PURE__ */ _(z, { children: [
      /* @__PURE__ */ u(N.Text, { type: "secondary", children: "来自执行记录：仅显示指定文件" }),
      /* @__PURE__ */ u(E, { size: "small", onClick: () => {
        o({ runId: "", fileId: "" }), s(0);
      }, children: "显示全部文件" })
    ] }),
    /* @__PURE__ */ u(
      Be,
      {
        rowKey: "id",
        dataSource: f,
        pagination: !1,
        locale: { emptyText: /* @__PURE__ */ u(_r, { image: _r.PRESENTED_IMAGE_SIMPLE, description: "还没有文件处理记录", children: /* @__PURE__ */ u(
          E,
          {
            type: "primary",
            size: "small",
            onClick: () => {
              var m;
              return (m = r.navigate) == null ? void 0 : m.call(r, "/industrial/workflows");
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
          { title: "大小", dataIndex: "length", render: (m) => `${m} B` },
          {
            title: "一致性",
            key: "checks",
            render: (m, g) => {
              const y = SI(g);
              return y ? /* @__PURE__ */ u(rr, { color: xp[y.status] ?? "default", children: y.status }) : "—";
            }
          },
          {
            title: "目标数",
            key: "targets",
            render: (m, g) => g.deliveries.length
          }
        ]
      }
    )
  ] });
}
const ul = (e) => {
  const r = Ye(e);
  return Array.isArray(r) ? r : [];
}, TI = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function EI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [l, d] = C(null), [c, f] = C(""), [p, v] = C(""), [m, g] = C(), [y, R] = C(""), [T, F] = C(!0), [U, I] = C(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [b, S] = C(null), $ = B(async () => {
    try {
      n(ul(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), s(ul(await r.hubQuery("industrial/resources"))), o(ul(await r.hubQuery("industrial/credentials")));
    } catch (O) {
      S(O instanceof Error ? O.message : String(O));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ne(() => {
    $();
  }, [$]);
  const Y = B(() => {
    d({ id: TI(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), f(""), v(""), g(void 0), R(""), F(!0), S(null);
  }, []), V = B((O) => {
    d(O), f(O.name), v(O.endpoint), g(O.credentialId ?? void 0), R(O.group ?? ""), F(O.enabled), S(null);
  }, []), j = B(async () => {
    if (l) {
      if (!c.trim()) {
        S("请输入设备名称");
        return;
      }
      S(null);
      try {
        await r.hubCommand("industrial/save-machine", {
          id: l.id,
          name: c.trim(),
          endpoint: p.trim(),
          credentialId: m ?? null,
          enabled: T,
          group: y.trim() || null
        }), d(null), await $();
      } catch (O) {
        S(O instanceof Error ? O.message : String(O));
      }
    }
  }, [r, m, l, p, T, y, $, c]), te = B(async (O) => {
    S(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: O.id }), await $();
    } catch (J) {
      S(J instanceof Error ? J.message : String(J));
    }
  }, [r, $]), fe = B(async (O, J) => {
    S(null);
    try {
      await r.hubCommand("industrial/save-machine", {
        id: O.id,
        name: O.name,
        endpoint: O.endpoint,
        credentialId: O.credentialId,
        enabled: J
      }), await $();
    } catch (ge) {
      S(ge instanceof Error ? ge.message : String(ge));
    }
  }, [r, $]), se = B(async (O, J) => {
    S(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: O.id,
        machineId: J || null
      }), await $();
    } catch (ge) {
      S(ge instanceof Error ? ge.message : String(ge));
    }
  }, [r, $]);
  return /* @__PURE__ */ _(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ _(z, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ u(E, { type: "primary", onClick: Y, children: "新增设备" })
    ] }),
    /* @__PURE__ */ u(N.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    b && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: b }),
    U && /* @__PURE__ */ _(z, { children: [
      /* @__PURE__ */ _(N.Text, { type: "secondary", children: [
        "来自采集配置：定位设备 ",
        U
      ] }),
      /* @__PURE__ */ u(E, { size: "small", onClick: () => I(""), children: "显示全部设备" })
    ] }),
    /* @__PURE__ */ u(
      Be,
      {
        rowKey: "id",
        dataSource: U ? t.filter((O) => O.id === U) : t,
        pagination: !1,
        columns: [
          { title: "设备", dataIndex: "name" },
          {
            title: "分组",
            dataIndex: "group",
            render: (O) => O || "未分组"
          },
          { title: "台账地址", dataIndex: "endpoint" },
          {
            title: "凭证",
            dataIndex: "credentialId",
            render: (O) => {
              var J;
              return ((J = i.find((ge) => ge.id === O)) == null ? void 0 : J.name) ?? "—";
            }
          },
          {
            title: "启用",
            dataIndex: "enabled",
            render: (O, J) => /* @__PURE__ */ u(
              ht,
              {
                "aria-label": `设备 ${J.name} 启用`,
                checked: O,
                onChange: (ge) => void fe(J, ge)
              }
            )
          },
          { title: "操作", key: "actions", render: (O, J) => /* @__PURE__ */ _(z, { children: [
            /* @__PURE__ */ u(E, { size: "small", onClick: () => V(J), children: "编辑" }),
            /* @__PURE__ */ u(
              E,
              {
                size: "small",
                onClick: () => {
                  window.location.href = `/industrial/bindings?machineId=${encodeURIComponent(J.id)}`;
                },
                children: "采集配置"
              }
            ),
            /* @__PURE__ */ u(E, { size: "small", danger: !0, onClick: () => void te(J), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ u(
      Be,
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
            render: (O, J) => /* @__PURE__ */ u(
              pe,
              {
                "aria-label": `资源 ${J.name} 的设备`,
                style: { width: 220 },
                showSearch: !0,
                optionFilterProp: "label",
                value: J.machineId ?? void 0,
                allowClear: !0,
                onChange: (ge) => void se(J, ge ?? ""),
                options: t.map((ge) => ({ value: ge.id, label: ge.name }))
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      Rr,
      {
        open: l !== null,
        title: l != null && l.name ? "编辑设备" : "新增设备",
        okText: "保存设备",
        cancelText: "取消",
        onCancel: () => d(null),
        onOk: () => void j(),
        children: /* @__PURE__ */ _(z, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(Q, { label: "设备名称", required: !0, children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "设备名称",
              placeholder: "例如：一号机台",
              value: c,
              onChange: (O) => f(O.target.value)
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "设备分组", hint: "用于批量绑定和分组筛选", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "设备分组",
              placeholder: "例如 A车间 / 生产线1",
              value: y,
              onChange: (O) => R(O.target.value)
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "设备地址", hint: "台账地址或 IP，实际连接由资源决定", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "设备地址",
              placeholder: "台账地址 / IP",
              value: p,
              onChange: (O) => v(O.target.value)
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "设备凭证", hint: "可选；用于该设备相关的来源资源", children: /* @__PURE__ */ u(
            pe,
            {
              "aria-label": "设备凭证",
              style: { width: "100%" },
              allowClear: !0,
              showSearch: !0,
              optionFilterProp: "label",
              placeholder: "凭证（可选）",
              value: m,
              onChange: (O) => g(O),
              options: i.map((O) => ({
                value: O.id,
                label: `${O.name} (${bl(O.kind)})`
              }))
            }
          ) })
        ] })
      }
    )
  ] });
}
const Pp = ["filesystem.local", "filesystem.unc"], Ap = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql"];
function RI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C(""), [l, d] = C(""), [c, f] = C("csv"), [p, v] = C([]), [m, g] = C([]), [y, R] = C(""), [T, F] = C("*.csv"), [U, I] = C("records"), [b, S] = C(""), [$, Y] = C(""), [V, j] = C(null), [te, fe] = C(!1);
  Ne(() => {
    (async () => {
      try {
        const [D, x, k] = await Promise.all([
          r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
          r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes"),
          r.hubQuery("industrial/file-profiles")
        ]), W = _l(D);
        n(W), s(Gp(x));
        const qe = (k == null ? void 0 : k.data) ?? k;
        g(Array.isArray(qe) ? qe : []);
        const ne = W.filter((Pe) => Pp.includes(Pe.type));
        d((Pe) => {
          var je;
          return Pe || ((je = ne[0]) == null ? void 0 : je.id) || "";
        });
        const Qe = W.filter((Pe) => Ap.some((je) => Pe.type === je.split(".")[1]));
        v((Pe) => Pe.length > 0 ? Pe : Qe.length === 1 ? [Qe[0].id] : []);
      } catch (D) {
        j(D instanceof Error ? D.message : String(D));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const se = t.filter((D) => Pp.includes(D.type)), O = t.filter((D) => Ap.some((x) => D.type === x.split(".")[1])), J = Dr(
    () => new Map(a.map((D) => [D.nodeTypeId, D])),
    [a]
  ), ge = B(async () => {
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
    fe(!0), j(null);
    try {
      const x = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36), k = `quick-${x}`;
      let W = y;
      W || (W = `quick-profile-${x}`, await r.hubCommand("industrial/save-file-profile", {
        id: W,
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
        table: U.trim() || "records",
        businessGroup: b.trim(),
        fileTable: $.trim()
      }));
      const ne = `industrial.${t.find((ae) => ae.id === l).type}`, Qe = `industrial.reader.${c}`, Pe = (ae, re, ve, K, Se) => ({ id: ae, type: re, config: Se, x: ve, y: K }), je = (ae, re) => {
        var Se, ie;
        const ve = J.get(Te[ae]), K = J.get(Te[re]);
        return {
          source: ae,
          sourcePort: ((Se = ve.outputs[0]) == null ? void 0 : Se.name) ?? "output",
          target: re,
          targetPort: ((ie = K.inputs[0]) == null ? void 0 : ie.name) ?? "input"
        };
      }, Je = [
        Pe("src", ne, 80, 120, { resourceId: l }),
        Pe("read", Qe, 260, 120, {}),
        Pe(
          "map",
          "industrial.transform.mapping",
          420,
          120,
          { mapping: {}, dropUnmapped: !0 }
        ),
        Pe(
          "check",
          "industrial.transform.validate",
          540,
          120,
          { required: [], types: {}, onInvalid: "drop" }
        ),
        ...p.map((ae, re) => Pe(
          `sink${re + 1}`,
          `industrial.sink.${t.find((ve) => ve.id === ae).type}`,
          680,
          80 + re * 120,
          { targetResourceId: ae }
        ))
      ], Te = Object.fromEntries(Je.map((ae) => [ae.id, ae.type])), cr = [
        je("src", "read"),
        je("read", "map"),
        je("map", "check"),
        ...p.map((ae, re) => je("check", `sink${re + 1}`))
      ], L = {
        ...Pt(k),
        name: i.trim(),
        nodes: Je,
        edges: cr,
        resourceReferences: [l, ...p],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", L), await r.hubCommand("industrial/publish-workflow", { workflowId: k }), (D = r.navigate) == null || D.call(r, `/industrial/bindings?workflowId=${encodeURIComponent(k)}&fileProfileId=${encodeURIComponent(W)}`);
    } catch (x) {
      j(x instanceof Error ? x.message : String(x));
    } finally {
      fe(!1);
    }
  }, [
    b,
    r,
    T,
    $,
    c,
    J,
    i,
    y,
    t,
    l,
    p,
    U
  ]), oe = (D, x, k) => /* @__PURE__ */ _("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
    /* @__PURE__ */ u(N.Text, { strong: !0, children: D }),
    k,
    /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 12 }, children: x })
  ] });
  return /* @__PURE__ */ _(z, { direction: "vertical", size: 14, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ u(N.Text, { type: "secondary", children: "选择来源、目标和文件匹配规则，自动生成基础文件配置与标准工作流，创建后直接进入绑定页。" }),
    V && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: V }),
    se.length === 0 && /* @__PURE__ */ u(
      Me,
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
    O.length === 0 && /* @__PURE__ */ u(
      Me,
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
    /* @__PURE__ */ _("div", { style: { display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)", gap: 12 }, children: [
      oe(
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
      oe(
        "数据格式",
        "决定使用哪个读取器",
        /* @__PURE__ */ u(
          pe,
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
      oe(
        "数据来源",
        "来源资源必须已创建并启用",
        /* @__PURE__ */ u(
          pe,
          {
            "aria-label": "数据来源",
            placeholder: "请选择来源资源",
            showSearch: !0,
            optionFilterProp: "label",
            value: l || void 0,
            onChange: (D) => d(D),
            options: se.map((D) => ({ value: D.id, label: `${D.name} (${D.type})` }))
          }
        )
      ),
      oe(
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
    /* @__PURE__ */ _("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }, children: [
      oe(
        "目标资源",
        "可以同时选择多个目标；每个目标都会收到同一批记录",
        /* @__PURE__ */ u(
          pe,
          {
            "aria-label": "目标资源 ID 列表",
            mode: "multiple",
            allowClear: !0,
            placeholder: "请选择目标数据库",
            value: p,
            optionFilterProp: "label",
            onChange: (D) => v(D),
            options: O.map((D) => ({ value: D.id, label: `${D.name} (${D.type})` }))
          }
        )
      ),
      oe(
        "文件配置（可选）",
        "留空时自动创建基础配置；已有映射配置请直接选择",
        /* @__PURE__ */ u(
          pe,
          {
            "aria-label": "文件配置",
            allowClear: !0,
            placeholder: "自动创建基础配置",
            showSearch: !0,
            optionFilterProp: "label",
            value: y || void 0,
            onChange: (D) => R(D ?? ""),
            options: m.map((D) => ({
              value: D.id,
              label: `${D.name} (v${D.version})`
            }))
          }
        )
      ),
      !y && oe(
        "目标表名",
        "每种格式独立表，例如 t_collector_laser_aaa",
        /* @__PURE__ */ u(
          G,
          {
            "aria-label": "目标表名",
            placeholder: "records",
            value: U,
            onChange: (D) => I(D.target.value)
          }
        )
      ),
      !y && oe(
        "业务分组",
        "写入文件登记表，用于区分不同业务",
        /* @__PURE__ */ u(
          G,
          {
            "aria-label": "业务分组",
            placeholder: "例如：laser",
            value: b,
            onChange: (D) => S(D.target.value)
          }
        )
      )
    ] }),
    /* @__PURE__ */ _(z, { children: [
      /* @__PURE__ */ u(E, { type: "primary", loading: te, onClick: () => void ge(), children: "创建并发布" }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", children: "创建后进入绑定页，选择机台即可开始采集。" })
    ] })
  ] });
}
const xI = ["text", "int", "bigint", "float", "bool", "timestamp", "date"];
function PI({ value: e, onChange: r }) {
  const t = (n, a) => r(e.map((s, i) => i === n ? { ...s, ...a } : s));
  return /* @__PURE__ */ _("div", { "data-testid": "profile-columns", className: "industrial-kv-editor", children: [
    e.map((n, a) => /* @__PURE__ */ _(z, { wrap: !0, size: 4, children: [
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
        pe,
        {
          "aria-label": `字段类型 ${a + 1}`,
          value: n.type,
          options: xI.map((s) => ({ value: s, label: s })),
          onChange: (s) => t(a, { type: s })
        }
      ),
      /* @__PURE__ */ u(
        pe,
        {
          "aria-label": `字段必填 ${a + 1}`,
          value: n.required ? "true" : "false",
          options: [{ value: "true", label: "必填" }, { value: "false", label: "可选" }],
          onChange: (s) => t(a, { required: s === "true" })
        }
      ),
      /* @__PURE__ */ u(
        pe,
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
        zr,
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
    e.some((n) => !n.target.trim() || !n.source.trim()) && /* @__PURE__ */ u(N.Text, { type: "danger", className: "industrial-editor-error", children: "每个字段都需要目标列和来源字段" })
  ] });
}
function Op({ value: e, onChange: r, includeFrom: t = !1, testId: n, label: a }) {
  const s = (i, o) => r(e.map((l, d) => d === i ? { ...l, ...o } : l));
  return /* @__PURE__ */ _("div", { "data-testid": n, className: "industrial-kv-editor", children: [
    e.map((i, o) => /* @__PURE__ */ _(z, { wrap: !0, size: 4, children: [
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
        pe,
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
    /* @__PURE__ */ _(E, { size: "small", type: "dashed", block: !0, onClick: () => r([...e, { from: "", pattern: "", key: "", required: !0 }]), children: [
      "添加",
      a
    ] }),
    e.some((i) => i.pattern.trim() && !i.key.trim()) && /* @__PURE__ */ u(N.Text, { type: "danger", className: "industrial-editor-error", children: "每条规则都需要字段名" })
  ] });
}
const AI = (e) => {
  const r = Ye(e);
  return Array.isArray(r) ? r : [];
}, cl = {
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: 12
};
function xt({ label: e, hint: r, checked: t, onChange: n }) {
  return /* @__PURE__ */ _("div", { style: { display: "flex", alignItems: "flex-start", gap: 8 }, children: [
    /* @__PURE__ */ u(ht, { "aria-label": e, checked: t, onChange: n }),
    /* @__PURE__ */ _("div", { children: [
      /* @__PURE__ */ u(N.Text, { children: e }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block", fontSize: 12 }, children: r })
    ] })
  ] });
}
const OI = "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required,directoryPattern,datePattern,flat,metadataRules,table,businessGroup,fileTable", NI = "daily-csv,示例：每日 CSV,*.csv,csv,,true,utf-8,reading=record_value,reading,,,false,filename|(?<value>\\d{8})|date|false,records,laser,laser_files", $I = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error), n.readAsDataURL(e);
}), Np = () => ({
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
function DI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(null), [i, o] = C({}), [l, d] = C([]), [c, f] = C("warn"), [p, v] = C(!1), [m, g] = C(""), [y, R] = C([]), [T, F] = C(""), [U, I] = C("0"), [b, S] = C(""), [$, Y] = C({}), [V, j] = C([]), [te, fe] = C(""), [se, O] = C(null), [J, ge] = C(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [oe, D] = C(null), [x, k] = C(null), [W, qe] = C(!1), ne = B(async () => {
    try {
      n(AI(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (L) {
      D(L instanceof Error ? L.message : String(L));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ne(() => {
    ne();
  }, [ne]);
  const Qe = B(() => {
    const L = `${OI}
${NI}
`, ae = URL.createObjectURL(new Blob(["\uFEFF", L], { type: "text/csv;charset=utf-8" })), re = document.createElement("a");
    re.href = ae, re.download = "file-profile-template.csv", re.click(), URL.revokeObjectURL(ae);
  }, []), Pe = B(async (L) => {
    if (L) {
      qe(!0), D(null), k(null);
      try {
        L.name.toLocaleLowerCase().endsWith(".xlsx") ? await r.hubCommand("industrial/import-file-profiles", { xlsx: await $I(L) }) : await r.hubCommand("industrial/import-file-profiles", {
          csv: (await L.text()).replace(/^\uFEFF/, "")
        }), await ne(), k(`已导入 ${L.name}`);
      } catch (ae) {
        D(ae instanceof Error ? ae.message : String(ae));
      } finally {
        qe(!1);
      }
    }
  }, [r, ne]), je = B((L) => {
    const ae = L ? {
      ...L,
      targetTable: L.targetTable || "records",
      businessGroup: L.businessGroup || "",
      fileTable: L.fileTable || ""
    } : Np();
    s(ae), O(null), o({ ...ae.mapping ?? {} }), d((ae.columns ?? []).map((ve) => ({
      target: ve.target,
      source: ve.source,
      type: ve.type || "text",
      required: !!ve.required,
      optional: !!ve.optional,
      aliases: (ve.aliases ?? []).join(","),
      occurrence: ve.occurrence ?? 0
    }))), f(ae.headerCheck || "warn"), v(!!ae.autoColumns), g((ae.requiredFields ?? []).join(",")), R((ae.metadataRules ?? []).map((ve) => ({ ...ve })));
    const re = ae.readerOptions;
    F(((re == null ? void 0 : re.extensions) ?? []).join(",")), I(String((re == null ? void 0 : re.skipLines) ?? 0)), S((re == null ? void 0 : re.commentPrefix) ?? ""), Y({ ...(re == null ? void 0 : re.columnMap) ?? {} }), j(((re == null ? void 0 : re.contentMetadataRules) ?? []).map((ve) => ({ ...ve }))), D(null);
  }, []), Je = B(() => {
    je({
      ...Np(),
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
  }, [je]), Te = B(async () => {
    if (a) {
      if (!a.name.trim()) {
        D("请输入配置名称");
        return;
      }
      D(null);
      try {
        const L = {};
        for (const [K, Se] of Object.entries(i))
          K.trim() && Se.trim() && (L[K.trim()] = Se.trim());
        const ae = y.map((K, Se) => ({
          from: (K.from ?? "").trim(),
          // Normalize Python-style named groups before validating and storing.
          pattern: K.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: K.key.trim(),
          required: K.required
        })).filter((K) => K.from && K.pattern && K.key);
        ae.forEach((K, Se) => {
          try {
            new RegExp(K.pattern);
          } catch (ie) {
            throw new Error(`元数据规则第 ${Se + 1} 行正则无效：${ie instanceof Error ? ie.message : String(ie)}`);
          }
        });
        const re = {};
        for (const [K, Se] of Object.entries($))
          K.trim() && Se.trim() && (re[K.trim()] = Se.trim());
        const ve = V.map((K) => ({
          pattern: K.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: K.key.trim(),
          required: K.required
        })).filter((K) => K.pattern && K.key);
        ve.forEach((K, Se) => {
          try {
            new RegExp(K.pattern);
          } catch (ie) {
            throw new Error(`内容元数据规则第 ${Se + 1} 行正则无效：${ie instanceof Error ? ie.message : String(ie)}`);
          }
        }), await r.hubCommand("industrial/save-file-profile", {
          id: a.id,
          name: a.name.trim(),
          fileNamePattern: a.fileNamePattern,
          table: a.targetTable || "records",
          businessGroup: a.businessGroup,
          fileTable: a.fileTable,
          columns: l.filter((K) => K.target.trim() && K.source.trim()).map((K) => ({
            target: K.target.trim(),
            source: K.source.trim(),
            type: K.type,
            required: K.required,
            optional: K.optional,
            aliases: K.aliases.split(/[,;]/).map((Se) => Se.trim()).filter(Boolean),
            occurrence: K.occurrence
          })),
          headerCheck: c,
          autoColumns: p,
          format: a.format,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          enabled: a.enabled,
          mapping: L,
          required: m.split(/[,;]/).map((K) => K.trim()).filter(Boolean),
          directoryPattern: a.directoryPattern,
          datePattern: a.datePattern,
          flat: a.flat,
          metadataRules: ae,
          reader: {
            extensions: T.split(/[,;]/).map((K) => K.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(U, 10) || 0),
            commentPrefix: b,
            columnMap: re,
            contentMetadataRules: ve
          }
        }), s(null), await ne();
      } catch (L) {
        D(L instanceof Error ? L.message : String(L));
      }
    }
  }, [
    p,
    $,
    l,
    b,
    V,
    r,
    a,
    T,
    c,
    ne,
    i,
    y,
    m,
    U
  ]), cr = B(async () => {
    if (a) {
      D(null), O(null);
      try {
        const L = V.map((re) => ({
          pattern: re.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: re.key.trim(),
          required: re.required
        })).filter((re) => re.pattern && re.key);
        L.forEach((re) => {
          try {
            new RegExp(re.pattern);
          } catch (ve) {
            throw new Error(`内容元数据规则正则无效：${ve instanceof Error ? ve.message : String(ve)}`);
          }
        });
        const ae = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `trial-${Date.now()}`;
        await r.hubCommand("industrial/preview-file-profile", {
          requestId: ae,
          sample: te,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          skipLines: Math.max(0, Number.parseInt(U, 10) || 0),
          commentPrefix: b,
          columnMap: $,
          contentMetadataRules: L
        }), O(await r.hubQuery(`industrial/preview-result/${ae}`));
      } catch (L) {
        D(L instanceof Error ? L.message : String(L));
      }
    }
  }, [$, b, V, r, a, te, U]);
  return /* @__PURE__ */ _(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ _(z, { style: { width: "100%", justifyContent: "space-between" }, wrap: !0, children: [
      /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ _(z, { wrap: !0, children: [
        /* @__PURE__ */ u(E, { onClick: Je, children: "示例配置" }),
        /* @__PURE__ */ u(E, { onClick: Qe, children: "下载 CSV 模板" }),
        /* @__PURE__ */ u(
          it,
          {
            accept: ".csv,.xlsx",
            showUploadList: !1,
            "aria-label": "导入文件配置",
            beforeUpload: (L) => (Pe(L), !1),
            children: /* @__PURE__ */ u(E, { loading: W, children: "导入配置" })
          }
        ),
        /* @__PURE__ */ u(E, { type: "primary", onClick: () => je(), children: "新建文件配置" })
      ] })
    ] }),
    /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block" }, children: "支持 CSV / Excel 批量导入；模板含一行可保存的示例。也可以点“示例配置”直接查看推荐填法。" }),
    oe && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: oe }),
    x && /* @__PURE__ */ u(
      Me,
      {
        type: "success",
        showIcon: !0,
        closable: !0,
        message: x,
        onClose: () => k(null)
      }
    ),
    J && /* @__PURE__ */ _(z, { children: [
      /* @__PURE__ */ _(N.Text, { type: "secondary", children: [
        "来自采集配置：定位格式 ",
        J
      ] }),
      /* @__PURE__ */ u(E, { size: "small", onClick: () => ge(""), children: "显示全部格式" })
    ] }),
    /* @__PURE__ */ u(
      Be,
      {
        rowKey: "id",
        dataSource: J ? t.filter((L) => L.id === J) : t,
        pagination: !1,
        columns: [
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "目标表", dataIndex: "targetTable" },
          { title: "业务分组", dataIndex: "businessGroup" },
          { title: "文件登记表", dataIndex: "fileTable", render: (L) => L || "目标资源默认" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (L, ae) => /* @__PURE__ */ u(E, { size: "small", onClick: () => je(ae), children: "编辑" }) }
        ]
      }
    ),
    /* @__PURE__ */ u(
      Rr,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        width: 900,
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => s(null),
        onOk: () => void Te(),
        styles: { body: { maxHeight: "72vh", overflowY: "auto", paddingRight: 8 } },
        children: a && /* @__PURE__ */ _(z, { direction: "vertical", size: 16, style: { width: "100%" }, children: [
          /* @__PURE__ */ _("div", { children: [
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "基本信息" }),
            /* @__PURE__ */ _("div", { style: cl, children: [
              /* @__PURE__ */ u(Q, { label: "配置名称", required: !0, children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "配置名称",
                  placeholder: "例如：一号线日报 CSV",
                  value: a.name,
                  onChange: (L) => s({ ...a, name: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "文件格式", hint: "选择用哪个读取器解析文件", children: /* @__PURE__ */ u(
                pe,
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
              /* @__PURE__ */ u(Q, { label: "文件匹配规则", hint: "支持通配符，例如 *.csv、*.log", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "文件匹配规则",
                  placeholder: "*.csv",
                  value: a.fileNamePattern,
                  onChange: (L) => s({ ...a, fileNamePattern: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "分隔符", hint: "CSV 使用；制表符可填 \\t", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "分隔符",
                  placeholder: ",",
                  value: a.delimiter,
                  onChange: (L) => s({ ...a, delimiter: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "编码", hint: "一般保持 utf-8", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "编码",
                  placeholder: "utf-8",
                  value: a.encoding,
                  onChange: (L) => s({ ...a, encoding: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "目标表名", hint: "每种格式一张表，例如 laser_aaa、laser_sinsyuku", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "目标表名",
                  placeholder: "records",
                  value: a.targetTable,
                  onChange: (L) => s({ ...a, targetTable: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "业务分组", hint: "写入文件登记表，用于区分不同业务，例如 laser", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "业务分组",
                  placeholder: "laser",
                  value: a.businessGroup,
                  onChange: (L) => s({ ...a, businessGroup: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "文件登记表", hint: "不同业务请使用不同表；留空则用目标资源默认", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files",
                  value: a.fileTable,
                  onChange: (L) => s({ ...a, fileTable: L.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ _("div", { style: { display: "flex", gap: 28, flexWrap: "wrap", marginTop: 12 }, children: [
              /* @__PURE__ */ u(
                xt,
                {
                  label: "首行为表头",
                  hint: "关闭后按 Column1、Column2 读取",
                  checked: a.hasHeader,
                  onChange: (L) => s({ ...a, hasHeader: L })
                }
              ),
              /* @__PURE__ */ u(
                xt,
                {
                  label: "单文件模式",
                  hint: "只处理匹配到的单个文件",
                  checked: a.flat,
                  onChange: (L) => s({ ...a, flat: L })
                }
              ),
              /* @__PURE__ */ u(
                xt,
                {
                  label: "启用配置",
                  hint: "停用后绑定不会使用该格式",
                  checked: a.enabled,
                  onChange: (L) => s({ ...a, enabled: L })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ _("div", { children: [
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "文件定位" }),
            /* @__PURE__ */ _("div", { style: cl, children: [
              /* @__PURE__ */ u(Q, { label: "日期目录模板", hint: "留空则递归扫描来源目录", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "日期目录模板",
                  placeholder: "YYYY-MM-DD",
                  value: a.directoryPattern,
                  onChange: (L) => s({ ...a, directoryPattern: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "日期文件模板", hint: "留空则按文件名中的日期解析", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "日期文件模板",
                  placeholder: "yyyyMMdd-*.csv",
                  value: a.datePattern,
                  onChange: (L) => s({ ...a, datePattern: L.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "扩展名", hint: "额外识别的扩展名，逗号分隔；例如 .log,.txt", full: !0, children: /* @__PURE__ */ u(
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
          /* @__PURE__ */ _("div", { children: [
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "结构化列定义（优先）" }),
            /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block", marginBottom: 6 }, children: "目标列、来源字段、类型、必填/缺列豁免；重名列用 occurrence 选择第几次出现，别名用于表头代际变化。" }),
            /* @__PURE__ */ u(PI, { value: l, onChange: d }),
            /* @__PURE__ */ _(z, { wrap: !0, style: { margin: "8px 0 14px" }, children: [
              /* @__PURE__ */ u(Q, { label: "表头校验", hint: "strict 阻断未声明列，warn 只记录", children: /* @__PURE__ */ u(
                pe,
                {
                  "aria-label": "表头校验",
                  value: c,
                  options: [{ value: "warn", label: "warn" }, { value: "strict", label: "strict" }],
                  onChange: (L) => f(L)
                }
              ) }),
              /* @__PURE__ */ u(
                xt,
                {
                  label: "自动补列",
                  hint: "未声明字段按表头保留为文本列",
                  checked: p,
                  onChange: v
                }
              )
            ] }),
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "解析与字段映射（兼容）" }),
            /* @__PURE__ */ _(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(Q, { label: "字段映射", hint: "左边填目标字段，右边填文件中的来源字段", children: /* @__PURE__ */ u(
                gl,
                {
                  value: i,
                  onChange: o,
                  testId: "profile-mapping",
                  valueOptions: (se == null ? void 0 : se.columns) ?? []
                }
              ) }),
              /* @__PURE__ */ _("div", { style: cl, children: [
                /* @__PURE__ */ u(Q, { label: "必填字段", hint: "逗号或分号分隔；缺失时该文件失败", children: /* @__PURE__ */ u(
                  G,
                  {
                    "aria-label": "必填字段",
                    placeholder: "reading,shift",
                    value: m,
                    onChange: (L) => g(L.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(Q, { label: "跳过行数", hint: "跳过文件头部的说明行", children: /* @__PURE__ */ u(
                  G,
                  {
                    "aria-label": "跳过行数",
                    placeholder: "0",
                    value: U,
                    onChange: (L) => I(L.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(Q, { label: "注释前缀", hint: "以此前缀开头的行会被忽略", children: /* @__PURE__ */ u(
                  G,
                  {
                    "aria-label": "注释前缀",
                    placeholder: "#",
                    value: b,
                    onChange: (L) => S(L.target.value)
                  }
                ) })
              ] }),
              /* @__PURE__ */ u(Q, { label: "无表头列映射", hint: "没有表头时，把 Column1、Column2 映射到业务字段", children: /* @__PURE__ */ u(
                gl,
                {
                  value: $,
                  onChange: Y,
                  testId: "profile-column-map",
                  valueOptions: (se == null ? void 0 : se.columns) ?? []
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ _("div", { children: [
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "元数据规则" }),
            /* @__PURE__ */ _(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(Q, { label: "路径 / 文件名元数据", hint: "从目录或文件名中提取日期、工单号等", children: /* @__PURE__ */ u(
                Op,
                {
                  label: "元数据规则",
                  includeFrom: !0,
                  value: y,
                  onChange: R,
                  testId: "profile-metadata-rules"
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "内容元数据", hint: "从文件内容行中提取元数据", children: /* @__PURE__ */ u(
                Op,
                {
                  label: "内容元数据规则",
                  value: V,
                  onChange: j,
                  testId: "profile-content-rules"
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ _("div", { children: [
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "试解析样本" }),
            /* @__PURE__ */ _(z, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(N.Text, { type: "secondary", children: "粘贴真实文件样本，使用生产解析器查看前 20 条结果" }),
              /* @__PURE__ */ u(
                G.TextArea,
                {
                  "aria-label": "文件样本",
                  rows: 3,
                  placeholder: "粘贴 CSV / log / txt 样本",
                  value: te,
                  onChange: (L) => fe(L.target.value)
                }
              ),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void cr(), children: "试解析样本" }),
              se && /* @__PURE__ */ _("div", { "data-testid": "profile-trial-result", children: [
                /* @__PURE__ */ _(z, { wrap: !0, children: [
                  /* @__PURE__ */ _(N.Text, { type: "secondary", children: [
                    "前 20 行中解析 ",
                    se.count,
                    " 行，告警 ",
                    se.warnings
                  ] }),
                  /* @__PURE__ */ _(N.Text, { type: "secondary", children: [
                    "推荐列：",
                    (se.columns ?? []).join("、") || "未识别"
                  ] }),
                  se.detectedHasHeader !== a.hasHeader && /* @__PURE__ */ u(E, { size: "small", onClick: () => s({ ...a, hasHeader: !!se.detectedHasHeader }), children: "采用推荐表头" })
                ] }),
                /* @__PURE__ */ u(
                  Be,
                  {
                    rowKey: "__index",
                    size: "small",
                    pagination: !1,
                    dataSource: (se.records ?? []).map((L, ae) => ({ ...L, __index: ae })),
                    columns: [...new Set((se.records ?? []).flatMap((L) => Object.keys(L)))].filter((L) => L !== "__index").map((L) => ({ title: L, dataIndex: L, key: L }))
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
const nt = (e) => {
  const r = Ye(e);
  return Array.isArray(r) ? r : [];
}, MI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
}), $p = [
  { title: "机台", dataIndex: "machineId" },
  { title: "文件格式", dataIndex: "fileProfileId" },
  { title: "来源资源", dataIndex: "sourceResourceId" },
  { title: "来源解析", dataIndex: "sourceResolution" },
  { title: "结果", dataIndex: "status" }
];
function FI({ block: e, ctx: r }) {
  var Hl, Wl, Ql, Yl, Jl, Xl, Zl, eu, ru, tu, nu, au, iu, su, ou, lu, uu;
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [l, d] = C([]), [c, f] = C([]), [p, v] = C([]), [m, g] = C([]), [y, R] = C(), [T, F] = C(1), [U, I] = C("resource-{machine}"), [b, S] = C([]), [$, Y] = C(""), [V, j] = C(""), [te, fe] = C(null), [se, O] = C(""), [J, ge] = C(""), [oe, D] = C(null), [x, k] = C("manual"), [W, qe] = C(""), [ne, Qe] = C(""), [Pe, je] = C(""), [Je, Te] = C(""), [cr, L] = C(""), [ae, re] = C(""), [ve, K] = C(null), [Se, ie] = C(null), [He, Xe] = C(null), [Oe, or] = C(1), [he, Ae] = C(0), [yr, hr] = C(""), [le, We] = C(null), [Ue, _e] = C(null), [br, qr] = C(""), [pr, Ze] = C(""), [tr, nn] = C(), [Or, an] = C(""), [Wr, sn] = C("设备维护"), [_t, de] = C(null), [nr, Ee] = C(!1), Qr = Ve(null), De = B(async () => {
    try {
      n(nt(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/bindings")));
      const h = nt(await r.hubQuery("industrial/machines"));
      s(h), v((A) => A.filter((H) => h.some((X) => X.id === H))), o(nt(await r.hubQuery("industrial/file-profiles"))), d(nt(await r.hubQuery("industrial/workflows"))), f(nt(await r.hubQuery("industrial/resources")));
      try {
        D(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (h) {
      de(h instanceof Error ? h.message : String(h));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ne(() => {
    De();
  }, [De]), Ne(() => {
    const h = new URLSearchParams(window.location.search), A = h.get("workflowId");
    A && R(A);
    const H = h.get("fileProfileId");
    H && g([H]);
    const X = h.get("machineId");
    X && v((Le) => Le.includes(X) ? Le : [...Le, X]);
  }, []);
  const ar = (h, A) => `${h}:${A}`, wr = Dr(
    () => p.flatMap((h) => m.map((A) => ar(h, A))),
    [p, m]
  ), Nr = Dr(
    () => new Set(ae.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean)),
    [ae]
  ), q = Dr(
    () => new Set(wr.filter((h) => !Nr.has(h))),
    [wr, Nr]
  ), P = Dr(
    () => [...new Set(a.map((h) => h.group).filter(Boolean))].sort(),
    [a]
  ), Z = Dr(
    () => a.filter((h) => p.includes(h.id) && (!pr || h.group === pr)),
    [pr, p, a]
  ), ee = B((h) => {
    const A = [...Nr].filter((X) => !wr.includes(X)), H = wr.filter((X) => !h.has(X));
    re([.../* @__PURE__ */ new Set([...A, ...H])].join(","));
  }, [wr, Nr]), me = B((h, A) => {
    const H = new Set(q), X = ar(h, A);
    H.has(X) ? H.delete(X) : H.add(X), ee(H);
  }, [q, ee]), ye = B((h) => {
    const A = new Set(q), H = m.every((X) => A.has(ar(h, X)));
    for (const X of m)
      H ? A.delete(ar(h, X)) : A.add(ar(h, X));
    ee(A);
  }, [m, q, ee]), Ke = B((h) => {
    const A = new Set(q), H = Z.every((X) => A.has(ar(X.id, h)));
    for (const X of Z)
      H ? A.delete(ar(X.id, h)) : A.add(ar(X.id, h));
    ee(A);
  }, [q, ee, Z]), Ie = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, Ce = B((h) => {
    We({ ...h }), qr(Object.entries(h.parameters ?? {}).map(([A, H]) => `${A}=${H}`).join(";")), de(null);
  }, []), $e = B(async () => {
    var h, A, H, X, Le;
    if (le) {
      Ee(!0), de(null);
      try {
        await r.hubCommand("industrial/save-binding", {
          id: le.id,
          name: le.name,
          workflowId: le.workflowId,
          workflowVersion: Number(le.workflowVersion) || 1,
          machineId: le.machineId,
          fileProfileId: le.fileProfileId,
          fileProfileVersion: Number(le.fileProfileVersion) || 0,
          sourceResourceId: le.sourceResourceId,
          targetResourceIds: le.targetResourceIds ?? [],
          triggerKind: ((h = le.trigger) == null ? void 0 : h.kind) ?? "manual",
          cron: ((A = le.trigger) == null ? void 0 : A.cron) ?? null,
          eventName: ((H = le.trigger) == null ? void 0 : H.eventName) ?? null,
          timezone: ((Le = (X = le.trigger) == null ? void 0 : X.config) == null ? void 0 : Le.timezone) ?? null,
          parameters: Object.fromEntries(br.split(";").map((ue) => ue.split("=")).filter((ue) => ue.length === 2 && ue[0].trim() && ue[1].trim()).map((ue) => [ue[0].trim(), ue[1].trim()])),
          enabled: le.enabled
        }), We(null), await De();
      } catch (ue) {
        de(ue instanceof Error ? ue.message : String(ue));
      } finally {
        Ee(!1);
      }
    }
  }, [br, r, le, De]), lr = B(async (h) => {
    if (!tr || !/^\d{4}-\d{2}-\d{2}$/.test(Or)) {
      de("请选择绑定并输入 yyyy-MM-dd 日期");
      return;
    }
    Ee(!0), de(null);
    try {
      await r.hubCommand(h, {
        bindingId: tr,
        date: Or,
        reason: Wr
      }), await De();
    } catch (A) {
      de(A instanceof Error ? A.message : String(A));
    } finally {
      Ee(!1);
    }
  }, [r, De, tr, Or, Wr]), Gl = () => {
    if (x !== "schedule") return null;
    const h = W.trim().split(/\s+/).filter(Boolean);
    if (h.length < 5 || h.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      ne.trim() && new Intl.DateTimeFormat("en-US", { timeZone: ne.trim() });
    } catch {
      return `无效的时区：${ne}`;
    }
    return null;
  }, It = B(() => ({
    machineIds: p,
    fileProfileIds: m,
    workflowId: y,
    workflowVersion: T,
    sourceResourcePattern: U,
    targetResourceIds: b,
    triggerKind: x,
    cron: W || null,
    timezone: ne || null,
    parameters: Object.fromEntries(cr.split(";").map((h) => h.split("=")).filter((h) => h.length === 2 && h[0].trim() && h[1].trim()).map((h) => [h[0].trim(), h[1].trim()])),
    exclusions: ae.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean),
    // Explicit relation set: only checked matrix cells become bindings.
    combinations: [...q].map((h) => {
      const [A, H] = h.split(":");
      return { machineId: A, fileProfileId: H };
    })
  }), [
    W,
    ae,
    p,
    m,
    cr,
    q,
    U,
    b,
    ne,
    x,
    T,
    y
  ]), Ct = B(async (h, A = !1) => {
    var ue;
    const H = JSON.stringify(h);
    if (A && ((ue = Qr.current) == null ? void 0 : ue.signature) === H)
      return K(Qr.current.report), Qr.current.report;
    const X = Ie();
    await r.hubCommand("industrial/preview-combinations", { ...h, requestId: X });
    const Le = await r.hubQuery(`industrial/preview-result/${X}`);
    return Qr.current = { signature: H, report: Le }, K(Le), Le;
  }, [r]), hv = B(async () => {
    var H, X, Le;
    if (!y || p.length === 0 || m.length === 0 || b.length === 0) {
      de("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const h = Gl();
    if (h) {
      de(h);
      return;
    }
    const A = It();
    Ee(!0), de(null);
    try {
      const ue = await Ct(A, !0);
      if ((((H = ue == null ? void 0 : ue.errors) == null ? void 0 : H.length) ?? 0) > 0 || (((X = ue == null ? void 0 : ue.missing) == null ? void 0 : X.length) ?? 0) > 0 || (((Le = ue == null ? void 0 : ue.conflicts) == null ? void 0 : Le.length) ?? 0) > 0) {
        de("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((ue == null ? void 0 : ue.create) ?? 0) === 0) {
        de("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      _e({ payload: A, report: ue });
    } catch (ue) {
      de(ue instanceof Error ? ue.message : String(ue));
    } finally {
      Ee(!1);
    }
  }, [It, p, m, Ct, b, y]), pv = B(async () => {
    if (Ue) {
      Ee(!0), de(null);
      try {
        await r.hubCommand("industrial/create-combinations", Ue.payload), _e(null), await De();
      } catch (h) {
        de(h instanceof Error ? h.message : String(h));
      } finally {
        Ee(!1);
      }
    }
  }, [r, De, Ue]), gv = B(async (h, A) => {
    Ee(!0), de(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: h.id, enabled: A }), await De();
    } catch (H) {
      de(H instanceof Error ? H.message : String(H));
    } finally {
      Ee(!1);
    }
  }, [r, De]), Kl = B(async (h, A) => {
    Ee(!0), de(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: h.id,
        lookbackDays: A
      }), D(await r.hubQuery("industrial/binding-status"));
    } catch (H) {
      de(H instanceof Error ? H.message : String(H));
    } finally {
      Ee(!1);
    }
  }, [r]), vv = B(async () => {
    Ee(!0), de(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: Pe }), je(""), await De();
    } catch (h) {
      de(h instanceof Error ? h.message : String(h));
    } finally {
      Ee(!1);
    }
  }, [r, De, Pe]), mv = B(async () => {
    Ee(!0), de(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: Je }), Te(""), await De();
    } catch (h) {
      de(h instanceof Error ? h.message : String(h));
    } finally {
      Ee(!1);
    }
  }, [r, De, Je]), on = B(async (h, A) => {
    if (A) {
      Ee(!0), de(null);
      try {
        const H = h === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${h}`;
        await r.hubCommand(H, { xlsx: await MI(A) }), await De();
      } catch (H) {
        de(H instanceof Error ? H.message : String(H));
      } finally {
        Ee(!1);
      }
    }
  }, [r, De]), yv = B(async () => {
    const h = Gl();
    if (h) {
      de(h);
      return;
    }
    Ee(!0), de(null);
    try {
      await Ct(It(), !0);
    } catch (A) {
      de(A instanceof Error ? A.message : String(A));
    } finally {
      Ee(!1);
    }
  }, [It, Ct]), bv = B(async () => {
    Ee(!0), de(null);
    try {
      const h = Ie();
      await r.hubCommand("industrial/preview-import", { csv: Je, requestId: h }), ie(await r.hubQuery(`industrial/preview-result/${h}`));
    } catch (h) {
      de(h instanceof Error ? h.message : String(h));
    } finally {
      Ee(!1);
    }
  }, [r, Je]), wv = B(async () => {
    Ee(!0), de(null);
    try {
      const h = t.filter((A) => A.workflowId === y).map((A) => A.id);
      await r.hubCommand("industrial/upgrade-binding-version", { ids: h, version: Oe }), await De();
    } catch (h) {
      de(h instanceof Error ? h.message : String(h));
    } finally {
      Ee(!1);
    }
  }, [t, r, De, Oe, y]), _v = B(async () => {
    Ee(!0), de(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: $ }), Y(""), await De();
    } catch (h) {
      de(h instanceof Error ? h.message : String(h));
    } finally {
      Ee(!1);
    }
  }, [r, $, De]), Iv = B(async () => {
    de(null);
    try {
      const h = await r.hubQuery("industrial/export-config"), A = (h == null ? void 0 : h.data) ?? h, H = JSON.stringify(A, null, 2);
      j(H), fe(A);
      const X = new Blob([H], { type: "application/json" }), Le = window.URL.createObjectURL(X), ue = document.createElement("a");
      ue.href = Le, ue.download = `gocordis-industrial-config-v${(A == null ? void 0 : A.formatVersion) ?? 1}.json`, ue.click(), window.URL.revokeObjectURL(Le);
    } catch (h) {
      de(h instanceof Error ? h.message : String(h));
    }
  }, [r]), Vl = (h) => {
    const A = {};
    for (const H of h.split(/[\n,;]/)) {
      const [X, Le] = H.split("=").map((ue) => ue == null ? void 0 : ue.trim());
      X && Le && (A[X] = Le);
    }
    return A;
  }, Cv = B(async (h) => {
    if (h) {
      de(null);
      try {
        const A = await h.text();
        j(A), fe(JSON.parse(A));
      } catch (A) {
        de(A instanceof Error ? A.message : String(A));
      }
    }
  }, []), qv = B(async () => {
    Ee(!0), de(null), Xe(null);
    try {
      const h = JSON.parse(V), A = Vl(se), H = Vl(J);
      Object.keys(A).length > 0 && (h.resourceMap = { ...h.resourceMap ?? {}, ...A }), Object.keys(H).length > 0 && (h.credentialMap = { ...h.credentialMap ?? {}, ...H });
      const X = Ie();
      await r.hubCommand("industrial/import-config", { ...h, requestId: X }), Xe(await r.hubQuery(`industrial/preview-result/${X}`)), await De();
    } catch (h) {
      de(h instanceof Error ? h.message : String(h));
    } finally {
      Ee(!1);
    }
  }, [r, J, De, V, se]);
  return /* @__PURE__ */ _(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ _(N.Title, { level: 4, style: { margin: 0 }, children: [
      "采集绑定",
      /* @__PURE__ */ u(E, { type: "link", href: "/industrial/wizard", style: { marginLeft: 12, fontSize: 13 }, children: "快速创建采集任务" })
    ] }),
    _t && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: _t }),
    /* @__PURE__ */ _(z, { wrap: !0, children: [
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: he === 0 ? "primary" : "default",
          onClick: () => Ae(0),
          children: "1 配置与关系"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: he === 1 ? "primary" : "default",
          onClick: () => Ae(1),
          children: "2 预览并创建"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: he === 2 ? "primary" : "default",
          onClick: () => Ae(2),
          children: "3 批量导入"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: he === 3 ? "primary" : "default",
          onClick: () => Ae(3),
          children: "4 已建立绑定"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: he === 4 ? "primary" : "default",
          onClick: () => Ae(4),
          children: "5 业务日期"
        }
      )
    ] }),
    /* @__PURE__ */ _("div", { hidden: he !== 0, children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "1. 选择采集配置" }),
      /* @__PURE__ */ _(z, { wrap: !0, children: [
        /* @__PURE__ */ u(
          pe,
          {
            "aria-label": "选择工作流",
            placeholder: "选择已发布工作流",
            value: y || void 0,
            style: { minWidth: 240 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => {
              R(h);
              const A = l.find((H) => H.workflowId === h);
              A && F(Number(A.version) || 1);
            },
            options: l.map((h) => ({
              value: h.workflowId,
              label: `${h.name} (v${h.version})`
            }))
          }
        ),
        /* @__PURE__ */ u(
          pe,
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
          pe,
          {
            "aria-label": "选择文件格式",
            mode: "multiple",
            allowClear: !0,
            placeholder: "选择文件格式",
            value: m,
            style: { minWidth: 260 },
            optionFilterProp: "label",
            onChange: (h) => g(h),
            options: i.map((h) => ({ value: h.id, label: h.name }))
          }
        )
      ] }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block" }, children: "日常配置请使用上方选择器；下方原始 ID 字段保留给批量粘贴与兼容导入。" }),
      /* @__PURE__ */ _(N.Text, { type: "secondary", style: { display: "block" }, children: [
        "影响范围：工作流 ",
        y || "未选择",
        " 当前被 ",
        t.filter((h) => h.workflowId === y).length,
        " 条绑定引用； 文件格式 ",
        m.length ? m.join(", ") : "未选择",
        " 当前被 ",
        t.filter((h) => m.includes(h.fileProfileId)).length,
        " 条绑定使用。"
      ] }),
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "2. 设备 × 格式关系（显式组合）" }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block" }, children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
      /* @__PURE__ */ _(z, { wrap: !0, children: [
        /* @__PURE__ */ u(
          pe,
          {
            "aria-label": "设备分组筛选",
            allowClear: !0,
            placeholder: "全部设备分组",
            value: pr || void 0,
            style: { width: 200 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => Ze(h ?? ""),
            options: P.map((h) => ({ value: h, label: h }))
          }
        ),
        /* @__PURE__ */ u(E, { size: "small", disabled: !pr, onClick: () => Ze(""), children: "清除分组" }),
        /* @__PURE__ */ u(E, { size: "small", onClick: () => ee(new Set(wr)), children: "全选关系" }),
        /* @__PURE__ */ u(E, { size: "small", onClick: () => ee(/* @__PURE__ */ new Set()), children: "清空关系" })
      ] }),
      /* @__PURE__ */ u("div", { "data-testid": "binding-relation-matrix", children: /* @__PURE__ */ u(
        Be,
        {
          size: "small",
          bordered: !0,
          rowKey: "id",
          pagination: !1,
          dataSource: Z,
          scroll: { x: "max-content" },
          onRow: (h) => ({ "data-testid": `relation-row-${h.id}` }),
          columns: [
            {
              title: "设备 / 格式",
              key: "machine",
              width: 260,
              render: (h, A) => /* @__PURE__ */ _(z, { size: 4, children: [
                /* @__PURE__ */ u(
                  E,
                  {
                    size: "small",
                    type: "text",
                    "aria-label": `${A.name} 整行切换`,
                    onClick: () => ye(A.id),
                    children: "整行"
                  }
                ),
                /* @__PURE__ */ u("span", { children: A.name }),
                /* @__PURE__ */ _(N.Text, { type: "secondary", children: [
                  "(",
                  A.group || "未分组",
                  ")"
                ] })
              ] })
            },
            ...m.map((h) => {
              var A, H;
              return {
                key: h,
                align: "center",
                title: /* @__PURE__ */ _(z, { direction: "vertical", size: 2, children: [
                  /* @__PURE__ */ u(
                    cu,
                    {
                      "aria-label": `全选文件格式 ${((A = i.find((X) => X.id === h)) == null ? void 0 : A.name) ?? h}`,
                      checked: Z.length > 0 && Z.every((X) => q.has(ar(X.id, h))),
                      indeterminate: Z.some((X) => q.has(ar(X.id, h))) && !Z.every((X) => q.has(ar(X.id, h))),
                      onChange: () => Ke(h)
                    }
                  ),
                  /* @__PURE__ */ u("span", { children: ((H = i.find((X) => X.id === h)) == null ? void 0 : H.name) ?? h })
                ] }),
                render: (X, Le) => {
                  var ue;
                  return /* @__PURE__ */ u(
                    cu,
                    {
                      "aria-label": `${Le.name} 使用 ${((ue = i.find((Sv) => Sv.id === h)) == null ? void 0 : ue.name) ?? h}`,
                      checked: q.has(ar(Le.id, h)),
                      onChange: () => me(Le.id, h)
                    }
                  );
                }
              };
            })
          ]
        }
      ) }),
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "3. 采集流程与参数" }),
      /* @__PURE__ */ u(du, { size: "small", items: [{
        key: "advanced-ids",
        label: "高级：原始 ID 与批量字段（兼容/粘贴）",
        children: /* @__PURE__ */ _(z, { wrap: !0, children: [
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "工作流 ID",
              placeholder: "工作流 ID",
              value: y ?? "",
              onChange: (h) => R(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            zr,
            {
              "aria-label": "模板版本",
              min: 1,
              value: T,
              onChange: (h) => F(Number(h) || 1)
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "机台 ID 列表",
              placeholder: "机台 ID，逗号分隔",
              value: p.join(","),
              onChange: (h) => v(h.target.value.split(",").map((A) => A.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "文件配置 ID 列表",
              placeholder: "文件配置 ID，逗号分隔",
              value: m.join(","),
              onChange: (h) => g(h.target.value.split(",").map((A) => A.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "目标资源 ID 列表",
              placeholder: "目标资源 ID，逗号分隔",
              value: b.join(","),
              onChange: (h) => S(h.target.value.split(",").map((A) => A.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            pe,
            {
              "aria-label": "绑定触发策略",
              style: { width: 120 },
              value: x,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: k,
              options: [{ value: "manual", label: "手动" }, { value: "schedule", label: "定时" }]
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "绑定 Cron",
              placeholder: "cron（定时策略）",
              value: W,
              onChange: (h) => qe(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "绑定时区",
              placeholder: "时区（可选，如 Asia/Shanghai）",
              value: ne,
              onChange: (h) => Qe(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "来源资源模板",
              placeholder: "来源资源模板，{machine} 占位符",
              value: U,
              onChange: (h) => I(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "运行参数",
              placeholder: "运行参数，如 lookbackDays=7;shift=day",
              value: cr,
              onChange: (h) => L(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "例外规则",
              placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
              value: ae,
              onChange: (h) => re(h.target.value)
            }
          )
        ] })
      }] })
    ] }),
    /* @__PURE__ */ _("div", { hidden: he !== 1, children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "2. 预览并创建" }),
      /* @__PURE__ */ _(z, { wrap: !0, children: [
        /* @__PURE__ */ u(E, { size: "small", onClick: () => {
          v(a.map((h) => h.id)), g(i.map((h) => h.id));
        }, children: "全选范围" }),
        /* @__PURE__ */ u(E, { size: "small", onClick: () => {
          re([...Nr].filter((h) => !wr.includes(h)).join(",")), v([]), g([]);
        }, children: "清空范围" })
      ] }),
      /* @__PURE__ */ _(z, { wrap: !0, children: [
        /* @__PURE__ */ u(E, { type: "primary", loading: nr, onClick: () => void hv(), children: "生成绑定" }),
        /* @__PURE__ */ u(E, { loading: nr, onClick: () => void yv(), children: "预览绑定" })
      ] }),
      ve && /* @__PURE__ */ u(
        Me,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "binding-preview-report",
          message: `批量预览：${ve.total} 组合，创建 ${ve.create}`,
          description: `冲突 ${((Hl = ve.conflicts) == null ? void 0 : Hl.length) ?? 0}；缺失 ${((Wl = ve.missing) == null ? void 0 : Wl.length) ?? 0}；错误 ${((Ql = ve.errors) == null ? void 0 : Ql.length) ?? 0}`
        }
      ),
      ((Yl = ve == null ? void 0 : ve.items) == null ? void 0 : Yl.length) > 0 && /* @__PURE__ */ u(
        Be,
        {
          rowKey: "bindingId",
          size: "small",
          pagination: !1,
          "data-testid": "binding-preview-items",
          dataSource: ve.items,
          columns: $p
        }
      ),
      Se && /* @__PURE__ */ u(
        Me,
        {
          type: (Jl = Se.errors) != null && Jl.length ? "warning" : "success",
          showIcon: !0,
          "data-testid": "import-preview-report",
          message: `导入预览：${Se.valid ?? 0}/${Se.total ?? 0} 行有效`,
          description: (Se.errors ?? []).map((h, A) => /* @__PURE__ */ _("div", { "data-testid": `import-error-row-${h.row}`, children: [
            "第 ",
            h.row,
            " 行：",
            h.message
          ] }, A))
        }
      )
    ] }),
    /* @__PURE__ */ _("div", { hidden: he !== 2, children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "3. 批量导入机台（CSV）" }),
      /* @__PURE__ */ u(
        G.TextArea,
        {
          "aria-label": "机台 CSV",
          rows: 4,
          value: $,
          placeholder: "id,name,endpoint,credentialId,group",
          onChange: (h) => Y(h.target.value)
        }
      ),
      /* @__PURE__ */ u(E, { loading: nr, onClick: () => void _v(), children: "导入机台" }),
      /* @__PURE__ */ u(du, { size: "small", items: [{
        key: "advanced-imports",
        label: "更多批量导入：文件格式、采集绑定、Excel 与配置包",
        children: /* @__PURE__ */ _(z, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
          /* @__PURE__ */ u(
            G.TextArea,
            {
              "aria-label": "文件配置 CSV",
              rows: 3,
              value: Pe,
              placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
              onChange: (h) => je(h.target.value)
            }
          ),
          /* @__PURE__ */ u(E, { loading: nr, onClick: () => void vv(), children: "导入文件配置" }),
          /* @__PURE__ */ u(
            G.TextArea,
            {
              "aria-label": "绑定 CSV",
              rows: 3,
              value: Je,
              placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
              onChange: (h) => Te(h.target.value)
            }
          ),
          /* @__PURE__ */ u(E, { loading: nr, onClick: () => void bv(), children: "预览导入" }),
          /* @__PURE__ */ u(E, { loading: nr, onClick: () => void mv(), children: "导入采集绑定" }),
          /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
          /* @__PURE__ */ _(z, { wrap: !0, children: [
            /* @__PURE__ */ u(
              it,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "机台 Excel 文件",
                beforeUpload: (h) => (on("machines", h), !1),
                children: /* @__PURE__ */ u(E, { children: "机台 Excel" })
              }
            ),
            /* @__PURE__ */ u(
              it,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "文件配置 Excel 文件",
                beforeUpload: (h) => (on("profiles", h), !1),
                children: /* @__PURE__ */ u(E, { children: "文件配置 Excel" })
              }
            ),
            /* @__PURE__ */ u(
              it,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "绑定 Excel 文件",
                beforeUpload: (h) => (on("bindings", h), !1),
                children: /* @__PURE__ */ u(E, { children: "采集绑定 Excel" })
              }
            )
          ] }),
          /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
          /* @__PURE__ */ _(z, { wrap: !0, children: [
            /* @__PURE__ */ u(E, { onClick: () => void Iv(), children: "导出配置" }),
            /* @__PURE__ */ u(E, { loading: nr, onClick: () => void qv(), children: "导入配置" }),
            /* @__PURE__ */ u(
              it,
              {
                accept: ".json,application/json",
                showUploadList: !1,
                "aria-label": "上传配置文件",
                beforeUpload: (h) => (Cv(h), !1),
                children: /* @__PURE__ */ u(E, { children: "上传配置文件" })
              }
            )
          ] }),
          He && /* @__PURE__ */ u(
            Me,
            {
              type: "warning",
              showIcon: !0,
              "data-testid": "config-import-report",
              message: `配置导入：工作流 ${He.workflows ?? 0} · 机台 ${He.machines ?? 0} · 资源 ${He.resources ?? 0} · 绑定 ${He.bindings ?? 0}`,
              description: He.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : He.message
            }
          ),
          (te == null ? void 0 : te.dependencies) && /* @__PURE__ */ u(
            Me,
            {
              type: "info",
              showIcon: !0,
              "data-testid": "package-dependencies",
              message: `配置包 v${te.formatVersion ?? 1} · ${te.dependencies.length} 项依赖`,
              description: te.dependencies.map((h, A) => /* @__PURE__ */ _("div", { children: [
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
              value: se,
              onChange: (h) => O(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "凭证别名映射",
              placeholder: "旧凭证ID=新凭证ID",
              value: J,
              onChange: (h) => ge(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G.TextArea,
            {
              "aria-label": "配置包",
              rows: 5,
              value: V,
              placeholder: "导出后可跨环境导入；资源 ID 需自行映射",
              onChange: (h) => j(h.target.value)
            }
          )
        ] })
      }] })
    ] }),
    /* @__PURE__ */ _("div", { hidden: he !== 3, children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "4. 已建立的采集配置" }),
      /* @__PURE__ */ _(z, { wrap: !0, children: [
        /* @__PURE__ */ u(
          zr,
          {
            "aria-label": "升级到模板版本",
            min: 1,
            value: Oe,
            onChange: (h) => or(Number(h) || 1)
          }
        ),
        /* @__PURE__ */ u(E, { loading: nr, onClick: () => void wv(), children: "升级当前工作流绑定版本" })
      ] }),
      /* @__PURE__ */ _(N.Text, { type: "secondary", children: [
        "全局诊断：最近 ",
        ((Xl = oe == null ? void 0 : oe.runs) == null ? void 0 : Xl.length) ?? 0,
        " 次运行， 失败交付 ",
        ((oe == null ? void 0 : oe.deliveries) ?? []).filter((h) => h.status === "Failed").length,
        " 条（不按绑定归属拆分）"
      ] }),
      /* @__PURE__ */ u(
        G,
        {
          "aria-label": "绑定筛选",
          placeholder: "按绑定名称/ID筛选",
          value: yr,
          onChange: (h) => hr(h.target.value)
        }
      ),
      /* @__PURE__ */ u(
        Be,
        {
          rowKey: "id",
          dataSource: t.filter((h) => {
            const A = yr.trim().toLocaleLowerCase();
            return A ? [
              h.id,
              h.name,
              h.machineId,
              h.fileProfileId,
              h.workflowId,
              h.workflowVersion,
              h.sourceResourceId,
              ...h.targetResourceIds ?? [],
              ...Object.entries(h.parameters ?? {}).flatMap(([H, X]) => [H, String(X)]),
              h.enabled ? "恢复" : "暂停"
            ].some((H) => String(H ?? "").toLocaleLowerCase().includes(A)) : !0;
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
            { title: "触发", key: "trigger", render: (h, A) => {
              const H = A.trigger;
              return H ? H.kind === "schedule" ? `定时 ${H.cron ?? ""}`.trim() : H.kind === "file" ? "监听文件" : "手动" : "—";
            } },
            { title: "运行参数", key: "parameters", render: (h, A) => /* @__PURE__ */ u("span", { "data-testid": `binding-parameters-${A.id}`, children: Object.entries(A.parameters ?? {}).map(([H, X]) => `${H}=${X}`).join(";") || "—" }) },
            { title: "状态", dataIndex: "enabled", render: (h, A) => /* @__PURE__ */ _(z, { children: [
              /* @__PURE__ */ u(E, { size: "small", onClick: () => Ce(A), children: "编辑" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void gv(A, !A.enabled), children: A.enabled ? "暂停" : "恢复" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void Kl(A, 7), children: "补采 7 天" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void Kl(A, 1), children: "运行" })
            ] }) },
            { title: "关联对象", key: "links", render: (h, A) => /* @__PURE__ */ _(z, { size: 2, children: [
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
              const H = ((oe == null ? void 0 : oe.runs) ?? []).filter((X) => X.workflowId === A.workflowId);
              return /* @__PURE__ */ u(N.Text, { style: { fontSize: 11 }, children: H.length ? `最近运行 ${H[0].status}` : "暂无运行" });
            } }
          ]
        }
      )
    ] }),
    /* @__PURE__ */ u(
      Rr,
      {
        open: Ue !== null,
        "data-testid": "binding-create-confirm",
        title: "确认创建采集绑定",
        okText: "确认创建",
        cancelText: "取消",
        onCancel: () => _e(null),
        onOk: () => void pv(),
        width: 880,
        confirmLoading: nr,
        children: Ue && /* @__PURE__ */ _(z, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(
            Me,
            {
              type: "info",
              showIcon: !0,
              message: `即将创建 ${((Zl = Ue.report) == null ? void 0 : Zl.create) ?? 0} 条绑定，共 ${((eu = Ue.report) == null ? void 0 : eu.total) ?? 0} 个组合`,
              description: `冲突 ${((tu = (ru = Ue.report) == null ? void 0 : ru.conflicts) == null ? void 0 : tu.length) ?? 0}；缺失 ${((au = (nu = Ue.report) == null ? void 0 : nu.missing) == null ? void 0 : au.length) ?? 0}；错误 ${((su = (iu = Ue.report) == null ? void 0 : iu.errors) == null ? void 0 : su.length) ?? 0}`
            }
          ),
          /* @__PURE__ */ u(
            Be,
            {
              rowKey: "bindingId",
              size: "small",
              pagination: !1,
              "data-testid": "binding-create-items",
              dataSource: ((ou = Ue.report) == null ? void 0 : ou.items) ?? [],
              columns: $p
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ u(
      Rr,
      {
        open: le !== null,
        title: "编辑采集绑定",
        okText: "保存绑定",
        cancelText: "取消",
        onCancel: () => We(null),
        onOk: () => void $e(),
        width: 720,
        confirmLoading: nr,
        children: le && /* @__PURE__ */ _(z, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(Q, { label: "绑定名称", required: !0, children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "绑定名称",
              value: le.name ?? "",
              onChange: (h) => We({ ...le, name: h.target.value })
            }
          ) }),
          /* @__PURE__ */ _(z, { children: [
            /* @__PURE__ */ u(Q, { label: "工作流", children: /* @__PURE__ */ u(
              pe,
              {
                "aria-label": "编辑工作流",
                value: le.workflowId || void 0,
                showSearch: !0,
                optionFilterProp: "label",
                onChange: (h) => We({ ...le, workflowId: h }),
                options: l.map((h) => ({ value: h.workflowId, label: `${h.name} (v${h.version})` }))
              }
            ) }),
            /* @__PURE__ */ u(Q, { label: "工作流版本", children: /* @__PURE__ */ u(
              zr,
              {
                "aria-label": "编辑工作流版本",
                min: 1,
                value: Number(le.workflowVersion) || 1,
                onChange: (h) => We({
                  ...le,
                  workflowVersion: Number(h) || 1
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(Q, { label: "机台", children: /* @__PURE__ */ u(
            pe,
            {
              "aria-label": "编辑机台",
              value: le.machineId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: a.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => We({ ...le, machineId: h })
            }
          ) }),
          /* @__PURE__ */ _(z, { children: [
            /* @__PURE__ */ u(Q, { label: "文件配置", children: /* @__PURE__ */ u(
              pe,
              {
                "aria-label": "编辑文件格式",
                value: le.fileProfileId || void 0,
                showSearch: !0,
                optionFilterProp: "label",
                options: i.map((h) => ({ value: h.id, label: h.name })),
                onChange: (h) => We({ ...le, fileProfileId: h })
              }
            ) }),
            /* @__PURE__ */ u(Q, { label: "格式版本锁定", hint: "0 表示跟随当前版本", children: /* @__PURE__ */ u(
              zr,
              {
                "aria-label": "文件格式版本锁定",
                min: 0,
                value: Number(le.fileProfileVersion) || 0,
                onChange: (h) => We({
                  ...le,
                  fileProfileVersion: Number(h) || 0
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(Q, { label: "来源资源", children: /* @__PURE__ */ u(
            pe,
            {
              "aria-label": "编辑来源资源",
              value: le.sourceResourceId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: c.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => We({ ...le, sourceResourceId: h })
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "目标资源", hint: "同一批记录可以交付到多个目标", children: /* @__PURE__ */ u(
            pe,
            {
              "aria-label": "编辑目标资源",
              mode: "multiple",
              optionFilterProp: "label",
              value: le.targetResourceIds ?? [],
              options: c.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => We({ ...le, targetResourceIds: h })
            }
          ) }),
          /* @__PURE__ */ _(z, { children: [
            /* @__PURE__ */ u(Q, { label: "触发策略", children: /* @__PURE__ */ u(
              pe,
              {
                "aria-label": "编辑触发策略",
                value: ((lu = le.trigger) == null ? void 0 : lu.kind) ?? "manual",
                showSearch: !0,
                optionFilterProp: "label",
                onChange: (h) => We({
                  ...le,
                  trigger: { ...le.trigger, kind: h }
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
              G,
              {
                "aria-label": "编辑 Cron",
                value: ((uu = le.trigger) == null ? void 0 : uu.cron) ?? "",
                placeholder: "定时策略的 cron",
                onChange: (h) => We({
                  ...le,
                  trigger: { ...le.trigger, cron: h.target.value || null }
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(Q, { label: "运行参数", hint: "key=value，多个用分号分隔", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "编辑运行参数",
              value: br,
              placeholder: "key=value;key2=value2",
              onChange: (h) => qr(h.target.value)
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ _("div", { hidden: he !== 4, children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "5. 业务日期（维护与重开）" }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block" }, children: "机台停机或上游没有文件时，把该业务日标记为维护而不是失败；迟到文件到达后可重开该日期。" }),
      /* @__PURE__ */ _(z, { wrap: !0, children: [
        /* @__PURE__ */ u(Q, { label: "绑定", children: /* @__PURE__ */ u(
          pe,
          {
            "aria-label": "维护绑定",
            allowClear: !0,
            placeholder: "选择绑定",
            value: tr,
            style: { minWidth: 220 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => nn(h ?? void 0),
            options: t.map((h) => ({ value: h.id, label: `${h.name} (${h.id})` }))
          }
        ) }),
        /* @__PURE__ */ u(Q, { label: "业务日期", children: /* @__PURE__ */ u(
          G,
          {
            "aria-label": "维护日期",
            placeholder: "yyyy-MM-dd",
            value: Or,
            onChange: (h) => an(h.target.value)
          }
        ) }),
        /* @__PURE__ */ u(Q, { label: "原因", children: /* @__PURE__ */ u(
          G,
          {
            "aria-label": "维护原因",
            value: Wr,
            onChange: (h) => sn(h.target.value)
          }
        ) }),
        /* @__PURE__ */ _(z, { align: "end", children: [
          /* @__PURE__ */ u(
            E,
            {
              size: "small",
              loading: nr,
              onClick: () => void lr("industrial/mark-date-maintenance"),
              children: "标记维护日"
            }
          ),
          /* @__PURE__ */ u(
            E,
            {
              size: "small",
              loading: nr,
              onClick: () => void lr("industrial/reopen-date"),
              children: "重开日期"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
const LI = ["sqlite", "sqlserver", "postgresql", "mysql"];
function jI({ ctx: e }) {
  const [r, t] = C([]), [n, a] = C(""), [s, i] = C([]), [o, l] = C(""), [d, c] = C([]), [f, p] = C([]), [v, m] = C(0), [g, y] = C(null), [R, T] = C(!1);
  Ne(() => {
    (async () => {
      try {
        const I = _l(await e.hubQuery("industrial/resources")).filter((b) => LI.includes(b.type));
        t(I), a((b) => {
          var S;
          return b || ((S = I[0]) == null ? void 0 : S.id) || "";
        });
      } catch (I) {
        y(I instanceof Error ? I.message : String(I));
      }
    })();
  }, [e]);
  const F = B(async (I, b, S) => {
    var $;
    if (I) {
      T(!0), y(null);
      try {
        const Y = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `target-${Date.now()}`;
        await e.hubCommand("industrial/target-browse", {
          requestId: Y,
          resourceId: I,
          table: b,
          offset: S
        });
        const V = await e.hubQuery("industrial/target-browse-result"), j = (V == null ? void 0 : V.data) ?? V;
        if (i(Array.isArray(j.tables) ? j.tables : []), c(Array.isArray(j.columns) ? j.columns : []), p(Array.isArray(j.rows) ? j.rows : []), m(S), b) l(b);
        else if (($ = j.tables) != null && $.length) {
          const te = j.tables.includes("records") ? "records" : j.tables[0];
          l(te), await F(I, te, 0);
        }
      } catch (Y) {
        const V = Y instanceof Error ? Y.message : String(Y);
        !V.includes("Failed to fetch") && V !== "The operation was aborted." && y(V);
      } finally {
        T(!1);
      }
    }
  }, [e]), U = Ve(F);
  return U.current = F, Ne(() => {
    n && U.current(n, "", 0);
  }, [n]), /* @__PURE__ */ _(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    g && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: g }),
    r.length === 0 ? /* @__PURE__ */ u(
      Me,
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
    ) : /* @__PURE__ */ _(kr, { children: [
      /* @__PURE__ */ _(z, { wrap: !0, children: [
        /* @__PURE__ */ u(N.Text, { strong: !0, children: "目标资源" }),
        /* @__PURE__ */ u(
          pe,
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
        /* @__PURE__ */ u(N.Text, { strong: !0, children: "数据表" }),
        /* @__PURE__ */ u(
          pe,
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
        /* @__PURE__ */ u(E, { loading: R, onClick: () => void F(n, o, v), children: "刷新" })
      ] }),
      /* @__PURE__ */ _(z, { wrap: !0, children: [
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            disabled: v === 0,
            onClick: () => void F(n, o, Math.max(0, v - 200)),
            children: "上一页"
          }
        ),
        /* @__PURE__ */ _(N.Text, { type: "secondary", children: [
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
            onClick: () => void F(n, o, v + 200),
            children: "下一页"
          }
        )
      ] }),
      /* @__PURE__ */ u(
        Be,
        {
          rowKey: (I, b) => String(b),
          size: "small",
          loading: R,
          dataSource: f,
          pagination: !1,
          scroll: { x: "max-content" },
          locale: { emptyText: /* @__PURE__ */ u(
            _r,
            {
              image: _r.PRESENTED_IMAGE_SIMPLE,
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
const zI = `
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
function BI(e) {
  kv(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = zI, document.head.appendChild(r));
  const t = ({ ctx: s }) => dl(vI, { ctx: s });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (s, i) => {
    const o = ({ block: l, ctx: d }) => dl(i, { block: l, ctx: d });
    return o.displayName = s, e.blocks.register(s, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", mI),
    n("industrial-resource-console", wI),
    n("industrial-credential-console", II),
    n("industrial-execution-center", qI),
    n("industrial-file-details", kI),
    n("industrial-machine-console", EI),
    n("industrial-collection-wizard", RI),
    n("industrial-file-profiles", DI),
    n("industrial-binding-console", FI),
    n("industrial-target-browser", jI)
  ];
  return () => {
    for (const s of a) s == null || s();
    r == null || r.remove();
  };
}
export {
  vm as g,
  BI as r
};
