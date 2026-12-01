let tt = null;
function Iv(e) {
  tt = e;
}
function Qe() {
  if (!tt && typeof globalThis < "u" && (tt = globalThis.__CORDIS_CONSOLE ?? null), !tt)
    throw new Error("[industrial-designer] console facade is not available");
  return tt;
}
const d = (...e) => Qe().jsxRuntime.jsx(...e), C = (...e) => Qe().jsxRuntime.jsxs(...e), Tr = (e) => Qe().jsxRuntime.jsx(Qe().jsxRuntime.Fragment, e), cl = (...e) => Qe().React.createElement(...e), j = (...e) => Qe().React.useCallback(...e), Re = (...e) => Qe().React.useEffect(...e), kr = (...e) => Qe().React.useMemo(...e), Le = (...e) => Qe().React.useRef(...e), I = (...e) => Qe().React.useState(...e), Ie = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, s) => a == null ? void 0 : a[s], Qe().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return cl(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, De = Ie("Alert"), O = Ie("Button"), cu = Ie("Checkbox"), du = Ie("Collapse"), fu = Ie("Divider"), Cv = Ie("Drawer"), qv = Ie("Dropdown"), Pp = Ie("Empty"), dl = Object.assign(Ie("Form"), {
  Item: Ie("Form.Item"),
  useForm: (...e) => Qe().antd.Form.useForm(...e)
}), G = Object.assign(Ie("Input"), {
  Number: Ie("InputNumber"),
  TextArea: Ie("Input.TextArea"),
  Password: Ie("Input.Password")
}), Kr = Ie("InputNumber"), Sv = Object.assign(Ie("Layout"), {
  Header: Ie("Layout.Header"),
  Content: Ie("Layout.Content")
}), _r = Ie("Modal"), ye = Ie("Select"), U = Ie("Space"), Ap = Ie("Spin"), ct = Ie("Switch"), Me = Ie("Table"), rr = Ie("Tag"), It = Ie("Upload"), L = Object.assign(Ie("Typography"), {
  Title: Ie("Typography.Title"),
  Text: Ie("Typography.Text"),
  Paragraph: Ie("Typography.Paragraph")
}), Ev = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = Qe().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), Op = 148, Np = 46, hu = {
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
function Dp(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function xv(e, r = /* @__PURE__ */ new Map(), t, n) {
  const a = new Set(
    Array.isArray(t) ? t : t ? [t] : []
  ), s = new Set(((n == null ? void 0 : n.nodes) ?? []).filter((i) => !!i.error || /fail|error|interrupted/i.test(i.status ?? "")).map((i) => i.nodeId));
  return {
    nodes: e.nodes.map((i) => {
      const o = r.get(i.type), l = (o == null ? void 0 : o.category) ?? "General", c = a.has(i.id);
      return {
        id: i.id,
        states: c ? ["__industrial_selected__"] : [],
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
          stroke: s.has(i.id) ? "#ff4d4f" : c ? "#111111" : pu(l),
          lineWidth: s.has(i.id) || c ? 3 : 1.5,
          radius: 10,
          port: !0,
          ports: [
            ...((o == null ? void 0 : o.inputs) ?? []).map((u, f, p) => ({
              key: `in:${u.name}`,
              placement: [0, (f + 1) / (p.length + 1)],
              r: 5,
              stroke: u.required ? "#fa541c" : "#8a93a6",
              fill: "#fff"
            })),
            ...((o == null ? void 0 : o.outputs) ?? []).map((u, f, p) => ({
              key: `out:${u.name}`,
              placement: [1, (f + 1) / (p.length + 1)],
              r: 5,
              stroke: u.type === "Control" ? "#52c41a" : "#1677ff",
              fill: "#fff"
            }))
          ]
        }
      };
    }),
    edges: e.edges.map((i) => ({
      id: Dp(i),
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
function Mp(e, r, t) {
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
function kv(e, r) {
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
        size: [Op, Np],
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
    behaviors: $p()
  };
}
const Rv = "__industrial_drag_target__", Tv = "__industrial_connect_source__", sn = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, gu = (e, r) => {
  var u, f;
  if (r.targetType !== "node" || !((u = r.target) != null && u.id)) return !1;
  const t = ((f = e.gestureOrigin) == null ? void 0 : f.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((p) => String(p.id) === n), s = a == null ? void 0 : a.style;
  if (typeof (s == null ? void 0 : s.x) != "number" || typeof s.y != "number") return !1;
  const [i, o] = e.graph.getCanvasByClient([t.x, t.y]), l = Math.abs(i - s.x), c = Math.abs(o - s.y);
  return Math.abs(l - Op / 2) <= 14 && c <= Np / 2 + 10;
};
function $p(e = {}) {
  const r = e.connectionState ?? { armed: !1 }, t = (n) => {
    var l;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const s = Array.isArray(n) ? n : n ? [String(n)] : void 0, i = a.getNodeData().map((c) => ({
      id: String(c.id),
      data: c.data ?? {},
      style: c.style ?? {}
    })), o = Mp(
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
      enable: (n) => n.targetType === "canvas" || sn(e, n),
      range: 0.9
    },
    {
      type: "drag-element",
      state: Rv,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !gu(e, n) && !sn(e, n),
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
      state: Tv,
      enable: (n) => sn(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : gu(e, n) ? (r.armed = !0, !0) : !1,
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
const Pv = (e) => {
  var t;
  const r = e;
  return (r == null ? void 0 : r.targetType) === "node" ? (t = r.target) == null ? void 0 : t.id : void 0;
};
function Av(e) {
  const {
    definition: r,
    catalog: t,
    selectedId: n,
    selectedIds: a,
    execution: s,
    onSelect: i,
    onDropNode: o,
    onCreateEdge: l,
    onPositions: c,
    onSelectIds: u,
    onGraphReady: f,
    onSelectEdge: p,
    onDeleteNodeById: v,
    onDuplicateNode: y,
    onDeleteEdgeById: g
  } = e, m = Le(null), T = Le(null), k = Le(!1), F = Le(!1), z = Le({ armed: !1 }), q = Le(null), [b, E] = I(null), N = Le({ onSelect: i, onDropNode: o, onCreateEdge: l, onPositions: c });
  N.current = { onSelect: i, onDropNode: o, onCreateEdge: l, onPositions: c, onSelectIds: u, onSelectEdge: p };
  const W = a.length ? a : n ? [n] : [], V = kr(
    () => xv(r, t, W, s),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, s]
  ), B = Le(V);
  B.current = V;
  const Z = Le(/* @__PURE__ */ new Set());
  Z.current = new Set(r.nodes.map((D) => D.id)), Re(() => {
    const D = (A) => {
      A.code === "Space" && !A.repeat && (F.current = !0);
    }, J = (A) => {
      A.code === "Space" && (F.current = !1);
    }, ue = () => {
      F.current = !1;
    };
    return window.addEventListener("keydown", D), window.addEventListener("keyup", J), window.addEventListener("blur", ue), () => {
      window.removeEventListener("keydown", D), window.removeEventListener("keyup", J), window.removeEventListener("blur", ue);
    };
  }, []), Re(() => {
    const D = m.current;
    if (!D || k.current) return;
    let J = !1;
    return import("./esm-BgfYEFp-.js").then(({ Graph: ue }) => {
      if (J || !m.current || k.current) return;
      const A = kv(B.current, D), Y = new ue({
        ...A,
        behaviors: $p({
          graph: {
            getNodeData: () => {
              var S;
              return ((S = T.current) == null ? void 0 : S.getNodeData()) ?? [];
            },
            getCanvasByClient: (S) => {
              var M;
              const x = ((M = T.current) == null ? void 0 : M.getCanvasByClient(S)) ?? S;
              return [x[0], x[1]];
            }
          },
          isPanModifier: () => F.current,
          gestureOrigin: () => q.current,
          connectionState: z.current,
          allowedIds: () => Z.current,
          onPositions: (S) => N.current.onPositions(S),
          onSelectIds: (S) => u == null ? void 0 : u(S),
          onCreateEdge: (S, x) => N.current.onCreateEdge(S, x)
        })
      });
      Y.on("node:click", (S) => {
        const x = Pv(S);
        x && N.current.onSelect(x);
      }), Y.on("edge:click", (S) => {
        var M, fe, te;
        const x = S;
        (te = (fe = N.current).onSelectEdge) == null || te.call(fe, ((M = x.target) == null ? void 0 : M.id) ?? null);
      }), Y.on("node:contextmenu", (S) => {
        var M, fe, te;
        const x = S;
        (M = x.target) != null && M.id && E({
          x: ((fe = x.client) == null ? void 0 : fe.x) ?? 0,
          y: ((te = x.client) == null ? void 0 : te.y) ?? 0,
          type: "node",
          id: x.target.id
        });
      }), Y.on("edge:contextmenu", (S) => {
        var M, fe, te;
        const x = S;
        (M = x.target) != null && M.id && E({
          x: ((fe = x.client) == null ? void 0 : fe.x) ?? 0,
          y: ((te = x.client) == null ? void 0 : te.y) ?? 0,
          type: "edge",
          id: x.target.id
        });
      }), Y.on("canvas:click", () => N.current.onSelect(null)), Y.on("pointerdown", (S) => {
        const x = S;
        q.current = x.client ? { x: x.client.x, y: x.client.y } : null;
      }), Y.on("pointerup", () => {
        queueMicrotask(() => {
          z.current.armed = !1, q.current = null;
        });
      }), T.current = Y, D.__industrialGraph = Y, f == null || f(Y), k.current = !0, Y.render();
    }), () => {
      J = !0;
    };
  }, []), Re(() => {
    const D = T.current;
    !D || !k.current || (D.setData(V), D.draw());
  }, [V]), Re(() => () => {
    var D;
    (D = T.current) == null || D.destroy(), T.current = null, k.current = !1;
  }, []);
  const ee = () => {
    const D = T.current;
    if (!D) return;
    const J = D.getNodeData().map((A) => ({
      id: String(A.id),
      data: A.data ?? {},
      style: A.style ?? {}
    })), ue = Mp({ nodes: J }, Z.current);
    N.current.onPositions(ue);
  };
  return /* @__PURE__ */ d("div", { className: "industrial-canvas-wrap", children: /* @__PURE__ */ C("div", { className: "industrial-graph", children: [
    /* @__PURE__ */ d(
      "div",
      {
        ref: m,
        className: "industrial-graph-host",
        onDragOver: (D) => D.preventDefault(),
        onDrop: (D) => {
          D.preventDefault();
          const J = D.dataTransfer.getData("application/x-industrial-node") || D.dataTransfer.getData("text/plain");
          if (!J) return;
          const ue = T.current, A = m.current;
          if (!ue || !A) return;
          const Y = A.getBoundingClientRect(), S = ue.getCanvasByViewport([
            D.clientX - Y.left,
            D.clientY - Y.top
          ]);
          N.current.onDropNode(J, S[0], S[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    b && /* @__PURE__ */ d("div", { className: "industrial-context-menu", style: { left: b.x, top: b.y }, children: b.type === "node" ? /* @__PURE__ */ C(Tr, { children: [
      /* @__PURE__ */ d(
        O,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            y == null || y(b.id), E(null);
          },
          children: "复制节点"
        }
      ),
      /* @__PURE__ */ d(
        O,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            v == null || v(b.id), E(null);
          },
          children: "删除节点"
        }
      )
    ] }) : /* @__PURE__ */ C(Tr, { children: [
      /* @__PURE__ */ d(
        O,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            p == null || p(b.id), E(null);
          },
          children: "编辑连线"
        }
      ),
      /* @__PURE__ */ d(
        O,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            g == null || g(b.id), E(null);
          },
          children: "删除连线"
        }
      )
    ] }) }),
    /* @__PURE__ */ C("div", { className: "industrial-graph-hint", children: [
      "红色节点=最近运行失败 · Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ d(O, { size: "small", "data-testid": "designer-snap", onClick: ee, children: "对齐到网格" })
    ] })
  ] }) });
}
function Ov({ descriptors: e, loading: r, error: t, onAdd: n }) {
  const a = /* @__PURE__ */ new Map();
  for (const i of e) {
    const o = i.category.split(".")[0] || "General", l = a.get(o) ?? [];
    l.push(i), a.set(o, l);
  }
  const s = (i, o) => {
    i.dataTransfer.setData("application/x-industrial-node", o.nodeTypeId), i.dataTransfer.setData("text/plain", o.nodeTypeId), i.dataTransfer.effectAllowed = "copy";
  };
  return /* @__PURE__ */ C("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ d(L.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ d(L.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ d(Ap, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ d(L.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ d(Pp, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([i, o]) => /* @__PURE__ */ C("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ d(L.Text, { strong: !0, style: { fontSize: 12 }, children: i }),
      o.map((l) => /* @__PURE__ */ C(
        "div",
        {
          className: "industrial-palette-node",
          draggable: !0,
          role: "button",
          tabIndex: 0,
          onDragStart: (c) => s(c, l),
          onClick: () => n == null ? void 0 : n(l.nodeTypeId),
          onKeyDown: (c) => {
            (c.key === "Enter" || c.key === " ") && (n == null || n(l.nodeTypeId));
          },
          title: l.description || l.nodeTypeId,
          children: [
            /* @__PURE__ */ d("div", { className: "industrial-palette-node-title", children: l.name }),
            /* @__PURE__ */ C("div", { className: "industrial-palette-node-meta", children: [
              /* @__PURE__ */ d(rr, { bordered: !1, color: "blue", children: l.version }),
              /* @__PURE__ */ d(L.Text, { type: "secondary", style: { fontSize: 11 }, children: l.nodeTypeId })
            ] }),
            /* @__PURE__ */ C("div", { className: "industrial-palette-node-ports", children: [
              l.inputs.map((c) => /* @__PURE__ */ C(rr, { bordered: !1, color: "default", children: [
                "in ",
                c.name,
                ": ",
                c.type
              ] }, `in-${c.name}`)),
              l.outputs.map((c) => /* @__PURE__ */ C(rr, { bordered: !1, color: "green", children: [
                "out ",
                c.name,
                ": ",
                c.type
              ] }, `out-${c.name}`))
            ] })
          ]
        },
        l.nodeTypeId
      ))
    ] }, i))
  ] });
}
const Rt = (e = "daily-collection") => ({
  workflowId: e,
  name: e,
  version: 1,
  nodes: [],
  edges: [],
  trigger: { kind: "manual", cron: null, eventName: null, config: {} },
  resourceReferences: [],
  layout: {}
});
function Nv(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function on(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: Nv(e), x: t, y: n };
}
function or(e, r) {
  return e.get(r);
}
function Tt(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function ml(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function Ct(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (ml(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const He = (e, r, t) => ({ path: e, code: r, message: t });
function Fp(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function Dv(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((u) => u.id === r.source), s = e.nodes.find((u) => u.id === r.target);
  if (!a || !s)
    return { definition: e, issue: He(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((u) => Fp(u, r)))
    return { definition: e };
  const i = or(t, a.type), o = or(t, s.type);
  if (!i || !o)
    return { definition: e, issue: He(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const l = Tt(i, r.sourcePort, "outputs"), c = Tt(o, r.targetPort, "inputs");
  return !l || !c ? { definition: e, issue: He(n, "PORT_MISSING", "declared port does not exist") } : ml(l.type, c.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: He(
      n,
      "PORT_TYPE_INCOMPATIBLE",
      `${l.type} → ${c.type} is not a legal connection`
    )
  };
}
function ln(e, r) {
  return {
    ...e,
    nodes: e.nodes.filter((t) => t.id !== r),
    edges: e.edges.filter((t) => t.source !== r && t.target !== r)
  };
}
function un(e, r) {
  return { ...e, edges: e.edges.filter((t, n) => n !== r) };
}
function Mv(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function $v(e, r, t) {
  return {
    ...e,
    nodes: e.nodes.map((n) => n.id === r ? { ...n, config: t } : n)
  };
}
function cn(e, r) {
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
function Fv(e) {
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
  e.workflowId.trim() || n.push(He("workflow", "INVALID_IDENTITY", "workflowId is required")), e.version < 1 && n.push(He("workflow", "INVALID_VERSION", "version must be positive"));
  const a = /* @__PURE__ */ new Map();
  for (const o of e.nodes)
    a.has(o.id) && n.push(He(`nodes.${o.id}`, "DUPLICATE_NODE_ID", `duplicate node '${o.id}'`)), a.set(o.id, o);
  const s = /* @__PURE__ */ new Map();
  for (const o of e.nodes) {
    const l = or(r, o.type);
    if (!l) {
      n.push(He(
        `nodes.${o.id}`,
        "UNKNOWN_NODE_TYPE",
        `node type '${o.type}' is not registered`
      ));
      continue;
    }
    s.set(o.id, l);
    const c = l.configurationSchema.required ?? [];
    for (const u of c) {
      const f = o.config[u];
      (f == null || f === "") && n.push(He(
        `nodes.${o.id}.config.${u}`,
        "REQUIRED_CONFIG_MISSING",
        `required configuration '${u}' is missing`
      ));
    }
    t && typeof o.config.resourceId == "string" && (t.has(o.config.resourceId) || n.push(He(
      `nodes.${o.id}.config.resourceId`,
      "RESOURCE_MISSING",
      `resource '${o.config.resourceId}' does not exist`
    )));
  }
  e.edges.forEach((o, l) => {
    const c = a.get(o.source), u = a.get(o.target);
    if (!c || !u) {
      n.push(He(`edges.${l}`, "ENDPOINT_MISSING", "edge endpoint is missing"));
      return;
    }
    const f = s.get(o.source), p = s.get(o.target);
    if (!f || !p) return;
    const v = Tt(f, o.sourcePort, "outputs"), y = Tt(p, o.targetPort, "inputs");
    if (!v || !y) {
      n.push(He(`edges.${l}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    ml(v.type, y.type) || n.push(He(
      `edges.${l}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${v.type} → ${y.type} is not a legal connection`
    ));
  });
  for (const o of e.nodes) {
    const l = s.get(o.id);
    if (l)
      for (const c of l.inputs.filter((u) => u.required))
        e.edges.some((u) => u.target === o.id && u.targetPort === c.name && a.has(u.source)) || n.push(He(
          `nodes.${o.id}.inputs.${c.name}`,
          "MISSING_INPUT",
          `required input '${c.name}' is not connected`
        ));
  }
  const i = Fv(e);
  return i && n.push(He(`nodes.${i[0]}`, "GRAPH_CYCLE", `cycle: ${i.join(" → ")}`)), n;
}
const fl = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function Lv(e) {
  const r = fl(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function Lp(e) {
  return e.format === "resource" ? "resource" : Array.isArray(e.enum) && e.enum.length > 0 ? "enum" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "boolean" : e.type === "array" && fl(e.items).type === "string" ? "string-list" : e.type === "object" && fl(e.additionalProperties).type === "string" ? "key-value" : e.type === "object" || e.type === "array" ? "json" : "text";
}
function hl(e) {
  return e === null || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, r]) => r != null && typeof r != "object").map(([r, t]) => ({ key: r, value: String(t) }));
}
function yu(e) {
  const r = {}, t = [];
  for (const n of e) {
    const a = n.key.trim();
    a && (Object.prototype.hasOwnProperty.call(r, a) && t.push(a), r[a] = n.value);
  }
  return { record: r, duplicateKeys: t };
}
function qt(e) {
  if (!Array.isArray(e)) return [];
  const r = /* @__PURE__ */ new Set(), t = [];
  for (const n of e) {
    if (typeof n != "string") continue;
    const a = n.trim();
    !a || r.has(a) || (r.add(a), t.push(a));
  }
  return t;
}
function jv(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const [n, a] of Object.entries(e))
    if (Lp(a) === "key-value")
      for (const s of hl(r[n]))
        s.key.trim() && t.add(s.key.trim());
  return [...t];
}
function pl({
  value: e,
  onChange: r,
  valueOptions: t,
  keyTitle: n = "目标字段",
  valueTitle: a = "来源字段",
  testId: s
}) {
  const i = JSON.stringify(e ?? {}), [o, l] = I(() => hl(e)), [c, u] = I(i);
  Re(() => {
    i !== c && (l(hl(e)), u(i));
  }, [i, c, e]);
  const f = (v) => {
    l(v), r == null || r(yu(v).record);
  }, { duplicateKeys: p } = yu(o);
  return /* @__PURE__ */ C("div", { "data-testid": s, className: "industrial-kv-editor", children: [
    o.length > 0 && /* @__PURE__ */ C("div", { className: "industrial-kv-header", "aria-hidden": "true", children: [
      /* @__PURE__ */ d("span", { children: n }),
      /* @__PURE__ */ d("span", { children: a }),
      /* @__PURE__ */ d("span", {})
    ] }),
    o.map((v, y) => /* @__PURE__ */ C("div", { className: "industrial-kv-row", children: [
      /* @__PURE__ */ d(
        G,
        {
          "aria-label": `${n} ${y + 1}`,
          value: v.key,
          placeholder: n,
          onChange: (g) => f(o.map((m, T) => T === y ? { ...m, key: g.target.value } : m))
        }
      ),
      t && t.length > 0 ? /* @__PURE__ */ d(
        ye,
        {
          "aria-label": `${a} ${y + 1}`,
          value: v.value || void 0,
          placeholder: a,
          options: t.map((g) => ({ label: g, value: g })),
          onChange: (g) => f(o.map((m, T) => T === y ? { ...m, value: g ?? "" } : m))
        }
      ) : /* @__PURE__ */ d(
        G,
        {
          "aria-label": `${a} ${y + 1}`,
          value: v.value,
          placeholder: a,
          onChange: (g) => f(o.map((m, T) => T === y ? { ...m, value: g.target.value } : m))
        }
      ),
      /* @__PURE__ */ d(
        O,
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
    /* @__PURE__ */ d(
      O,
      {
        size: "small",
        type: "dashed",
        block: !0,
        onClick: () => f([...o, { key: "", value: "" }]),
        children: "添加字段"
      }
    ),
    p.length > 0 && /* @__PURE__ */ C(L.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      p.join("、")
    ] })
  ] });
}
function zv({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(qt(e)), [s, i] = I(() => qt(e)), [o, l] = I(a);
  Re(() => {
    a !== o && (i(qt(e)), l(a));
  }, [a, o, e]);
  const c = (u) => {
    i(u), r == null || r(qt(u));
  };
  return /* @__PURE__ */ C("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ d("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((u) => /* @__PURE__ */ d("option", { value: u }, u)) }),
    s.map((u, f) => /* @__PURE__ */ C("div", { className: "industrial-list-row", children: [
      /* @__PURE__ */ d(
        G,
        {
          "aria-label": `字段 ${f + 1}`,
          value: u,
          list: `${n ?? "list"}-suggestions`,
          onChange: (p) => c(s.map((v, y) => y === f ? p.target.value : v))
        }
      ),
      /* @__PURE__ */ d(
        O,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除 ${f + 1}`,
          onClick: () => c(s.filter((p, v) => v !== f)),
          children: "删"
        }
      )
    ] }, f)),
    /* @__PURE__ */ d(O, { size: "small", type: "dashed", block: !0, onClick: () => c([...s, ""]), children: "添加字段" }),
    s.length === 0 && /* @__PURE__ */ d(L.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function Bv({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = I(t), [s, i] = I(null);
  Re(() => {
    a(t), i(null);
  }, [t]);
  const o = (l) => {
    a(l);
    try {
      const c = JSON.parse(l);
      i(null), r == null || r(c);
    } catch (c) {
      i(c.message);
    }
  };
  return /* @__PURE__ */ C("div", { children: [
    /* @__PURE__ */ d(G.TextArea, { rows: 5, value: n, onChange: (l) => o(l.target.value) }),
    s && /* @__PURE__ */ d(L.Text, { type: "danger", style: { fontSize: 11 }, children: s })
  ] });
}
function Uv({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: s }) {
  const i = t.filter((l) => l.enabled !== !1 && (!n || l.type === n)).map((l) => ({
    value: l.id,
    label: `${l.name} (${l.type})`
  })), o = t.find((l) => l.id === e);
  return /* @__PURE__ */ C("div", { children: [
    /* @__PURE__ */ d(
      ye,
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
    o && /* @__PURE__ */ C(
      L.Text,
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
    /* @__PURE__ */ d(O, { type: "link", size: "small", "data-testid": "resource-picker-create", onClick: s, children: "新建资源" })
  ] });
}
function Gv({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: s, config: i, onCreateResource: o }) {
  let l, c = "value";
  switch (Lp(r)) {
    case "resource":
      l = /* @__PURE__ */ d(
        Uv,
        {
          resources: n,
          resourceType: a,
          label: String(r.title ?? e),
          onCreate: o
        }
      );
      break;
    case "enum":
      l = /* @__PURE__ */ d(
        ye,
        {
          allowClear: !0,
          options: (r.enum ?? []).map((u) => ({ label: String(u), value: u }))
        }
      );
      break;
    case "number":
      l = /* @__PURE__ */ d(Kr, { style: { width: "100%" } });
      break;
    case "boolean":
      l = /* @__PURE__ */ d(ct, {}), c = "checked";
      break;
    case "key-value":
      l = /* @__PURE__ */ d(
        pl,
        {
          testId: `field-${e}`,
          valueOptions: Lv(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      l = /* @__PURE__ */ d(zv, { testId: `field-${e}`, suggestions: jv(s, i) });
      break;
    case "json":
      l = /* @__PURE__ */ d(Bv, {});
      break;
    default:
      l = /* @__PURE__ */ d(G, { placeholder: r.description });
      break;
  }
  return /* @__PURE__ */ d(
    dl.Item,
    {
      name: e,
      label: r.title ?? e,
      tooltip: r.description,
      extra: (() => {
        const u = r.examples, f = [
          r.description,
          r.default === void 0 ? null : `默认：${JSON.stringify(r.default)}`,
          Array.isArray(u) && u.length > 0 ? `示例：${u.map((p) => String(p)).join("、")}` : null
        ].filter((p) => typeof p == "string" && p.length > 0);
        return f.length > 0 ? /* @__PURE__ */ d("span", { "data-testid": `field-hint-${e}`, children: f.join(" · ") }) : void 0;
      })(),
      valuePropName: c,
      rules: t && c === "value" ? [{ required: !0, message: `请填写 ${r.title ?? e}` }] : [],
      children: l
    },
    e
  );
}
function Kv(e) {
  const {
    node: r,
    descriptor: t,
    nodes: n,
    edges: a,
    catalog: s,
    resources: i,
    issues: o,
    onApplyConfig: l,
    onDeleteNode: c,
    onDeleteEdge: u,
    onCreateEdge: f,
    onUpdateEdge: p,
    onSelectNode: v,
    onCreateResource: y,
    selectedEdgeId: g,
    sampleLines: m
  } = e, [T] = dl.useForm(), [k, F] = I("{}"), [z, q] = I(null), [b, E] = I(), [N, W] = I(), [V, B] = I(!1), [Z, ee] = I(!1);
  Re(() => {
    T.setFieldsValue((r == null ? void 0 : r.config) ?? {}), F(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), q(null);
  }, [T, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const he = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), D = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), J = () => {
    if (D.length > 0) {
      T.validateFields().then((S) => l(Mv((r == null ? void 0 : r.config) ?? {}, S)));
      return;
    }
    try {
      const S = JSON.parse(k);
      if (S === null || typeof S != "object" || Array.isArray(S))
        throw new Error("配置必须是 JSON 对象");
      q(null), l(S);
    } catch (S) {
      q(S.message);
    }
  }, A = (r && !V ? a.map((S, x) => ({ edge: S, index: x })).filter(({ edge: S }) => S.source === r.id || S.target === r.id) : a.map((S, x) => ({ edge: S, index: x }))).map(({ edge: S, index: x }) => ({
    ...S,
    index: x,
    key: `${x}:${S.source}->${S.target}`
  })), Y = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (S, x) => /* @__PURE__ */ d(
        ye,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${x.index} 起点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: x.source,
          onChange: (M) => p(x.index, { ...x, source: M }),
          options: n.map((M) => ({ value: M.id, label: M.id }))
        }
      )
    },
    {
      title: "终点节点",
      key: "reconnect-target",
      width: 108,
      render: (S, x) => /* @__PURE__ */ d(
        ye,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${x.index} 终点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: x.target,
          onChange: (M) => p(x.index, { ...x, target: M }),
          options: n.map((M) => ({ value: M.id, label: M.id }))
        }
      )
    },
    {
      title: "端口",
      key: "ports",
      render: (S, x) => {
        const M = s.get(x.source), fe = s.get(x.target);
        return /* @__PURE__ */ C("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ d(
            ye,
            {
              size: "small",
              value: x.sourcePort,
              style: { width: 110 },
              onChange: (te) => p(x.index, { ...x, sourcePort: te }),
              options: ((M == null ? void 0 : M.outputs) ?? []).map((te) => ({ label: `${te.name} (${te.type})`, value: te.name }))
            }
          ),
          /* @__PURE__ */ d(
            ye,
            {
              size: "small",
              value: x.targetPort,
              style: { width: 110 },
              onChange: (te) => p(x.index, { ...x, targetPort: te }),
              options: ((fe == null ? void 0 : fe.inputs) ?? []).map((te) => ({ label: `${te.name} (${te.type})`, value: te.name }))
            }
          )
        ] });
      }
    },
    {
      title: "",
      key: "actions",
      width: 44,
      render: (S, x) => /* @__PURE__ */ d(O, { danger: !0, size: "small", type: "text", onClick: () => u(x.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ C("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ d(Pp, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ C(Tr, { children: [
      /* @__PURE__ */ d(L.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ d(L.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ d(L.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ C(U, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ d(rr, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ C(rr, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((S) => /* @__PURE__ */ C(rr, { color: S.required ? "red" : "default", children: [
          "输入 ",
          S.name,
          " · ",
          S.type
        ] }, `in-${S.name}`)),
        t == null ? void 0 : t.outputs.map((S) => /* @__PURE__ */ C(rr, { color: "green", children: [
          "输出 ",
          S.name,
          " · ",
          S.type
        ] }, `out-${S.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && m && m.length > 0 && /* @__PURE__ */ C(Tr, { children: [
        /* @__PURE__ */ d(L.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ d("pre", { className: "industrial-sample-preview", children: m.join(`
`) })
      ] }),
      /* @__PURE__ */ d(dl, { form: T, layout: "vertical", size: "small", style: { marginTop: 12 }, children: D.map(([S, x]) => /* @__PURE__ */ d(
        Gv,
        {
          name: S,
          schema: x,
          required: he.has(S),
          resources: i,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: y
        },
        S
      )) }),
      D.length === 0 && /* @__PURE__ */ d(L.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ d(O, { type: "link", size: "small", onClick: () => ee((S) => !S), children: Z ? "收起高级配置" : "高级配置" }),
      Z && /* @__PURE__ */ C(Tr, { children: [
        /* @__PURE__ */ d(L.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ d(
          G.TextArea,
          {
            rows: 8,
            value: k,
            style: { marginTop: 6 },
            onChange: (S) => F(S.target.value)
          }
        ),
        z && /* @__PURE__ */ d(L.Text, { type: "danger", style: { fontSize: 12 }, children: z }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ C(L.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ d(O, { type: "primary", block: !0, onClick: J, children: "应用配置" }),
      /* @__PURE__ */ d(O, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: c, children: "删除节点" })
    ] }),
    g && (() => {
      const S = a.findIndex((M) => `e:${M.source}:${M.sourcePort}>${M.target}:${M.targetPort}` === g);
      if (S < 0) return null;
      const x = a[S];
      return /* @__PURE__ */ d(
        De,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${x.source}.${x.sourcePort} → ${x.target}.${x.targetPort}`,
          description: /* @__PURE__ */ d(O, { size: "small", danger: !0, onClick: () => u(S), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ C(fu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      A.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ d(O, { type: "link", size: "small", onClick: () => B((S) => !S), children: V ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ C(U, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ d(
        ye,
        {
          "aria-label": "连线起点",
          allowClear: !0,
          showSearch: !0,
          optionFilterProp: "label",
          placeholder: "起点节点",
          value: b || void 0,
          onChange: (S) => E(S || void 0),
          options: n.map((S) => ({ value: S.id, label: S.id }))
        }
      ),
      /* @__PURE__ */ d(
        ye,
        {
          "aria-label": "连线终点",
          allowClear: !0,
          showSearch: !0,
          optionFilterProp: "label",
          placeholder: "终点节点",
          value: N || void 0,
          onChange: (S) => W(S || void 0),
          options: n.map((S) => ({ value: S.id, label: S.id }))
        }
      ),
      /* @__PURE__ */ d(
        O,
        {
          size: "small",
          disabled: !b || !N || b === N,
          onClick: () => {
            b && N && f(b, N);
          },
          children: "添加连线"
        }
      )
    ] }),
    a.length === 0 ? /* @__PURE__ */ d(L.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ d(Me, { size: "small", columns: Y, dataSource: A, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ C(Tr, { children: [
      /* @__PURE__ */ C(fu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((S, x) => /* @__PURE__ */ C("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ d(rr, { color: "red", children: S.code }),
        /* @__PURE__ */ C(
          L.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const M = /^nodes\.([^.]+)/.exec(S.path);
              M && v(M[1]);
            },
            children: [
              S.path,
              ": ",
              S.message
            ]
          }
        )
      ] }, `${S.path}-${x}`))
    ] })
  ] });
}
const Vv = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class Hv extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const ge = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, Ae = (e) => Array.isArray(e) ? e : [], $ = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", ke = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, _ = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function je(e) {
  const r = ge(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new Hv(`${r.code}: ${r.message}`);
  return e;
}
function Wv(e) {
  const r = $(e).trim().toLowerCase();
  return Vv.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function Qv(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = ge(e), t = $(_(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: Wv(_(r, "type", "portType", "dataType")),
    required: _(r, "required", "isRequired") === !0
  } : null;
}
function mu(e) {
  const r = Ae(e).map(Qv).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const Yv = (e) => {
  const r = ge(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function Jv(e) {
  const r = ge(e), t = $(_(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: $(_(r, "name", "title"), t),
    description: $(_(r, "description", "desc")),
    category: $(_(r, "category", "group"), "General"),
    icon: $(_(r, "icon"), "AppstoreOutlined"),
    version: $(_(r, "version"), "1.0.0"),
    inputs: mu(_(r, "inputs", "inputPorts", "input_ports")),
    outputs: mu(_(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: Yv(_(r, "configurationSchema", "configSchema", "schema")),
    activityType: $(_(r, "activityType", "activity_type")),
    dependencies: Ae(_(r, "dependencies")).map((n) => $(n)).filter(Boolean)
  } : null;
}
function jp(e) {
  const r = je(e), t = Array.isArray(r) ? r : Ae(_(ge(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(Jv).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function zp(e) {
  const r = je(e), t = Array.isArray(r) ? r : Ae(_(ge(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const s = ge(a), i = $(_(s, "id")).trim();
    return !i || n.has(i) ? null : (n.add(i), {
      id: i,
      name: $(_(s, "name"), i),
      type: $(_(s, "type"), "unknown"),
      enabled: s.enabled !== !1,
      credentialId: typeof s.credentialId == "string" ? s.credentialId : null,
      credentialName: typeof s.credentialName == "string" ? s.credentialName : null
    });
  }).filter((a) => a !== null);
}
function Bp(e) {
  const r = ge(e), t = $(_(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: $(_(r, "name", "title"), t),
    version: ke(_(r, "version"), 1)
  } : null;
}
function Up(e) {
  const r = je(e);
  return (Array.isArray(r) ? r : Ae(_(ge(r), "workflows", "items"))).map(Bp).filter((n) => n !== null);
}
function Pt(e) {
  const r = ge(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function Xv(e) {
  const r = ge(e), t = $(_(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = ge(_(r, "position", "layout"));
  return {
    id: t,
    type: $(_(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: Pt(_(r, "config", "configuration")),
    x: ke(_(r, "x") ?? _(n, "x"), 0),
    y: ke(_(r, "y") ?? _(n, "y"), 0)
  };
}
function Zv(e) {
  const r = ge(e), t = $(_(r, "source", "from", "sourceId")).trim(), n = $(_(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: $(_(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: $(_(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function bu(e) {
  const r = je(e), t = ge(r), n = Bp(t) ?? { workflowId: "", name: "", version: 1 }, a = Ae(_(t, "nodes")).map(Xv).filter((l) => l !== null), s = Ae(_(t, "edges")).map(Zv).filter((l) => l !== null), i = ge(_(t, "trigger")), o = {
    kind: $(_(i, "kind", "type"), "manual"),
    cron: _(i, "cron") === void 0 ? null : $(i.cron),
    eventName: _(i, "eventName", "event_name") === void 0 ? null : $(_(i, "eventName", "event_name")),
    config: Pt(_(i, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: s,
    trigger: o,
    resourceReferences: Ae(_(t, "resourceReferences", "resource_references")).map((l) => $(l)).filter(Boolean),
    layout: Pt(_(t, "layout"))
  };
}
const Vr = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function ey(e) {
  const r = je(e);
  return (Array.isArray(r) ? r : Ae(_(ge(r), "resources", "items"))).map((n) => {
    const a = ge(n), s = _(a, "credentialId", "credential_id");
    return {
      id: $(_(a, "id"), "—"),
      name: $(_(a, "name"), "—"),
      type: $(_(a, "type"), "—"),
      provider: $(_(a, "provider"), "—"),
      enabled: Vr(_(a, "enabled")),
      credentialId: s == null ? null : $(s),
      credentialName: _(a, "credentialName") == null ? null : $(_(a, "credentialName")),
      config: Pt(_(a, "config", "configuration"))
    };
  });
}
function Gp(e) {
  const r = je(e);
  return (Array.isArray(r) ? r : Ae(_(ge(r), "credentials", "items"))).map((n) => {
    const a = ge(n);
    return {
      id: $(_(a, "id"), "—"),
      name: $(_(a, "name"), "—"),
      kind: $(_(a, "kind"), "—"),
      version: ke(_(a, "version"))
    };
  });
}
function ry(e) {
  const r = je(e);
  return (Array.isArray(r) ? r : Ae(_(ge(r), "tests", "items"))).map((n) => {
    const a = ge(n);
    return {
      resourceId: $(_(a, "resourceId", "resource_id"), "—"),
      ok: Vr(_(a, "ok")),
      detail: $(_(a, "detail"), "")
    };
  });
}
const Kp = (e) => {
  if (e == null) return null;
  const r = ge(e);
  return Object.keys(r).length === 0 ? null : {
    code: $(_(r, "code"), "OTHER"),
    message: $(_(r, "message"), ""),
    action: $(_(r, "action"), "")
  };
};
function ty(e) {
  const r = je(e);
  return Ae(_(ge(r), "triggers", "items")).map((n) => {
    const a = ge(n), s = (i) => _(a, i) == null ? null : $(_(a, i));
    return {
      workflowId: $(_(a, "workflowId", "workflow_id"), "—"),
      version: ke(_(a, "version")),
      kind: $(_(a, "kind"), "manual"),
      cron: s("cron"),
      eventName: s("eventName"),
      timezone: s("timezone"),
      resourceId: s("resourceId"),
      nextRun: s("nextRun"),
      lastStatus: s("lastStatus"),
      lastStartedAt: s("lastStartedAt"),
      lastFireStatus: s("lastFireStatus"),
      lastFireDueAt: s("lastFireDueAt"),
      lastFireAttempts: _(a, "lastFireAttempts") == null ? null : ke(_(a, "lastFireAttempts")),
      skippedFires: _(a, "skippedFires") == null ? null : ke(_(a, "skippedFires")),
      backlogTruncated: _(a, "backlogTruncated") == null ? null : _(a, "backlogTruncated") === !0,
      lastError: s("lastError")
    };
  });
}
function ny(e) {
  if (e == null) return null;
  const r = je(e), t = ge(r);
  if (Object.keys(t).length === 0) return null;
  const n = Ae(_(t, "files")).map((s) => {
    const i = ge(s);
    return {
      path: $(_(i, "path"), "—"),
      sourceDate: $(_(i, "sourceDate"), ""),
      inLedger: Vr(_(i, "inLedger")),
      expectedTargets: ke(_(i, "expectedTargets")),
      succeededTargets: ke(_(i, "succeededTargets")),
      incompleteTargets: ke(_(i, "incompleteTargets")),
      missingTargets: $(_(i, "missingTargets"), ""),
      wouldSkip: Vr(_(i, "wouldSkip")),
      wouldCollect: Vr(_(i, "wouldCollect")),
      duplicateRisk: Vr(_(i, "duplicateRisk"))
    };
  }), a = ge(_(t, "summary"));
  return {
    resourceId: $(_(t, "resourceId"), "—"),
    from: $(_(t, "from"), ""),
    to: $(_(t, "to"), ""),
    files: n,
    summary: {
      discovered: ke(_(a, "discovered")),
      alreadyComplete: ke(_(a, "alreadyComplete")),
      needsCollection: ke(_(a, "needsCollection")),
      duplicateRisk: ke(_(a, "duplicateRisk"))
    }
  };
}
function ay(e) {
  const r = je(e);
  return (Array.isArray(r) ? r : Ae(_(ge(r), "files", "items"))).map((n) => {
    const a = ge(n);
    return {
      id: $(_(a, "id"), "—"),
      collectionId: $(_(a, "collectionId", "runId"), ""),
      runId: $(_(a, "runId", "collectionId"), ""),
      path: $(_(a, "path"), "—"),
      identityKey: $(_(a, "identityKey"), ""),
      sourceResourceId: $(_(a, "sourceResourceId"), ""),
      length: ke(_(a, "length")),
      sourceDate: $(_(a, "sourceDate"), ""),
      collectedAt: $(_(a, "collectedAt"), ""),
      status: $(_(a, "status"), "—"),
      deliveries: Ae(_(a, "deliveries")).map((s) => {
        const i = ge(s);
        return {
          id: $(_(i, "id"), "—"),
          collectionFileId: $(_(i, "collectionFileId"), ""),
          runId: $(_(i, "runId"), ""),
          collectionId: $(_(i, "collectionId", "runId"), ""),
          targetId: $(_(i, "targetId"), "—"),
          targetKind: $(_(i, "targetKind"), "record"),
          status: $(_(i, "status"), "—"),
          attempts: ke(_(i, "attempts")),
          records: ke(_(i, "records")),
          error: _(i, "error") == null ? null : $(_(i, "error")),
          accepted: ke(_(i, "accepted")),
          rejected: ke(_(i, "rejected")),
          warnings: ke(_(i, "warnings")),
          diagnosis: Kp(_(i, "diagnosis"))
        };
      })
    };
  });
}
function iy(e) {
  const r = je(e), t = ge(r), n = Ae(_(t, "runs")).map((s) => {
    const i = ge(s);
    return {
      id: $(_(i, "id"), "—"),
      runId: $(_(i, "runId", "id"), "—"),
      collectionId: $(_(i, "collectionId", "id"), "—"),
      workflowId: $(_(i, "workflowId", "workflow_id"), "—"),
      status: $(_(i, "status"), "—"),
      startedAt: $(_(i, "startedAt", "started_at"), ""),
      finishedAt: _(i, "finishedAt", "finished_at") == null ? null : $(_(i, "finishedAt", "finished_at")),
      error: _(i, "error") == null ? null : $(_(i, "error"))
    };
  }), a = Ae(_(t, "deliveries")).map((s) => {
    const i = ge(s);
    return {
      id: $(_(i, "id"), "—"),
      collectionFileId: $(_(i, "collectionFileId", "collection_file_id"), ""),
      runId: $(_(i, "runId"), ""),
      collectionId: $(_(i, "collectionId", "runId"), ""),
      targetId: $(_(i, "targetId", "target_id"), "—"),
      targetKind: $(_(i, "targetKind", "target_kind"), "record"),
      status: $(_(i, "status"), "—"),
      attempts: ke(_(i, "attempts")),
      records: ke(_(i, "records")),
      error: _(i, "error") == null ? null : $(_(i, "error")),
      diagnosis: Kp(_(i, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function sy(e) {
  if (e == null) return null;
  const r = je(e), t = ge(r);
  if (Object.keys(t).length === 0) return null;
  const n = Ae(_(t, "nodes")).slice(0, 64).map((a) => {
    const s = ge(a);
    return {
      nodeId: $(_(s, "nodeId", "node_id"), "—"),
      status: $(_(s, "status"), "—"),
      records: ke(_(s, "records")),
      files: ke(_(s, "files")),
      error: _(s, "error") == null ? null : $(_(s, "error"), void 0),
      samples: Ae(_(s, "samples")).slice(0, 3).map((i) => $(i))
    };
  });
  return {
    status: $(_(t, "status"), "—"),
    error: _(t, "error") == null ? null : $(_(t, "error"), void 0),
    executed: Ae(_(t, "executed")).map((a) => $(a)),
    instanceId: _(t, "instanceId") == null ? null : $(_(t, "instanceId"), void 0),
    definitionId: _(t, "definitionId") == null ? null : $(_(t, "definitionId"), void 0),
    nodes: n
  };
}
const oy = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], ly = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function uy({
  open: e,
  onClose: r,
  trigger: t,
  resourceIds: n,
  onSave: a,
  ctx: s,
  workflowId: i
}) {
  const [o, l] = I(t), [c, u] = I([]), [f, p] = I(null);
  Re(() => {
    l(t);
  }, [t]), Re(() => {
    e && s.hubQuery("industrial/trigger-status").then((g) => u(ty(g))).catch((g) => p(g instanceof Error ? g.message : String(g)));
  }, [s, e]);
  const v = c.find((g) => g.workflowId === i);
  return /* @__PURE__ */ d(
    _r,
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
        if (o.kind === "file" && !_u(o)) {
          p("监听单个文件需要选择运行资源");
          return;
        }
        p(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ C(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ C(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(L.Text, { children: "触发方式" }),
          /* @__PURE__ */ d(U, { wrap: !0, children: oy.map((g) => /* @__PURE__ */ d(
            O,
            {
              type: o.kind === g.value ? "primary" : "default",
              onClick: () => l({ ...o, kind: g.value }),
              children: g.label
            },
            g.value
          )) })
        ] }),
        /* @__PURE__ */ d(U, { wrap: !0, children: /* @__PURE__ */ d(
          ye,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: _u(o),
            options: n.map((g) => ({ value: g, label: g })),
            onChange: (g) => l({
              ...o,
              config: { ...o.config, resourceId: g ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ C(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(L.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ C(U, { wrap: !0, children: [
            /* @__PURE__ */ d(L.Text, { children: "常用" }),
            ly.map((g) => /* @__PURE__ */ d(
              O,
              {
                size: "small",
                onClick: () => l({ ...o, cron: g.cron }),
                children: g.label
              },
              g.cron
            ))
          ] }),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "Cron 表达式",
              placeholder: "分 时 日 月 周，例如 0 2 * * *",
              value: o.cron ?? "",
              onChange: (g) => l({ ...o, cron: g.target.value })
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "调度时区",
              placeholder: "时区（默认 UTC，例如 Asia/Shanghai）",
              value: cy(o),
              onChange: (g) => l({
                ...o,
                config: { ...o.config, timezone: g.target.value }
              })
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "事件名称",
              placeholder: "事件名称",
              value: o.eventName ?? "",
              onChange: (g) => l({ ...o, eventName: g.target.value })
            }
          ),
          /* @__PURE__ */ C(L.Text, { type: "secondary", children: [
            "下次运行：",
            (v == null ? void 0 : v.nextRun) ?? "尚未发布定时触发器"
          ] })
        ] }),
        v && /* @__PURE__ */ d(
          Me,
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
        f && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: f })
      ] })
    }
  );
}
function _u(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function cy(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function dy({
  open: e,
  onClose: r,
  ctx: t,
  workflowId: n,
  resourceId: a,
  lookbackDays: s
}) {
  const [i, o] = I(null), [l, c] = I(null), [u, f] = I(!1), p = j(async () => {
    f(!0), c(null);
    try {
      await t.hubCommand("industrial/preview-backfill", {
        workflowId: n,
        resourceId: a,
        lookbackDays: s
      }), o(ny(await t.hubQuery("industrial/backfill-preview")));
    } catch (v) {
      c(v instanceof Error ? v.message : String(v));
    } finally {
      f(!1);
    }
  }, [t, s, a, n]);
  return /* @__PURE__ */ d(
    _r,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ d(O, { loading: u, onClick: () => void p(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ d(O, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ C(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ C(U, { children: [
          /* @__PURE__ */ C(O, { type: "primary", loading: u, onClick: () => void p(), children: [
            "扫描最近 ",
            s,
            " 天"
          ] }),
          /* @__PURE__ */ C(L.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        l && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: l }),
        i && /* @__PURE__ */ C(Tr, { children: [
          /* @__PURE__ */ C(L.Text, { children: [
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
          /* @__PURE__ */ d(
            Me,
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
var St = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function fy(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function bl(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var dn, wu;
function hy() {
  if (wu) return dn;
  wu = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return dn = e, dn;
}
var fn, Iu;
function Hr() {
  if (Iu) return fn;
  Iu = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return fn = e, fn;
}
var hn, Cu;
function Mt() {
  if (Cu) return hn;
  Cu = 1;
  var e = Hr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return hn = r, hn;
}
var pn, qu;
function py() {
  if (qu) return pn;
  qu = 1;
  var e = Mt(), r = Array.prototype, t = r.splice;
  function n(a) {
    var s = this.__data__, i = e(s, a);
    if (i < 0)
      return !1;
    var o = s.length - 1;
    return i == o ? s.pop() : t.call(s, i, 1), --this.size, !0;
  }
  return pn = n, pn;
}
var gn, Su;
function gy() {
  if (Su) return gn;
  Su = 1;
  var e = Mt();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return gn = r, gn;
}
var vn, Eu;
function vy() {
  if (Eu) return vn;
  Eu = 1;
  var e = Mt();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return vn = r, vn;
}
var yn, xu;
function yy() {
  if (xu) return yn;
  xu = 1;
  var e = Mt();
  function r(t, n) {
    var a = this.__data__, s = e(a, t);
    return s < 0 ? (++this.size, a.push([t, n])) : a[s][1] = n, this;
  }
  return yn = r, yn;
}
var mn, ku;
function $t() {
  if (ku) return mn;
  ku = 1;
  var e = hy(), r = py(), t = gy(), n = vy(), a = yy();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, mn = s, mn;
}
var bn, Ru;
function my() {
  if (Ru) return bn;
  Ru = 1;
  var e = $t();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return bn = r, bn;
}
var _n, Tu;
function by() {
  if (Tu) return _n;
  Tu = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return _n = e, _n;
}
var wn, Pu;
function _y() {
  if (Pu) return wn;
  Pu = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return wn = e, wn;
}
var In, Au;
function wy() {
  if (Au) return In;
  Au = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return In = e, In;
}
var Cn, Ou;
function Vp() {
  if (Ou) return Cn;
  Ou = 1;
  var e = typeof St == "object" && St && St.Object === Object && St;
  return Cn = e, Cn;
}
var qn, Nu;
function lr() {
  if (Nu) return qn;
  Nu = 1;
  var e = Vp(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return qn = t, qn;
}
var Sn, Du;
function Wr() {
  if (Du) return Sn;
  Du = 1;
  var e = lr(), r = e.Symbol;
  return Sn = r, Sn;
}
var En, Mu;
function Iy() {
  if (Mu) return En;
  Mu = 1;
  var e = Wr(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, a = e ? e.toStringTag : void 0;
  function s(i) {
    var o = t.call(i, a), l = i[a];
    try {
      i[a] = void 0;
      var c = !0;
    } catch {
    }
    var u = n.call(i);
    return c && (o ? i[a] = l : delete i[a]), u;
  }
  return En = s, En;
}
var xn, $u;
function Cy() {
  if ($u) return xn;
  $u = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return xn = t, xn;
}
var kn, Fu;
function Lr() {
  if (Fu) return kn;
  Fu = 1;
  var e = Wr(), r = Iy(), t = Cy(), n = "[object Null]", a = "[object Undefined]", s = e ? e.toStringTag : void 0;
  function i(o) {
    return o == null ? o === void 0 ? a : n : s && s in Object(o) ? r(o) : t(o);
  }
  return kn = i, kn;
}
var Rn, Lu;
function nr() {
  if (Lu) return Rn;
  Lu = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return Rn = e, Rn;
}
var Tn, ju;
function ht() {
  if (ju) return Tn;
  ju = 1;
  var e = Lr(), r = nr(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", s = "[object Proxy]";
  function i(o) {
    if (!r(o))
      return !1;
    var l = e(o);
    return l == n || l == a || l == t || l == s;
  }
  return Tn = i, Tn;
}
var Pn, zu;
function qy() {
  if (zu) return Pn;
  zu = 1;
  var e = lr(), r = e["__core-js_shared__"];
  return Pn = r, Pn;
}
var An, Bu;
function Sy() {
  if (Bu) return An;
  Bu = 1;
  var e = qy(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return An = t, An;
}
var On, Uu;
function Hp() {
  if (Uu) return On;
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
  return On = t, On;
}
var Nn, Gu;
function Ey() {
  if (Gu) return Nn;
  Gu = 1;
  var e = ht(), r = Sy(), t = nr(), n = Hp(), a = /[\\^$.*+?()[\]{}|]/g, s = /^\[object .+?Constructor\]$/, i = Function.prototype, o = Object.prototype, l = i.toString, c = o.hasOwnProperty, u = RegExp(
    "^" + l.call(c).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function f(p) {
    if (!t(p) || r(p))
      return !1;
    var v = e(p) ? u : s;
    return v.test(n(p));
  }
  return Nn = f, Nn;
}
var Dn, Ku;
function xy() {
  if (Ku) return Dn;
  Ku = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return Dn = e, Dn;
}
var Mn, Vu;
function jr() {
  if (Vu) return Mn;
  Vu = 1;
  var e = Ey(), r = xy();
  function t(n, a) {
    var s = r(n, a);
    return e(s) ? s : void 0;
  }
  return Mn = t, Mn;
}
var $n, Hu;
function _l() {
  if (Hu) return $n;
  Hu = 1;
  var e = jr(), r = lr(), t = e(r, "Map");
  return $n = t, $n;
}
var Fn, Wu;
function Ft() {
  if (Wu) return Fn;
  Wu = 1;
  var e = jr(), r = e(Object, "create");
  return Fn = r, Fn;
}
var Ln, Qu;
function ky() {
  if (Qu) return Ln;
  Qu = 1;
  var e = Ft();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Ln = r, Ln;
}
var jn, Yu;
function Ry() {
  if (Yu) return jn;
  Yu = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return jn = e, jn;
}
var zn, Ju;
function Ty() {
  if (Ju) return zn;
  Ju = 1;
  var e = Ft(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    var i = this.__data__;
    if (e) {
      var o = i[s];
      return o === r ? void 0 : o;
    }
    return n.call(i, s) ? i[s] : void 0;
  }
  return zn = a, zn;
}
var Bn, Xu;
function Py() {
  if (Xu) return Bn;
  Xu = 1;
  var e = Ft(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var s = this.__data__;
    return e ? s[a] !== void 0 : t.call(s, a);
  }
  return Bn = n, Bn;
}
var Un, Zu;
function Ay() {
  if (Zu) return Un;
  Zu = 1;
  var e = Ft(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var s = this.__data__;
    return this.size += this.has(n) ? 0 : 1, s[n] = e && a === void 0 ? r : a, this;
  }
  return Un = t, Un;
}
var Gn, ec;
function Oy() {
  if (ec) return Gn;
  ec = 1;
  var e = ky(), r = Ry(), t = Ty(), n = Py(), a = Ay();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Gn = s, Gn;
}
var Kn, rc;
function Ny() {
  if (rc) return Kn;
  rc = 1;
  var e = Oy(), r = $t(), t = _l();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return Kn = n, Kn;
}
var Vn, tc;
function Dy() {
  if (tc) return Vn;
  tc = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Vn = e, Vn;
}
var Hn, nc;
function Lt() {
  if (nc) return Hn;
  nc = 1;
  var e = Dy();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Hn = r, Hn;
}
var Wn, ac;
function My() {
  if (ac) return Wn;
  ac = 1;
  var e = Lt();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return Wn = r, Wn;
}
var Qn, ic;
function $y() {
  if (ic) return Qn;
  ic = 1;
  var e = Lt();
  function r(t) {
    return e(this, t).get(t);
  }
  return Qn = r, Qn;
}
var Yn, sc;
function Fy() {
  if (sc) return Yn;
  sc = 1;
  var e = Lt();
  function r(t) {
    return e(this, t).has(t);
  }
  return Yn = r, Yn;
}
var Jn, oc;
function Ly() {
  if (oc) return Jn;
  oc = 1;
  var e = Lt();
  function r(t, n) {
    var a = e(this, t), s = a.size;
    return a.set(t, n), this.size += a.size == s ? 0 : 1, this;
  }
  return Jn = r, Jn;
}
var Xn, lc;
function wl() {
  if (lc) return Xn;
  lc = 1;
  var e = Ny(), r = My(), t = $y(), n = Fy(), a = Ly();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Xn = s, Xn;
}
var Zn, uc;
function jy() {
  if (uc) return Zn;
  uc = 1;
  var e = $t(), r = _l(), t = wl(), n = 200;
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
  return Zn = a, Zn;
}
var ea, cc;
function jt() {
  if (cc) return ea;
  cc = 1;
  var e = $t(), r = my(), t = by(), n = _y(), a = wy(), s = jy();
  function i(o) {
    var l = this.__data__ = new e(o);
    this.size = l.size;
  }
  return i.prototype.clear = r, i.prototype.delete = t, i.prototype.get = n, i.prototype.has = a, i.prototype.set = s, ea = i, ea;
}
var ra, dc;
function Il() {
  if (dc) return ra;
  dc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return ra = e, ra;
}
var ta, fc;
function Wp() {
  if (fc) return ta;
  fc = 1;
  var e = jr(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return ta = r, ta;
}
var na, hc;
function zt() {
  if (hc) return na;
  hc = 1;
  var e = Wp();
  function r(t, n, a) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: a,
      writable: !0
    }) : t[n] = a;
  }
  return na = r, na;
}
var aa, pc;
function Bt() {
  if (pc) return aa;
  pc = 1;
  var e = zt(), r = Hr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o) {
    var l = s[i];
    (!(n.call(s, i) && r(l, o)) || o === void 0 && !(i in s)) && e(s, i, o);
  }
  return aa = a, aa;
}
var ia, gc;
function pt() {
  if (gc) return ia;
  gc = 1;
  var e = Bt(), r = zt();
  function t(n, a, s, i) {
    var o = !s;
    s || (s = {});
    for (var l = -1, c = a.length; ++l < c; ) {
      var u = a[l], f = i ? i(s[u], n[u], u, s, n) : void 0;
      f === void 0 && (f = n[u]), o ? r(s, u, f) : e(s, u, f);
    }
    return s;
  }
  return ia = t, ia;
}
var sa, vc;
function zy() {
  if (vc) return sa;
  vc = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return sa = e, sa;
}
var oa, yc;
function pr() {
  if (yc) return oa;
  yc = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return oa = e, oa;
}
var la, mc;
function By() {
  if (mc) return la;
  mc = 1;
  var e = Lr(), r = pr(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return la = n, la;
}
var ua, bc;
function gt() {
  if (bc) return ua;
  bc = 1;
  var e = By(), r = pr(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, s = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(i) {
    return r(i) && n.call(i, "callee") && !a.call(i, "callee");
  };
  return ua = s, ua;
}
var ca, _c;
function Oe() {
  if (_c) return ca;
  _c = 1;
  var e = Array.isArray;
  return ca = e, ca;
}
var at = { exports: {} }, da, wc;
function Uy() {
  if (wc) return da;
  wc = 1;
  function e() {
    return !1;
  }
  return da = e, da;
}
at.exports;
var Ic;
function Qr() {
  return Ic || (Ic = 1, function(e, r) {
    var t = lr(), n = Uy(), a = r && !r.nodeType && r, s = a && !0 && e && !e.nodeType && e, i = s && s.exports === a, o = i ? t.Buffer : void 0, l = o ? o.isBuffer : void 0, c = l || n;
    e.exports = c;
  }(at, at.exports)), at.exports;
}
var fa, Cc;
function Ut() {
  if (Cc) return fa;
  Cc = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var s = typeof n;
    return a = a ?? e, !!a && (s == "number" || s != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return fa = t, fa;
}
var ha, qc;
function Cl() {
  if (qc) return ha;
  qc = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return ha = r, ha;
}
var pa, Sc;
function Gy() {
  if (Sc) return pa;
  Sc = 1;
  var e = Lr(), r = Cl(), t = pr(), n = "[object Arguments]", a = "[object Array]", s = "[object Boolean]", i = "[object Date]", o = "[object Error]", l = "[object Function]", c = "[object Map]", u = "[object Number]", f = "[object Object]", p = "[object RegExp]", v = "[object Set]", y = "[object String]", g = "[object WeakMap]", m = "[object ArrayBuffer]", T = "[object DataView]", k = "[object Float32Array]", F = "[object Float64Array]", z = "[object Int8Array]", q = "[object Int16Array]", b = "[object Int32Array]", E = "[object Uint8Array]", N = "[object Uint8ClampedArray]", W = "[object Uint16Array]", V = "[object Uint32Array]", B = {};
  B[k] = B[F] = B[z] = B[q] = B[b] = B[E] = B[N] = B[W] = B[V] = !0, B[n] = B[a] = B[m] = B[s] = B[T] = B[i] = B[o] = B[l] = B[c] = B[u] = B[f] = B[p] = B[v] = B[y] = B[g] = !1;
  function Z(ee) {
    return t(ee) && r(ee.length) && !!B[e(ee)];
  }
  return pa = Z, pa;
}
var ga, Ec;
function Gt() {
  if (Ec) return ga;
  Ec = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return ga = e, ga;
}
var it = { exports: {} };
it.exports;
var xc;
function ql() {
  return xc || (xc = 1, function(e, r) {
    var t = Vp(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s && t.process, o = function() {
      try {
        var l = a && a.require && a.require("util").types;
        return l || i && i.binding && i.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(it, it.exports)), it.exports;
}
var va, kc;
function vt() {
  if (kc) return va;
  kc = 1;
  var e = Gy(), r = Gt(), t = ql(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return va = a, va;
}
var ya, Rc;
function Qp() {
  if (Rc) return ya;
  Rc = 1;
  var e = zy(), r = gt(), t = Oe(), n = Qr(), a = Ut(), s = vt(), i = Object.prototype, o = i.hasOwnProperty;
  function l(c, u) {
    var f = t(c), p = !f && r(c), v = !f && !p && n(c), y = !f && !p && !v && s(c), g = f || p || v || y, m = g ? e(c.length, String) : [], T = m.length;
    for (var k in c)
      (u || o.call(c, k)) && !(g && // Safari 9 has enumerable `arguments.length` in strict mode.
      (k == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      v && (k == "offset" || k == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      y && (k == "buffer" || k == "byteLength" || k == "byteOffset") || // Skip index properties.
      a(k, T))) && m.push(k);
    return m;
  }
  return ya = l, ya;
}
var ma, Tc;
function Kt() {
  if (Tc) return ma;
  Tc = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return ma = r, ma;
}
var ba, Pc;
function Yp() {
  if (Pc) return ba;
  Pc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return ba = e, ba;
}
var _a, Ac;
function Ky() {
  if (Ac) return _a;
  Ac = 1;
  var e = Yp(), r = e(Object.keys, Object);
  return _a = r, _a;
}
var wa, Oc;
function Sl() {
  if (Oc) return wa;
  Oc = 1;
  var e = Kt(), r = Ky(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    if (!e(s))
      return r(s);
    var i = [];
    for (var o in Object(s))
      n.call(s, o) && o != "constructor" && i.push(o);
    return i;
  }
  return wa = a, wa;
}
var Ia, Nc;
function Ir() {
  if (Nc) return Ia;
  Nc = 1;
  var e = ht(), r = Cl();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return Ia = t, Ia;
}
var Ca, Dc;
function Or() {
  if (Dc) return Ca;
  Dc = 1;
  var e = Qp(), r = Sl(), t = Ir();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return Ca = n, Ca;
}
var qa, Mc;
function Vy() {
  if (Mc) return qa;
  Mc = 1;
  var e = pt(), r = Or();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return qa = t, qa;
}
var Sa, $c;
function Hy() {
  if ($c) return Sa;
  $c = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return Sa = e, Sa;
}
var Ea, Fc;
function Wy() {
  if (Fc) return Ea;
  Fc = 1;
  var e = nr(), r = Kt(), t = Hy(), n = Object.prototype, a = n.hasOwnProperty;
  function s(i) {
    if (!e(i))
      return t(i);
    var o = r(i), l = [];
    for (var c in i)
      c == "constructor" && (o || !a.call(i, c)) || l.push(c);
    return l;
  }
  return Ea = s, Ea;
}
var xa, Lc;
function zr() {
  if (Lc) return xa;
  Lc = 1;
  var e = Qp(), r = Wy(), t = Ir();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return xa = n, xa;
}
var ka, jc;
function Qy() {
  if (jc) return ka;
  jc = 1;
  var e = pt(), r = zr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return ka = t, ka;
}
var st = { exports: {} };
st.exports;
var zc;
function Jp() {
  return zc || (zc = 1, function(e, r) {
    var t = lr(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s ? t.Buffer : void 0, o = i ? i.allocUnsafe : void 0;
    function l(c, u) {
      if (u)
        return c.slice();
      var f = c.length, p = o ? o(f) : new c.constructor(f);
      return c.copy(p), p;
    }
    e.exports = l;
  }(st, st.exports)), st.exports;
}
var Ra, Bc;
function Xp() {
  if (Bc) return Ra;
  Bc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return Ra = e, Ra;
}
var Ta, Uc;
function Zp() {
  if (Uc) return Ta;
  Uc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = 0, i = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (i[s++] = o);
    }
    return i;
  }
  return Ta = e, Ta;
}
var Pa, Gc;
function eg() {
  if (Gc) return Pa;
  Gc = 1;
  function e() {
    return [];
  }
  return Pa = e, Pa;
}
var Aa, Kc;
function El() {
  if (Kc) return Aa;
  Kc = 1;
  var e = Zp(), r = eg(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, s = a ? function(i) {
    return i == null ? [] : (i = Object(i), e(a(i), function(o) {
      return n.call(i, o);
    }));
  } : r;
  return Aa = s, Aa;
}
var Oa, Vc;
function Yy() {
  if (Vc) return Oa;
  Vc = 1;
  var e = pt(), r = El();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Oa = t, Oa;
}
var Na, Hc;
function xl() {
  if (Hc) return Na;
  Hc = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, s = r.length; ++n < a; )
      r[s + n] = t[n];
    return r;
  }
  return Na = e, Na;
}
var Da, Wc;
function Vt() {
  if (Wc) return Da;
  Wc = 1;
  var e = Yp(), r = e(Object.getPrototypeOf, Object);
  return Da = r, Da;
}
var Ma, Qc;
function rg() {
  if (Qc) return Ma;
  Qc = 1;
  var e = xl(), r = Vt(), t = El(), n = eg(), a = Object.getOwnPropertySymbols, s = a ? function(i) {
    for (var o = []; i; )
      e(o, t(i)), i = r(i);
    return o;
  } : n;
  return Ma = s, Ma;
}
var $a, Yc;
function Jy() {
  if (Yc) return $a;
  Yc = 1;
  var e = pt(), r = rg();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return $a = t, $a;
}
var Fa, Jc;
function tg() {
  if (Jc) return Fa;
  Jc = 1;
  var e = xl(), r = Oe();
  function t(n, a, s) {
    var i = a(n);
    return r(n) ? i : e(i, s(n));
  }
  return Fa = t, Fa;
}
var La, Xc;
function ng() {
  if (Xc) return La;
  Xc = 1;
  var e = tg(), r = El(), t = Or();
  function n(a) {
    return e(a, t, r);
  }
  return La = n, La;
}
var ja, Zc;
function Xy() {
  if (Zc) return ja;
  Zc = 1;
  var e = tg(), r = rg(), t = zr();
  function n(a) {
    return e(a, t, r);
  }
  return ja = n, ja;
}
var za, ed;
function Zy() {
  if (ed) return za;
  ed = 1;
  var e = jr(), r = lr(), t = e(r, "DataView");
  return za = t, za;
}
var Ba, rd;
function em() {
  if (rd) return Ba;
  rd = 1;
  var e = jr(), r = lr(), t = e(r, "Promise");
  return Ba = t, Ba;
}
var Ua, td;
function ag() {
  if (td) return Ua;
  td = 1;
  var e = jr(), r = lr(), t = e(r, "Set");
  return Ua = t, Ua;
}
var Ga, nd;
function rm() {
  if (nd) return Ga;
  nd = 1;
  var e = jr(), r = lr(), t = e(r, "WeakMap");
  return Ga = t, Ga;
}
var Ka, ad;
function Yr() {
  if (ad) return Ka;
  ad = 1;
  var e = Zy(), r = _l(), t = em(), n = ag(), a = rm(), s = Lr(), i = Hp(), o = "[object Map]", l = "[object Object]", c = "[object Promise]", u = "[object Set]", f = "[object WeakMap]", p = "[object DataView]", v = i(e), y = i(r), g = i(t), m = i(n), T = i(a), k = s;
  return (e && k(new e(new ArrayBuffer(1))) != p || r && k(new r()) != o || t && k(t.resolve()) != c || n && k(new n()) != u || a && k(new a()) != f) && (k = function(F) {
    var z = s(F), q = z == l ? F.constructor : void 0, b = q ? i(q) : "";
    if (b)
      switch (b) {
        case v:
          return p;
        case y:
          return o;
        case g:
          return c;
        case m:
          return u;
        case T:
          return f;
      }
    return z;
  }), Ka = k, Ka;
}
var Va, id;
function tm() {
  if (id) return Va;
  id = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, s = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (s.index = n.index, s.input = n.input), s;
  }
  return Va = t, Va;
}
var Ha, sd;
function ig() {
  if (sd) return Ha;
  sd = 1;
  var e = lr(), r = e.Uint8Array;
  return Ha = r, Ha;
}
var Wa, od;
function kl() {
  if (od) return Wa;
  od = 1;
  var e = ig();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Wa = r, Wa;
}
var Qa, ld;
function nm() {
  if (ld) return Qa;
  ld = 1;
  var e = kl();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return Qa = r, Qa;
}
var Ya, ud;
function am() {
  if (ud) return Ya;
  ud = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Ya = r, Ya;
}
var Ja, cd;
function im() {
  if (cd) return Ja;
  cd = 1;
  var e = Wr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return Ja = n, Ja;
}
var Xa, dd;
function sg() {
  if (dd) return Xa;
  dd = 1;
  var e = kl();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return Xa = r, Xa;
}
var Za, fd;
function sm() {
  if (fd) return Za;
  fd = 1;
  var e = kl(), r = nm(), t = am(), n = im(), a = sg(), s = "[object Boolean]", i = "[object Date]", o = "[object Map]", l = "[object Number]", c = "[object RegExp]", u = "[object Set]", f = "[object String]", p = "[object Symbol]", v = "[object ArrayBuffer]", y = "[object DataView]", g = "[object Float32Array]", m = "[object Float64Array]", T = "[object Int8Array]", k = "[object Int16Array]", F = "[object Int32Array]", z = "[object Uint8Array]", q = "[object Uint8ClampedArray]", b = "[object Uint16Array]", E = "[object Uint32Array]";
  function N(W, V, B) {
    var Z = W.constructor;
    switch (V) {
      case v:
        return e(W);
      case s:
      case i:
        return new Z(+W);
      case y:
        return r(W, B);
      case g:
      case m:
      case T:
      case k:
      case F:
      case z:
      case q:
      case b:
      case E:
        return a(W, B);
      case o:
        return new Z();
      case l:
      case f:
        return new Z(W);
      case c:
        return t(W);
      case u:
        return new Z();
      case p:
        return n(W);
    }
  }
  return Za = N, Za;
}
var ei, hd;
function og() {
  if (hd) return ei;
  hd = 1;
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
  return ei = t, ei;
}
var ri, pd;
function lg() {
  if (pd) return ri;
  pd = 1;
  var e = og(), r = Vt(), t = Kt();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return ri = n, ri;
}
var ti, gd;
function om() {
  if (gd) return ti;
  gd = 1;
  var e = Yr(), r = pr(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ti = n, ti;
}
var ni, vd;
function lm() {
  if (vd) return ni;
  vd = 1;
  var e = om(), r = Gt(), t = ql(), n = t && t.isMap, a = n ? r(n) : e;
  return ni = a, ni;
}
var ai, yd;
function um() {
  if (yd) return ai;
  yd = 1;
  var e = Yr(), r = pr(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ai = n, ai;
}
var ii, md;
function cm() {
  if (md) return ii;
  md = 1;
  var e = um(), r = Gt(), t = ql(), n = t && t.isSet, a = n ? r(n) : e;
  return ii = a, ii;
}
var si, bd;
function ug() {
  if (bd) return si;
  bd = 1;
  var e = jt(), r = Il(), t = Bt(), n = Vy(), a = Qy(), s = Jp(), i = Xp(), o = Yy(), l = Jy(), c = ng(), u = Xy(), f = Yr(), p = tm(), v = sm(), y = lg(), g = Oe(), m = Qr(), T = lm(), k = nr(), F = cm(), z = Or(), q = zr(), b = 1, E = 2, N = 4, W = "[object Arguments]", V = "[object Array]", B = "[object Boolean]", Z = "[object Date]", ee = "[object Error]", he = "[object Function]", D = "[object GeneratorFunction]", J = "[object Map]", ue = "[object Number]", A = "[object Object]", Y = "[object RegExp]", S = "[object Set]", x = "[object String]", M = "[object Symbol]", fe = "[object WeakMap]", te = "[object ArrayBuffer]", cr = "[object DataView]", ir = "[object Float32Array]", Nr = "[object Float64Array]", dr = "[object Int8Array]", Ee = "[object Int16Array]", qr = "[object Int32Array]", Xr = "[object Uint8Array]", gr = "[object Uint8ClampedArray]", Sr = "[object Uint16Array]", ze = "[object Uint32Array]", be = {};
  be[W] = be[V] = be[te] = be[cr] = be[B] = be[Z] = be[ir] = be[Nr] = be[dr] = be[Ee] = be[qr] = be[J] = be[ue] = be[A] = be[Y] = be[S] = be[x] = be[M] = be[Xr] = be[gr] = be[Sr] = be[ze] = !0, be[ee] = be[he] = be[fe] = !1;
  function Je(pe, $e, Be, qe, Xe, ce) {
    var Se, Ze = $e & b, sr = $e & E, Dr = $e & N;
    if (Be && (Se = Xe ? Be(pe, qe, Xe, ce) : Be(pe)), Se !== void 0)
      return Se;
    if (!k(pe))
      return pe;
    var Mr = g(pe);
    if (Mr) {
      if (Se = p(pe), !Ze)
        return i(pe, Se);
    } else {
      var X = f(pe), ae = X == he || X == D;
      if (m(pe))
        return s(pe, Ze);
      if (X == A || X == W || ae && !Xe) {
        if (Se = sr || ae ? {} : y(pe), !Ze)
          return sr ? l(pe, a(Se, pe)) : o(pe, n(Se, pe));
      } else {
        if (!be[X])
          return Xe ? pe : {};
        Se = v(pe, X, Ze);
      }
    }
    ce || (ce = new e());
    var Fe = ce.get(pe);
    if (Fe)
      return Fe;
    ce.set(pe, Se), F(pe) ? pe.forEach(function(Ue) {
      Se.add(Je(Ue, $e, Be, Ue, pe, ce));
    }) : T(pe) && pe.forEach(function(Ue, Ge) {
      Se.set(Ge, Je(Ue, $e, Be, Ge, pe, ce));
    });
    var fr = Dr ? sr ? u : c : sr ? q : z, vr = Mr ? void 0 : fr(pe);
    return r(vr || pe, function(Ue, Ge) {
      vr && (Ge = Ue, Ue = pe[Ge]), t(Se, Ge, Je(Ue, $e, Be, Ge, pe, ce));
    }), Se;
  }
  return si = Je, si;
}
var oi, _d;
function dm() {
  if (_d) return oi;
  _d = 1;
  var e = ug(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return oi = t, oi;
}
var li, wd;
function Rl() {
  if (wd) return li;
  wd = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return li = e, li;
}
var ui, Id;
function fm() {
  if (Id) return ui;
  Id = 1;
  function e(r) {
    return function(t, n, a) {
      for (var s = -1, i = Object(t), o = a(t), l = o.length; l--; ) {
        var c = o[r ? l : ++s];
        if (n(i[c], c, i) === !1)
          break;
      }
      return t;
    };
  }
  return ui = e, ui;
}
var ci, Cd;
function Tl() {
  if (Cd) return ci;
  Cd = 1;
  var e = fm(), r = e();
  return ci = r, ci;
}
var di, qd;
function Pl() {
  if (qd) return di;
  qd = 1;
  var e = Tl(), r = Or();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return di = t, di;
}
var fi, Sd;
function hm() {
  if (Sd) return fi;
  Sd = 1;
  var e = Ir();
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
  return fi = r, fi;
}
var hi, Ed;
function Ht() {
  if (Ed) return hi;
  Ed = 1;
  var e = Pl(), r = hm(), t = r(e);
  return hi = t, hi;
}
var pi, xd;
function Br() {
  if (xd) return pi;
  xd = 1;
  function e(r) {
    return r;
  }
  return pi = e, pi;
}
var gi, kd;
function cg() {
  if (kd) return gi;
  kd = 1;
  var e = Br();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return gi = r, gi;
}
var vi, Rd;
function dg() {
  if (Rd) return vi;
  Rd = 1;
  var e = Il(), r = Ht(), t = cg(), n = Oe();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i));
  }
  return vi = a, vi;
}
var yi, Td;
function fg() {
  return Td || (Td = 1, yi = dg()), yi;
}
var mi, Pd;
function pm() {
  if (Pd) return mi;
  Pd = 1;
  var e = Ht();
  function r(t, n) {
    var a = [];
    return e(t, function(s, i, o) {
      n(s, i, o) && a.push(s);
    }), a;
  }
  return mi = r, mi;
}
var bi, Ad;
function gm() {
  if (Ad) return bi;
  Ad = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return bi = r, bi;
}
var _i, Od;
function vm() {
  if (Od) return _i;
  Od = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return _i = e, _i;
}
var wi, Nd;
function hg() {
  if (Nd) return wi;
  Nd = 1;
  var e = wl(), r = gm(), t = vm();
  function n(a) {
    var s = -1, i = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++s < i; )
      this.add(a[s]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, wi = n, wi;
}
var Ii, Dd;
function ym() {
  if (Dd) return Ii;
  Dd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return Ii = e, Ii;
}
var Ci, Md;
function pg() {
  if (Md) return Ci;
  Md = 1;
  function e(r, t) {
    return r.has(t);
  }
  return Ci = e, Ci;
}
var qi, $d;
function gg() {
  if ($d) return qi;
  $d = 1;
  var e = hg(), r = ym(), t = pg(), n = 1, a = 2;
  function s(i, o, l, c, u, f) {
    var p = l & n, v = i.length, y = o.length;
    if (v != y && !(p && y > v))
      return !1;
    var g = f.get(i), m = f.get(o);
    if (g && m)
      return g == o && m == i;
    var T = -1, k = !0, F = l & a ? new e() : void 0;
    for (f.set(i, o), f.set(o, i); ++T < v; ) {
      var z = i[T], q = o[T];
      if (c)
        var b = p ? c(q, z, T, o, i, f) : c(z, q, T, i, o, f);
      if (b !== void 0) {
        if (b)
          continue;
        k = !1;
        break;
      }
      if (F) {
        if (!r(o, function(E, N) {
          if (!t(F, N) && (z === E || u(z, E, l, c, f)))
            return F.push(N);
        })) {
          k = !1;
          break;
        }
      } else if (!(z === q || u(z, q, l, c, f))) {
        k = !1;
        break;
      }
    }
    return f.delete(i), f.delete(o), k;
  }
  return qi = s, qi;
}
var Si, Fd;
function mm() {
  if (Fd) return Si;
  Fd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, s) {
      n[++t] = [s, a];
    }), n;
  }
  return Si = e, Si;
}
var Ei, Ld;
function Al() {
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
var xi, jd;
function bm() {
  if (jd) return xi;
  jd = 1;
  var e = Wr(), r = ig(), t = Hr(), n = gg(), a = mm(), s = Al(), i = 1, o = 2, l = "[object Boolean]", c = "[object Date]", u = "[object Error]", f = "[object Map]", p = "[object Number]", v = "[object RegExp]", y = "[object Set]", g = "[object String]", m = "[object Symbol]", T = "[object ArrayBuffer]", k = "[object DataView]", F = e ? e.prototype : void 0, z = F ? F.valueOf : void 0;
  function q(b, E, N, W, V, B, Z) {
    switch (N) {
      case k:
        if (b.byteLength != E.byteLength || b.byteOffset != E.byteOffset)
          return !1;
        b = b.buffer, E = E.buffer;
      case T:
        return !(b.byteLength != E.byteLength || !B(new r(b), new r(E)));
      case l:
      case c:
      case p:
        return t(+b, +E);
      case u:
        return b.name == E.name && b.message == E.message;
      case v:
      case g:
        return b == E + "";
      case f:
        var ee = a;
      case y:
        var he = W & i;
        if (ee || (ee = s), b.size != E.size && !he)
          return !1;
        var D = Z.get(b);
        if (D)
          return D == E;
        W |= o, Z.set(b, E);
        var J = n(ee(b), ee(E), W, V, B, Z);
        return Z.delete(b), J;
      case m:
        if (z)
          return z.call(b) == z.call(E);
    }
    return !1;
  }
  return xi = q, xi;
}
var ki, zd;
function _m() {
  if (zd) return ki;
  zd = 1;
  var e = ng(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o, l, c, u) {
    var f = o & r, p = e(s), v = p.length, y = e(i), g = y.length;
    if (v != g && !f)
      return !1;
    for (var m = v; m--; ) {
      var T = p[m];
      if (!(f ? T in i : n.call(i, T)))
        return !1;
    }
    var k = u.get(s), F = u.get(i);
    if (k && F)
      return k == i && F == s;
    var z = !0;
    u.set(s, i), u.set(i, s);
    for (var q = f; ++m < v; ) {
      T = p[m];
      var b = s[T], E = i[T];
      if (l)
        var N = f ? l(E, b, T, i, s, u) : l(b, E, T, s, i, u);
      if (!(N === void 0 ? b === E || c(b, E, o, l, u) : N)) {
        z = !1;
        break;
      }
      q || (q = T == "constructor");
    }
    if (z && !q) {
      var W = s.constructor, V = i.constructor;
      W != V && "constructor" in s && "constructor" in i && !(typeof W == "function" && W instanceof W && typeof V == "function" && V instanceof V) && (z = !1);
    }
    return u.delete(s), u.delete(i), z;
  }
  return ki = a, ki;
}
var Ri, Bd;
function wm() {
  if (Bd) return Ri;
  Bd = 1;
  var e = jt(), r = gg(), t = bm(), n = _m(), a = Yr(), s = Oe(), i = Qr(), o = vt(), l = 1, c = "[object Arguments]", u = "[object Array]", f = "[object Object]", p = Object.prototype, v = p.hasOwnProperty;
  function y(g, m, T, k, F, z) {
    var q = s(g), b = s(m), E = q ? u : a(g), N = b ? u : a(m);
    E = E == c ? f : E, N = N == c ? f : N;
    var W = E == f, V = N == f, B = E == N;
    if (B && i(g)) {
      if (!i(m))
        return !1;
      q = !0, W = !1;
    }
    if (B && !W)
      return z || (z = new e()), q || o(g) ? r(g, m, T, k, F, z) : t(g, m, E, T, k, F, z);
    if (!(T & l)) {
      var Z = W && v.call(g, "__wrapped__"), ee = V && v.call(m, "__wrapped__");
      if (Z || ee) {
        var he = Z ? g.value() : g, D = ee ? m.value() : m;
        return z || (z = new e()), F(he, D, T, k, z);
      }
    }
    return B ? (z || (z = new e()), n(g, m, T, k, F, z)) : !1;
  }
  return Ri = y, Ri;
}
var Ti, Ud;
function vg() {
  if (Ud) return Ti;
  Ud = 1;
  var e = wm(), r = pr();
  function t(n, a, s, i, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, s, i, t, o);
  }
  return Ti = t, Ti;
}
var Pi, Gd;
function Im() {
  if (Gd) return Pi;
  Gd = 1;
  var e = jt(), r = vg(), t = 1, n = 2;
  function a(s, i, o, l) {
    var c = o.length, u = c, f = !l;
    if (s == null)
      return !u;
    for (s = Object(s); c--; ) {
      var p = o[c];
      if (f && p[2] ? p[1] !== s[p[0]] : !(p[0] in s))
        return !1;
    }
    for (; ++c < u; ) {
      p = o[c];
      var v = p[0], y = s[v], g = p[1];
      if (f && p[2]) {
        if (y === void 0 && !(v in s))
          return !1;
      } else {
        var m = new e();
        if (l)
          var T = l(y, g, v, s, i, m);
        if (!(T === void 0 ? r(g, y, t | n, l, m) : T))
          return !1;
      }
    }
    return !0;
  }
  return Pi = a, Pi;
}
var Ai, Kd;
function yg() {
  if (Kd) return Ai;
  Kd = 1;
  var e = nr();
  function r(t) {
    return t === t && !e(t);
  }
  return Ai = r, Ai;
}
var Oi, Vd;
function Cm() {
  if (Vd) return Oi;
  Vd = 1;
  var e = yg(), r = Or();
  function t(n) {
    for (var a = r(n), s = a.length; s--; ) {
      var i = a[s], o = n[i];
      a[s] = [i, o, e(o)];
    }
    return a;
  }
  return Oi = t, Oi;
}
var Ni, Hd;
function mg() {
  if (Hd) return Ni;
  Hd = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return Ni = e, Ni;
}
var Di, Wd;
function qm() {
  if (Wd) return Di;
  Wd = 1;
  var e = Im(), r = Cm(), t = mg();
  function n(a) {
    var s = r(a);
    return s.length == 1 && s[0][2] ? t(s[0][0], s[0][1]) : function(i) {
      return i === a || e(i, a, s);
    };
  }
  return Di = n, Di;
}
var Mi, Qd;
function Jr() {
  if (Qd) return Mi;
  Qd = 1;
  var e = Lr(), r = pr(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return Mi = n, Mi;
}
var $i, Yd;
function Ol() {
  if (Yd) return $i;
  Yd = 1;
  var e = Oe(), r = Jr(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(s, i) {
    if (e(s))
      return !1;
    var o = typeof s;
    return o == "number" || o == "symbol" || o == "boolean" || s == null || r(s) ? !0 : n.test(s) || !t.test(s) || i != null && s in Object(i);
  }
  return $i = a, $i;
}
var Fi, Jd;
function Sm() {
  if (Jd) return Fi;
  Jd = 1;
  var e = wl(), r = "Expected a function";
  function t(n, a) {
    if (typeof n != "function" || a != null && typeof a != "function")
      throw new TypeError(r);
    var s = function() {
      var i = arguments, o = a ? a.apply(this, i) : i[0], l = s.cache;
      if (l.has(o))
        return l.get(o);
      var c = n.apply(this, i);
      return s.cache = l.set(o, c) || l, c;
    };
    return s.cache = new (t.Cache || e)(), s;
  }
  return t.Cache = e, Fi = t, Fi;
}
var Li, Xd;
function Em() {
  if (Xd) return Li;
  Xd = 1;
  var e = Sm(), r = 500;
  function t(n) {
    var a = e(n, function(i) {
      return s.size === r && s.clear(), i;
    }), s = a.cache;
    return a;
  }
  return Li = t, Li;
}
var ji, Zd;
function xm() {
  if (Zd) return ji;
  Zd = 1;
  var e = Em(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var s = [];
    return a.charCodeAt(0) === 46 && s.push(""), a.replace(r, function(i, o, l, c) {
      s.push(l ? c.replace(t, "$1") : o || i);
    }), s;
  });
  return ji = n, ji;
}
var zi, ef;
function Wt() {
  if (ef) return zi;
  ef = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = Array(a); ++n < a; )
      s[n] = t(r[n], n, r);
    return s;
  }
  return zi = e, zi;
}
var Bi, rf;
function km() {
  if (rf) return Bi;
  rf = 1;
  var e = Wr(), r = Wt(), t = Oe(), n = Jr(), a = e ? e.prototype : void 0, s = a ? a.toString : void 0;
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
  return Bi = i, Bi;
}
var Ui, tf;
function bg() {
  if (tf) return Ui;
  tf = 1;
  var e = km();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return Ui = r, Ui;
}
var Gi, nf;
function Qt() {
  if (nf) return Gi;
  nf = 1;
  var e = Oe(), r = Ol(), t = xm(), n = bg();
  function a(s, i) {
    return e(s) ? s : r(s, i) ? [s] : t(n(s));
  }
  return Gi = a, Gi;
}
var Ki, af;
function yt() {
  if (af) return Ki;
  af = 1;
  var e = Jr();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return Ki = r, Ki;
}
var Vi, sf;
function Yt() {
  if (sf) return Vi;
  sf = 1;
  var e = Qt(), r = yt();
  function t(n, a) {
    a = e(a, n);
    for (var s = 0, i = a.length; n != null && s < i; )
      n = n[r(a[s++])];
    return s && s == i ? n : void 0;
  }
  return Vi = t, Vi;
}
var Hi, of;
function Rm() {
  if (of) return Hi;
  of = 1;
  var e = Yt();
  function r(t, n, a) {
    var s = t == null ? void 0 : e(t, n);
    return s === void 0 ? a : s;
  }
  return Hi = r, Hi;
}
var Wi, lf;
function Tm() {
  if (lf) return Wi;
  lf = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Wi = e, Wi;
}
var Qi, uf;
function _g() {
  if (uf) return Qi;
  uf = 1;
  var e = Qt(), r = gt(), t = Oe(), n = Ut(), a = Cl(), s = yt();
  function i(o, l, c) {
    l = e(l, o);
    for (var u = -1, f = l.length, p = !1; ++u < f; ) {
      var v = s(l[u]);
      if (!(p = o != null && c(o, v)))
        break;
      o = o[v];
    }
    return p || ++u != f ? p : (f = o == null ? 0 : o.length, !!f && a(f) && n(v, f) && (t(o) || r(o)));
  }
  return Qi = i, Qi;
}
var Yi, cf;
function wg() {
  if (cf) return Yi;
  cf = 1;
  var e = Tm(), r = _g();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Yi = t, Yi;
}
var Ji, df;
function Pm() {
  if (df) return Ji;
  df = 1;
  var e = vg(), r = Rm(), t = wg(), n = Ol(), a = yg(), s = mg(), i = yt(), o = 1, l = 2;
  function c(u, f) {
    return n(u) && a(f) ? s(i(u), f) : function(p) {
      var v = r(p, u);
      return v === void 0 && v === f ? t(p, u) : e(f, v, o | l);
    };
  }
  return Ji = c, Ji;
}
var Xi, ff;
function Ig() {
  if (ff) return Xi;
  ff = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Xi = e, Xi;
}
var Zi, hf;
function Am() {
  if (hf) return Zi;
  hf = 1;
  var e = Yt();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return Zi = r, Zi;
}
var es, pf;
function Om() {
  if (pf) return es;
  pf = 1;
  var e = Ig(), r = Am(), t = Ol(), n = yt();
  function a(s) {
    return t(s) ? e(n(s)) : r(s);
  }
  return es = a, es;
}
var rs, gf;
function Cr() {
  if (gf) return rs;
  gf = 1;
  var e = qm(), r = Pm(), t = Br(), n = Oe(), a = Om();
  function s(i) {
    return typeof i == "function" ? i : i == null ? t : typeof i == "object" ? n(i) ? r(i[0], i[1]) : e(i) : a(i);
  }
  return rs = s, rs;
}
var ts, vf;
function Cg() {
  if (vf) return ts;
  vf = 1;
  var e = Zp(), r = pm(), t = Cr(), n = Oe();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i, 3));
  }
  return ts = a, ts;
}
var ns, yf;
function Nm() {
  if (yf) return ns;
  yf = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return ns = t, ns;
}
var as, mf;
function qg() {
  if (mf) return as;
  mf = 1;
  var e = Nm(), r = _g();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return as = t, as;
}
var is, bf;
function Dm() {
  if (bf) return is;
  bf = 1;
  var e = Sl(), r = Yr(), t = gt(), n = Oe(), a = Ir(), s = Qr(), i = Kt(), o = vt(), l = "[object Map]", c = "[object Set]", u = Object.prototype, f = u.hasOwnProperty;
  function p(v) {
    if (v == null)
      return !0;
    if (a(v) && (n(v) || typeof v == "string" || typeof v.splice == "function" || s(v) || o(v) || t(v)))
      return !v.length;
    var y = r(v);
    if (y == l || y == c)
      return !v.size;
    if (i(v))
      return !e(v).length;
    for (var g in v)
      if (f.call(v, g))
        return !1;
    return !0;
  }
  return is = p, is;
}
var ss, _f;
function Sg() {
  if (_f) return ss;
  _f = 1;
  function e(r) {
    return r === void 0;
  }
  return ss = e, ss;
}
var os, wf;
function Eg() {
  if (wf) return os;
  wf = 1;
  var e = Ht(), r = Ir();
  function t(n, a) {
    var s = -1, i = r(n) ? Array(n.length) : [];
    return e(n, function(o, l, c) {
      i[++s] = a(o, l, c);
    }), i;
  }
  return os = t, os;
}
var ls, If;
function xg() {
  if (If) return ls;
  If = 1;
  var e = Wt(), r = Cr(), t = Eg(), n = Oe();
  function a(s, i) {
    var o = n(s) ? e : t;
    return o(s, r(i, 3));
  }
  return ls = a, ls;
}
var us, Cf;
function Mm() {
  if (Cf) return us;
  Cf = 1;
  function e(r, t, n, a) {
    var s = -1, i = r == null ? 0 : r.length;
    for (a && i && (n = r[++s]); ++s < i; )
      n = t(n, r[s], s, r);
    return n;
  }
  return us = e, us;
}
var cs, qf;
function $m() {
  if (qf) return cs;
  qf = 1;
  function e(r, t, n, a, s) {
    return s(r, function(i, o, l) {
      n = a ? (a = !1, i) : t(n, i, o, l);
    }), n;
  }
  return cs = e, cs;
}
var ds, Sf;
function kg() {
  if (Sf) return ds;
  Sf = 1;
  var e = Mm(), r = Ht(), t = Cr(), n = $m(), a = Oe();
  function s(i, o, l) {
    var c = a(i) ? e : n, u = arguments.length < 3;
    return c(i, t(o, 4), l, u, r);
  }
  return ds = s, ds;
}
var fs, Ef;
function Fm() {
  if (Ef) return fs;
  Ef = 1;
  var e = Lr(), r = Oe(), t = pr(), n = "[object String]";
  function a(s) {
    return typeof s == "string" || !r(s) && t(s) && e(s) == n;
  }
  return fs = a, fs;
}
var hs, xf;
function Lm() {
  if (xf) return hs;
  xf = 1;
  var e = Ig(), r = e("length");
  return hs = r, hs;
}
var ps, kf;
function jm() {
  if (kf) return ps;
  kf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "\\u200d", o = RegExp("[" + i + e + a + s + "]");
  function l(c) {
    return o.test(c);
  }
  return ps = l, ps;
}
var gs, Rf;
function zm() {
  if (Rf) return gs;
  Rf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "[" + e + "]", o = "[" + a + "]", l = "\\ud83c[\\udffb-\\udfff]", c = "(?:" + o + "|" + l + ")", u = "[^" + e + "]", f = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", v = "\\u200d", y = c + "?", g = "[" + s + "]?", m = "(?:" + v + "(?:" + [u, f, p].join("|") + ")" + g + y + ")*", T = g + y + m, k = "(?:" + [u + o + "?", o, f, p, i].join("|") + ")", F = RegExp(l + "(?=" + l + ")|" + k + T, "g");
  function z(q) {
    for (var b = F.lastIndex = 0; F.test(q); )
      ++b;
    return b;
  }
  return gs = z, gs;
}
var vs, Tf;
function Bm() {
  if (Tf) return vs;
  Tf = 1;
  var e = Lm(), r = jm(), t = zm();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return vs = n, vs;
}
var ys, Pf;
function Um() {
  if (Pf) return ys;
  Pf = 1;
  var e = Sl(), r = Yr(), t = Ir(), n = Fm(), a = Bm(), s = "[object Map]", i = "[object Set]";
  function o(l) {
    if (l == null)
      return 0;
    if (t(l))
      return n(l) ? a(l) : l.length;
    var c = r(l);
    return c == s || c == i ? l.size : e(l).length;
  }
  return ys = o, ys;
}
var ms, Af;
function Gm() {
  if (Af) return ms;
  Af = 1;
  var e = Il(), r = og(), t = Pl(), n = Cr(), a = Vt(), s = Oe(), i = Qr(), o = ht(), l = nr(), c = vt();
  function u(f, p, v) {
    var y = s(f), g = y || i(f) || c(f);
    if (p = n(p, 4), v == null) {
      var m = f && f.constructor;
      g ? v = y ? new m() : [] : l(f) ? v = o(m) ? r(a(f)) : {} : v = {};
    }
    return (g ? e : t)(f, function(T, k, F) {
      return p(v, T, k, F);
    }), v;
  }
  return ms = u, ms;
}
var bs, Of;
function Km() {
  if (Of) return bs;
  Of = 1;
  var e = Wr(), r = gt(), t = Oe(), n = e ? e.isConcatSpreadable : void 0;
  function a(s) {
    return t(s) || r(s) || !!(n && s && s[n]);
  }
  return bs = a, bs;
}
var _s, Nf;
function Nl() {
  if (Nf) return _s;
  Nf = 1;
  var e = xl(), r = Km();
  function t(n, a, s, i, o) {
    var l = -1, c = n.length;
    for (s || (s = r), o || (o = []); ++l < c; ) {
      var u = n[l];
      a > 0 && s(u) ? a > 1 ? t(u, a - 1, s, i, o) : e(o, u) : i || (o[o.length] = u);
    }
    return o;
  }
  return _s = t, _s;
}
var ws, Df;
function Vm() {
  if (Df) return ws;
  Df = 1;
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
  return ws = e, ws;
}
var Is, Mf;
function Rg() {
  if (Mf) return Is;
  Mf = 1;
  var e = Vm(), r = Math.max;
  function t(n, a, s) {
    return a = r(a === void 0 ? n.length - 1 : a, 0), function() {
      for (var i = arguments, o = -1, l = r(i.length - a, 0), c = Array(l); ++o < l; )
        c[o] = i[a + o];
      o = -1;
      for (var u = Array(a + 1); ++o < a; )
        u[o] = i[o];
      return u[a] = s(c), e(n, this, u);
    };
  }
  return Is = t, Is;
}
var Cs, $f;
function Hm() {
  if ($f) return Cs;
  $f = 1;
  var e = Rl(), r = Wp(), t = Br(), n = r ? function(a, s) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(s),
      writable: !0
    });
  } : t;
  return Cs = n, Cs;
}
var qs, Ff;
function Wm() {
  if (Ff) return qs;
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
  return qs = n, qs;
}
var Ss, Lf;
function Tg() {
  if (Lf) return Ss;
  Lf = 1;
  var e = Hm(), r = Wm(), t = r(e);
  return Ss = t, Ss;
}
var Es, jf;
function Jt() {
  if (jf) return Es;
  jf = 1;
  var e = Br(), r = Rg(), t = Tg();
  function n(a, s) {
    return t(r(a, s, e), a + "");
  }
  return Es = n, Es;
}
var xs, zf;
function Pg() {
  if (zf) return xs;
  zf = 1;
  function e(r, t, n, a) {
    for (var s = r.length, i = n + (a ? 1 : -1); a ? i-- : ++i < s; )
      if (t(r[i], i, r))
        return i;
    return -1;
  }
  return xs = e, xs;
}
var ks, Bf;
function Qm() {
  if (Bf) return ks;
  Bf = 1;
  function e(r) {
    return r !== r;
  }
  return ks = e, ks;
}
var Rs, Uf;
function Ym() {
  if (Uf) return Rs;
  Uf = 1;
  function e(r, t, n) {
    for (var a = n - 1, s = r.length; ++a < s; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return Rs = e, Rs;
}
var Ts, Gf;
function Jm() {
  if (Gf) return Ts;
  Gf = 1;
  var e = Pg(), r = Qm(), t = Ym();
  function n(a, s, i) {
    return s === s ? t(a, s, i) : e(a, r, i);
  }
  return Ts = n, Ts;
}
var Ps, Kf;
function Xm() {
  if (Kf) return Ps;
  Kf = 1;
  var e = Jm();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return Ps = r, Ps;
}
var As, Vf;
function Zm() {
  if (Vf) return As;
  Vf = 1;
  function e(r, t, n) {
    for (var a = -1, s = r == null ? 0 : r.length; ++a < s; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return As = e, As;
}
var Os, Hf;
function eb() {
  if (Hf) return Os;
  Hf = 1;
  function e() {
  }
  return Os = e, Os;
}
var Ns, Wf;
function rb() {
  if (Wf) return Ns;
  Wf = 1;
  var e = ag(), r = eb(), t = Al(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(s) {
    return new e(s);
  } : r;
  return Ns = a, Ns;
}
var Ds, Qf;
function tb() {
  if (Qf) return Ds;
  Qf = 1;
  var e = hg(), r = Xm(), t = Zm(), n = pg(), a = rb(), s = Al(), i = 200;
  function o(l, c, u) {
    var f = -1, p = r, v = l.length, y = !0, g = [], m = g;
    if (u)
      y = !1, p = t;
    else if (v >= i) {
      var T = c ? null : a(l);
      if (T)
        return s(T);
      y = !1, p = n, m = new e();
    } else
      m = c ? [] : g;
    e:
      for (; ++f < v; ) {
        var k = l[f], F = c ? c(k) : k;
        if (k = u || k !== 0 ? k : 0, y && F === F) {
          for (var z = m.length; z--; )
            if (m[z] === F)
              continue e;
          c && m.push(F), g.push(k);
        } else p(m, F, u) || (m !== g && m.push(F), g.push(k));
      }
    return g;
  }
  return Ds = o, Ds;
}
var Ms, Yf;
function Ag() {
  if (Yf) return Ms;
  Yf = 1;
  var e = Ir(), r = pr();
  function t(n) {
    return r(n) && e(n);
  }
  return Ms = t, Ms;
}
var $s, Jf;
function nb() {
  if (Jf) return $s;
  Jf = 1;
  var e = Nl(), r = Jt(), t = tb(), n = Ag(), a = r(function(s) {
    return t(e(s, 1, n, !0));
  });
  return $s = a, $s;
}
var Fs, Xf;
function ab() {
  if (Xf) return Fs;
  Xf = 1;
  var e = Wt();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return Fs = r, Fs;
}
var Ls, Zf;
function Og() {
  if (Zf) return Ls;
  Zf = 1;
  var e = ab(), r = Or();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Ls = t, Ls;
}
var js, eh;
function ar() {
  if (eh) return js;
  eh = 1;
  var e;
  if (typeof bl == "function")
    try {
      e = {
        clone: dm(),
        constant: Rl(),
        each: fg(),
        filter: Cg(),
        has: qg(),
        isArray: Oe(),
        isEmpty: Dm(),
        isFunction: ht(),
        isUndefined: Sg(),
        keys: Or(),
        map: xg(),
        reduce: kg(),
        size: Um(),
        transform: Gm(),
        union: nb(),
        values: Og()
      };
    } catch {
    }
  return e || (e = window._), js = e, js;
}
var zs, rh;
function Dl() {
  if (rh) return zs;
  rh = 1;
  var e = ar();
  zs = a;
  var r = "\0", t = "\0", n = "";
  function a(u) {
    this._isDirected = e.has(u, "directed") ? u.directed : !0, this._isMultigraph = e.has(u, "multigraph") ? u.multigraph : !1, this._isCompound = e.has(u, "compound") ? u.compound : !1, this._label = void 0, this._defaultNodeLabelFn = e.constant(void 0), this._defaultEdgeLabelFn = e.constant(void 0), this._nodes = {}, this._isCompound && (this._parent = {}, this._children = {}, this._children[t] = {}), this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {};
  }
  a.prototype._nodeCount = 0, a.prototype._edgeCount = 0, a.prototype.isDirected = function() {
    return this._isDirected;
  }, a.prototype.isMultigraph = function() {
    return this._isMultigraph;
  }, a.prototype.isCompound = function() {
    return this._isCompound;
  }, a.prototype.setGraph = function(u) {
    return this._label = u, this;
  }, a.prototype.graph = function() {
    return this._label;
  }, a.prototype.setDefaultNodeLabel = function(u) {
    return e.isFunction(u) || (u = e.constant(u)), this._defaultNodeLabelFn = u, this;
  }, a.prototype.nodeCount = function() {
    return this._nodeCount;
  }, a.prototype.nodes = function() {
    return e.keys(this._nodes);
  }, a.prototype.sources = function() {
    var u = this;
    return e.filter(this.nodes(), function(f) {
      return e.isEmpty(u._in[f]);
    });
  }, a.prototype.sinks = function() {
    var u = this;
    return e.filter(this.nodes(), function(f) {
      return e.isEmpty(u._out[f]);
    });
  }, a.prototype.setNodes = function(u, f) {
    var p = arguments, v = this;
    return e.each(u, function(y) {
      p.length > 1 ? v.setNode(y, f) : v.setNode(y);
    }), this;
  }, a.prototype.setNode = function(u, f) {
    return e.has(this._nodes, u) ? (arguments.length > 1 && (this._nodes[u] = f), this) : (this._nodes[u] = arguments.length > 1 ? f : this._defaultNodeLabelFn(u), this._isCompound && (this._parent[u] = t, this._children[u] = {}, this._children[t][u] = !0), this._in[u] = {}, this._preds[u] = {}, this._out[u] = {}, this._sucs[u] = {}, ++this._nodeCount, this);
  }, a.prototype.node = function(u) {
    return this._nodes[u];
  }, a.prototype.hasNode = function(u) {
    return e.has(this._nodes, u);
  }, a.prototype.removeNode = function(u) {
    var f = this;
    if (e.has(this._nodes, u)) {
      var p = function(v) {
        f.removeEdge(f._edgeObjs[v]);
      };
      delete this._nodes[u], this._isCompound && (this._removeFromParentsChildList(u), delete this._parent[u], e.each(this.children(u), function(v) {
        f.setParent(v);
      }), delete this._children[u]), e.each(e.keys(this._in[u]), p), delete this._in[u], delete this._preds[u], e.each(e.keys(this._out[u]), p), delete this._out[u], delete this._sucs[u], --this._nodeCount;
    }
    return this;
  }, a.prototype.setParent = function(u, f) {
    if (!this._isCompound)
      throw new Error("Cannot set parent in a non-compound graph");
    if (e.isUndefined(f))
      f = t;
    else {
      f += "";
      for (var p = f; !e.isUndefined(p); p = this.parent(p))
        if (p === u)
          throw new Error("Setting " + f + " as parent of " + u + " would create a cycle");
      this.setNode(f);
    }
    return this.setNode(u), this._removeFromParentsChildList(u), this._parent[u] = f, this._children[f][u] = !0, this;
  }, a.prototype._removeFromParentsChildList = function(u) {
    delete this._children[this._parent[u]][u];
  }, a.prototype.parent = function(u) {
    if (this._isCompound) {
      var f = this._parent[u];
      if (f !== t)
        return f;
    }
  }, a.prototype.children = function(u) {
    if (e.isUndefined(u) && (u = t), this._isCompound) {
      var f = this._children[u];
      if (f)
        return e.keys(f);
    } else {
      if (u === t)
        return this.nodes();
      if (this.hasNode(u))
        return [];
    }
  }, a.prototype.predecessors = function(u) {
    var f = this._preds[u];
    if (f)
      return e.keys(f);
  }, a.prototype.successors = function(u) {
    var f = this._sucs[u];
    if (f)
      return e.keys(f);
  }, a.prototype.neighbors = function(u) {
    var f = this.predecessors(u);
    if (f)
      return e.union(f, this.successors(u));
  }, a.prototype.isLeaf = function(u) {
    var f;
    return this.isDirected() ? f = this.successors(u) : f = this.neighbors(u), f.length === 0;
  }, a.prototype.filterNodes = function(u) {
    var f = new this.constructor({
      directed: this._isDirected,
      multigraph: this._isMultigraph,
      compound: this._isCompound
    });
    f.setGraph(this.graph());
    var p = this;
    e.each(this._nodes, function(g, m) {
      u(m) && f.setNode(m, g);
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
  }, a.prototype.setDefaultEdgeLabel = function(u) {
    return e.isFunction(u) || (u = e.constant(u)), this._defaultEdgeLabelFn = u, this;
  }, a.prototype.edgeCount = function() {
    return this._edgeCount;
  }, a.prototype.edges = function() {
    return e.values(this._edgeObjs);
  }, a.prototype.setPath = function(u, f) {
    var p = this, v = arguments;
    return e.reduce(u, function(y, g) {
      return v.length > 1 ? p.setEdge(y, g, f) : p.setEdge(y, g), g;
    }), this;
  }, a.prototype.setEdge = function() {
    var u, f, p, v, y = !1, g = arguments[0];
    typeof g == "object" && g !== null && "v" in g ? (u = g.v, f = g.w, p = g.name, arguments.length === 2 && (v = arguments[1], y = !0)) : (u = g, f = arguments[1], p = arguments[3], arguments.length > 2 && (v = arguments[2], y = !0)), u = "" + u, f = "" + f, e.isUndefined(p) || (p = "" + p);
    var m = o(this._isDirected, u, f, p);
    if (e.has(this._edgeLabels, m))
      return y && (this._edgeLabels[m] = v), this;
    if (!e.isUndefined(p) && !this._isMultigraph)
      throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(u), this.setNode(f), this._edgeLabels[m] = y ? v : this._defaultEdgeLabelFn(u, f, p);
    var T = l(this._isDirected, u, f, p);
    return u = T.v, f = T.w, Object.freeze(T), this._edgeObjs[m] = T, s(this._preds[f], u), s(this._sucs[u], f), this._in[f][m] = T, this._out[u][m] = T, this._edgeCount++, this;
  }, a.prototype.edge = function(u, f, p) {
    var v = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, u, f, p);
    return this._edgeLabels[v];
  }, a.prototype.hasEdge = function(u, f, p) {
    var v = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, u, f, p);
    return e.has(this._edgeLabels, v);
  }, a.prototype.removeEdge = function(u, f, p) {
    var v = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, u, f, p), y = this._edgeObjs[v];
    return y && (u = y.v, f = y.w, delete this._edgeLabels[v], delete this._edgeObjs[v], i(this._preds[f], u), i(this._sucs[u], f), delete this._in[f][v], delete this._out[u][v], this._edgeCount--), this;
  }, a.prototype.inEdges = function(u, f) {
    var p = this._in[u];
    if (p) {
      var v = e.values(p);
      return f ? e.filter(v, function(y) {
        return y.v === f;
      }) : v;
    }
  }, a.prototype.outEdges = function(u, f) {
    var p = this._out[u];
    if (p) {
      var v = e.values(p);
      return f ? e.filter(v, function(y) {
        return y.w === f;
      }) : v;
    }
  }, a.prototype.nodeEdges = function(u, f) {
    var p = this.inEdges(u, f);
    if (p)
      return p.concat(this.outEdges(u, f));
  };
  function s(u, f) {
    u[f] ? u[f]++ : u[f] = 1;
  }
  function i(u, f) {
    --u[f] || delete u[f];
  }
  function o(u, f, p, v) {
    var y = "" + f, g = "" + p;
    if (!u && y > g) {
      var m = y;
      y = g, g = m;
    }
    return y + n + g + n + (e.isUndefined(v) ? r : v);
  }
  function l(u, f, p, v) {
    var y = "" + f, g = "" + p;
    if (!u && y > g) {
      var m = y;
      y = g, g = m;
    }
    var T = { v: y, w: g };
    return v && (T.name = v), T;
  }
  function c(u, f) {
    return o(u, f.v, f.w, f.name);
  }
  return zs;
}
var Bs, th;
function ib() {
  return th || (th = 1, Bs = "2.1.8"), Bs;
}
var Us, nh;
function sb() {
  return nh || (nh = 1, Us = {
    Graph: Dl(),
    version: ib()
  }), Us;
}
var Gs, ah;
function ob() {
  if (ah) return Gs;
  ah = 1;
  var e = ar(), r = Dl();
  Gs = {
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
      var l = i.node(o), c = i.parent(o), u = { v: o };
      return e.isUndefined(l) || (u.value = l), e.isUndefined(c) || (u.parent = c), u;
    });
  }
  function a(i) {
    return e.map(i.edges(), function(o) {
      var l = i.edge(o), c = { v: o.v, w: o.w };
      return e.isUndefined(o.name) || (c.name = o.name), e.isUndefined(l) || (c.value = l), c;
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
  return Gs;
}
var Ks, ih;
function lb() {
  if (ih) return Ks;
  ih = 1;
  var e = ar();
  Ks = r;
  function r(t) {
    var n = {}, a = [], s;
    function i(o) {
      e.has(n, o) || (n[o] = !0, s.push(o), e.each(t.successors(o), i), e.each(t.predecessors(o), i));
    }
    return e.each(t.nodes(), function(o) {
      s = [], i(o), s.length && a.push(s);
    }), a;
  }
  return Ks;
}
var Vs, sh;
function Ng() {
  if (sh) return Vs;
  sh = 1;
  var e = ar();
  Vs = r;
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
  }, Vs;
}
var Hs, oh;
function Dg() {
  if (oh) return Hs;
  oh = 1;
  var e = ar(), r = Ng();
  Hs = n;
  var t = e.constant(1);
  function n(s, i, o, l) {
    return a(
      s,
      String(i),
      o || t,
      l || function(c) {
        return s.outEdges(c);
      }
    );
  }
  function a(s, i, o, l) {
    var c = {}, u = new r(), f, p, v = function(y) {
      var g = y.v !== f ? y.v : y.w, m = c[g], T = o(y), k = p.distance + T;
      if (T < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + y + " Weight: " + T);
      k < m.distance && (m.distance = k, m.predecessor = f, u.decrease(g, k));
    };
    for (s.nodes().forEach(function(y) {
      var g = y === i ? 0 : Number.POSITIVE_INFINITY;
      c[y] = { distance: g }, u.add(y, g);
    }); u.size() > 0 && (f = u.removeMin(), p = c[f], p.distance !== Number.POSITIVE_INFINITY); )
      l(f).forEach(v);
    return c;
  }
  return Hs;
}
var Ws, lh;
function ub() {
  if (lh) return Ws;
  lh = 1;
  var e = Dg(), r = ar();
  Ws = t;
  function t(n, a, s) {
    return r.transform(n.nodes(), function(i, o) {
      i[o] = e(n, o, a, s);
    }, {});
  }
  return Ws;
}
var Qs, uh;
function Mg() {
  if (uh) return Qs;
  uh = 1;
  var e = ar();
  Qs = r;
  function r(t) {
    var n = 0, a = [], s = {}, i = [];
    function o(l) {
      var c = s[l] = {
        onStack: !0,
        lowlink: n,
        index: n++
      };
      if (a.push(l), t.successors(l).forEach(function(p) {
        e.has(s, p) ? s[p].onStack && (c.lowlink = Math.min(c.lowlink, s[p].index)) : (o(p), c.lowlink = Math.min(c.lowlink, s[p].lowlink));
      }), c.lowlink === c.index) {
        var u = [], f;
        do
          f = a.pop(), s[f].onStack = !1, u.push(f);
        while (l !== f);
        i.push(u);
      }
    }
    return t.nodes().forEach(function(l) {
      e.has(s, l) || o(l);
    }), i;
  }
  return Qs;
}
var Ys, ch;
function cb() {
  if (ch) return Ys;
  ch = 1;
  var e = ar(), r = Mg();
  Ys = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return Ys;
}
var Js, dh;
function db() {
  if (dh) return Js;
  dh = 1;
  var e = ar();
  Js = t;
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
    return l.forEach(function(c) {
      o[c] = {}, o[c][c] = { distance: 0 }, l.forEach(function(u) {
        c !== u && (o[c][u] = { distance: Number.POSITIVE_INFINITY });
      }), i(c).forEach(function(u) {
        var f = u.v === c ? u.w : u.v, p = s(u);
        o[c][f] = { distance: p, predecessor: c };
      });
    }), l.forEach(function(c) {
      var u = o[c];
      l.forEach(function(f) {
        var p = o[f];
        l.forEach(function(v) {
          var y = p[c], g = u[v], m = p[v], T = y.distance + g.distance;
          T < m.distance && (m.distance = T, m.predecessor = g.predecessor);
        });
      });
    }), o;
  }
  return Js;
}
var Xs, fh;
function $g() {
  if (fh) return Xs;
  fh = 1;
  var e = ar();
  Xs = r, r.CycleException = t;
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
  return t.prototype = new Error(), Xs;
}
var Zs, hh;
function fb() {
  if (hh) return Zs;
  hh = 1;
  var e = $g();
  Zs = r;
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
  return Zs;
}
var eo, ph;
function Fg() {
  if (ph) return eo;
  ph = 1;
  var e = ar();
  eo = r;
  function r(n, a, s) {
    e.isArray(a) || (a = [a]);
    var i = (n.isDirected() ? n.successors : n.neighbors).bind(n), o = [], l = {};
    return e.each(a, function(c) {
      if (!n.hasNode(c))
        throw new Error("Graph does not have node: " + c);
      t(n, c, s === "post", l, i, o);
    }), o;
  }
  function t(n, a, s, i, o, l) {
    e.has(i, a) || (i[a] = !0, s || l.push(a), e.each(o(a), function(c) {
      t(n, c, s, i, o, l);
    }), s && l.push(a));
  }
  return eo;
}
var ro, gh;
function hb() {
  if (gh) return ro;
  gh = 1;
  var e = Fg();
  ro = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return ro;
}
var to, vh;
function pb() {
  if (vh) return to;
  vh = 1;
  var e = Fg();
  to = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return to;
}
var no, yh;
function gb() {
  if (yh) return no;
  yh = 1;
  var e = ar(), r = Dl(), t = Ng();
  no = n;
  function n(a, s) {
    var i = new r(), o = {}, l = new t(), c;
    function u(p) {
      var v = p.v === c ? p.w : p.v, y = l.priority(v);
      if (y !== void 0) {
        var g = s(p);
        g < y && (o[v] = c, l.decrease(v, g));
      }
    }
    if (a.nodeCount() === 0)
      return i;
    e.each(a.nodes(), function(p) {
      l.add(p, Number.POSITIVE_INFINITY), i.setNode(p);
    }), l.decrease(a.nodes()[0], 0);
    for (var f = !1; l.size() > 0; ) {
      if (c = l.removeMin(), e.has(o, c))
        i.setEdge(c, o[c]);
      else {
        if (f)
          throw new Error("Input graph is not connected: " + a);
        f = !0;
      }
      a.nodeEdges(c).forEach(u);
    }
    return i;
  }
  return no;
}
var ao, mh;
function vb() {
  return mh || (mh = 1, ao = {
    components: lb(),
    dijkstra: Dg(),
    dijkstraAll: ub(),
    findCycles: cb(),
    floydWarshall: db(),
    isAcyclic: fb(),
    postorder: hb(),
    preorder: pb(),
    prim: gb(),
    tarjan: Mg(),
    topsort: $g()
  }), ao;
}
var io, bh;
function yb() {
  if (bh) return io;
  bh = 1;
  var e = sb();
  return io = {
    Graph: e.Graph,
    json: ob(),
    alg: vb(),
    version: e.version
  }, io;
}
var At;
if (typeof bl == "function")
  try {
    At = yb();
  } catch {
  }
At || (At = window.graphlib);
var ur = At, so, _h;
function mb() {
  if (_h) return so;
  _h = 1;
  var e = ug(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return so = n, so;
}
var oo, wh;
function Xt() {
  if (wh) return oo;
  wh = 1;
  var e = Hr(), r = Ir(), t = Ut(), n = nr();
  function a(s, i, o) {
    if (!n(o))
      return !1;
    var l = typeof i;
    return (l == "number" ? r(o) && t(i, o.length) : l == "string" && i in o) ? e(o[i], s) : !1;
  }
  return oo = a, oo;
}
var lo, Ih;
function bb() {
  if (Ih) return lo;
  Ih = 1;
  var e = Jt(), r = Hr(), t = Xt(), n = zr(), a = Object.prototype, s = a.hasOwnProperty, i = e(function(o, l) {
    o = Object(o);
    var c = -1, u = l.length, f = u > 2 ? l[2] : void 0;
    for (f && t(l[0], l[1], f) && (u = 1); ++c < u; )
      for (var p = l[c], v = n(p), y = -1, g = v.length; ++y < g; ) {
        var m = v[y], T = o[m];
        (T === void 0 || r(T, a[m]) && !s.call(o, m)) && (o[m] = p[m]);
      }
    return o;
  });
  return lo = i, lo;
}
var uo, Ch;
function _b() {
  if (Ch) return uo;
  Ch = 1;
  var e = Cr(), r = Ir(), t = Or();
  function n(a) {
    return function(s, i, o) {
      var l = Object(s);
      if (!r(s)) {
        var c = e(i, 3);
        s = t(s), i = function(f) {
          return c(l[f], f, l);
        };
      }
      var u = a(s, i, o);
      return u > -1 ? l[c ? s[u] : u] : void 0;
    };
  }
  return uo = n, uo;
}
var co, qh;
function wb() {
  if (qh) return co;
  qh = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return co = r, co;
}
var fo, Sh;
function Ib() {
  if (Sh) return fo;
  Sh = 1;
  var e = wb(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return fo = t, fo;
}
var ho, Eh;
function Cb() {
  if (Eh) return ho;
  Eh = 1;
  var e = Ib(), r = nr(), t = Jr(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, s = /^0b[01]+$/i, i = /^0o[0-7]+$/i, o = parseInt;
  function l(c) {
    if (typeof c == "number")
      return c;
    if (t(c))
      return n;
    if (r(c)) {
      var u = typeof c.valueOf == "function" ? c.valueOf() : c;
      c = r(u) ? u + "" : u;
    }
    if (typeof c != "string")
      return c === 0 ? c : +c;
    c = e(c);
    var f = s.test(c);
    return f || i.test(c) ? o(c.slice(2), f ? 2 : 8) : a.test(c) ? n : +c;
  }
  return ho = l, ho;
}
var po, xh;
function Lg() {
  if (xh) return po;
  xh = 1;
  var e = Cb(), r = 1 / 0, t = 17976931348623157e292;
  function n(a) {
    if (!a)
      return a === 0 ? a : 0;
    if (a = e(a), a === r || a === -r) {
      var s = a < 0 ? -1 : 1;
      return s * t;
    }
    return a === a ? a : 0;
  }
  return po = n, po;
}
var go, kh;
function qb() {
  if (kh) return go;
  kh = 1;
  var e = Lg();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return go = r, go;
}
var vo, Rh;
function Sb() {
  if (Rh) return vo;
  Rh = 1;
  var e = Pg(), r = Cr(), t = qb(), n = Math.max;
  function a(s, i, o) {
    var l = s == null ? 0 : s.length;
    if (!l)
      return -1;
    var c = o == null ? 0 : t(o);
    return c < 0 && (c = n(l + c, 0)), e(s, r(i, 3), c);
  }
  return vo = a, vo;
}
var yo, Th;
function Eb() {
  if (Th) return yo;
  Th = 1;
  var e = _b(), r = Sb(), t = e(r);
  return yo = t, yo;
}
var mo, Ph;
function jg() {
  if (Ph) return mo;
  Ph = 1;
  var e = Nl();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return mo = r, mo;
}
var bo, Ah;
function xb() {
  if (Ah) return bo;
  Ah = 1;
  var e = Tl(), r = cg(), t = zr();
  function n(a, s) {
    return a == null ? a : e(a, r(s), t);
  }
  return bo = n, bo;
}
var _o, Oh;
function kb() {
  if (Oh) return _o;
  Oh = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return _o = e, _o;
}
var wo, Nh;
function Rb() {
  if (Nh) return wo;
  Nh = 1;
  var e = zt(), r = Pl(), t = Cr();
  function n(a, s) {
    var i = {};
    return s = t(s, 3), r(a, function(o, l, c) {
      e(i, l, s(o, l, c));
    }), i;
  }
  return wo = n, wo;
}
var Io, Dh;
function Ml() {
  if (Dh) return Io;
  Dh = 1;
  var e = Jr();
  function r(t, n, a) {
    for (var s = -1, i = t.length; ++s < i; ) {
      var o = t[s], l = n(o);
      if (l != null && (c === void 0 ? l === l && !e(l) : a(l, c)))
        var c = l, u = o;
    }
    return u;
  }
  return Io = r, Io;
}
var Co, Mh;
function Tb() {
  if (Mh) return Co;
  Mh = 1;
  function e(r, t) {
    return r > t;
  }
  return Co = e, Co;
}
var qo, $h;
function Pb() {
  if ($h) return qo;
  $h = 1;
  var e = Ml(), r = Tb(), t = Br();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return qo = n, qo;
}
var So, Fh;
function zg() {
  if (Fh) return So;
  Fh = 1;
  var e = zt(), r = Hr();
  function t(n, a, s) {
    (s !== void 0 && !r(n[a], s) || s === void 0 && !(a in n)) && e(n, a, s);
  }
  return So = t, So;
}
var Eo, Lh;
function Ab() {
  if (Lh) return Eo;
  Lh = 1;
  var e = Lr(), r = Vt(), t = pr(), n = "[object Object]", a = Function.prototype, s = Object.prototype, i = a.toString, o = s.hasOwnProperty, l = i.call(Object);
  function c(u) {
    if (!t(u) || e(u) != n)
      return !1;
    var f = r(u);
    if (f === null)
      return !0;
    var p = o.call(f, "constructor") && f.constructor;
    return typeof p == "function" && p instanceof p && i.call(p) == l;
  }
  return Eo = c, Eo;
}
var xo, jh;
function Bg() {
  if (jh) return xo;
  jh = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return xo = e, xo;
}
var ko, zh;
function Ob() {
  if (zh) return ko;
  zh = 1;
  var e = pt(), r = zr();
  function t(n) {
    return e(n, r(n));
  }
  return ko = t, ko;
}
var Ro, Bh;
function Nb() {
  if (Bh) return Ro;
  Bh = 1;
  var e = zg(), r = Jp(), t = sg(), n = Xp(), a = lg(), s = gt(), i = Oe(), o = Ag(), l = Qr(), c = ht(), u = nr(), f = Ab(), p = vt(), v = Bg(), y = Ob();
  function g(m, T, k, F, z, q, b) {
    var E = v(m, k), N = v(T, k), W = b.get(N);
    if (W) {
      e(m, k, W);
      return;
    }
    var V = q ? q(E, N, k + "", m, T, b) : void 0, B = V === void 0;
    if (B) {
      var Z = i(N), ee = !Z && l(N), he = !Z && !ee && p(N);
      V = N, Z || ee || he ? i(E) ? V = E : o(E) ? V = n(E) : ee ? (B = !1, V = r(N, !0)) : he ? (B = !1, V = t(N, !0)) : V = [] : f(N) || s(N) ? (V = E, s(E) ? V = y(E) : (!u(E) || c(E)) && (V = a(N))) : B = !1;
    }
    B && (b.set(N, V), z(V, N, F, q, b), b.delete(N)), e(m, k, V);
  }
  return Ro = g, Ro;
}
var To, Uh;
function Db() {
  if (Uh) return To;
  Uh = 1;
  var e = jt(), r = zg(), t = Tl(), n = Nb(), a = nr(), s = zr(), i = Bg();
  function o(l, c, u, f, p) {
    l !== c && t(c, function(v, y) {
      if (p || (p = new e()), a(v))
        n(l, c, y, u, o, f, p);
      else {
        var g = f ? f(i(l, y), v, y + "", l, c, p) : void 0;
        g === void 0 && (g = v), r(l, y, g);
      }
    }, s);
  }
  return To = o, To;
}
var Po, Gh;
function Mb() {
  if (Gh) return Po;
  Gh = 1;
  var e = Jt(), r = Xt();
  function t(n) {
    return e(function(a, s) {
      var i = -1, o = s.length, l = o > 1 ? s[o - 1] : void 0, c = o > 2 ? s[2] : void 0;
      for (l = n.length > 3 && typeof l == "function" ? (o--, l) : void 0, c && r(s[0], s[1], c) && (l = o < 3 ? void 0 : l, o = 1), a = Object(a); ++i < o; ) {
        var u = s[i];
        u && n(a, u, i, l);
      }
      return a;
    });
  }
  return Po = t, Po;
}
var Ao, Kh;
function $b() {
  if (Kh) return Ao;
  Kh = 1;
  var e = Db(), r = Mb(), t = r(function(n, a, s) {
    e(n, a, s);
  });
  return Ao = t, Ao;
}
var Oo, Vh;
function Ug() {
  if (Vh) return Oo;
  Vh = 1;
  function e(r, t) {
    return r < t;
  }
  return Oo = e, Oo;
}
var No, Hh;
function Fb() {
  if (Hh) return No;
  Hh = 1;
  var e = Ml(), r = Ug(), t = Br();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return No = n, No;
}
var Do, Wh;
function Lb() {
  if (Wh) return Do;
  Wh = 1;
  var e = Ml(), r = Cr(), t = Ug();
  function n(a, s) {
    return a && a.length ? e(a, r(s, 2), t) : void 0;
  }
  return Do = n, Do;
}
var Mo, Qh;
function jb() {
  if (Qh) return Mo;
  Qh = 1;
  var e = lr(), r = function() {
    return e.Date.now();
  };
  return Mo = r, Mo;
}
var $o, Yh;
function zb() {
  if (Yh) return $o;
  Yh = 1;
  var e = Bt(), r = Qt(), t = Ut(), n = nr(), a = yt();
  function s(i, o, l, c) {
    if (!n(i))
      return i;
    o = r(o, i);
    for (var u = -1, f = o.length, p = f - 1, v = i; v != null && ++u < f; ) {
      var y = a(o[u]), g = l;
      if (y === "__proto__" || y === "constructor" || y === "prototype")
        return i;
      if (u != p) {
        var m = v[y];
        g = c ? c(m, y, v) : void 0, g === void 0 && (g = n(m) ? m : t(o[u + 1]) ? [] : {});
      }
      e(v, y, g), v = v[y];
    }
    return i;
  }
  return $o = s, $o;
}
var Fo, Jh;
function Bb() {
  if (Jh) return Fo;
  Jh = 1;
  var e = Yt(), r = zb(), t = Qt();
  function n(a, s, i) {
    for (var o = -1, l = s.length, c = {}; ++o < l; ) {
      var u = s[o], f = e(a, u);
      i(f, u) && r(c, t(u, a), f);
    }
    return c;
  }
  return Fo = n, Fo;
}
var Lo, Xh;
function Ub() {
  if (Xh) return Lo;
  Xh = 1;
  var e = Bb(), r = wg();
  function t(n, a) {
    return e(n, a, function(s, i) {
      return r(n, i);
    });
  }
  return Lo = t, Lo;
}
var jo, Zh;
function Gb() {
  if (Zh) return jo;
  Zh = 1;
  var e = jg(), r = Rg(), t = Tg();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return jo = n, jo;
}
var zo, ep;
function Kb() {
  if (ep) return zo;
  ep = 1;
  var e = Ub(), r = Gb(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return zo = t, zo;
}
var Bo, rp;
function Vb() {
  if (rp) return Bo;
  rp = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, s, i) {
    for (var o = -1, l = r(e((a - n) / (s || 1)), 0), c = Array(l); l--; )
      c[i ? l : ++o] = n, n += s;
    return c;
  }
  return Bo = t, Bo;
}
var Uo, tp;
function Hb() {
  if (tp) return Uo;
  tp = 1;
  var e = Vb(), r = Xt(), t = Lg();
  function n(a) {
    return function(s, i, o) {
      return o && typeof o != "number" && r(s, i, o) && (i = o = void 0), s = t(s), i === void 0 ? (i = s, s = 0) : i = t(i), o = o === void 0 ? s < i ? 1 : -1 : t(o), e(s, i, o, a);
    };
  }
  return Uo = n, Uo;
}
var Go, np;
function Wb() {
  if (np) return Go;
  np = 1;
  var e = Hb(), r = e();
  return Go = r, Go;
}
var Ko, ap;
function Qb() {
  if (ap) return Ko;
  ap = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return Ko = e, Ko;
}
var Vo, ip;
function Yb() {
  if (ip) return Vo;
  ip = 1;
  var e = Jr();
  function r(t, n) {
    if (t !== n) {
      var a = t !== void 0, s = t === null, i = t === t, o = e(t), l = n !== void 0, c = n === null, u = n === n, f = e(n);
      if (!c && !f && !o && t > n || o && l && u && !c && !f || s && l && u || !a && u || !i)
        return 1;
      if (!s && !o && !f && t < n || f && a && i && !s && !o || c && a && i || !l && i || !u)
        return -1;
    }
    return 0;
  }
  return Vo = r, Vo;
}
var Ho, sp;
function Jb() {
  if (sp) return Ho;
  sp = 1;
  var e = Yb();
  function r(t, n, a) {
    for (var s = -1, i = t.criteria, o = n.criteria, l = i.length, c = a.length; ++s < l; ) {
      var u = e(i[s], o[s]);
      if (u) {
        if (s >= c)
          return u;
        var f = a[s];
        return u * (f == "desc" ? -1 : 1);
      }
    }
    return t.index - n.index;
  }
  return Ho = r, Ho;
}
var Wo, op;
function Xb() {
  if (op) return Wo;
  op = 1;
  var e = Wt(), r = Yt(), t = Cr(), n = Eg(), a = Qb(), s = Gt(), i = Jb(), o = Br(), l = Oe();
  function c(u, f, p) {
    f.length ? f = e(f, function(g) {
      return l(g) ? function(m) {
        return r(m, g.length === 1 ? g[0] : g);
      } : g;
    }) : f = [o];
    var v = -1;
    f = e(f, s(t));
    var y = n(u, function(g, m, T) {
      var k = e(f, function(F) {
        return F(g);
      });
      return { criteria: k, index: ++v, value: g };
    });
    return a(y, function(g, m) {
      return i(g, m, p);
    });
  }
  return Wo = c, Wo;
}
var Qo, lp;
function Zb() {
  if (lp) return Qo;
  lp = 1;
  var e = Nl(), r = Xb(), t = Jt(), n = Xt(), a = t(function(s, i) {
    if (s == null)
      return [];
    var o = i.length;
    return o > 1 && n(s, i[0], i[1]) ? i = [] : o > 2 && n(i[0], i[1], i[2]) && (i = [i[0]]), r(s, e(i, 1), []);
  });
  return Qo = a, Qo;
}
var Yo, up;
function e_() {
  if (up) return Yo;
  up = 1;
  var e = bg(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return Yo = t, Yo;
}
var Jo, cp;
function r_() {
  if (cp) return Jo;
  cp = 1;
  function e(r, t, n) {
    for (var a = -1, s = r.length, i = t.length, o = {}; ++a < s; ) {
      var l = a < i ? t[a] : void 0;
      n(o, r[a], l);
    }
    return o;
  }
  return Jo = e, Jo;
}
var Xo, dp;
function t_() {
  if (dp) return Xo;
  dp = 1;
  var e = Bt(), r = r_();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return Xo = t, Xo;
}
var Ot;
if (typeof bl == "function")
  try {
    Ot = {
      cloneDeep: mb(),
      constant: Rl(),
      defaults: bb(),
      each: fg(),
      filter: Cg(),
      find: Eb(),
      flatten: jg(),
      forEach: dg(),
      forIn: xb(),
      has: qg(),
      isUndefined: Sg(),
      last: kb(),
      map: xg(),
      mapValues: Rb(),
      max: Pb(),
      merge: $b(),
      min: Fb(),
      minBy: Lb(),
      now: jb(),
      pick: Kb(),
      range: Wb(),
      reduce: kg(),
      sortBy: Zb(),
      uniqueId: e_(),
      values: Og(),
      zipObject: t_()
    };
  } catch {
  }
Ot || (Ot = window._);
var Te = Ot, n_ = Zt;
function Zt() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
Zt.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return Gg(r), r;
};
Zt.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && Gg(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Zt.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, a_)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function Gg(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function a_(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var mr = Te, i_ = ur.Graph, s_ = n_, o_ = u_, l_ = mr.constant(1);
function u_(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = d_(e, r || l_), n = c_(t.graph, t.buckets, t.zeroIdx);
  return mr.flatten(mr.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function c_(e, r, t) {
  for (var n = [], a = r[r.length - 1], s = r[0], i; e.nodeCount(); ) {
    for (; i = s.dequeue(); )
      Zo(e, r, t, i);
    for (; i = a.dequeue(); )
      Zo(e, r, t, i);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (i = r[o].dequeue(), i) {
          n = n.concat(Zo(e, r, t, i, !0));
          break;
        }
    }
  }
  return n;
}
function Zo(e, r, t, n, a) {
  var s = a ? [] : void 0;
  return mr.forEach(e.inEdges(n.v), function(i) {
    var o = e.edge(i), l = e.node(i.v);
    a && s.push({ v: i.v, w: i.w }), l.out -= o, gl(r, t, l);
  }), mr.forEach(e.outEdges(n.v), function(i) {
    var o = e.edge(i), l = i.w, c = e.node(l);
    c.in -= o, gl(r, t, c);
  }), e.removeNode(n.v), s;
}
function d_(e, r) {
  var t = new i_(), n = 0, a = 0;
  mr.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), mr.forEach(e.edges(), function(o) {
    var l = t.edge(o.v, o.w) || 0, c = r(o), u = l + c;
    t.setEdge(o.v, o.w, u), a = Math.max(a, t.node(o.v).out += c), n = Math.max(n, t.node(o.w).in += c);
  });
  var s = mr.range(a + n + 3).map(function() {
    return new s_();
  }), i = n + 1;
  return mr.forEach(t.nodes(), function(o) {
    gl(s, i, t.node(o));
  }), { graph: t, buckets: s, zeroIdx: i };
}
function gl(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var Fr = Te, f_ = o_, h_ = {
  run: p_,
  undo: v_
};
function p_(e) {
  var r = e.graph().acyclicer === "greedy" ? f_(e, t(e)) : g_(e);
  Fr.forEach(r, function(n) {
    var a = e.edge(n);
    e.removeEdge(n), a.forwardName = n.name, a.reversed = !0, e.setEdge(n.w, n.v, a, Fr.uniqueId("rev"));
  });
  function t(n) {
    return function(a) {
      return n.edge(a).weight;
    };
  }
}
function g_(e) {
  var r = [], t = {}, n = {};
  function a(s) {
    Fr.has(n, s) || (n[s] = !0, t[s] = !0, Fr.forEach(e.outEdges(s), function(i) {
      Fr.has(t, i.w) ? r.push(i) : a(i.w);
    }), delete t[s]);
  }
  return Fr.forEach(e.nodes(), a), r;
}
function v_(e) {
  Fr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var _e = Te, Kg = ur.Graph, Ye = {
  addDummyNode: Vg,
  simplify: y_,
  asNonCompoundGraph: m_,
  successorWeights: b_,
  predecessorWeights: __,
  intersectRect: w_,
  buildLayerMatrix: I_,
  normalizeRanks: C_,
  removeEmptyRanks: q_,
  addBorderNode: S_,
  maxRank: Hg,
  partition: E_,
  time: x_,
  notime: k_
};
function Vg(e, r, t, n) {
  var a;
  do
    a = _e.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function y_(e) {
  var r = new Kg().setGraph(e.graph());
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
function m_(e) {
  var r = new Kg({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return _e.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), _e.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function b_(e) {
  var r = _e.map(e.nodes(), function(t) {
    var n = {};
    return _e.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return _e.zipObject(e.nodes(), r);
}
function __(e) {
  var r = _e.map(e.nodes(), function(t) {
    var n = {};
    return _e.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return _e.zipObject(e.nodes(), r);
}
function w_(e, r) {
  var t = e.x, n = e.y, a = r.x - t, s = r.y - n, i = e.width / 2, o = e.height / 2;
  if (!a && !s)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var l, c;
  return Math.abs(s) * i > Math.abs(a) * o ? (s < 0 && (o = -o), l = o * a / s, c = o) : (a < 0 && (i = -i), l = i, c = i * s / a), { x: t + l, y: n + c };
}
function I_(e) {
  var r = _e.map(_e.range(Hg(e) + 1), function() {
    return [];
  });
  return _e.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    _e.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function C_(e) {
  var r = _e.min(_e.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  _e.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    _e.has(n, "rank") && (n.rank -= r);
  });
}
function q_(e) {
  var r = _e.min(_e.map(e.nodes(), function(s) {
    return e.node(s).rank;
  })), t = [];
  _e.forEach(e.nodes(), function(s) {
    var i = e.node(s).rank - r;
    t[i] || (t[i] = []), t[i].push(s);
  });
  var n = 0, a = e.graph().nodeRankFactor;
  _e.forEach(t, function(s, i) {
    _e.isUndefined(s) && i % a !== 0 ? --n : n && _e.forEach(s, function(o) {
      e.node(o).rank += n;
    });
  });
}
function S_(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), Vg(e, "border", a, r);
}
function Hg(e) {
  return _e.max(_e.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!_e.isUndefined(t))
      return t;
  }));
}
function E_(e, r) {
  var t = { lhs: [], rhs: [] };
  return _e.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function x_(e, r) {
  var t = _e.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (_e.now() - t) + "ms");
  }
}
function k_(e, r) {
  return r();
}
var Wg = Te, R_ = Ye, T_ = {
  run: P_,
  undo: O_
};
function P_(e) {
  e.graph().dummyChains = [], Wg.forEach(e.edges(), function(r) {
    A_(e, r);
  });
}
function A_(e, r) {
  var t = r.v, n = e.node(t).rank, a = r.w, s = e.node(a).rank, i = r.name, o = e.edge(r), l = o.labelRank;
  if (s !== n + 1) {
    e.removeEdge(r);
    var c, u, f;
    for (f = 0, ++n; n < s; ++f, ++n)
      o.points = [], u = {
        width: 0,
        height: 0,
        edgeLabel: o,
        edgeObj: r,
        rank: n
      }, c = R_.addDummyNode(e, "edge", u, "_d"), n === l && (u.width = o.width, u.height = o.height, u.dummy = "edge-label", u.labelpos = o.labelpos), e.setEdge(t, c, { weight: o.weight }, i), f === 0 && e.graph().dummyChains.push(c), t = c;
    e.setEdge(t, a, { weight: o.weight }, i);
  }
}
function O_(e) {
  Wg.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var Et = Te, en = {
  longestPath: N_,
  slack: D_
};
function N_(e) {
  var r = {};
  function t(n) {
    var a = e.node(n);
    if (Et.has(r, n))
      return a.rank;
    r[n] = !0;
    var s = Et.min(Et.map(e.outEdges(n), function(i) {
      return t(i.w) - e.edge(i).minlen;
    }));
    return (s === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    s === void 0 || // return value of _.map([]) for Lodash 4
    s === null) && (s = 0), a.rank = s;
  }
  Et.forEach(e.sources(), t);
}
function D_(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var Nt = Te, M_ = ur.Graph, Dt = en.slack, Qg = $_;
function $_(e) {
  var r = new M_({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, s; F_(r, e) < n; )
    a = L_(r, e), s = r.hasNode(a.v) ? Dt(e, a) : -Dt(e, a), j_(r, e, s);
  return r;
}
function F_(e, r) {
  function t(n) {
    Nt.forEach(r.nodeEdges(n), function(a) {
      var s = a.v, i = n === s ? a.w : s;
      !e.hasNode(i) && !Dt(r, a) && (e.setNode(i, {}), e.setEdge(n, i, {}), t(i));
    });
  }
  return Nt.forEach(e.nodes(), t), e.nodeCount();
}
function L_(e, r) {
  return Nt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return Dt(r, t);
  });
}
function j_(e, r, t) {
  Nt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var wr = Te, z_ = Qg, B_ = en.slack, U_ = en.longestPath, G_ = ur.alg.preorder, K_ = ur.alg.postorder, V_ = Ye.simplify, H_ = Ur;
Ur.initLowLimValues = Fl;
Ur.initCutValues = $l;
Ur.calcCutValue = Yg;
Ur.leaveEdge = Xg;
Ur.enterEdge = Zg;
Ur.exchangeEdges = ev;
function Ur(e) {
  e = V_(e), U_(e);
  var r = z_(e);
  Fl(r), $l(r, e);
  for (var t, n; t = Xg(r); )
    n = Zg(r, e, t), ev(r, e, t, n);
}
function $l(e, r) {
  var t = K_(e, e.nodes());
  t = t.slice(0, t.length - 1), wr.forEach(t, function(n) {
    W_(e, r, n);
  });
}
function W_(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = Yg(e, r, t);
}
function Yg(e, r, t) {
  var n = e.node(t), a = n.parent, s = !0, i = r.edge(t, a), o = 0;
  return i || (s = !1, i = r.edge(a, t)), o = i.weight, wr.forEach(r.nodeEdges(t), function(l) {
    var c = l.v === t, u = c ? l.w : l.v;
    if (u !== a) {
      var f = c === s, p = r.edge(l).weight;
      if (o += f ? p : -p, Y_(e, t, u)) {
        var v = e.edge(t, u).cutvalue;
        o += f ? -v : v;
      }
    }
  }), o;
}
function Fl(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), Jg(e, {}, 1, r);
}
function Jg(e, r, t, n, a) {
  var s = t, i = e.node(n);
  return r[n] = !0, wr.forEach(e.neighbors(n), function(o) {
    wr.has(r, o) || (t = Jg(e, r, t, o, n));
  }), i.low = s, i.lim = t++, a ? i.parent = a : delete i.parent, t;
}
function Xg(e) {
  return wr.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function Zg(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var s = e.node(n), i = e.node(a), o = s, l = !1;
  s.lim > i.lim && (o = i, l = !0);
  var c = wr.filter(r.edges(), function(u) {
    return l === fp(e, e.node(u.v), o) && l !== fp(e, e.node(u.w), o);
  });
  return wr.minBy(c, function(u) {
    return B_(r, u);
  });
}
function ev(e, r, t, n) {
  var a = t.v, s = t.w;
  e.removeEdge(a, s), e.setEdge(n.v, n.w, {}), Fl(e), $l(e, r), Q_(e, r);
}
function Q_(e, r) {
  var t = wr.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = G_(e, t);
  n = n.slice(1), wr.forEach(n, function(a) {
    var s = e.node(a).parent, i = r.edge(a, s), o = !1;
    i || (i = r.edge(s, a), o = !0), r.node(a).rank = r.node(s).rank + (o ? i.minlen : -i.minlen);
  });
}
function Y_(e, r, t) {
  return e.hasEdge(r, t);
}
function fp(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var J_ = en, rv = J_.longestPath, X_ = Qg, Z_ = H_, ew = rw;
function rw(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      hp(e);
      break;
    case "tight-tree":
      nw(e);
      break;
    case "longest-path":
      tw(e);
      break;
    default:
      hp(e);
  }
}
var tw = rv;
function nw(e) {
  rv(e), X_(e);
}
function hp(e) {
  Z_(e);
}
var vl = Te, aw = iw;
function iw(e) {
  var r = ow(e);
  vl.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, s = sw(e, r, a.v, a.w), i = s.path, o = s.lca, l = 0, c = i[l], u = !0; t !== a.w; ) {
      if (n = e.node(t), u) {
        for (; (c = i[l]) !== o && e.node(c).maxRank < n.rank; )
          l++;
        c === o && (u = !1);
      }
      if (!u) {
        for (; l < i.length - 1 && e.node(c = i[l + 1]).minRank <= n.rank; )
          l++;
        c = i[l];
      }
      e.setParent(t, c), t = e.successors(t)[0];
    }
  });
}
function sw(e, r, t, n) {
  var a = [], s = [], i = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), l, c;
  l = t;
  do
    l = e.parent(l), a.push(l);
  while (l && (r[l].low > i || o > r[l].lim));
  for (c = l, l = n; (l = e.parent(l)) !== c; )
    s.push(l);
  return { path: a.concat(s.reverse()), lca: c };
}
function ow(e) {
  var r = {}, t = 0;
  function n(a) {
    var s = t;
    vl.forEach(e.children(a), n), r[a] = { low: s, lim: t++ };
  }
  return vl.forEach(e.children(), n), r;
}
var br = Te, yl = Ye, lw = {
  run: uw,
  cleanup: fw
};
function uw(e) {
  var r = yl.addDummyNode(e, "root", {}, "_root"), t = cw(e), n = br.max(br.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, br.forEach(e.edges(), function(i) {
    e.edge(i).minlen *= a;
  });
  var s = dw(e) + 1;
  br.forEach(e.children(), function(i) {
    tv(e, r, a, s, n, t, i);
  }), e.graph().nodeRankFactor = a;
}
function tv(e, r, t, n, a, s, i) {
  var o = e.children(i);
  if (!o.length) {
    i !== r && e.setEdge(r, i, { weight: 0, minlen: t });
    return;
  }
  var l = yl.addBorderNode(e, "_bt"), c = yl.addBorderNode(e, "_bb"), u = e.node(i);
  e.setParent(l, i), u.borderTop = l, e.setParent(c, i), u.borderBottom = c, br.forEach(o, function(f) {
    tv(e, r, t, n, a, s, f);
    var p = e.node(f), v = p.borderTop ? p.borderTop : f, y = p.borderBottom ? p.borderBottom : f, g = p.borderTop ? n : 2 * n, m = v !== y ? 1 : a - s[i] + 1;
    e.setEdge(l, v, {
      weight: g,
      minlen: m,
      nestingEdge: !0
    }), e.setEdge(y, c, {
      weight: g,
      minlen: m,
      nestingEdge: !0
    });
  }), e.parent(i) || e.setEdge(r, l, { weight: 0, minlen: a + s[i] });
}
function cw(e) {
  var r = {};
  function t(n, a) {
    var s = e.children(n);
    s && s.length && br.forEach(s, function(i) {
      t(i, a + 1);
    }), r[n] = a;
  }
  return br.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function dw(e) {
  return br.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function fw(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, br.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var el = Te, hw = Ye, pw = gw;
function gw(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && el.forEach(n, r), el.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var s = a.minRank, i = a.maxRank + 1; s < i; ++s)
        pp(e, "borderLeft", "_bl", t, a, s), pp(e, "borderRight", "_br", t, a, s);
    }
  }
  el.forEach(e.children(), r);
}
function pp(e, r, t, n, a, s) {
  var i = { width: 0, height: 0, rank: s, borderType: r }, o = a[r][s - 1], l = hw.addDummyNode(e, "border", i, t);
  a[r][s] = l, e.setParent(l, n), o && e.setEdge(o, l, { weight: 1 });
}
var hr = Te, vw = {
  adjust: yw,
  undo: mw
};
function yw(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && nv(e);
}
function mw(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && bw(e), (r === "lr" || r === "rl") && (_w(e), nv(e));
}
function nv(e) {
  hr.forEach(e.nodes(), function(r) {
    gp(e.node(r));
  }), hr.forEach(e.edges(), function(r) {
    gp(e.edge(r));
  });
}
function gp(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function bw(e) {
  hr.forEach(e.nodes(), function(r) {
    rl(e.node(r));
  }), hr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    hr.forEach(t.points, rl), hr.has(t, "y") && rl(t);
  });
}
function rl(e) {
  e.y = -e.y;
}
function _w(e) {
  hr.forEach(e.nodes(), function(r) {
    tl(e.node(r));
  }), hr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    hr.forEach(t.points, tl), hr.has(t, "x") && tl(t);
  });
}
function tl(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var yr = Te, ww = Iw;
function Iw(e) {
  var r = {}, t = yr.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = yr.max(yr.map(t, function(o) {
    return e.node(o).rank;
  })), a = yr.map(yr.range(n + 1), function() {
    return [];
  });
  function s(o) {
    if (!yr.has(r, o)) {
      r[o] = !0;
      var l = e.node(o);
      a[l.rank].push(o), yr.forEach(e.successors(o), s);
    }
  }
  var i = yr.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return yr.forEach(i, s), a;
}
var xr = Te, Cw = qw;
function qw(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += Sw(e, r[n - 1], r[n]);
  return t;
}
function Sw(e, r, t) {
  for (var n = xr.zipObject(
    t,
    xr.map(t, function(c, u) {
      return u;
    })
  ), a = xr.flatten(xr.map(r, function(c) {
    return xr.sortBy(xr.map(e.outEdges(c), function(u) {
      return { pos: n[u.w], weight: e.edge(u).weight };
    }), "pos");
  }), !0), s = 1; s < t.length; ) s <<= 1;
  var i = 2 * s - 1;
  s -= 1;
  var o = xr.map(new Array(i), function() {
    return 0;
  }), l = 0;
  return xr.forEach(a.forEach(function(c) {
    var u = c.pos + s;
    o[u] += c.weight;
    for (var f = 0; u > 0; )
      u % 2 && (f += o[u + 1]), u = u - 1 >> 1, o[u] += c.weight;
    l += c.weight * f;
  })), l;
}
var vp = Te, Ew = xw;
function xw(e, r) {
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
var er = Te, kw = Rw;
function Rw(e, r) {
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
  return Tw(n);
}
function Tw(e) {
  var r = [];
  function t(s) {
    return function(i) {
      i.merged || (er.isUndefined(i.barycenter) || er.isUndefined(s.barycenter) || i.barycenter >= s.barycenter) && Pw(s, i);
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
function Pw(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var ot = Te, Aw = Ye, Ow = Nw;
function Nw(e, r) {
  var t = Aw.partition(e, function(u) {
    return ot.has(u, "barycenter");
  }), n = t.lhs, a = ot.sortBy(t.rhs, function(u) {
    return -u.i;
  }), s = [], i = 0, o = 0, l = 0;
  n.sort(Dw(!!r)), l = yp(s, a, l), ot.forEach(n, function(u) {
    l += u.vs.length, s.push(u.vs), i += u.barycenter * u.weight, o += u.weight, l = yp(s, a, l);
  });
  var c = { vs: ot.flatten(s, !0) };
  return o && (c.barycenter = i / o, c.weight = o), c;
}
function yp(e, r, t) {
  for (var n; r.length && (n = ot.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function Dw(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Rr = Te, Mw = Ew, $w = kw, Fw = Ow, Lw = av;
function av(e, r, t, n) {
  var a = e.children(r), s = e.node(r), i = s ? s.borderLeft : void 0, o = s ? s.borderRight : void 0, l = {};
  i && (a = Rr.filter(a, function(y) {
    return y !== i && y !== o;
  }));
  var c = Mw(e, a);
  Rr.forEach(c, function(y) {
    if (e.children(y.v).length) {
      var g = av(e, y.v, t, n);
      l[y.v] = g, Rr.has(g, "barycenter") && zw(y, g);
    }
  });
  var u = $w(c, t);
  jw(u, l);
  var f = Fw(u, n);
  if (i && (f.vs = Rr.flatten([i, f.vs, o], !0), e.predecessors(i).length)) {
    var p = e.node(e.predecessors(i)[0]), v = e.node(e.predecessors(o)[0]);
    Rr.has(f, "barycenter") || (f.barycenter = 0, f.weight = 0), f.barycenter = (f.barycenter * f.weight + p.order + v.order) / (f.weight + 2), f.weight += 2;
  }
  return f;
}
function jw(e, r) {
  Rr.forEach(e, function(t) {
    t.vs = Rr.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function zw(e, r) {
  Rr.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var lt = Te, Bw = ur.Graph, Uw = Gw;
function Gw(e, r, t) {
  var n = Kw(e), a = new Bw({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(s) {
    return e.node(s);
  });
  return lt.forEach(e.nodes(), function(s) {
    var i = e.node(s), o = e.parent(s);
    (i.rank === r || i.minRank <= r && r <= i.maxRank) && (a.setNode(s), a.setParent(s, o || n), lt.forEach(e[t](s), function(l) {
      var c = l.v === s ? l.w : l.v, u = a.edge(c, s), f = lt.isUndefined(u) ? 0 : u.weight;
      a.setEdge(c, s, { weight: e.edge(l).weight + f });
    }), lt.has(i, "minRank") && a.setNode(s, {
      borderLeft: i.borderLeft[r],
      borderRight: i.borderRight[r]
    }));
  }), a;
}
function Kw(e) {
  for (var r; e.hasNode(r = lt.uniqueId("_root")); ) ;
  return r;
}
var Vw = Te, Hw = Ww;
function Ww(e, r, t) {
  var n = {}, a;
  Vw.forEach(t, function(s) {
    for (var i = e.parent(s), o, l; i; ) {
      if (o = e.parent(i), o ? (l = n[o], n[o] = i) : (l = a, a = i), l && l !== i) {
        r.setEdge(l, i);
        return;
      }
      i = o;
    }
  });
}
var Pr = Te, Qw = ww, Yw = Cw, Jw = Lw, Xw = Uw, Zw = Hw, e1 = ur.Graph, mp = Ye, r1 = t1;
function t1(e) {
  var r = mp.maxRank(e), t = bp(e, Pr.range(1, r + 1), "inEdges"), n = bp(e, Pr.range(r - 1, -1, -1), "outEdges"), a = Qw(e);
  _p(e, a);
  for (var s = Number.POSITIVE_INFINITY, i, o = 0, l = 0; l < 4; ++o, ++l) {
    n1(o % 2 ? t : n, o % 4 >= 2), a = mp.buildLayerMatrix(e);
    var c = Yw(e, a);
    c < s && (l = 0, i = Pr.cloneDeep(a), s = c);
  }
  _p(e, i);
}
function bp(e, r, t) {
  return Pr.map(r, function(n) {
    return Xw(e, n, t);
  });
}
function n1(e, r) {
  var t = new e1();
  Pr.forEach(e, function(n) {
    var a = n.graph().root, s = Jw(n, a, t, r);
    Pr.forEach(s.vs, function(i, o) {
      n.node(i).order = o;
    }), Zw(n, t, s.vs);
  });
}
function _p(e, r) {
  Pr.forEach(r, function(t) {
    Pr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var oe = Te, a1 = ur.Graph, i1 = Ye, s1 = {
  positionX: y1
};
function o1(e, r) {
  var t = {};
  function n(a, s) {
    var i = 0, o = 0, l = a.length, c = oe.last(s);
    return oe.forEach(s, function(u, f) {
      var p = u1(e, u), v = p ? e.node(p).order : l;
      (p || u === c) && (oe.forEach(s.slice(o, f + 1), function(y) {
        oe.forEach(e.predecessors(y), function(g) {
          var m = e.node(g), T = m.order;
          (T < i || v < T) && !(m.dummy && e.node(y).dummy) && iv(t, g, y);
        });
      }), o = f + 1, i = v);
    }), s;
  }
  return oe.reduce(r, n), t;
}
function l1(e, r) {
  var t = {};
  function n(s, i, o, l, c) {
    var u;
    oe.forEach(oe.range(i, o), function(f) {
      u = s[f], e.node(u).dummy && oe.forEach(e.predecessors(u), function(p) {
        var v = e.node(p);
        v.dummy && (v.order < l || v.order > c) && iv(t, p, u);
      });
    });
  }
  function a(s, i) {
    var o = -1, l, c = 0;
    return oe.forEach(i, function(u, f) {
      if (e.node(u).dummy === "border") {
        var p = e.predecessors(u);
        p.length && (l = e.node(p[0]).order, n(i, c, f, o, l), c = f, o = l);
      }
      n(i, c, i.length, l, s.length);
    }), i;
  }
  return oe.reduce(r, a), t;
}
function u1(e, r) {
  if (e.node(r).dummy)
    return oe.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function iv(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var a = e[r];
  a || (e[r] = a = {}), a[t] = !0;
}
function c1(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return oe.has(e[r], t);
}
function d1(e, r, t, n) {
  var a = {}, s = {}, i = {};
  return oe.forEach(r, function(o) {
    oe.forEach(o, function(l, c) {
      a[l] = l, s[l] = l, i[l] = c;
    });
  }), oe.forEach(r, function(o) {
    var l = -1;
    oe.forEach(o, function(c) {
      var u = n(c);
      if (u.length) {
        u = oe.sortBy(u, function(g) {
          return i[g];
        });
        for (var f = (u.length - 1) / 2, p = Math.floor(f), v = Math.ceil(f); p <= v; ++p) {
          var y = u[p];
          s[c] === c && l < i[y] && !c1(t, c, y) && (s[y] = c, s[c] = a[c] = a[y], l = i[y]);
        }
      }
    });
  }), { root: a, align: s };
}
function f1(e, r, t, n, a) {
  var s = {}, i = h1(e, r, t, a), o = a ? "borderLeft" : "borderRight";
  function l(f, p) {
    for (var v = i.nodes(), y = v.pop(), g = {}; y; )
      g[y] ? f(y) : (g[y] = !0, v.push(y), v = v.concat(p(y))), y = v.pop();
  }
  function c(f) {
    s[f] = i.inEdges(f).reduce(function(p, v) {
      return Math.max(p, s[v.v] + i.edge(v));
    }, 0);
  }
  function u(f) {
    var p = i.outEdges(f).reduce(function(y, g) {
      return Math.min(y, s[g.w] - i.edge(g));
    }, Number.POSITIVE_INFINITY), v = e.node(f);
    p !== Number.POSITIVE_INFINITY && v.borderType !== o && (s[f] = Math.max(s[f], p));
  }
  return l(c, i.predecessors.bind(i)), l(u, i.successors.bind(i)), oe.forEach(n, function(f) {
    s[f] = s[t[f]];
  }), s;
}
function h1(e, r, t, n) {
  var a = new a1(), s = e.graph(), i = m1(s.nodesep, s.edgesep, n);
  return oe.forEach(r, function(o) {
    var l;
    oe.forEach(o, function(c) {
      var u = t[c];
      if (a.setNode(u), l) {
        var f = t[l], p = a.edge(f, u);
        a.setEdge(f, u, Math.max(i(e, c, l), p || 0));
      }
      l = c;
    });
  }), a;
}
function p1(e, r) {
  return oe.minBy(oe.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return oe.forIn(t, function(s, i) {
      var o = b1(e, i) / 2;
      n = Math.max(s + o, n), a = Math.min(s - o, a);
    }), n - a;
  });
}
function g1(e, r) {
  var t = oe.values(r), n = oe.min(t), a = oe.max(t);
  oe.forEach(["u", "d"], function(s) {
    oe.forEach(["l", "r"], function(i) {
      var o = s + i, l = e[o], c;
      if (l !== r) {
        var u = oe.values(l);
        c = i === "l" ? n - oe.min(u) : a - oe.max(u), c && (e[o] = oe.mapValues(l, function(f) {
          return f + c;
        }));
      }
    });
  });
}
function v1(e, r) {
  return oe.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = oe.sortBy(oe.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function y1(e) {
  var r = i1.buildLayerMatrix(e), t = oe.merge(
    o1(e, r),
    l1(e, r)
  ), n = {}, a;
  oe.forEach(["u", "d"], function(i) {
    a = i === "u" ? r : oe.values(r).reverse(), oe.forEach(["l", "r"], function(o) {
      o === "r" && (a = oe.map(a, function(f) {
        return oe.values(f).reverse();
      }));
      var l = (i === "u" ? e.predecessors : e.successors).bind(e), c = d1(e, a, t, l), u = f1(
        e,
        a,
        c.root,
        c.align,
        o === "r"
      );
      o === "r" && (u = oe.mapValues(u, function(f) {
        return -f;
      })), n[i + o] = u;
    });
  });
  var s = p1(e, n);
  return g1(n, s), v1(n, e.graph().align);
}
function m1(e, r, t) {
  return function(n, a, s) {
    var i = n.node(a), o = n.node(s), l = 0, c;
    if (l += i.width / 2, oe.has(i, "labelpos"))
      switch (i.labelpos.toLowerCase()) {
        case "l":
          c = -i.width / 2;
          break;
        case "r":
          c = i.width / 2;
          break;
      }
    if (c && (l += t ? c : -c), c = 0, l += (i.dummy ? r : e) / 2, l += (o.dummy ? r : e) / 2, l += o.width / 2, oe.has(o, "labelpos"))
      switch (o.labelpos.toLowerCase()) {
        case "l":
          c = o.width / 2;
          break;
        case "r":
          c = -o.width / 2;
          break;
      }
    return c && (l += t ? c : -c), c = 0, l;
  };
}
function b1(e, r) {
  return e.node(r).width;
}
var ut = Te, sv = Ye, _1 = s1.positionX, w1 = I1;
function I1(e) {
  e = sv.asNonCompoundGraph(e), C1(e), ut.forEach(_1(e), function(r, t) {
    e.node(t).x = r;
  });
}
function C1(e) {
  var r = sv.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  ut.forEach(r, function(a) {
    var s = ut.max(ut.map(a, function(i) {
      return e.node(i).height;
    }));
    ut.forEach(a, function(i) {
      e.node(i).y = n + s / 2;
    }), n += s + t;
  });
}
var de = Te, wp = h_, Ip = T_, q1 = ew, S1 = Ye.normalizeRanks, E1 = aw, x1 = Ye.removeEmptyRanks, Cp = lw, k1 = pw, qp = vw, R1 = r1, T1 = w1, Ar = Ye, P1 = ur.Graph, A1 = O1;
function O1(e, r) {
  var t = r && r.debugTiming ? Ar.time : Ar.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return G1(e);
    });
    t("  runLayout", function() {
      N1(n, t);
    }), t("  updateInputGraph", function() {
      D1(e, n);
    });
  });
}
function N1(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    K1(e);
  }), r("    removeSelfEdges", function() {
    eI(e);
  }), r("    acyclic", function() {
    wp.run(e);
  }), r("    nestingGraph.run", function() {
    Cp.run(e);
  }), r("    rank", function() {
    q1(Ar.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    V1(e);
  }), r("    removeEmptyRanks", function() {
    x1(e);
  }), r("    nestingGraph.cleanup", function() {
    Cp.cleanup(e);
  }), r("    normalizeRanks", function() {
    S1(e);
  }), r("    assignRankMinMax", function() {
    H1(e);
  }), r("    removeEdgeLabelProxies", function() {
    W1(e);
  }), r("    normalize.run", function() {
    Ip.run(e);
  }), r("    parentDummyChains", function() {
    E1(e);
  }), r("    addBorderSegments", function() {
    k1(e);
  }), r("    order", function() {
    R1(e);
  }), r("    insertSelfEdges", function() {
    rI(e);
  }), r("    adjustCoordinateSystem", function() {
    qp.adjust(e);
  }), r("    position", function() {
    T1(e);
  }), r("    positionSelfEdges", function() {
    tI(e);
  }), r("    removeBorderNodes", function() {
    Z1(e);
  }), r("    normalize.undo", function() {
    Ip.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    J1(e);
  }), r("    undoCoordinateSystem", function() {
    qp.undo(e);
  }), r("    translateGraph", function() {
    Q1(e);
  }), r("    assignNodeIntersects", function() {
    Y1(e);
  }), r("    reversePoints", function() {
    X1(e);
  }), r("    acyclic.undo", function() {
    wp.undo(e);
  });
}
function D1(e, r) {
  de.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), de.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, de.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var M1 = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], $1 = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, F1 = ["acyclicer", "ranker", "rankdir", "align"], L1 = ["width", "height"], j1 = { width: 0, height: 0 }, z1 = ["minlen", "weight", "width", "height", "labeloffset"], B1 = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, U1 = ["labelpos"];
function G1(e) {
  var r = new P1({ multigraph: !0, compound: !0 }), t = al(e.graph());
  return r.setGraph(de.merge(
    {},
    $1,
    nl(t, M1),
    de.pick(t, F1)
  )), de.forEach(e.nodes(), function(n) {
    var a = al(e.node(n));
    r.setNode(n, de.defaults(nl(a, L1), j1)), r.setParent(n, e.parent(n));
  }), de.forEach(e.edges(), function(n) {
    var a = al(e.edge(n));
    r.setEdge(n, de.merge(
      {},
      B1,
      nl(a, z1),
      de.pick(a, U1)
    ));
  }), r;
}
function K1(e) {
  var r = e.graph();
  r.ranksep /= 2, de.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function V1(e) {
  de.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), s = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      Ar.addDummyNode(e, "edge-proxy", s, "_ep");
    }
  });
}
function H1(e) {
  var r = 0;
  de.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = de.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function W1(e) {
  de.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function Q1(e) {
  var r = Number.POSITIVE_INFINITY, t = 0, n = Number.POSITIVE_INFINITY, a = 0, s = e.graph(), i = s.marginx || 0, o = s.marginy || 0;
  function l(c) {
    var u = c.x, f = c.y, p = c.width, v = c.height;
    r = Math.min(r, u - p / 2), t = Math.max(t, u + p / 2), n = Math.min(n, f - v / 2), a = Math.max(a, f + v / 2);
  }
  de.forEach(e.nodes(), function(c) {
    l(e.node(c));
  }), de.forEach(e.edges(), function(c) {
    var u = e.edge(c);
    de.has(u, "x") && l(u);
  }), r -= i, n -= o, de.forEach(e.nodes(), function(c) {
    var u = e.node(c);
    u.x -= r, u.y -= n;
  }), de.forEach(e.edges(), function(c) {
    var u = e.edge(c);
    de.forEach(u.points, function(f) {
      f.x -= r, f.y -= n;
    }), de.has(u, "x") && (u.x -= r), de.has(u, "y") && (u.y -= n);
  }), s.width = t - r + i, s.height = a - n + o;
}
function Y1(e) {
  de.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), s, i;
    t.points ? (s = t.points[0], i = t.points[t.points.length - 1]) : (t.points = [], s = a, i = n), t.points.unshift(Ar.intersectRect(n, s)), t.points.push(Ar.intersectRect(a, i));
  });
}
function J1(e) {
  de.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (de.has(t, "x"))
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
function X1(e) {
  de.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function Z1(e) {
  de.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), s = e.node(de.last(t.borderLeft)), i = e.node(de.last(t.borderRight));
      t.width = Math.abs(i.x - s.x), t.height = Math.abs(a.y - n.y), t.x = s.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), de.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function eI(e) {
  de.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function rI(e) {
  var r = Ar.buildLayerMatrix(e);
  de.forEach(r, function(t) {
    var n = 0;
    de.forEach(t, function(a, s) {
      var i = e.node(a);
      i.order = s + n, de.forEach(i.selfEdges, function(o) {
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
function tI(e) {
  de.forEach(e.nodes(), function(r) {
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
function nl(e, r) {
  return de.mapValues(de.pick(e, r), Number);
}
function al(e) {
  var r = {};
  return de.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var xt = Te, nI = Ye, aI = ur.Graph, iI = {
  debugOrdering: sI
};
function sI(e) {
  var r = nI.buildLayerMatrix(e), t = new aI({ compound: !0, multigraph: !0 }).setGraph({});
  return xt.forEach(e.nodes(), function(n) {
    t.setNode(n, { label: n }), t.setParent(n, "layer" + e.node(n).rank);
  }), xt.forEach(e.edges(), function(n) {
    t.setEdge(n.v, n.w, {}, n.name);
  }), xt.forEach(r, function(n, a) {
    var s = "layer" + a;
    t.setNode(s, { rank: "same" }), xt.reduce(n, function(i, o) {
      return t.setEdge(i, o, { style: "invis" }), o;
    });
  }), t;
}
var oI = "0.8.5", lI = {
  graphlib: ur,
  layout: A1,
  debug: iI,
  util: {
    time: Ye.time,
    notime: Ye.notime
  },
  version: oI
};
const Sp = /* @__PURE__ */ fy(lI), dt = 148, ft = 46, Ll = 80, jl = 44;
function uI(e) {
  if (e.nodes.length === 0) return e;
  const r = new Sp.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: dt, height: ft });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  Sp.layout(r);
  const t = {};
  for (const n of e.nodes) {
    const a = r.node(n.id);
    t[n.id] = a ? { x: Math.round(a.x - dt / 2), y: Math.round(a.y - ft / 2) } : { x: n.x, y: n.y };
  }
  return {
    ...e,
    nodes: e.nodes.map((n) => ({ ...n, ...t[n.id] })),
    layout: { ...e.layout, positions: t }
  };
}
const ov = (e, r) => Math.abs(e.x - r.x) < dt + Ll && Math.abs(e.y - r.y) < ft + jl;
function Ep(e) {
  const r = [], t = e.nodes.map((a) => {
    let s = Number.isFinite(a.x) ? a.x : 0, i = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((l) => ov({ x: s, y: i }, l)) && o++ < 200; )
      s += dt + Ll, s > 2400 && (s = 80, i += ft + jl);
    return r.push({ x: s, y: i }), { ...a, x: s, y: i };
  });
  if (t.every((a, s) => a.x === e.nodes[s].x && a.y === e.nodes[s].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function il(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((s) => ov(n, s)) && a++ < 200; )
    n = { x: n.x + dt + Ll, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + ft + jl });
  return n;
}
const { Header: cI, Content: dI } = Sv;
function fI({ ctx: e }) {
  var xe, Ke;
  const [r, t] = Ev.useMessage(), [n, a] = I([]), [s, i] = I([]), [o, l] = I([]), [c, u] = I([]), [f, p] = I(""), [v, y] = I(!1), [g, m] = I(1), [T, k] = I(!0), [F, z] = I([]), [q, b] = I(() => Rt()), [E, N] = I([]), W = E[0] ?? null, [V, B] = I(null), [Z, ee] = I([]), [he, D] = I(!1), [J, ue] = I(!0), [A, Y] = I(!1), [S, x] = I(!1), [M, fe] = I(0), te = Le([]), cr = Le([]), ir = Le(null), Nr = Le([]), dr = Le(null), [Ee, qr] = I(null), [Xr, gr] = I({}), [Sr, ze] = I(!1), [be, Je] = I(!1), pe = Le(1), $e = Le(e);
  $e.current = e;
  const Be = Le(q.trigger);
  Re(() => {
    Be.current = q.trigger;
  }, [q.trigger]), Re(() => {
    let w = !0;
    const R = $e.current.hubQuery;
    return Promise.allSettled([
      R("industrial/nodes"),
      R("industrial/workflows"),
      R("industrial/resources")
    ]).then(async ([H, ie, re]) => {
      var Ne;
      if (!w) return;
      const ne = [];
      if (H.status === "fulfilled" ? a(jp(H.value)) : ne.push(`节点描述: ${String(H.reason)}`), ie.status === "fulfilled") {
        const me = Up(ie.value);
        i(me);
        const ve = new URLSearchParams(window.location.search).get("workflowId"), Ce = ve && me.some((tr) => tr.workflowId === ve) ? ve : (Ne = me[0]) == null ? void 0 : Ne.workflowId;
        Ce && Ze(Ce);
      } else ne.push(`工作流: ${String(ie.reason)}`);
      if (re.status === "fulfilled") {
        const me = zp(re.value);
        u(me);
        const ve = me.map((Ce) => Ce.id);
        l(ve), p((Ce) => Ce || ve[0] || "");
      } else ne.push(`资源: ${String(re.reason)}`);
      z(ne);
      try {
        const me = await $e.current.hubQuery("industrial/file-samples");
        w && gr((me == null ? void 0 : me.data) ?? me ?? {});
      } catch {
      }
    }).finally(() => {
      w && k(!1);
    }), () => {
      w = !1;
    };
  }, []);
  const qe = kr(
    () => new Map(n.map((w) => [w.nodeTypeId, w])),
    [n]
  ), Xe = q.nodes.find((w) => w.id === W) ?? null, ce = j((w) => {
    const R = w.filter(Boolean);
    N(R), B(null), R.length && Y(!0);
  }, []), Se = j(async (w, R, H) => {
    D(!0);
    try {
      return await Qe().api.hubCommand(w, R), r.success(H), !0;
    } catch (ie) {
      return r.error(`${w} failed: ${ie instanceof Error ? ie.message : String(ie)}`), !1;
    } finally {
      D(!1);
    }
  }, [r]), Ze = j(async (w) => {
    try {
      const R = await e.hubQuery("industrial/workflow-definitions"), ie = (je(R) ?? []).find((me) => {
        const ve = me;
        return String((ve == null ? void 0 : ve.workflowId) ?? "") === w;
      }), re = ie === void 0 ? { ...Rt(w), name: w } : bu(ie), ne = Ep(re);
      b(ne), te.current = [], cr.current = [], fe((me) => me + 1), m(Number(ne.layout.lookbackDays ?? 1) || 1);
      const Ne = re.nodes.map((me) => /^n(\d+)$/.exec(me.id)).filter(Boolean).reduce((me, ve) => Math.max(me, Number(ve[1])), 0);
      pe.current = Ne + 1, N([]), B(null), qr(null), Y(!1), ee([]), x(!1);
    } catch (R) {
      r.error(`加载工作流失败: ${R instanceof Error ? R.message : String(R)}`);
    }
  }, [e, r]);
  Re(() => {
    q.workflowId && ee(vu(q, qe, new Set(c.map((w) => w.id))));
  }, [qe, q, c]);
  const sr = j(async () => {
    try {
      const w = sy(await e.hubQuery("industrial/execution"));
      if (w === null) return;
      qr(w);
    } catch {
    }
  }, [e]), Dr = j(async () => {
    var H;
    const w = new Set(q.resourceReferences ?? []);
    for (const ie of q.nodes)
      for (const re of ["resourceId", "targetResourceId"]) {
        const ne = (H = ie.config) == null ? void 0 : H[re];
        typeof ne == "string" && ne.trim() && w.add(ne.trim());
      }
    const R = {
      ...q,
      trigger: Be.current,
      resourceReferences: [...w],
      layout: { ...q.layout, lookbackDays: g }
    };
    await Se("industrial/save-workflow", R, "已保存") && (b(R), x(!1));
  }, [Se, q, g]), Mr = j(async () => {
    if (S) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await Se("industrial/publish-workflow", { workflowId: q.workflowId }, "已发布") && await sr();
  }, [Se, q.workflowId, S, r, sr]), X = j(async () => {
    if (S) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await Se(
      "industrial/run-workflow",
      { workflowId: q.workflowId, resourceId: f },
      "采集已启动"
    ) && await sr();
  }, [Se, q.workflowId, S, r, sr, f]), ae = j((w) => {
    w !== q && (te.current.length >= 50 && te.current.shift(), te.current.push(q), cr.current = [], fe((R) => R + 1), b(w), x(!0));
  }, [q]), Fe = j(() => {
    const w = te.current.pop();
    w && (cr.current.push(q), b(w), x(!0), fe((R) => R + 1));
  }, [q]), fr = j(() => {
    const w = cr.current.pop();
    w && (te.current.push(q), b(w), x(!0), fe((R) => R + 1));
  }, [q]), vr = j(() => {
    if (V) {
      const w = q.edges.findIndex((R) => Dp(R) === V);
      w >= 0 && ae(un(q, w)), B(null);
      return;
    }
    E.length && (ae(E.reduce((w, R) => ln(w, R), q)), ce([]));
  }, [ae, q, ce, V, E]), Ue = j((w) => {
    const R = w === "duplicate" ? q.nodes.filter((re) => E.includes(re.id)) : Nr.current;
    if (!R.length) return;
    let H = q;
    const ie = [];
    for (const re of R) {
      const ne = or(qe, re.type);
      if (!ne) continue;
      const Ne = `n${pe.current++}`, me = il(H, re.x + 40, re.y + 40);
      H = { ...H, nodes: [
        ...H.nodes,
        { ...on(ne, Ne, me.x, me.y), config: { ...re.config } }
      ] }, ie.push(Ne);
    }
    ie.length && (ae(H), ce(ie));
  }, [qe, ae, q, ce, E]);
  Re(() => {
    const w = (R) => {
      const H = R.target;
      if (H && /INPUT|TEXTAREA|SELECT/.test(H.tagName)) return;
      const ie = R.key.toLowerCase(), re = R.ctrlKey || R.metaKey;
      if (re && ie === "z") {
        R.preventDefault(), R.shiftKey ? fr() : Fe();
        return;
      }
      if (re && ie === "y") {
        R.preventDefault(), fr();
        return;
      }
      if (R.key === "Escape") {
        ce([]), B(null);
        return;
      }
      if (R.key === "Delete" || R.key === "Backspace") {
        R.preventDefault(), vr();
        return;
      }
      if (re && ie === "a") {
        R.preventDefault(), ce(q.nodes.map((ne) => ne.id));
        return;
      }
      if (re && ie === "c") {
        Nr.current = q.nodes.filter((ne) => E.includes(ne.id));
        return;
      }
      if (re && ie === "d") {
        R.preventDefault(), Ue("duplicate");
        return;
      }
      if (re && ie === "v") {
        R.preventDefault(), Ue("paste");
        return;
      }
      if (E.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(R.key)) {
        R.preventDefault();
        const ne = re ? 10 : 1, Ne = R.key === "ArrowLeft" ? -ne : R.key === "ArrowRight" ? ne : 0, me = R.key === "ArrowUp" ? -ne : R.key === "ArrowDown" ? ne : 0, ve = Object.fromEntries(q.nodes.filter((Ce) => E.includes(Ce.id)).map((Ce) => [Ce.id, { x: Ce.x + Ne, y: Ce.y + me }]));
        ae(cn(q, ve));
      }
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [Ue, ae, q, vr, fr, ce, E, Fe]);
  const Ge = j(() => {
    var R, H;
    const w = Ee == null ? void 0 : Ee.nodes.find((ie) => !!ie.error || /fail|error|interrupted/i.test(ie.status ?? ""));
    if (!w) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!q.nodes.some((ie) => ie.id === w.nodeId)) {
      r.warning(`失败节点 ${w.nodeId} 不在当前工作流中`);
      return;
    }
    (H = (R = ir.current) == null ? void 0 : R.focusElement) == null || H.call(R, w.nodeId), ce([w.nodeId]), r.warning(w.error || `节点 ${w.nodeId} 运行失败`);
  }, [q.nodes, Ee, r, ce]), mt = j(() => {
    ae(uI(q)), requestAnimationFrame(() => {
      var w, R;
      return (R = (w = ir.current) == null ? void 0 : w.fitView) == null ? void 0 : R.call(w, { when: "always" });
    });
  }, [ae, q]), Er = j((w, R, H) => {
    const ie = or(qe, w);
    if (!ie) return;
    const re = `n${pe.current++}`, ne = il(q, R, H);
    ae({ ...q, nodes: [...q.nodes, on(ie, re, ne.x, ne.y)] }), ce([re]), ee([]);
  }, [qe, ae, q, ce]), rn = j((w) => {
    const R = pe.current - 1;
    Er(w, 80 + R % 3 * 190, 80 + Math.floor(R / 3) * 130);
  }, [Er]), $r = j((w, R) => {
    const H = q.nodes.find((tr) => tr.id === w), ie = q.nodes.find((tr) => tr.id === R);
    if (!H || !ie)
      return r.warning("连线失败：端点不在画布上"), null;
    const re = or(qe, H.type), ne = or(qe, ie.type);
    if (!re || !ne) return null;
    let Ne = H, me = ie, ve = Ct(re, ne);
    if (!ve) {
      const tr = Ct(ne, re);
      if (!tr)
        return r.warning(`端口类型不兼容：${re.name} → ${ne.name}`), null;
      Ne = ie, me = H, ve = tr;
    }
    const Ce = Dv(q, {
      source: Ne.id,
      sourcePort: ve.sourcePort,
      target: me.id,
      targetPort: ve.targetPort
    }, qe);
    return Ce.issue ? (r.warning(`${Ce.issue.code}: ${Ce.issue.message}`), ee((tr) => [...tr, Ce.issue]), null) : Ce.definition === q ? (r.info("这条连线已经存在"), null) : (ae(Ce.definition), ve);
  }, [qe, ae, q, r]), tn = j(() => {
    const w = vu(q, qe, new Set(o));
    ee(w), w.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${w.length} 个问题，见属性抽屉定位列表`), Y(!0));
  }, [q, qe, o, r]), Zr = j((w) => {
    ae(ln(q, w)), E.includes(w) && ce(E.filter((R) => R !== w));
  }, [ae, q, ce, E]), nn = j((w) => {
    const R = q.nodes.find((ne) => ne.id === w);
    if (!R) return;
    const H = or(qe, R.type);
    if (!H) return;
    const ie = `n${pe.current++}`, re = il(q, R.x + 40, R.y + 40);
    ae({ ...q, nodes: [
      ...q.nodes,
      { ...on(H, ie, re.x, re.y), config: { ...R.config } }
    ] }), ce([ie]);
  }, [qe, ae, q, ce]), bt = j((w) => {
    const R = q.edges.findIndex((H) => `e:${H.source}:${H.sourcePort}>${H.target}:${H.targetPort}` === w);
    R >= 0 && ae(un(q, R));
  }, [ae, q]), le = j((w, R) => {
    const H = q.nodes.find((ve) => ve.id === R.source), ie = q.nodes.find((ve) => ve.id === R.target), re = H && or(qe, H.type), ne = ie && or(qe, ie.type);
    if (!re || !ne) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let Ne = R;
    const me = Ct(re, ne);
    if (me)
      Ne = { ...R, sourcePort: me.sourcePort, targetPort: me.targetPort };
    else {
      const ve = Ct(ne, re);
      if (!ve) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      Ne = {
        source: R.target,
        sourcePort: ve.sourcePort,
        target: R.source,
        targetPort: ve.targetPort
      };
    }
    if (q.edges.some((ve, Ce) => Ce !== w && Fp(ve, Ne))) {
      r.info("这条连线已经存在");
      return;
    }
    ae({
      ...q,
      edges: q.edges.map((ve, Ce) => Ce === w ? Ne : ve)
    });
  }, [qe, ae, q, r]), We = j(() => {
    if (E.length < 2) return;
    const w = q.nodes.find((R) => R.id === W);
    w && ae(cn(
      q,
      Object.fromEntries(E.map((R) => [R, { x: w.x, y: w.y }]))
    ));
  }, [ae, q, W, E]), we = j(() => {
    const w = {
      ...q,
      trigger: Be.current,
      resourceReferences: q.resourceReferences ?? [],
      layout: { ...q.layout, lookbackDays: g }
    }, R = URL.createObjectURL(new Blob(
      [JSON.stringify(w, null, 2)],
      { type: "application/json" }
    )), H = document.createElement("a");
    H.href = R, H.download = `${q.workflowId || "workflow"}.json`, H.click(), URL.revokeObjectURL(R), r.success("设计图 JSON 已导出");
  }, [g, q, r]), Gr = j(async (w) => {
    if (w)
      try {
        const R = Ep(bu(JSON.parse(await w.text())));
        Be.current = R.trigger, b(R), te.current = [], cr.current = [], fe((H) => H + 1), m(Number(R.layout.lookbackDays ?? 1) || 1), ce([]), B(null), ee([]), x(!0), r.success("设计图已导入，请检查后保存");
      } catch (R) {
        r.error(`图导入失败: ${R instanceof Error ? R.message : String(R)}`);
      }
  }, [r, ce]);
  return T ? /* @__PURE__ */ d(Ap, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ C("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ C(cI, { className: "industrial-header", children: [
      /* @__PURE__ */ C("div", { className: "industrial-title", children: [
        /* @__PURE__ */ d(
          O,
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
        /* @__PURE__ */ d(L.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ d(L.Text, { type: "secondary", children: q.name || q.workflowId }),
        S && /* @__PURE__ */ d(rr, { color: "orange", children: "未保存" }),
        Ee && /* @__PURE__ */ d(rr, { color: Ee.error ? "error" : "success", children: Ee.status })
      ] }),
      /* @__PURE__ */ C("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": J,
            onClick: () => ue((w) => !w),
            children: J ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => Y((w) => !w),
            children: "属性"
          }
        ),
        /* @__PURE__ */ d(O, { size: "small", "data-testid": "open-trigger", onClick: () => ze(!0), children: "触发器" }),
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => Je(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: te.current.length === 0,
            onClick: Fe,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: cr.current.length === 0,
            onClick: fr,
            children: "重做"
          }
        ),
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            "data-testid": "designer-align",
            disabled: E.length < 2,
            title: "把选中节点的左边缘对齐到第一个选中节点",
            onClick: We,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(Ee != null && Ee.nodes.some((w) => !!w.error || /fail|error|interrupted/i.test(w.status ?? ""))),
            onClick: Ge,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ d(O, { size: "small", "data-testid": "designer-auto-layout", onClick: mt, children: "自动布局" }),
        /* @__PURE__ */ d(O, { size: "small", "data-testid": "designer-export", onClick: we, children: "导出图" }),
        /* @__PURE__ */ d(O, { size: "small", "data-testid": "designer-import", onClick: () => {
          var w;
          return (w = dr.current) == null ? void 0 : w.click();
        }, children: "导入图" }),
        /* @__PURE__ */ d(
          "input",
          {
            ref: dr,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (w) => {
              var R;
              Gr((R = w.target.files) == null ? void 0 : R[0]), w.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ d(
          qv,
          {
            open: v,
            onOpenChange: y,
            trigger: ["click"],
            menu: {
              items: [
                {
                  key: "fit",
                  label: /* @__PURE__ */ d(
                    O,
                    {
                      type: "text",
                      size: "small",
                      block: !0,
                      "data-testid": "designer-fit",
                      title: "缩放并容纳所有节点",
                      onClick: () => {
                        var w, R;
                        (R = (w = ir.current) == null ? void 0 : w.fitView) == null || R.call(w, { when: "always" }), y(!1);
                      },
                      children: "适应画布"
                    }
                  )
                },
                {
                  key: "center",
                  label: /* @__PURE__ */ d(
                    O,
                    {
                      type: "text",
                      size: "small",
                      block: !0,
                      "data-testid": "designer-center",
                      title: "保持当前缩放并把画布居中",
                      onClick: () => {
                        var w, R;
                        (R = (w = ir.current) == null ? void 0 : w.fitCenter) == null || R.call(w), y(!1);
                      },
                      children: "居中"
                    }
                  )
                }
              ]
            },
            children: /* @__PURE__ */ d(O, { size: "small", "data-testid": "designer-view-menu", children: "视图" })
          }
        ),
        /* @__PURE__ */ d("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ C(U, { size: 4, children: [
          /* @__PURE__ */ d(O, { size: "small", loading: he, onClick: () => void Dr(), children: "保存" }),
          /* @__PURE__ */ d(O, { size: "small", onClick: tn, children: "校验" }),
          /* @__PURE__ */ d(O, { size: "small", loading: he, onClick: () => void Mr(), children: "发布" }),
          /* @__PURE__ */ d(O, { size: "small", type: "primary", loading: he, onClick: () => void X(), children: "运行" })
        ] }),
        /* @__PURE__ */ d(
          ye,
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
        /* @__PURE__ */ d(
          Kr,
          {
            className: "industrial-backfill-input",
            size: "small",
            min: 1,
            max: 365,
            value: g,
            onChange: (w) => {
              m(Number(w) || 1), x(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ C(dI, { className: `industrial-body${J ? "" : " industrial-body--collapsed"}`, children: [
      J ? /* @__PURE__ */ C("aside", { className: "industrial-palette", children: [
        s.length > 0 && /* @__PURE__ */ d(
          ye,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: q.workflowId,
            placeholder: "选择工作流",
            onChange: (w) => void Ze(w),
            options: s.map((w) => ({ value: w.workflowId, label: w.name }))
          }
        ),
        /* @__PURE__ */ d(Ov, { descriptors: n, loading: !1, onAdd: rn })
      ] }) : /* @__PURE__ */ d("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ d(O, { type: "text", size: "small", onClick: () => ue(!0), children: "节点库" }) }),
      /* @__PURE__ */ C("section", { className: "industrial-center", children: [
        F.length > 0 && /* @__PURE__ */ d(
          De,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: F.join("；")
          }
        ),
        /* @__PURE__ */ d(
          Av,
          {
            definition: q,
            catalog: qe,
            selectedId: W,
            selectedIds: E,
            execution: Ee,
            onSelect: (w) => ce(w ? [w] : []),
            onDropNode: Er,
            onCreateEdge: $r,
            onPositions: (w) => ae(cn(q, w)),
            onSelectIds: (w) => ce(w),
            onGraphReady: (w) => {
              ir.current = w;
            },
            onSelectEdge: (w) => B(w),
            onDeleteNodeById: Zr,
            onDuplicateNode: nn,
            onDeleteEdgeById: bt
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ C(
      Cv,
      {
        className: "industrial-properties-drawer",
        title: "节点属性",
        placement: "right",
        width: 420,
        open: A,
        mask: !1,
        getContainer: !1,
        onClose: () => Y(!1),
        children: [
          Ee && /* @__PURE__ */ d(
            De,
            {
              style: { marginBottom: 12 },
              type: Ee.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${Ee.status}`,
              description: /* @__PURE__ */ C(U, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                Ee.error && /* @__PURE__ */ d("span", { children: Ee.error }),
                Ee.executed.length > 0 && /* @__PURE__ */ C("span", { children: [
                  "已执行节点: ",
                  Ee.executed.join(", ")
                ] }),
                Ee.nodes.length > 0 && /* @__PURE__ */ d(
                  Me,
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
                        render: (w, R) => R.error ?? (R.samples.length > 0 ? R.samples.join(", ") : "—")
                      }
                    ]
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ d(
            Kv,
            {
              node: Xe,
              descriptor: Xe ? or(qe, Xe.type) ?? null : null,
              nodes: q.nodes,
              edges: q.edges,
              catalog: qe,
              resources: c,
              issues: Z,
              onApplyConfig: (w) => {
                W && ae($v(q, W, w));
              },
              onDeleteNode: () => {
                W && ae(ln(q, W)), ce([]);
              },
              onDeleteEdge: (w) => ae(un(q, w)),
              onCreateEdge: (w, R) => void $r(w, R),
              onUpdateEdge: le,
              onCreateResource: () => {
                var w;
                return (w = e.navigate) == null ? void 0 : w.call(e, "/industrial/resources");
              },
              selectedEdgeId: V,
              sampleLines: Xe ? Xr[String(((xe = Xe.config) == null ? void 0 : xe.resourceId) ?? ((Ke = Xe.config) == null ? void 0 : Ke.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (w) => ce([w])
            }
          )
        ]
      }
    ),
    Sr && /* @__PURE__ */ d(
      uy,
      {
        open: Sr,
        onClose: () => ze(!1),
        trigger: q.trigger,
        resourceIds: o,
        workflowId: q.workflowId,
        ctx: e,
        onSave: (w) => {
          Be.current = w, ae({ ...q, trigger: w });
        }
      }
    ),
    be && /* @__PURE__ */ d(
      dy,
      {
        open: be,
        onClose: () => Je(!1),
        ctx: e,
        workflowId: q.workflowId,
        resourceId: f,
        lookbackDays: g
      }
    )
  ] });
}
function hI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I(!1), [i, o] = I(""), [l, c] = I(null), [u, f] = I(!1), p = j(async () => {
    try {
      n(Up(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (g) {
      c(g instanceof Error ? g.message : String(g));
    }
  }, [e == null ? void 0 : e.query, r]);
  Re(() => {
    p();
  }, [p]);
  const v = j(async () => {
    var m;
    const g = i.trim();
    if (!g) {
      c("请输入工作流名称");
      return;
    }
    f(!0), c(null);
    try {
      const k = `workflow-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`;
      await r.hubCommand("industrial/save-workflow", {
        ...Rt(k),
        name: g,
        layout: { lookbackDays: 1 }
      }), s(!1), o(""), await p(), (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(k)}`);
    } catch (T) {
      c(T instanceof Error ? T.message : String(T));
    } finally {
      f(!1);
    }
  }, [r, p, i]), y = j((g) => {
    var m;
    (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(g)}`);
  }, [r]);
  return /* @__PURE__ */ C(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ C(U, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ d(L.Title, { level: 4, style: { margin: 0 }, children: "采集工作流" }),
      /* @__PURE__ */ d(O, { type: "primary", onClick: () => s(!0), children: "新建工作流" })
    ] }),
    l && /* @__PURE__ */ d(L.Text, { type: "danger", children: l }),
    /* @__PURE__ */ d(
      Me,
      {
        rowKey: "workflowId",
        dataSource: t,
        pagination: !1,
        columns: [
          {
            title: "ID",
            dataIndex: "workflowId",
            render: (g) => /* @__PURE__ */ d(O, { type: "link", style: { padding: 0 }, onClick: () => y(g), children: g })
          },
          { title: "名称", dataIndex: "name" },
          { title: "版本", dataIndex: "version" },
          {
            title: "操作",
            key: "actions",
            render: (g, m) => /* @__PURE__ */ d(
              O,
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
    /* @__PURE__ */ d(
      _r,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: u,
        onCancel: () => s(!1),
        onOk: () => void v(),
        children: /* @__PURE__ */ C(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(L.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "工作流名称",
              placeholder: "例如：每日设备数据采集",
              value: i,
              onChange: (g) => o(g.target.value ?? "")
            }
          ),
          l && /* @__PURE__ */ d(L.Text, { type: "danger", children: l })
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
}, pI = [
  { value: "filesystem.local", label: "本地目录" },
  { value: "filesystem.unc", label: "Windows UNC 共享" },
  { value: "ftp", label: "FTP 服务器" },
  { value: "sqlserver", label: "SQL Server" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "mysql", label: "MySQL" },
  { value: "sqlite", label: "SQLite" }
], kt = {
  "filesystem.local": "local",
  "filesystem.unc": "local",
  ftp: "local",
  sqlserver: "sqlserver",
  postgresql: "postgresql",
  mysql: "mysql",
  sqlite: "sqlite"
}, xp = {
  sqlserver: { table: "IndustrialRecords" },
  ftp: { port: "21", root: "/" },
  postgresql: { port: "5432" },
  mysql: { port: "3306" }
};
function gI(e) {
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
function vI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I([]), [l, c] = I(et), [u, f] = I(!1), [p, v] = I(null), [y, g] = I(!1), m = j(async () => {
    try {
      const [b, E, N] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(ey(b)), s(Gp(E)), o(ry(N));
    } catch (b) {
      v(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  Re(() => {
    m();
  }, [m]);
  const T = j((b) => {
    const E = (...N) => {
      for (const W of N) {
        const V = b.config[W];
        if (V != null && String(V).trim()) return String(V);
      }
      return "";
    };
    c({
      id: b.id,
      name: b.name,
      type: b.type,
      provider: kt[b.type] ?? b.provider,
      root: E("root", "path"),
      host: E("server", "host", "dataSource", "data_source"),
      database: E("database", "initialCatalog", "initial_catalog", "path"),
      port: E("port"),
      table: E("table"),
      credentialId: b.credentialId ?? "",
      enabled: b.enabled,
      config: b.config
    }), f(!0);
  }, []), k = j(async () => {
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
        provider: kt[l.type] ?? "manual",
        config: gI(l),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: l.credentialId || null,
        enabled: l.enabled
      }), o((E) => E.filter((N) => N.resourceId !== b)), f(!1), c(et), await m();
    } catch (E) {
      v(E instanceof Error ? E.message : String(E));
    } finally {
      g(!1);
    }
  }, [r, l, m]), F = j(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/test-resource", { id: b });
    } catch (E) {
      v(E instanceof Error ? E.message : String(E));
    }
    await m();
  }, [r, m]), z = j(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/delete-resource", { id: b }), await m();
    } catch (E) {
      v(E instanceof Error ? E.message : String(E));
    }
  }, [r, m]), q = new Map(i.map((b) => [b.resourceId, b]));
  return /* @__PURE__ */ C(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ C(U, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ d(L.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ C(U, { children: [
        /* @__PURE__ */ d(O, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ d(O, { type: "primary", onClick: () => {
          const b = xp[et.type] ?? {};
          c({ ...et, ...b, provider: kt[et.type] ?? "manual" }), f(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    p && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: p }),
    /* @__PURE__ */ d(
      Me,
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
            render: (b, E) => {
              const N = q.get(E.id);
              return N ? /* @__PURE__ */ d(L.Text, { type: N.ok ? "success" : "danger", children: N.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (b, E) => /* @__PURE__ */ C(U, { size: 4, children: [
              /* @__PURE__ */ d(O, { size: "small", onClick: () => void F(E.id), children: "测试连接" }),
              /* @__PURE__ */ d(O, { size: "small", onClick: () => T(E), children: "编辑" }),
              /* @__PURE__ */ d(O, { size: "small", danger: !0, onClick: () => void z(E.id), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ d(
      _r,
      {
        open: u,
        title: l.id ? "编辑资源" : "新建资源",
        okText: "保存资源",
        cancelText: "取消",
        confirmLoading: y,
        onCancel: () => f(!1),
        onOk: () => void k(),
        children: /* @__PURE__ */ C(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "资源 ID",
              placeholder: "资源 ID（唯一）",
              value: l.id,
              onChange: (b) => c({ ...l, id: b.target.value })
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "资源名称",
              placeholder: "显示名称",
              value: l.name,
              onChange: (b) => c({ ...l, name: b.target.value })
            }
          ),
          /* @__PURE__ */ d(L.Text, { children: "资源类型" }),
          /* @__PURE__ */ d(U, { wrap: !0, children: pI.map((b) => /* @__PURE__ */ d(
            O,
            {
              size: "small",
              type: l.type === b.value ? "primary" : "default",
              onClick: () => {
                const E = xp[b.value] ?? {};
                c({
                  ...l,
                  type: b.value,
                  provider: kt[b.value] ?? "manual",
                  root: "",
                  host: "",
                  database: "",
                  port: "",
                  table: "",
                  ...E
                });
              },
              children: b.label
            },
            b.value
          )) }),
          (l.type === "filesystem.local" || l.type === "filesystem.unc") && /* @__PURE__ */ d(
            G,
            {
              "aria-label": "目录路径",
              placeholder: l.type === "filesystem.unc" ? "\\\\server\\share" : "/data/csv",
              value: l.root,
              onChange: (b) => c({ ...l, root: b.target.value })
            }
          ),
          l.type === "ftp" && /* @__PURE__ */ C(U, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ d(
              G,
              {
                "aria-label": "FTP 主机",
                placeholder: "FTP 服务器地址",
                value: l.host,
                onChange: (b) => c({ ...l, host: b.target.value })
              }
            ),
            /* @__PURE__ */ C(U, { children: [
              /* @__PURE__ */ d(
                G,
                {
                  "aria-label": "FTP 端口",
                  placeholder: "默认 21（隐式 FTPS 默认 990）",
                  value: l.port,
                  onChange: (b) => c({ ...l, port: b.target.value })
                }
              ),
              /* @__PURE__ */ d(
                G,
                {
                  "aria-label": "FTP 目录",
                  placeholder: "远端目录，例如 /incoming",
                  value: l.root,
                  onChange: (b) => c({ ...l, root: b.target.value })
                }
              )
            ] }),
            /* @__PURE__ */ d(
              ye,
              {
                "aria-label": "FTP 加密方式",
                placeholder: "加密方式",
                showSearch: !0,
                optionFilterProp: "label",
                value: l.config.encryption ?? "explicit",
                onChange: (b) => {
                  const E = b === "implicit" && (!l.port || l.port === "21") ? "990" : b !== "implicit" && l.port === "990" ? "21" : l.port;
                  c({
                    ...l,
                    port: E,
                    config: { ...l.config, encryption: b }
                  });
                },
                options: [
                  { value: "explicit", label: "显式 FTPS（推荐）" },
                  { value: "implicit", label: "隐式 FTPS" },
                  { value: "none", label: "明文 FTP（不安全）" }
                ]
              }
            ),
            /* @__PURE__ */ d(
              ct,
              {
                "aria-label": "允许无效证书",
                checked: l.config.allowInvalidCertificate === "true",
                onChange: (b) => c({
                  ...l,
                  config: { ...l.config, allowInvalidCertificate: b ? "true" : "false" }
                })
              }
            ),
            /* @__PURE__ */ d(L.Text, { type: "secondary", children: "允许无效证书仅用于受控测试环境。" })
          ] }),
          (l.type === "sqlserver" || l.type === "postgresql" || l.type === "mysql") && /* @__PURE__ */ C(U, { children: [
            /* @__PURE__ */ d(
              G,
              {
                "aria-label": "主机或服务器",
                placeholder: "主机 / 服务器",
                value: l.host,
                onChange: (b) => c({ ...l, host: b.target.value })
              }
            ),
            /* @__PURE__ */ d(
              G,
              {
                "aria-label": "数据库",
                placeholder: "数据库",
                value: l.database,
                onChange: (b) => c({ ...l, database: b.target.value })
              }
            ),
            /* @__PURE__ */ d(
              G,
              {
                "aria-label": "端口",
                placeholder: l.type === "mysql" ? "默认 3306" : "默认 5432",
                value: l.port,
                onChange: (b) => c({ ...l, port: b.target.value })
              }
            )
          ] }),
          l.type === "sqlite" && /* @__PURE__ */ d(
            G,
            {
              "aria-label": "数据库文件",
              placeholder: "数据库文件路径",
              value: l.database,
              onChange: (b) => c({ ...l, database: b.target.value })
            }
          ),
          /* @__PURE__ */ d(
            ye,
            {
              "aria-label": "凭证",
              allowClear: !0,
              showSearch: !0,
              optionFilterProp: "label",
              placeholder: "凭证（可选）",
              value: l.credentialId || void 0,
              options: a.map((b) => ({ value: b.id, label: b.name })),
              onChange: (b) => c({ ...l, credentialId: b ?? "" })
            }
          ),
          /* @__PURE__ */ C(U, { children: [
            /* @__PURE__ */ d(
              ct,
              {
                "aria-label": "启用资源",
                checked: l.enabled,
                onChange: (b) => c({ ...l, enabled: b })
              }
            ),
            /* @__PURE__ */ d(L.Text, { children: "启用" })
          ] })
        ] })
      }
    )
  ] });
}
const sl = ["username-password", "domain-account", "api-token"];
function yI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I(sl), [i, o] = I(!1), [l, c] = I(""), [u, f] = I(""), [p, v] = I(sl[0]), [y, g] = I(""), [m, T] = I(""), [k, F] = I(""), [z, q] = I(""), [b, E] = I(""), [N, W] = I(!1), [V, B] = I(null), [Z, ee] = I(!1), he = j(async () => {
    try {
      n(Gp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const x = await r.hubQuery("industrial/credential-types"), M = Array.isArray(x) ? x : Array.isArray(x == null ? void 0 : x.data) ? x.data : [];
      M.length && s(M.map((fe) => fe.kind));
    } catch (x) {
      B(x instanceof Error ? x.message : String(x));
    }
  }, [e == null ? void 0 : e.query, r]);
  Re(() => {
    he();
  }, [he]);
  const D = j(() => {
    c(""), f(""), v(sl[0]), g(""), T(""), F(""), q(""), E(""), W(!1), B(null);
  }, []), J = j(() => {
    D(), o(!0);
  }, [D]), ue = j((x) => {
    D(), c(x.id), f(x.name), a.includes(x.kind) && v(x.kind), W(!0), o(!0);
  }, [a, D]), A = j(() => b.trim() ? b.trim() : p === "api-token" ? z.trim() ? JSON.stringify({ token: z.trim() }) : null : !y.trim() || !m.trim() ? null : JSON.stringify(p === "domain-account" ? { username: y.trim(), password: m.trim(), domain: k.trim() } : { username: y.trim(), password: m.trim() }), [k, p, m, b, z, y]), Y = j(async () => {
    if (!l.trim()) {
      B("请输入凭证 ID");
      return;
    }
    const x = A();
    if (!x) {
      B("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    ee(!0), B(null);
    try {
      N ? await r.hubCommand("industrial/rotate-credential", { id: l, secret: x }) : await r.hubCommand("industrial/save-credential", { id: l, name: u || l, kind: p, secret: x }), o(!1), await he();
    } catch (M) {
      B(M instanceof Error ? M.message : String(M));
    } finally {
      ee(!1);
    }
  }, [A, r, l, p, he, u, N, b]), S = j(async (x) => {
    B(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: x.id }), await he();
    } catch (M) {
      B(M instanceof Error ? M.message : String(M));
    }
  }, [r, he]);
  return /* @__PURE__ */ C(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ C(U, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ d(L.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ d(O, { type: "primary", onClick: J, children: "新建凭证" })
    ] }),
    V && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: V }),
    /* @__PURE__ */ d(
      Me,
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
            render: (x, M) => /* @__PURE__ */ C(U, { children: [
              /* @__PURE__ */ d(O, { size: "small", onClick: () => ue(M), children: "轮换" }),
              /* @__PURE__ */ d(O, { size: "small", danger: !0, onClick: () => void S(M), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ d(
      _r,
      {
        open: i,
        title: N ? "轮换凭证" : "新建凭证",
        okText: N ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: Z,
        onCancel: () => o(!1),
        onOk: () => void Y(),
        children: /* @__PURE__ */ C(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "凭证 ID",
              placeholder: "凭证 ID",
              value: l,
              disabled: N,
              onChange: (x) => c(x.target.value)
            }
          ),
          !N && /* @__PURE__ */ d(
            G,
            {
              "aria-label": "凭证名称",
              placeholder: "显示名称",
              value: u,
              onChange: (x) => f(x.target.value)
            }
          ),
          /* @__PURE__ */ d(
            ye,
            {
              "aria-label": "凭证类型",
              style: { width: "100%" },
              value: p,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: (x) => v(x),
              options: a.map((x) => ({ value: x, label: x }))
            }
          ),
          p === "api-token" ? /* @__PURE__ */ d(
            G.Password,
            {
              "aria-label": "令牌",
              placeholder: "令牌",
              value: z,
              onChange: (x) => q(x.target.value)
            }
          ) : /* @__PURE__ */ C(Tr, { children: [
            /* @__PURE__ */ d(
              G,
              {
                "aria-label": "用户名",
                placeholder: "用户名",
                value: y,
                onChange: (x) => g(x.target.value)
              }
            ),
            /* @__PURE__ */ d(
              G.Password,
              {
                "aria-label": "密码",
                placeholder: "密码",
                value: m,
                onChange: (x) => T(x.target.value)
              }
            ),
            p === "domain-account" && /* @__PURE__ */ d(
              G,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: k,
                onChange: (x) => F(x.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ d(
            G.Password,
            {
              "aria-label": "凭证内容",
              placeholder: "高级：直接提供凭证内容（优先）",
              value: b,
              onChange: (x) => E(x.target.value)
            }
          ),
          V && /* @__PURE__ */ d(L.Text, { type: "danger", children: V })
        ] })
      }
    )
  ] });
}
const mI = 20;
function zl({ page: e, hasNext: r, onPage: t }) {
  return /* @__PURE__ */ C(U, { size: 8, children: [
    /* @__PURE__ */ d(O, { size: "small", disabled: e === 0, onClick: () => t(e - 1), children: "上一页" }),
    /* @__PURE__ */ C(L.Text, { type: "secondary", children: [
      "第 ",
      e + 1,
      " 页"
    ] }),
    /* @__PURE__ */ d(
      O,
      {
        size: "small",
        disabled: !r || e >= mI,
        onClick: () => t(e + 1),
        children: "下一页"
      }
    )
  ] });
}
const Bl = (e, r) => `${e}/page/${r}`, kp = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function bI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [l, c] = I(0), [u, f] = I(null), [p, v] = I(null), [y, g] = I(!1), m = j(async () => {
    try {
      const k = Bl((e == null ? void 0 : e.query) ?? "industrial/execution-center", l), F = iy(await r.hubQuery(k));
      n(F.runs), s(F.deliveries);
    } catch (k) {
      f(k instanceof Error ? k.message : String(k));
    }
  }, [e == null ? void 0 : e.query, r, l]);
  Re(() => {
    m();
  }, [m]);
  const T = j(async (k) => {
    g(!0), f(null), v(null);
    try {
      await r.hubCommand("industrial/retry-failed", {
        deliveryId: k.id,
        targetId: k.targetId
      }), v(`已提交目标 ${k.targetId} 的重试`), await m();
    } catch (F) {
      f(F instanceof Error ? F.message : String(F));
    } finally {
      g(!1);
    }
  }, [r, m]);
  return /* @__PURE__ */ C(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ d(L.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    /* @__PURE__ */ d(
      zl,
      {
        page: l,
        hasNext: t.length > 0 || a.length > 0,
        onPage: c
      }
    ),
    u && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: u }),
    p && /* @__PURE__ */ d(De, { type: "success", showIcon: !0, message: p }),
    i && /* @__PURE__ */ C(U, { children: [
      /* @__PURE__ */ C(L.Text, { type: "secondary", children: [
        "来自采集配置：仅显示工作流 ",
        i,
        " 的运行"
      ] }),
      /* @__PURE__ */ d(O, { size: "small", onClick: () => o(""), children: "显示全部运行" })
    ] }),
    /* @__PURE__ */ d(
      Me,
      {
        rowKey: "id",
        dataSource: i ? t.filter((k) => k.workflowId === i) : t,
        pagination: !1,
        title: () => "采集运行",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", render: (k) => /* @__PURE__ */ d(rr, { color: kp(k), children: k }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (k) => k ?? "—" },
          { title: "错误", dataIndex: "error", render: (k) => k ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ d(
      Me,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        title: () => "交付目标",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "文件 ID", dataIndex: "collectionFileId" },
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (k) => /* @__PURE__ */ d(rr, { color: kp(k), children: k }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (k, F) => F.diagnosis ? /* @__PURE__ */ C(U, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ d(L.Text, { children: F.diagnosis.message }),
              /* @__PURE__ */ d(L.Text, { type: "secondary", children: F.diagnosis.action })
            ] }) : F.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (k, F) => /* @__PURE__ */ C(U, { size: 4, children: [
              /* @__PURE__ */ d(
                O,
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
              /* @__PURE__ */ d(
                O,
                {
                  size: "small",
                  disabled: y || F.status !== "Failed" && F.status !== "Interrupted",
                  onClick: () => void T(F),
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
function _I({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I(0), [i, o] = I(() => {
    const y = new URLSearchParams(window.location.search);
    return { runId: y.get("runId") ?? "", fileId: y.get("fileId") ?? "" };
  }), [l, c] = I(null), u = j(async () => {
    try {
      n(ay(await r.hubQuery(
        Bl((e == null ? void 0 : e.query) ?? "industrial/file-details", a)
      )));
    } catch (y) {
      c(y instanceof Error ? y.message : String(y));
    }
  }, [e == null ? void 0 : e.query, r, a]);
  Re(() => {
    u();
  }, [u]);
  const f = t.filter((y) => (!i.runId || y.runId === i.runId) && (!i.fileId || y.id === i.fileId)), p = !!(i.runId || i.fileId), v = (y) => /* @__PURE__ */ d(
    Me,
    {
      rowKey: "id",
      dataSource: y.deliveries,
      pagination: !1,
      size: "small",
      columns: [
        { title: "目标", dataIndex: "targetId" },
        { title: "状态", dataIndex: "status", render: (g) => /* @__PURE__ */ d(rr, { children: g }) },
        { title: "记录", dataIndex: "records" },
        {
          title: "接受/拒绝/警告",
          key: "counts",
          render: (g, m) => `${m.accepted} / ${m.rejected} / ${m.warnings}`
        },
        {
          title: "原因与下一步",
          key: "diagnosis",
          render: (g, m) => m.diagnosis ? /* @__PURE__ */ C(U, { direction: "vertical", size: 0, children: [
            /* @__PURE__ */ d(L.Text, { children: m.diagnosis.message }),
            /* @__PURE__ */ d(L.Text, { type: "secondary", children: m.diagnosis.action }),
            m.error && /* @__PURE__ */ d(L.Text, { type: "secondary", children: m.error })
          ] }) : m.error ?? "—"
        }
      ]
    }
  );
  return /* @__PURE__ */ C(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ d(L.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    /* @__PURE__ */ d(zl, { page: a, hasNext: t.length > 0, onPage: s }),
    l && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: l }),
    p && /* @__PURE__ */ C(U, { children: [
      /* @__PURE__ */ d(L.Text, { type: "secondary", children: "来自执行记录：仅显示当前页中的指定文件" }),
      /* @__PURE__ */ d(O, { size: "small", onClick: () => o({ runId: "", fileId: "" }), children: "显示全部文件" })
    ] }),
    /* @__PURE__ */ d(
      Me,
      {
        rowKey: "id",
        dataSource: f,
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
const ol = (e) => {
  const r = je(e);
  return Array.isArray(r) ? r : [];
}, wI = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function II({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I([]), [l, c] = I(null), [u, f] = I(""), [p, v] = I(""), [y, g] = I(), [m, T] = I(""), [k, F] = I(!0), [z, q] = I(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [b, E] = I(null), N = j(async () => {
    try {
      n(ol(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), s(ol(await r.hubQuery("industrial/resources"))), o(ol(await r.hubQuery("industrial/credentials")));
    } catch (D) {
      E(D instanceof Error ? D.message : String(D));
    }
  }, [e == null ? void 0 : e.query, r]);
  Re(() => {
    N();
  }, [N]);
  const W = j(() => {
    c({ id: wI(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), f(""), v(""), g(void 0), T(""), F(!0), E(null);
  }, []), V = j((D) => {
    c(D), f(D.name), v(D.endpoint), g(D.credentialId ?? void 0), T(D.group ?? ""), F(D.enabled), E(null);
  }, []), B = j(async () => {
    if (l) {
      if (!u.trim()) {
        E("请输入设备名称");
        return;
      }
      E(null);
      try {
        await r.hubCommand("industrial/save-machine", {
          id: l.id,
          name: u.trim(),
          endpoint: p.trim(),
          credentialId: y ?? null,
          enabled: k,
          group: m.trim() || null
        }), c(null), await N();
      } catch (D) {
        E(D instanceof Error ? D.message : String(D));
      }
    }
  }, [r, y, l, p, k, m, N, u]), Z = j(async (D) => {
    E(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: D.id }), await N();
    } catch (J) {
      E(J instanceof Error ? J.message : String(J));
    }
  }, [r, N]), ee = j(async (D, J) => {
    E(null);
    try {
      await r.hubCommand("industrial/save-machine", {
        id: D.id,
        name: D.name,
        endpoint: D.endpoint,
        credentialId: D.credentialId,
        enabled: J
      }), await N();
    } catch (ue) {
      E(ue instanceof Error ? ue.message : String(ue));
    }
  }, [r, N]), he = j(async (D, J) => {
    E(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: D.id,
        machineId: J || null
      }), await N();
    } catch (ue) {
      E(ue instanceof Error ? ue.message : String(ue));
    }
  }, [r, N]);
  return /* @__PURE__ */ C(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ C(U, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ d(L.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ d(O, { type: "primary", onClick: W, children: "新增设备" })
    ] }),
    /* @__PURE__ */ d(L.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    b && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: b }),
    z && /* @__PURE__ */ C(U, { children: [
      /* @__PURE__ */ C(L.Text, { type: "secondary", children: [
        "来自采集配置：定位设备 ",
        z
      ] }),
      /* @__PURE__ */ d(O, { size: "small", onClick: () => q(""), children: "显示全部设备" })
    ] }),
    /* @__PURE__ */ d(
      Me,
      {
        rowKey: "id",
        dataSource: z ? t.filter((D) => D.id === z) : t,
        pagination: !1,
        columns: [
          { title: "设备", dataIndex: "name" },
          {
            title: "分组",
            dataIndex: "group",
            render: (D) => D || "未分组"
          },
          { title: "台账地址", dataIndex: "endpoint" },
          {
            title: "凭证",
            dataIndex: "credentialId",
            render: (D) => {
              var J;
              return ((J = i.find((ue) => ue.id === D)) == null ? void 0 : J.name) ?? "—";
            }
          },
          {
            title: "启用",
            dataIndex: "enabled",
            render: (D, J) => /* @__PURE__ */ d(
              ct,
              {
                "aria-label": `设备 ${J.name} 启用`,
                checked: D,
                onChange: (ue) => void ee(J, ue)
              }
            )
          },
          { title: "操作", key: "actions", render: (D, J) => /* @__PURE__ */ C(U, { children: [
            /* @__PURE__ */ d(O, { size: "small", onClick: () => V(J), children: "编辑" }),
            /* @__PURE__ */ d(
              O,
              {
                size: "small",
                onClick: () => {
                  window.location.href = `/industrial/bindings?machineId=${encodeURIComponent(J.id)}`;
                },
                children: "采集配置"
              }
            ),
            /* @__PURE__ */ d(O, { size: "small", danger: !0, onClick: () => void Z(J), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ d(L.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ d(
      Me,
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
            render: (D, J) => /* @__PURE__ */ d(
              ye,
              {
                "aria-label": `资源 ${J.name} 的设备`,
                style: { width: 220 },
                showSearch: !0,
                optionFilterProp: "label",
                value: J.machineId ?? void 0,
                allowClear: !0,
                onChange: (ue) => void he(J, ue ?? ""),
                options: t.map((ue) => ({ value: ue.id, label: ue.name }))
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ d(
      _r,
      {
        open: l !== null,
        title: l != null && l.name ? "编辑设备" : "新增设备",
        okText: "保存设备",
        cancelText: "取消",
        onCancel: () => c(null),
        onOk: () => void B(),
        children: /* @__PURE__ */ C(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "设备名称",
              placeholder: "设备名称",
              value: u,
              onChange: (D) => f(D.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "设备分组",
              placeholder: "分组，例如 A车间 / 生产线1",
              value: m,
              onChange: (D) => T(D.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "设备地址",
              placeholder: "台账地址 / IP",
              value: p,
              onChange: (D) => v(D.target.value)
            }
          ),
          /* @__PURE__ */ d(
            ye,
            {
              "aria-label": "设备凭证",
              style: { width: "100%" },
              allowClear: !0,
              placeholder: "凭证（可选）",
              value: y,
              onChange: (D) => g(D),
              options: i.map((D) => ({
                value: D.id,
                label: `${D.name} (${D.kind})`
              }))
            }
          )
        ] })
      }
    )
  ] });
}
const CI = ["filesystem.local", "filesystem.unc"], qI = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql"];
function SI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I(""), [l, c] = I(""), [u, f] = I("csv"), [p, v] = I([]), [y, g] = I(null), [m, T] = I(!1);
  Re(() => {
    (async () => {
      try {
        n(zp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"))), s(jp(await r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes")));
      } catch (b) {
        g(b instanceof Error ? b.message : String(b));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const k = t.filter((b) => CI.includes(b.type)), F = t.filter((b) => qI.some((E) => b.type === E.split(".")[1])), z = kr(
    () => new Map(a.map((b) => [b.nodeTypeId, b])),
    [a]
  ), q = j(async () => {
    var b;
    if (!i.trim()) {
      g("请输入任务名称");
      return;
    }
    if (!l) {
      g("请选择数据来源");
      return;
    }
    if (p.length === 0) {
      g("请至少选择一个目标");
      return;
    }
    T(!0), g(null);
    try {
      const N = `quick-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`, V = `industrial.${t.find((A) => A.id === l).type}`, B = `industrial.reader.${u}`, Z = (A, Y, S, x, M) => ({ id: A, type: Y, config: M, x: S, y: x }), ee = (A, Y) => {
        var M, fe;
        const S = z.get(D[A]), x = z.get(D[Y]);
        return {
          source: A,
          sourcePort: ((M = S.outputs[0]) == null ? void 0 : M.name) ?? "output",
          target: Y,
          targetPort: ((fe = x.inputs[0]) == null ? void 0 : fe.name) ?? "input"
        };
      }, he = [
        Z("src", V, 80, 120, { resourceId: l }),
        Z("read", B, 280, 120, {}),
        ...p.map((A, Y) => Z(
          `sink${Y + 1}`,
          `industrial.sink.${t.find((S) => S.id === A).type}`,
          500,
          80 + Y * 120,
          { targetResourceId: A }
        ))
      ], D = Object.fromEntries(he.map((A) => [A.id, A.type])), J = [ee("src", "read"), ...p.map((A, Y) => ee("read", `sink${Y + 1}`))], ue = {
        ...Rt(N),
        name: i.trim(),
        nodes: he,
        edges: J,
        resourceReferences: [l, ...p],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", ue), await r.hubCommand("industrial/publish-workflow", { workflowId: N }), (b = r.navigate) == null || b.call(r, `/industrial/bindings?workflowId=${encodeURIComponent(N)}`);
    } catch (E) {
      g(E instanceof Error ? E.message : String(E));
    } finally {
      T(!1);
    }
  }, [r, u, z, i, t, l, p]);
  return /* @__PURE__ */ C(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ d(L.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ d(L.Text, { type: "secondary", children: "生成标准工作流，可在设计器中继续修改。" }),
    y && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: y }),
    /* @__PURE__ */ d(
      G,
      {
        "aria-label": "任务名称",
        placeholder: "任务名称",
        value: i,
        onChange: (b) => o(b.target.value)
      }
    ),
    /* @__PURE__ */ C(U, { wrap: !0, children: [
      /* @__PURE__ */ d(
        ye,
        {
          "aria-label": "数据来源",
          style: { width: 260 },
          placeholder: "数据来源",
          value: l || void 0,
          showSearch: !0,
          optionFilterProp: "label",
          onChange: (b) => c(b),
          options: k.map((b) => ({ value: b.id, label: `${b.name} (${b.type})` }))
        }
      ),
      /* @__PURE__ */ d(
        ye,
        {
          "aria-label": "数据格式",
          style: { width: 160 },
          value: u,
          showSearch: !0,
          optionFilterProp: "label",
          onChange: (b) => f(b),
          options: ["csv", "excel", "json"].map((b) => ({ value: b, label: b.toUpperCase() }))
        }
      )
    ] }),
    /* @__PURE__ */ d(
      ye,
      {
        "aria-label": "目标资源 ID 列表",
        mode: "multiple",
        allowClear: !0,
        style: { width: 420 },
        value: p,
        optionFilterProp: "label",
        onChange: (b) => v(b),
        options: F.map((b) => ({
          value: b.id,
          label: `${b.name} (${b.type})`
        }))
      }
    ),
    /* @__PURE__ */ d(O, { type: "primary", loading: m, onClick: () => void q(), children: "创建并发布" })
  ] });
}
function Rp({ value: e, onChange: r, includeFrom: t = !1, testId: n, label: a }) {
  const s = (i, o) => r(e.map((l, c) => c === i ? { ...l, ...o } : l));
  return /* @__PURE__ */ C("div", { "data-testid": n, className: "industrial-kv-editor", children: [
    e.map((i, o) => /* @__PURE__ */ C(U, { wrap: !0, size: 4, children: [
      t && /* @__PURE__ */ d(
        G,
        {
          "aria-label": `${a} 来源 ${o + 1}`,
          placeholder: "来源",
          value: i.from ?? "",
          onChange: (l) => s(o, { from: l.target.value })
        }
      ),
      /* @__PURE__ */ d(
        G,
        {
          "aria-label": `${a} 正则 ${o + 1}`,
          placeholder: "正则，命名组用 value",
          value: i.pattern,
          onChange: (l) => s(o, { pattern: l.target.value })
        }
      ),
      /* @__PURE__ */ d(
        G,
        {
          "aria-label": `${a} 字段 ${o + 1}`,
          placeholder: "字段名",
          value: i.key,
          onChange: (l) => s(o, { key: l.target.value })
        }
      ),
      /* @__PURE__ */ d(
        ye,
        {
          "aria-label": `${a} 必填 ${o + 1}`,
          value: i.required ? "true" : "false",
          options: [{ value: "true", label: "必填" }, { value: "false", label: "可选" }],
          onChange: (l) => s(o, { required: l === "true" })
        }
      ),
      /* @__PURE__ */ d(
        O,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除${a} ${o + 1}`,
          onClick: () => r(e.filter((l, c) => c !== o)),
          children: "删"
        }
      )
    ] }, o)),
    /* @__PURE__ */ C(O, { size: "small", type: "dashed", block: !0, onClick: () => r([...e, { from: "", pattern: "", key: "", required: !0 }]), children: [
      "添加",
      a
    ] }),
    e.some((i) => i.pattern.trim() && !i.key.trim()) && /* @__PURE__ */ d(L.Text, { type: "danger", className: "industrial-editor-error", children: "每条规则都需要字段名" })
  ] });
}
const EI = (e) => {
  const r = je(e);
  return Array.isArray(r) ? r : [];
}, ll = {
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: 12
};
function Ve({ label: e, hint: r, required: t, full: n, children: a }) {
  return /* @__PURE__ */ C("div", { style: n ? { gridColumn: "1 / -1" } : void 0, children: [
    /* @__PURE__ */ C("div", { style: { marginBottom: 4 }, children: [
      /* @__PURE__ */ d(L.Text, { strong: !0, children: e }),
      t && /* @__PURE__ */ d(L.Text, { type: "danger", children: " *" })
    ] }),
    a,
    r && /* @__PURE__ */ d(L.Text, { type: "secondary", style: { display: "block", fontSize: 12, marginTop: 2 }, children: r })
  ] });
}
function ul({ label: e, hint: r, checked: t, onChange: n }) {
  return /* @__PURE__ */ C("div", { style: { display: "flex", alignItems: "flex-start", gap: 8 }, children: [
    /* @__PURE__ */ d(ct, { "aria-label": e, checked: t, onChange: n }),
    /* @__PURE__ */ C("div", { children: [
      /* @__PURE__ */ d(L.Text, { children: e }),
      /* @__PURE__ */ d(L.Text, { type: "secondary", style: { display: "block", fontSize: 12 }, children: r })
    ] })
  ] });
}
const xI = () => ({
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
function kI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I(null), [i, o] = I({}), [l, c] = I(""), [u, f] = I([]), [p, v] = I(""), [y, g] = I("0"), [m, T] = I(""), [k, F] = I({}), [z, q] = I([]), [b, E] = I(""), [N, W] = I(null), [V, B] = I(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [Z, ee] = I(null), he = j(async () => {
    try {
      n(EI(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (A) {
      ee(A instanceof Error ? A.message : String(A));
    }
  }, [e == null ? void 0 : e.query, r]);
  Re(() => {
    he();
  }, [he]);
  const D = j((A) => {
    const Y = A ? { ...A } : xI();
    s(Y), W(null), o({ ...Y.mapping ?? {} }), c((Y.requiredFields ?? []).join(",")), f((Y.metadataRules ?? []).map((x) => ({ ...x })));
    const S = Y.readerOptions;
    v(((S == null ? void 0 : S.extensions) ?? []).join(",")), g(String((S == null ? void 0 : S.skipLines) ?? 0)), T((S == null ? void 0 : S.commentPrefix) ?? ""), F({ ...(S == null ? void 0 : S.columnMap) ?? {} }), q(((S == null ? void 0 : S.contentMetadataRules) ?? []).map((x) => ({ ...x }))), ee(null);
  }, []), J = j(async () => {
    if (a) {
      if (!a.name.trim()) {
        ee("请输入配置名称");
        return;
      }
      ee(null);
      try {
        const A = {};
        for (const [M, fe] of Object.entries(i))
          M.trim() && fe.trim() && (A[M.trim()] = fe.trim());
        const Y = u.map((M, fe) => ({
          from: (M.from ?? "").trim(),
          // Normalize Python-style named groups before validating and storing.
          pattern: M.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: M.key.trim(),
          required: M.required
        })).filter((M) => M.from && M.pattern && M.key);
        Y.forEach((M, fe) => {
          try {
            new RegExp(M.pattern);
          } catch (te) {
            throw new Error(`元数据规则第 ${fe + 1} 行正则无效：${te instanceof Error ? te.message : String(te)}`);
          }
        });
        const S = {};
        for (const [M, fe] of Object.entries(k))
          M.trim() && fe.trim() && (S[M.trim()] = fe.trim());
        const x = z.map((M) => ({
          pattern: M.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: M.key.trim(),
          required: M.required
        })).filter((M) => M.pattern && M.key);
        x.forEach((M, fe) => {
          try {
            new RegExp(M.pattern);
          } catch (te) {
            throw new Error(`内容元数据规则第 ${fe + 1} 行正则无效：${te instanceof Error ? te.message : String(te)}`);
          }
        }), await r.hubCommand("industrial/save-file-profile", {
          id: a.id,
          name: a.name.trim(),
          fileNamePattern: a.fileNamePattern,
          format: a.format,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          enabled: a.enabled,
          mapping: A,
          required: l.split(/[,;]/).map((M) => M.trim()).filter(Boolean),
          directoryPattern: a.directoryPattern,
          datePattern: a.datePattern,
          flat: a.flat,
          metadataRules: Y,
          reader: {
            extensions: p.split(/[,;]/).map((M) => M.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
            commentPrefix: m,
            columnMap: S,
            contentMetadataRules: x
          }
        }), s(null), await he();
      } catch (A) {
        ee(A instanceof Error ? A.message : String(A));
      }
    }
  }, [
    k,
    m,
    z,
    r,
    a,
    p,
    he,
    i,
    u,
    l,
    y
  ]), ue = j(async () => {
    if (a) {
      ee(null), W(null);
      try {
        const A = z.map((S) => ({
          pattern: S.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: S.key.trim(),
          required: S.required
        })).filter((S) => S.pattern && S.key);
        A.forEach((S) => {
          try {
            new RegExp(S.pattern);
          } catch (x) {
            throw new Error(`内容元数据规则正则无效：${x instanceof Error ? x.message : String(x)}`);
          }
        });
        const Y = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `trial-${Date.now()}`;
        await r.hubCommand("industrial/preview-file-profile", {
          requestId: Y,
          sample: b,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
          commentPrefix: m,
          columnMap: k,
          contentMetadataRules: A
        }), W(await r.hubQuery(`industrial/preview-result/${Y}`));
      } catch (A) {
        ee(A instanceof Error ? A.message : String(A));
      }
    }
  }, [k, m, z, r, a, b, y]);
  return /* @__PURE__ */ C(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ C(U, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ d(L.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ d(O, { type: "primary", onClick: () => D(), children: "新建文件配置" })
    ] }),
    Z && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: Z }),
    V && /* @__PURE__ */ C(U, { children: [
      /* @__PURE__ */ C(L.Text, { type: "secondary", children: [
        "来自采集配置：定位格式 ",
        V
      ] }),
      /* @__PURE__ */ d(O, { size: "small", onClick: () => B(""), children: "显示全部格式" })
    ] }),
    /* @__PURE__ */ d(
      Me,
      {
        rowKey: "id",
        dataSource: V ? t.filter((A) => A.id === V) : t,
        pagination: !1,
        columns: [
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (A, Y) => /* @__PURE__ */ d(O, { size: "small", onClick: () => D(Y), children: "编辑" }) }
        ]
      }
    ),
    /* @__PURE__ */ d(
      _r,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        width: 900,
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => s(null),
        onOk: () => void J(),
        styles: { body: { maxHeight: "72vh", overflowY: "auto", paddingRight: 8 } },
        children: a && /* @__PURE__ */ C(U, { direction: "vertical", size: 16, style: { width: "100%" }, children: [
          /* @__PURE__ */ C("div", { children: [
            /* @__PURE__ */ d(L.Title, { level: 5, style: { margin: "0 0 8px" }, children: "基本信息" }),
            /* @__PURE__ */ C("div", { style: ll, children: [
              /* @__PURE__ */ d(Ve, { label: "配置名称", required: !0, children: /* @__PURE__ */ d(
                G,
                {
                  "aria-label": "配置名称",
                  placeholder: "例如：一号线日报 CSV",
                  value: a.name,
                  onChange: (A) => s({ ...a, name: A.target.value })
                }
              ) }),
              /* @__PURE__ */ d(Ve, { label: "文件格式", hint: "选择用哪个读取器解析文件", children: /* @__PURE__ */ d(
                ye,
                {
                  "aria-label": "文件格式",
                  value: a.format,
                  showSearch: !0,
                  optionFilterProp: "label",
                  onChange: (A) => s({ ...a, format: A }),
                  options: [
                    { value: "csv", label: "CSV / 文本" },
                    { value: "excel", label: "Excel" },
                    { value: "json", label: "JSON" }
                  ]
                }
              ) }),
              /* @__PURE__ */ d(Ve, { label: "文件匹配规则", hint: "支持通配符，例如 *.csv、*.log", children: /* @__PURE__ */ d(
                G,
                {
                  "aria-label": "文件匹配规则",
                  placeholder: "*.csv",
                  value: a.fileNamePattern,
                  onChange: (A) => s({ ...a, fileNamePattern: A.target.value })
                }
              ) }),
              /* @__PURE__ */ d(Ve, { label: "分隔符", hint: "CSV 使用；制表符可填 \\t", children: /* @__PURE__ */ d(
                G,
                {
                  "aria-label": "分隔符",
                  placeholder: ",",
                  value: a.delimiter,
                  onChange: (A) => s({ ...a, delimiter: A.target.value })
                }
              ) }),
              /* @__PURE__ */ d(Ve, { label: "编码", hint: "一般保持 utf-8", children: /* @__PURE__ */ d(
                G,
                {
                  "aria-label": "编码",
                  placeholder: "utf-8",
                  value: a.encoding,
                  onChange: (A) => s({ ...a, encoding: A.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ C("div", { style: { display: "flex", gap: 28, flexWrap: "wrap", marginTop: 12 }, children: [
              /* @__PURE__ */ d(
                ul,
                {
                  label: "首行为表头",
                  hint: "关闭后按 Column1、Column2 读取",
                  checked: a.hasHeader,
                  onChange: (A) => s({ ...a, hasHeader: A })
                }
              ),
              /* @__PURE__ */ d(
                ul,
                {
                  label: "单文件模式",
                  hint: "只处理匹配到的单个文件",
                  checked: a.flat,
                  onChange: (A) => s({ ...a, flat: A })
                }
              ),
              /* @__PURE__ */ d(
                ul,
                {
                  label: "启用配置",
                  hint: "停用后绑定不会使用该格式",
                  checked: a.enabled,
                  onChange: (A) => s({ ...a, enabled: A })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ C("div", { children: [
            /* @__PURE__ */ d(L.Title, { level: 5, style: { margin: "0 0 8px" }, children: "文件定位" }),
            /* @__PURE__ */ C("div", { style: ll, children: [
              /* @__PURE__ */ d(Ve, { label: "日期目录模板", hint: "留空则递归扫描来源目录", children: /* @__PURE__ */ d(
                G,
                {
                  "aria-label": "日期目录模板",
                  placeholder: "YYYY-MM-DD",
                  value: a.directoryPattern,
                  onChange: (A) => s({ ...a, directoryPattern: A.target.value })
                }
              ) }),
              /* @__PURE__ */ d(Ve, { label: "日期文件模板", hint: "留空则按文件名中的日期解析", children: /* @__PURE__ */ d(
                G,
                {
                  "aria-label": "日期文件模板",
                  placeholder: "yyyyMMdd-*.csv",
                  value: a.datePattern,
                  onChange: (A) => s({ ...a, datePattern: A.target.value })
                }
              ) }),
              /* @__PURE__ */ d(Ve, { label: "扩展名", hint: "额外识别的扩展名，逗号分隔；例如 .log,.txt", full: !0, children: /* @__PURE__ */ d(
                G,
                {
                  "aria-label": "扩展名",
                  placeholder: ".log,.txt",
                  value: p,
                  onChange: (A) => v(A.target.value)
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ C("div", { children: [
            /* @__PURE__ */ d(L.Title, { level: 5, style: { margin: "0 0 8px" }, children: "解析与字段映射" }),
            /* @__PURE__ */ C(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ d(Ve, { label: "字段映射", hint: "左边填目标字段，右边填文件中的来源字段", children: /* @__PURE__ */ d(
                pl,
                {
                  value: i,
                  onChange: o,
                  testId: "profile-mapping",
                  valueOptions: (N == null ? void 0 : N.columns) ?? []
                }
              ) }),
              /* @__PURE__ */ C("div", { style: ll, children: [
                /* @__PURE__ */ d(Ve, { label: "必填字段", hint: "逗号或分号分隔；缺失时该文件失败", children: /* @__PURE__ */ d(
                  G,
                  {
                    "aria-label": "必填字段",
                    placeholder: "reading,shift",
                    value: l,
                    onChange: (A) => c(A.target.value)
                  }
                ) }),
                /* @__PURE__ */ d(Ve, { label: "跳过行数", hint: "跳过文件头部的说明行", children: /* @__PURE__ */ d(
                  G,
                  {
                    "aria-label": "跳过行数",
                    placeholder: "0",
                    value: y,
                    onChange: (A) => g(A.target.value)
                  }
                ) }),
                /* @__PURE__ */ d(Ve, { label: "注释前缀", hint: "以此前缀开头的行会被忽略", children: /* @__PURE__ */ d(
                  G,
                  {
                    "aria-label": "注释前缀",
                    placeholder: "#",
                    value: m,
                    onChange: (A) => T(A.target.value)
                  }
                ) })
              ] }),
              /* @__PURE__ */ d(Ve, { label: "无表头列映射", hint: "没有表头时，把 Column1、Column2 映射到业务字段", children: /* @__PURE__ */ d(
                pl,
                {
                  value: k,
                  onChange: F,
                  testId: "profile-column-map",
                  valueOptions: (N == null ? void 0 : N.columns) ?? []
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ C("div", { children: [
            /* @__PURE__ */ d(L.Title, { level: 5, style: { margin: "0 0 8px" }, children: "元数据规则" }),
            /* @__PURE__ */ C(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ d(Ve, { label: "路径 / 文件名元数据", hint: "从目录或文件名中提取日期、工单号等", children: /* @__PURE__ */ d(
                Rp,
                {
                  label: "元数据规则",
                  includeFrom: !0,
                  value: u,
                  onChange: f,
                  testId: "profile-metadata-rules"
                }
              ) }),
              /* @__PURE__ */ d(Ve, { label: "内容元数据", hint: "从文件内容行中提取元数据", children: /* @__PURE__ */ d(
                Rp,
                {
                  label: "内容元数据规则",
                  value: z,
                  onChange: q,
                  testId: "profile-content-rules"
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ C("div", { children: [
            /* @__PURE__ */ d(L.Title, { level: 5, style: { margin: "0 0 8px" }, children: "试解析样本" }),
            /* @__PURE__ */ C(U, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
              /* @__PURE__ */ d(L.Text, { type: "secondary", children: "粘贴真实文件样本，使用生产解析器查看前 20 条结果" }),
              /* @__PURE__ */ d(
                G.TextArea,
                {
                  "aria-label": "文件样本",
                  rows: 3,
                  placeholder: "粘贴 CSV / log / txt 样本",
                  value: b,
                  onChange: (A) => E(A.target.value)
                }
              ),
              /* @__PURE__ */ d(O, { size: "small", onClick: () => void ue(), children: "试解析样本" }),
              N && /* @__PURE__ */ C("div", { "data-testid": "profile-trial-result", children: [
                /* @__PURE__ */ C(U, { wrap: !0, children: [
                  /* @__PURE__ */ C(L.Text, { type: "secondary", children: [
                    "前 20 行中解析 ",
                    N.count,
                    " 行，告警 ",
                    N.warnings
                  ] }),
                  /* @__PURE__ */ C(L.Text, { type: "secondary", children: [
                    "推荐列：",
                    (N.columns ?? []).join("、") || "未识别"
                  ] }),
                  N.detectedHasHeader !== a.hasHeader && /* @__PURE__ */ d(O, { size: "small", onClick: () => s({ ...a, hasHeader: !!N.detectedHasHeader }), children: "采用推荐表头" })
                ] }),
                /* @__PURE__ */ d(
                  Me,
                  {
                    rowKey: "__index",
                    size: "small",
                    pagination: !1,
                    dataSource: (N.records ?? []).map((A, Y) => ({ ...A, __index: Y })),
                    columns: [...new Set((N.records ?? []).flatMap((A) => Object.keys(A)))].filter((A) => A !== "__index").map((A) => ({ title: A, dataIndex: A, key: A }))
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
const rt = (e) => {
  const r = je(e);
  return Array.isArray(r) ? r : [];
}, RI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
}), Tp = [
  { title: "机台", dataIndex: "machineId" },
  { title: "文件格式", dataIndex: "fileProfileId" },
  { title: "来源资源", dataIndex: "sourceResourceId" },
  { title: "来源解析", dataIndex: "sourceResolution" },
  { title: "结果", dataIndex: "status" }
];
function TI({ block: e, ctx: r }) {
  var Hl, Wl, Ql, Yl, Jl, Xl, Zl, eu, ru, tu, nu, au, iu, su, ou, lu, uu;
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I([]), [l, c] = I([]), [u, f] = I([]), [p, v] = I([]), [y, g] = I([]), [m, T] = I(), [k, F] = I(1), [z, q] = I("resource-{machine}"), [b, E] = I([]), [N, W] = I(""), [V, B] = I(""), [Z, ee] = I(null), [he, D] = I(""), [J, ue] = I(""), [A, Y] = I(null), [S, x] = I("manual"), [M, fe] = I(""), [te, cr] = I(""), [ir, Nr] = I(""), [dr, Ee] = I(""), [qr, Xr] = I(""), [gr, Sr] = I(""), [ze, be] = I(null), [Je, pe] = I(null), [$e, Be] = I(null), [qe, Xe] = I(1), [ce, Se] = I(0), [Ze, sr] = I(""), [Dr, Mr] = I(0), [X, ae] = I(null), [Fe, fr] = I(null), [vr, Ue] = I(""), [Ge, mt] = I(""), [Er, rn] = I(), [$r, tn] = I(""), [Zr, nn] = I("machine maintenance"), [bt, le] = I(null), [We, we] = I(!1), Gr = Le(null), xe = j(async () => {
    try {
      const h = Ze.trim() ? (e == null ? void 0 : e.query) ?? "industrial/bindings" : Bl((e == null ? void 0 : e.query) ?? "industrial/bindings", Dr);
      n(rt(await r.hubQuery(h)));
      const P = rt(await r.hubQuery("industrial/machines"));
      s(P), v((K) => K.filter((Q) => P.some((Pe) => Pe.id === Q))), o(rt(await r.hubQuery("industrial/file-profiles"))), c(rt(await r.hubQuery("industrial/workflows"))), f(rt(await r.hubQuery("industrial/resources")));
      try {
        Y(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (h) {
      le(h instanceof Error ? h.message : String(h));
    }
  }, [e == null ? void 0 : e.query, Dr, r, Ze]);
  Re(() => {
    xe();
  }, [xe]), Re(() => {
    const h = new URLSearchParams(window.location.search), P = h.get("workflowId");
    P && T(P);
    const K = h.get("machineId");
    K && v((Q) => Q.includes(K) ? Q : [...Q, K]);
  }, []);
  const Ke = (h, P) => `${h}:${P}`, w = kr(
    () => p.flatMap((h) => y.map((P) => Ke(h, P))),
    [p, y]
  ), R = kr(
    () => new Set(gr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean)),
    [gr]
  ), H = kr(
    () => new Set(w.filter((h) => !R.has(h))),
    [w, R]
  ), ie = kr(
    () => [...new Set(a.map((h) => h.group).filter(Boolean))].sort(),
    [a]
  ), re = kr(
    () => a.filter((h) => p.includes(h.id) && (!Ge || h.group === Ge)),
    [Ge, p, a]
  ), ne = j((h) => {
    const P = [...R].filter((Q) => !w.includes(Q)), K = w.filter((Q) => !h.has(Q));
    Sr([.../* @__PURE__ */ new Set([...P, ...K])].join(","));
  }, [w, R]), Ne = j((h, P) => {
    const K = new Set(H), Q = Ke(h, P);
    K.has(Q) ? K.delete(Q) : K.add(Q), ne(K);
  }, [H, ne]), me = j((h) => {
    const P = new Set(H), K = y.every((Q) => P.has(Ke(h, Q)));
    for (const Q of y)
      K ? P.delete(Ke(h, Q)) : P.add(Ke(h, Q));
    ne(P);
  }, [y, H, ne]), ve = j((h) => {
    const P = new Set(H), K = re.every((Q) => P.has(Ke(Q.id, h)));
    for (const Q of re)
      K ? P.delete(Ke(Q.id, h)) : P.add(Ke(Q.id, h));
    ne(P);
  }, [H, ne, re]), Ce = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, tr = j((h) => {
    ae({ ...h }), Ue(Object.entries(h.parameters ?? {}).map(([P, K]) => `${P}=${K}`).join(";")), le(null);
  }, []), lv = j(async () => {
    var h, P, K, Q, Pe;
    if (X) {
      we(!0), le(null);
      try {
        await r.hubCommand("industrial/save-binding", {
          id: X.id,
          name: X.name,
          workflowId: X.workflowId,
          workflowVersion: Number(X.workflowVersion) || 1,
          machineId: X.machineId,
          fileProfileId: X.fileProfileId,
          fileProfileVersion: Number(X.fileProfileVersion) || 0,
          sourceResourceId: X.sourceResourceId,
          targetResourceIds: X.targetResourceIds ?? [],
          triggerKind: ((h = X.trigger) == null ? void 0 : h.kind) ?? "manual",
          cron: ((P = X.trigger) == null ? void 0 : P.cron) ?? null,
          eventName: ((K = X.trigger) == null ? void 0 : K.eventName) ?? null,
          timezone: ((Pe = (Q = X.trigger) == null ? void 0 : Q.config) == null ? void 0 : Pe.timezone) ?? null,
          parameters: Object.fromEntries(vr.split(";").map((se) => se.split("=")).filter((se) => se.length === 2 && se[0].trim() && se[1].trim()).map((se) => [se[0].trim(), se[1].trim()])),
          enabled: X.enabled
        }), ae(null), await xe();
      } catch (se) {
        le(se instanceof Error ? se.message : String(se));
      } finally {
        we(!1);
      }
    }
  }, [vr, r, X, xe]), Ul = j(async (h) => {
    if (!Er || !/^\d{4}-\d{2}-\d{2}$/.test($r)) {
      le("请选择绑定并输入 yyyy-MM-dd 日期");
      return;
    }
    we(!0), le(null);
    try {
      await r.hubCommand(h, {
        bindingId: Er,
        date: $r,
        reason: Zr
      }), await xe();
    } catch (P) {
      le(P instanceof Error ? P.message : String(P));
    } finally {
      we(!1);
    }
  }, [r, xe, Er, $r, Zr]), Gl = () => {
    if (S !== "schedule") return null;
    const h = M.trim().split(/\s+/).filter(Boolean);
    if (h.length < 5 || h.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      te.trim() && new Intl.DateTimeFormat("en-US", { timeZone: te.trim() });
    } catch {
      return `无效的时区：${te}`;
    }
    return null;
  }, _t = j(() => ({
    machineIds: p,
    fileProfileIds: y,
    workflowId: m,
    workflowVersion: k,
    sourceResourcePattern: z,
    targetResourceIds: b,
    triggerKind: S,
    cron: M || null,
    timezone: te || null,
    parameters: Object.fromEntries(qr.split(";").map((h) => h.split("=")).filter((h) => h.length === 2 && h[0].trim() && h[1].trim()).map((h) => [h[0].trim(), h[1].trim()])),
    exclusions: gr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean),
    // Explicit relation set: only checked matrix cells become bindings.
    combinations: [...H].map((h) => {
      const [P, K] = h.split(":");
      return { machineId: P, fileProfileId: K };
    })
  }), [
    M,
    gr,
    p,
    y,
    qr,
    H,
    z,
    b,
    te,
    S,
    k,
    m
  ]), wt = j(async (h, P = !1) => {
    var se;
    const K = JSON.stringify(h);
    if (P && ((se = Gr.current) == null ? void 0 : se.signature) === K)
      return be(Gr.current.report), Gr.current.report;
    const Q = Ce();
    await r.hubCommand("industrial/preview-combinations", { ...h, requestId: Q });
    const Pe = await r.hubQuery(`industrial/preview-result/${Q}`);
    return Gr.current = { signature: K, report: Pe }, be(Pe), Pe;
  }, [r]), uv = j(async () => {
    var K, Q, Pe;
    if (!m || p.length === 0 || y.length === 0 || b.length === 0) {
      le("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const h = Gl();
    if (h) {
      le(h);
      return;
    }
    const P = _t();
    we(!0), le(null);
    try {
      const se = await wt(P, !0);
      if ((((K = se == null ? void 0 : se.errors) == null ? void 0 : K.length) ?? 0) > 0 || (((Q = se == null ? void 0 : se.missing) == null ? void 0 : Q.length) ?? 0) > 0 || (((Pe = se == null ? void 0 : se.conflicts) == null ? void 0 : Pe.length) ?? 0) > 0) {
        le("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((se == null ? void 0 : se.create) ?? 0) === 0) {
        le("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      fr({ payload: P, report: se });
    } catch (se) {
      le(se instanceof Error ? se.message : String(se));
    } finally {
      we(!1);
    }
  }, [_t, p, y, wt, b, m]), cv = j(async () => {
    if (Fe) {
      we(!0), le(null);
      try {
        await r.hubCommand("industrial/create-combinations", Fe.payload), fr(null), await xe();
      } catch (h) {
        le(h instanceof Error ? h.message : String(h));
      } finally {
        we(!1);
      }
    }
  }, [r, xe, Fe]), dv = j(async (h, P) => {
    we(!0), le(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: h.id, enabled: P }), await xe();
    } catch (K) {
      le(K instanceof Error ? K.message : String(K));
    } finally {
      we(!1);
    }
  }, [r, xe]), Kl = j(async (h, P) => {
    we(!0), le(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: h.id,
        lookbackDays: P
      }), Y(await r.hubQuery("industrial/binding-status"));
    } catch (K) {
      le(K instanceof Error ? K.message : String(K));
    } finally {
      we(!1);
    }
  }, [r]), fv = j(async () => {
    we(!0), le(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: ir }), Nr(""), await xe();
    } catch (h) {
      le(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [r, xe, ir]), hv = j(async () => {
    we(!0), le(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: dr }), Ee(""), await xe();
    } catch (h) {
      le(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [r, xe, dr]), an = j(async (h, P) => {
    if (P) {
      we(!0), le(null);
      try {
        const K = h === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${h}`;
        await r.hubCommand(K, { xlsx: await RI(P) }), await xe();
      } catch (K) {
        le(K instanceof Error ? K.message : String(K));
      } finally {
        we(!1);
      }
    }
  }, [r, xe]), pv = j(async () => {
    const h = Gl();
    if (h) {
      le(h);
      return;
    }
    we(!0), le(null);
    try {
      await wt(_t(), !0);
    } catch (P) {
      le(P instanceof Error ? P.message : String(P));
    } finally {
      we(!1);
    }
  }, [_t, wt]), gv = j(async () => {
    we(!0), le(null);
    try {
      const h = Ce();
      await r.hubCommand("industrial/preview-import", { csv: dr, requestId: h }), pe(await r.hubQuery(`industrial/preview-result/${h}`));
    } catch (h) {
      le(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [r, dr]), vv = j(async () => {
    we(!0), le(null);
    try {
      const h = t.filter((P) => P.workflowId === m).map((P) => P.id);
      await r.hubCommand("industrial/upgrade-binding-version", { ids: h, version: qe }), await xe();
    } catch (h) {
      le(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [t, r, xe, qe, m]), yv = j(async () => {
    we(!0), le(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: N }), W(""), await xe();
    } catch (h) {
      le(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [r, N, xe]), mv = j(async () => {
    le(null);
    try {
      const h = await r.hubQuery("industrial/export-config"), P = (h == null ? void 0 : h.data) ?? h, K = JSON.stringify(P, null, 2);
      B(K), ee(P);
      const Q = new Blob([K], { type: "application/json" }), Pe = window.URL.createObjectURL(Q), se = document.createElement("a");
      se.href = Pe, se.download = `gocordis-industrial-config-v${(P == null ? void 0 : P.formatVersion) ?? 1}.json`, se.click(), window.URL.revokeObjectURL(Pe);
    } catch (h) {
      le(h instanceof Error ? h.message : String(h));
    }
  }, [r]), Vl = (h) => {
    const P = {};
    for (const K of h.split(/[\n,;]/)) {
      const [Q, Pe] = K.split("=").map((se) => se == null ? void 0 : se.trim());
      Q && Pe && (P[Q] = Pe);
    }
    return P;
  }, bv = j(async (h) => {
    if (h) {
      le(null);
      try {
        const P = await h.text();
        B(P), ee(JSON.parse(P));
      } catch (P) {
        le(P instanceof Error ? P.message : String(P));
      }
    }
  }, []), _v = j(async () => {
    we(!0), le(null), Be(null);
    try {
      const h = JSON.parse(V), P = Vl(he), K = Vl(J);
      Object.keys(P).length > 0 && (h.resourceMap = { ...h.resourceMap ?? {}, ...P }), Object.keys(K).length > 0 && (h.credentialMap = { ...h.credentialMap ?? {}, ...K });
      const Q = Ce();
      await r.hubCommand("industrial/import-config", { ...h, requestId: Q }), Be(await r.hubQuery(`industrial/preview-result/${Q}`)), await xe();
    } catch (h) {
      le(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [r, J, xe, V, he]);
  return /* @__PURE__ */ C(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ C(L.Title, { level: 4, style: { margin: 0 }, children: [
      "采集任务绑定",
      /* @__PURE__ */ d(O, { type: "link", href: "/industrial/wizard", style: { marginLeft: 12, fontSize: 13 }, children: "快速创建采集任务" })
    ] }),
    bt && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: bt }),
    /* @__PURE__ */ C(U, { wrap: !0, children: [
      /* @__PURE__ */ d(
        O,
        {
          size: "small",
          type: ce === 0 ? "primary" : "default",
          onClick: () => Se(0),
          children: "1 配置与关系"
        }
      ),
      /* @__PURE__ */ d(
        O,
        {
          size: "small",
          type: ce === 1 ? "primary" : "default",
          onClick: () => Se(1),
          children: "2 预览并创建"
        }
      ),
      /* @__PURE__ */ d(
        O,
        {
          size: "small",
          type: ce === 3 ? "primary" : "default",
          onClick: () => Se(3),
          children: "3 批量导入"
        }
      ),
      /* @__PURE__ */ d(
        O,
        {
          size: "small",
          type: ce === 2 ? "primary" : "default",
          onClick: () => Se(2),
          children: "4 已建立绑定"
        }
      )
    ] }),
    /* @__PURE__ */ C("div", { hidden: ce !== 0, children: [
      /* @__PURE__ */ d(L.Title, { level: 5, style: { margin: 0 }, children: "1. 选择采集配置" }),
      /* @__PURE__ */ C(U, { wrap: !0, children: [
        /* @__PURE__ */ d(
          ye,
          {
            "aria-label": "选择工作流",
            placeholder: "选择已发布工作流",
            value: m || void 0,
            style: { minWidth: 240 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => {
              T(h);
              const P = l.find((K) => K.workflowId === h);
              P && F(Number(P.version) || 1);
            },
            options: l.map((h) => ({
              value: h.workflowId,
              label: `${h.name} (v${h.version})`
            }))
          }
        ),
        /* @__PURE__ */ d(
          ye,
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
        /* @__PURE__ */ d(
          ye,
          {
            "aria-label": "选择文件格式",
            mode: "multiple",
            allowClear: !0,
            placeholder: "选择文件格式",
            value: y,
            style: { minWidth: 260 },
            optionFilterProp: "label",
            onChange: (h) => g(h),
            options: i.map((h) => ({ value: h.id, label: h.name }))
          }
        )
      ] }),
      /* @__PURE__ */ d(L.Text, { type: "secondary", children: "日常配置请使用上方选择器；下方原始 ID 字段保留给批量粘贴与兼容导入。" }),
      /* @__PURE__ */ C(L.Text, { type: "secondary", children: [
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
      /* @__PURE__ */ C(U, { wrap: !0, children: [
        /* @__PURE__ */ d(
          ye,
          {
            "aria-label": "维护绑定",
            allowClear: !0,
            placeholder: "选择绑定以管理业务日期",
            value: Er,
            style: { minWidth: 220 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => rn(h ?? void 0),
            options: t.map((h) => ({ value: h.id, label: `${h.name} (${h.id})` }))
          }
        ),
        /* @__PURE__ */ d(
          G,
          {
            "aria-label": "维护日期",
            placeholder: "yyyy-MM-dd",
            value: $r,
            onChange: (h) => tn(h.target.value)
          }
        ),
        /* @__PURE__ */ d(
          G,
          {
            "aria-label": "维护原因",
            value: Zr,
            onChange: (h) => nn(h.target.value)
          }
        ),
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            loading: We,
            onClick: () => void Ul("industrial/mark-date-maintenance"),
            children: "标记维护日"
          }
        ),
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            loading: We,
            onClick: () => void Ul("industrial/reopen-date"),
            children: "重开日期"
          }
        )
      ] }),
      /* @__PURE__ */ d(L.Title, { level: 5, style: { margin: 0 }, children: "2. 设备 × 格式关系（显式组合）" }),
      /* @__PURE__ */ d(L.Text, { type: "secondary", children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
      /* @__PURE__ */ C(U, { wrap: !0, children: [
        /* @__PURE__ */ d(
          ye,
          {
            "aria-label": "设备分组筛选",
            allowClear: !0,
            placeholder: "全部设备分组",
            value: Ge || void 0,
            style: { width: 200 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => mt(h ?? ""),
            options: ie.map((h) => ({ value: h, label: h }))
          }
        ),
        /* @__PURE__ */ d(O, { size: "small", disabled: !Ge, onClick: () => mt(""), children: "清除分组" }),
        /* @__PURE__ */ d(O, { size: "small", onClick: () => ne(new Set(w)), children: "全选关系" }),
        /* @__PURE__ */ d(O, { size: "small", onClick: () => ne(/* @__PURE__ */ new Set()), children: "清空关系" })
      ] }),
      /* @__PURE__ */ d("div", { "data-testid": "binding-relation-matrix", children: /* @__PURE__ */ d(
        Me,
        {
          size: "small",
          bordered: !0,
          rowKey: "id",
          pagination: !1,
          dataSource: re,
          scroll: { x: "max-content" },
          onRow: (h) => ({ "data-testid": `relation-row-${h.id}` }),
          columns: [
            {
              title: "设备 / 格式",
              key: "machine",
              width: 260,
              render: (h, P) => /* @__PURE__ */ C(U, { size: 4, children: [
                /* @__PURE__ */ d(
                  O,
                  {
                    size: "small",
                    type: "text",
                    "aria-label": `${P.name} 整行切换`,
                    onClick: () => me(P.id),
                    children: "整行"
                  }
                ),
                /* @__PURE__ */ d("span", { children: P.name }),
                /* @__PURE__ */ C(L.Text, { type: "secondary", children: [
                  "(",
                  P.group || "未分组",
                  ")"
                ] })
              ] })
            },
            ...y.map((h) => {
              var P, K;
              return {
                key: h,
                align: "center",
                title: /* @__PURE__ */ C(U, { direction: "vertical", size: 2, children: [
                  /* @__PURE__ */ d(
                    cu,
                    {
                      "aria-label": `全选文件格式 ${((P = i.find((Q) => Q.id === h)) == null ? void 0 : P.name) ?? h}`,
                      checked: re.length > 0 && re.every((Q) => H.has(Ke(Q.id, h))),
                      indeterminate: re.some((Q) => H.has(Ke(Q.id, h))) && !re.every((Q) => H.has(Ke(Q.id, h))),
                      onChange: () => ve(h)
                    }
                  ),
                  /* @__PURE__ */ d("span", { children: ((K = i.find((Q) => Q.id === h)) == null ? void 0 : K.name) ?? h })
                ] }),
                render: (Q, Pe) => {
                  var se;
                  return /* @__PURE__ */ d(
                    cu,
                    {
                      "aria-label": `${Pe.name} 使用 ${((se = i.find((wv) => wv.id === h)) == null ? void 0 : se.name) ?? h}`,
                      checked: H.has(Ke(Pe.id, h)),
                      onChange: () => Ne(Pe.id, h)
                    }
                  );
                }
              };
            })
          ]
        }
      ) }),
      /* @__PURE__ */ d(L.Title, { level: 5, style: { margin: 0 }, children: "3. 采集流程与参数" }),
      /* @__PURE__ */ d(du, { size: "small", items: [{
        key: "advanced-ids",
        label: "高级：原始 ID 与批量字段（兼容/粘贴）",
        children: /* @__PURE__ */ C(U, { wrap: !0, children: [
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "工作流 ID",
              placeholder: "工作流 ID",
              value: m ?? "",
              onChange: (h) => T(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            Kr,
            {
              "aria-label": "模板版本",
              min: 1,
              value: k,
              onChange: (h) => F(Number(h) || 1)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "机台 ID 列表",
              placeholder: "机台 ID，逗号分隔",
              value: p.join(","),
              onChange: (h) => v(h.target.value.split(",").map((P) => P.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "文件配置 ID 列表",
              placeholder: "文件配置 ID，逗号分隔",
              value: y.join(","),
              onChange: (h) => g(h.target.value.split(",").map((P) => P.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "目标资源 ID 列表",
              placeholder: "目标资源 ID，逗号分隔",
              value: b.join(","),
              onChange: (h) => E(h.target.value.split(",").map((P) => P.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ d(
            ye,
            {
              "aria-label": "绑定触发策略",
              style: { width: 120 },
              value: S,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: x,
              options: [{ value: "manual", label: "手动" }, { value: "schedule", label: "定时" }]
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "绑定 Cron",
              placeholder: "cron（定时策略）",
              value: M,
              onChange: (h) => fe(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "绑定时区",
              placeholder: "时区（可选，如 Asia/Shanghai）",
              value: te,
              onChange: (h) => cr(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "来源资源模板",
              placeholder: "来源资源模板，{machine} 占位符",
              value: z,
              onChange: (h) => q(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "运行参数",
              placeholder: "运行参数，如 lookbackDays=7;shift=day",
              value: qr,
              onChange: (h) => Xr(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "例外规则",
              placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
              value: gr,
              onChange: (h) => Sr(h.target.value)
            }
          )
        ] })
      }] })
    ] }),
    /* @__PURE__ */ C("div", { hidden: ce !== 1, children: [
      /* @__PURE__ */ d(L.Title, { level: 5, style: { margin: 0 }, children: "4. 预览并创建" }),
      /* @__PURE__ */ C(U, { wrap: !0, children: [
        /* @__PURE__ */ d(O, { size: "small", onClick: () => {
          v(a.map((h) => h.id)), g(i.map((h) => h.id));
        }, children: "全选范围" }),
        /* @__PURE__ */ d(O, { size: "small", onClick: () => {
          Sr([...R].filter((h) => !w.includes(h)).join(",")), v([]), g([]);
        }, children: "清空范围" })
      ] }),
      /* @__PURE__ */ C(U, { wrap: !0, children: [
        /* @__PURE__ */ d(O, { type: "primary", loading: We, onClick: () => void uv(), children: "生成绑定" }),
        /* @__PURE__ */ d(O, { loading: We, onClick: () => void pv(), children: "预览绑定" })
      ] }),
      ze && /* @__PURE__ */ d(
        De,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "binding-preview-report",
          message: `批量预览：${ze.total} 组合，创建 ${ze.create}`,
          description: `冲突 ${((Hl = ze.conflicts) == null ? void 0 : Hl.length) ?? 0}；缺失 ${((Wl = ze.missing) == null ? void 0 : Wl.length) ?? 0}；错误 ${((Ql = ze.errors) == null ? void 0 : Ql.length) ?? 0}`
        }
      ),
      ((Yl = ze == null ? void 0 : ze.items) == null ? void 0 : Yl.length) > 0 && /* @__PURE__ */ d(
        Me,
        {
          rowKey: "bindingId",
          size: "small",
          pagination: !1,
          "data-testid": "binding-preview-items",
          dataSource: ze.items,
          columns: Tp
        }
      ),
      Je && /* @__PURE__ */ d(
        De,
        {
          type: (Jl = Je.errors) != null && Jl.length ? "warning" : "success",
          showIcon: !0,
          "data-testid": "import-preview-report",
          message: `导入预览：${Je.valid ?? 0}/${Je.total ?? 0} 行有效`,
          description: (Je.errors ?? []).map((h, P) => /* @__PURE__ */ C("div", { "data-testid": `import-error-row-${h.row}`, children: [
            "第 ",
            h.row,
            " 行：",
            h.message
          ] }, P))
        }
      )
    ] }),
    /* @__PURE__ */ d("div", { hidden: ce !== 2, children: /* @__PURE__ */ C(U, { wrap: !0, children: [
      /* @__PURE__ */ d(
        Kr,
        {
          "aria-label": "升级到模板版本",
          min: 1,
          value: qe,
          onChange: (h) => Xe(Number(h) || 1)
        }
      ),
      /* @__PURE__ */ d(O, { loading: We, onClick: () => void vv(), children: "升级当前工作流绑定版本" })
    ] }) }),
    /* @__PURE__ */ C("div", { hidden: ce !== 3, children: [
      /* @__PURE__ */ d(L.Title, { level: 5, style: { margin: 0 }, children: "批量导入机台（CSV）" }),
      /* @__PURE__ */ d(
        G.TextArea,
        {
          "aria-label": "机台 CSV",
          rows: 4,
          value: N,
          placeholder: "id,name,endpoint,credentialId,group",
          onChange: (h) => W(h.target.value)
        }
      ),
      /* @__PURE__ */ d(O, { loading: We, onClick: () => void yv(), children: "导入机台" }),
      /* @__PURE__ */ d(du, { size: "small", items: [{
        key: "advanced-imports",
        label: "更多批量导入：文件格式、采集绑定、Excel 与配置包",
        children: /* @__PURE__ */ C(U, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            G.TextArea,
            {
              "aria-label": "文件配置 CSV",
              rows: 3,
              value: ir,
              placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
              onChange: (h) => Nr(h.target.value)
            }
          ),
          /* @__PURE__ */ d(O, { loading: We, onClick: () => void fv(), children: "导入文件配置" }),
          /* @__PURE__ */ d(
            G.TextArea,
            {
              "aria-label": "绑定 CSV",
              rows: 3,
              value: dr,
              placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
              onChange: (h) => Ee(h.target.value)
            }
          ),
          /* @__PURE__ */ d(O, { loading: We, onClick: () => void gv(), children: "预览导入" }),
          /* @__PURE__ */ d(O, { loading: We, onClick: () => void hv(), children: "导入采集绑定" }),
          /* @__PURE__ */ d(L.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
          /* @__PURE__ */ C(U, { wrap: !0, children: [
            /* @__PURE__ */ d(
              It,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "机台 Excel 文件",
                beforeUpload: (h) => (an("machines", h), !1),
                children: /* @__PURE__ */ d(O, { children: "机台 Excel" })
              }
            ),
            /* @__PURE__ */ d(
              It,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "文件配置 Excel 文件",
                beforeUpload: (h) => (an("profiles", h), !1),
                children: /* @__PURE__ */ d(O, { children: "文件配置 Excel" })
              }
            ),
            /* @__PURE__ */ d(
              It,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "绑定 Excel 文件",
                beforeUpload: (h) => (an("bindings", h), !1),
                children: /* @__PURE__ */ d(O, { children: "采集绑定 Excel" })
              }
            )
          ] }),
          /* @__PURE__ */ d(L.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
          /* @__PURE__ */ C(U, { wrap: !0, children: [
            /* @__PURE__ */ d(O, { onClick: () => void mv(), children: "导出配置" }),
            /* @__PURE__ */ d(O, { loading: We, onClick: () => void _v(), children: "导入配置" }),
            /* @__PURE__ */ d(
              It,
              {
                accept: ".json,application/json",
                showUploadList: !1,
                "aria-label": "上传配置文件",
                beforeUpload: (h) => (bv(h), !1),
                children: /* @__PURE__ */ d(O, { children: "上传配置文件" })
              }
            )
          ] }),
          $e && /* @__PURE__ */ d(
            De,
            {
              type: "warning",
              showIcon: !0,
              "data-testid": "config-import-report",
              message: `配置导入：工作流 ${$e.workflows ?? 0} · 机台 ${$e.machines ?? 0} · 资源 ${$e.resources ?? 0} · 绑定 ${$e.bindings ?? 0}`,
              description: $e.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : $e.message
            }
          ),
          (Z == null ? void 0 : Z.dependencies) && /* @__PURE__ */ d(
            De,
            {
              type: "info",
              showIcon: !0,
              "data-testid": "package-dependencies",
              message: `配置包 v${Z.formatVersion ?? 1} · ${Z.dependencies.length} 项依赖`,
              description: Z.dependencies.map((h, P) => /* @__PURE__ */ C("div", { children: [
                h.kind,
                ": ",
                h.id,
                h.version ? ` @ ${h.version}` : ""
              ] }, P))
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "资源 ID 映射",
              placeholder: "旧资源ID=新资源ID，逗号或换行分隔",
              value: he,
              onChange: (h) => D(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "凭证别名映射",
              placeholder: "旧凭证ID=新凭证ID",
              value: J,
              onChange: (h) => ue(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G.TextArea,
            {
              "aria-label": "配置包",
              rows: 5,
              value: V,
              placeholder: "导出后可跨环境导入；资源 ID 需自行映射",
              onChange: (h) => B(h.target.value)
            }
          )
        ] })
      }] })
    ] }),
    /* @__PURE__ */ C("div", { hidden: ce !== 2, children: [
      /* @__PURE__ */ d(L.Title, { level: 5, style: { margin: 0 }, children: "5. 已建立的采集配置" }),
      /* @__PURE__ */ C(L.Text, { type: "secondary", children: [
        "全局诊断：最近 ",
        ((Xl = A == null ? void 0 : A.runs) == null ? void 0 : Xl.length) ?? 0,
        " 次运行， 失败交付 ",
        ((A == null ? void 0 : A.deliveries) ?? []).filter((h) => h.status === "Failed").length,
        " 条（不按绑定归属拆分）"
      ] }),
      /* @__PURE__ */ d(
        zl,
        {
          page: Dr,
          hasNext: !Ze.trim() && t.length > 0,
          onPage: Mr
        }
      ),
      /* @__PURE__ */ d(
        G,
        {
          "aria-label": "绑定筛选",
          placeholder: "按绑定名称/ID筛选",
          value: Ze,
          onChange: (h) => {
            sr(h.target.value), Mr(0);
          }
        }
      ),
      /* @__PURE__ */ d(
        Me,
        {
          rowKey: "id",
          dataSource: t.filter((h) => {
            const P = Ze.trim().toLocaleLowerCase();
            return P ? [
              h.id,
              h.name,
              h.machineId,
              h.fileProfileId,
              h.workflowId,
              h.workflowVersion,
              h.sourceResourceId,
              ...h.targetResourceIds ?? [],
              ...Object.entries(h.parameters ?? {}).flatMap(([K, Q]) => [K, String(Q)]),
              h.enabled ? "恢复" : "暂停"
            ].some((K) => String(K ?? "").toLocaleLowerCase().includes(P)) : !0;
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
            { title: "运行参数", key: "parameters", render: (h, P) => /* @__PURE__ */ d("span", { "data-testid": `binding-parameters-${P.id}`, children: Object.entries(P.parameters ?? {}).map(([K, Q]) => `${K}=${Q}`).join(";") || "—" }) },
            { title: "状态", dataIndex: "enabled", render: (h, P) => /* @__PURE__ */ C(U, { children: [
              /* @__PURE__ */ d(O, { size: "small", onClick: () => tr(P), children: "编辑" }),
              /* @__PURE__ */ d(O, { size: "small", onClick: () => void dv(P, !P.enabled), children: P.enabled ? "暂停" : "恢复" }),
              /* @__PURE__ */ d(O, { size: "small", onClick: () => void Kl(P, 7), children: "补采 7 天" }),
              /* @__PURE__ */ d(O, { size: "small", onClick: () => void Kl(P, 1), children: "运行" })
            ] }) },
            { title: "关联对象", key: "links", render: (h, P) => /* @__PURE__ */ C(U, { size: 2, children: [
              /* @__PURE__ */ d(O, { size: "small", onClick: () => {
                window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(P.workflowId)}`;
              }, children: "流程" }),
              /* @__PURE__ */ d(O, { size: "small", onClick: () => {
                window.location.href = `/industrial/machines?machineId=${encodeURIComponent(P.machineId)}`;
              }, children: "设备" }),
              /* @__PURE__ */ d(O, { size: "small", onClick: () => {
                window.location.href = `/industrial/file-profiles?profileId=${encodeURIComponent(P.fileProfileId)}`;
              }, children: "格式" }),
              /* @__PURE__ */ d(O, { size: "small", onClick: () => {
                window.location.href = `/industrial/executions?workflowId=${encodeURIComponent(P.workflowId)}`;
              }, children: "诊断" })
            ] }) },
            { title: "排障", key: "diagnostics", render: (h, P) => {
              const K = ((A == null ? void 0 : A.runs) ?? []).filter((Q) => Q.workflowId === P.workflowId);
              return /* @__PURE__ */ d(L.Text, { style: { fontSize: 11 }, children: K.length ? `最近运行 ${K[0].status}` : "暂无运行" });
            } }
          ]
        }
      )
    ] }),
    /* @__PURE__ */ d(
      _r,
      {
        open: Fe !== null,
        "data-testid": "binding-create-confirm",
        title: "确认创建采集绑定",
        okText: "确认创建",
        cancelText: "取消",
        onCancel: () => fr(null),
        onOk: () => void cv(),
        width: 880,
        confirmLoading: We,
        children: Fe && /* @__PURE__ */ C(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            De,
            {
              type: "info",
              showIcon: !0,
              message: `即将创建 ${((Zl = Fe.report) == null ? void 0 : Zl.create) ?? 0} 条绑定，共 ${((eu = Fe.report) == null ? void 0 : eu.total) ?? 0} 个组合`,
              description: `冲突 ${((tu = (ru = Fe.report) == null ? void 0 : ru.conflicts) == null ? void 0 : tu.length) ?? 0}；缺失 ${((au = (nu = Fe.report) == null ? void 0 : nu.missing) == null ? void 0 : au.length) ?? 0}；错误 ${((su = (iu = Fe.report) == null ? void 0 : iu.errors) == null ? void 0 : su.length) ?? 0}`
            }
          ),
          /* @__PURE__ */ d(
            Me,
            {
              rowKey: "bindingId",
              size: "small",
              pagination: !1,
              "data-testid": "binding-create-items",
              dataSource: ((ou = Fe.report) == null ? void 0 : ou.items) ?? [],
              columns: Tp
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ d(
      _r,
      {
        open: X !== null,
        title: "编辑采集绑定",
        okText: "保存绑定",
        cancelText: "取消",
        onCancel: () => ae(null),
        onOk: () => void lv(),
        width: 720,
        confirmLoading: We,
        children: X && /* @__PURE__ */ C(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "绑定名称",
              value: X.name ?? "",
              onChange: (h) => ae({ ...X, name: h.target.value })
            }
          ),
          /* @__PURE__ */ d(
            ye,
            {
              "aria-label": "编辑工作流",
              value: X.workflowId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: (h) => ae({ ...X, workflowId: h }),
              options: l.map((h) => ({ value: h.workflowId, label: `${h.name} (v${h.version})` }))
            }
          ),
          /* @__PURE__ */ d(
            Kr,
            {
              "aria-label": "编辑工作流版本",
              min: 1,
              value: Number(X.workflowVersion) || 1,
              onChange: (h) => ae({
                ...X,
                workflowVersion: Number(h) || 1
              })
            }
          ),
          /* @__PURE__ */ d(
            ye,
            {
              "aria-label": "编辑机台",
              value: X.machineId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: a.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ae({ ...X, machineId: h })
            }
          ),
          /* @__PURE__ */ d(
            ye,
            {
              "aria-label": "编辑文件格式",
              value: X.fileProfileId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: i.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ae({ ...X, fileProfileId: h })
            }
          ),
          /* @__PURE__ */ d(
            Kr,
            {
              "aria-label": "文件格式版本锁定",
              min: 0,
              value: Number(X.fileProfileVersion) || 0,
              onChange: (h) => ae({
                ...X,
                fileProfileVersion: Number(h) || 0
              })
            }
          ),
          /* @__PURE__ */ d(
            ye,
            {
              "aria-label": "编辑来源资源",
              value: X.sourceResourceId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: u.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ae({ ...X, sourceResourceId: h })
            }
          ),
          /* @__PURE__ */ d(
            ye,
            {
              "aria-label": "编辑目标资源",
              mode: "multiple",
              optionFilterProp: "label",
              value: X.targetResourceIds ?? [],
              options: u.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ae({ ...X, targetResourceIds: h })
            }
          ),
          /* @__PURE__ */ d(
            ye,
            {
              "aria-label": "编辑触发策略",
              value: ((lu = X.trigger) == null ? void 0 : lu.kind) ?? "manual",
              showSearch: !0,
              optionFilterProp: "label",
              onChange: (h) => ae({
                ...X,
                trigger: { ...X.trigger, kind: h }
              }),
              options: [
                { value: "manual", label: "手动" },
                { value: "schedule", label: "定时" },
                { value: "event", label: "事件" },
                { value: "file", label: "监听文件" }
              ]
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "编辑 Cron",
              value: ((uu = X.trigger) == null ? void 0 : uu.cron) ?? "",
              placeholder: "定时策略的 cron",
              onChange: (h) => ae({
                ...X,
                trigger: { ...X.trigger, cron: h.target.value || null }
              })
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "编辑运行参数",
              value: vr,
              placeholder: "key=value;key2=value2",
              onChange: (h) => Ue(h.target.value)
            }
          )
        ] })
      }
    )
  ] });
}
const PI = `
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
function AI(e) {
  Iv(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = PI, document.head.appendChild(r));
  const t = ({ ctx: s }) => cl(fI, { ctx: s });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (s, i) => {
    const o = ({ block: l, ctx: c }) => cl(i, { block: l, ctx: c });
    return o.displayName = s, e.blocks.register(s, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", hI),
    n("industrial-resource-console", vI),
    n("industrial-credential-console", yI),
    n("industrial-execution-center", bI),
    n("industrial-file-details", _I),
    n("industrial-machine-console", II),
    n("industrial-collection-wizard", SI),
    n("industrial-file-profiles", kI),
    n("industrial-binding-console", TI)
  ];
  return () => {
    for (const s of a) s == null || s();
    r == null || r.remove();
  };
}
export {
  fy as g,
  AI as r
};
