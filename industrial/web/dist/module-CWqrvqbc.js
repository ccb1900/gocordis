let rt = null;
function Gg(e) {
  rt = e;
}
function We() {
  if (!rt && typeof globalThis < "u" && (rt = globalThis.__CORDIS_CONSOLE ?? null), !rt)
    throw new Error("[industrial-designer] console facade is not available");
  return rt;
}
const f = (...e) => We().jsxRuntime.jsx(...e), E = (...e) => We().jsxRuntime.jsxs(...e), Tr = (e) => We().jsxRuntime.jsx(We().jsxRuntime.Fragment, e), tu = (...e) => We().React.createElement(...e), L = (...e) => We().React.useCallback(...e), Te = (...e) => We().React.useEffect(...e), xr = (...e) => We().React.useMemo(...e), Le = (...e) => We().React.useRef(...e), C = (...e) => We().React.useState(...e), qe = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, i) => a == null ? void 0 : a[i], We().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return tu(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, $e = qe("Alert"), D = qe("Button"), zu = qe("Divider"), Ug = qe("Drawer"), ap = qe("Empty"), nu = Object.assign(qe("Form"), {
  Item: qe("Form.Item"),
  useForm: (...e) => We().antd.Form.useForm(...e)
}), G = Object.assign(qe("Input"), {
  Number: qe("InputNumber"),
  TextArea: qe("Input.TextArea"),
  Password: qe("Input.Password")
}), lt = qe("InputNumber"), Kg = Object.assign(qe("Layout"), {
  Header: qe("Layout.Header"),
  Content: qe("Layout.Content")
}), Ar = qe("Modal"), xe = qe("Select"), Q = qe("Space"), ip = qe("Spin"), Hr = qe("Switch"), ze = qe("Table"), er = qe("Tag"), z = Object.assign(qe("Typography"), {
  Title: qe("Typography.Title"),
  Text: qe("Typography.Text"),
  Paragraph: qe("Typography.Paragraph")
}), Vg = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = We().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), sp = 148, op = 46, Bu = {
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
}, Gu = (e) => Bu[e] ?? Bu[e.split(".")[0]] ?? "#4d6bfe";
function up(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function Hg(e, r = /* @__PURE__ */ new Map(), t, n) {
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
          fill: Gu(u),
          stroke: i.has(s.id) ? "#ff4d4f" : c ? "#111111" : Gu(u),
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
      id: up(s),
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
const tt = 20;
function lp(e, r) {
  const t = r != null && r.length ? new Set(r) : new Set(Object.keys(e)), n = /* @__PURE__ */ new Set(), a = Object.keys(e);
  for (let i = 0; i < a.length; i++)
    for (let s = i + 1; s < a.length; s++) {
      if (!t.has(a[i]) && !t.has(a[s])) continue;
      const o = e[a[i]], u = e[a[s]];
      o.x === u.x && n.add(`x=${o.x}`), o.y === u.y && n.add(`y=${o.y}`);
    }
  return [...n];
}
function au(e, r, t) {
  const n = t && t.length > 0 ? new Set(t) : null, a = {};
  for (const i of e.nodes) {
    if (!r.has(i.id) || n && !n.has(i.id)) continue;
    const s = i.style.x, o = i.style.y;
    typeof s == "number" && typeof o == "number" && (a[i.id] = {
      x: Math.round(s / tt) * tt,
      y: Math.round(o / tt) * tt
    });
  }
  return a;
}
function Wg(e, r) {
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
        size: [sp, op],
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
    behaviors: cp()
  };
}
const Qg = "__industrial_drag_target__", Yg = "__industrial_connect_source__", Zt = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, Uu = (e, r) => {
  var l, d;
  if (r.targetType !== "node" || !((l = r.target) != null && l.id)) return !1;
  const t = ((d = e.gestureOrigin) == null ? void 0 : d.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((p) => String(p.id) === n), i = a == null ? void 0 : a.style;
  if (typeof (i == null ? void 0 : i.x) != "number" || typeof i.y != "number") return !1;
  const [s, o] = e.graph.getCanvasByClient([t.x, t.y]), u = Math.abs(s - i.x), c = Math.abs(o - i.y);
  return Math.abs(u - sp / 2) <= 14 && c <= op / 2 + 10;
};
function cp(e = {}) {
  const r = e.connectionState ?? { armed: !1 }, t = (n) => {
    var c, l, d;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const i = Array.isArray(n) ? n : n ? [String(n)] : void 0, s = a.getNodeData().map((p) => ({
      id: String(p.id),
      data: p.data ?? {},
      style: p.style ?? {}
    })), o = au(
      { nodes: s },
      ((c = e.allowedIds) == null ? void 0 : c.call(e)) ?? /* @__PURE__ */ new Set(),
      i
    );
    e.onPositions(o);
    const u = au(
      { nodes: s },
      ((l = e.allowedIds) == null ? void 0 : l.call(e)) ?? /* @__PURE__ */ new Set()
    );
    (d = e.onAlign) == null || d.call(e, lp(u, i));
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
      enable: (n) => n.targetType === "canvas" || Zt(e, n),
      range: 0.9
    },
    {
      type: "drag-element",
      state: Qg,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !Uu(e, n) && !Zt(e, n),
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
      state: Yg,
      enable: (n) => Zt(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : Uu(e, n) ? (r.armed = !0, !0) : !1,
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
const Jg = (e) => {
  var t;
  const r = e;
  return (r == null ? void 0 : r.targetType) === "node" ? (t = r.target) == null ? void 0 : t.id : void 0;
};
function Xg(e) {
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
  } = e, m = Le(null), S = Le(null), O = Le(!1), w = Le(!1), $ = Le({ armed: !1 }), B = Le(null), [b, x] = C(null), [N, Y] = C([]), U = Le({ onSelect: s, onDropNode: o, onCreateEdge: u, onPositions: c });
  U.current = { onSelect: s, onDropNode: o, onCreateEdge: u, onPositions: c, onSelectIds: l, onSelectEdge: p };
  const F = a.length ? a : n ? [n] : [], X = xr(
    () => Hg(r, t, F, i),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, i]
  ), ee = Le(X);
  ee.current = X;
  const ie = Le(/* @__PURE__ */ new Set());
  ie.current = new Set(r.nodes.map((H) => H.id)), Te(() => {
    const H = (A) => {
      A.code === "Space" && !A.repeat && (w.current = !0);
    }, k = (A) => {
      A.code === "Space" && (w.current = !1);
    }, J = () => {
      w.current = !1;
    };
    return window.addEventListener("keydown", H), window.addEventListener("keyup", k), window.addEventListener("blur", J), () => {
      window.removeEventListener("keydown", H), window.removeEventListener("keyup", k), window.removeEventListener("blur", J);
    };
  }, []), Te(() => {
    const H = m.current;
    if (!H || O.current) return;
    let k = !1;
    return import("./esm-DLrIsmFg.js").then(({ Graph: J }) => {
      if (k || !m.current || O.current) return;
      const A = Wg(ee.current, H), q = new J({
        ...A,
        behaviors: cp({
          graph: {
            getNodeData: () => {
              var R;
              return ((R = S.current) == null ? void 0 : R.getNodeData()) ?? [];
            },
            getCanvasByClient: (R) => {
              var W;
              const V = ((W = S.current) == null ? void 0 : W.getCanvasByClient(R)) ?? R;
              return [V[0], V[1]];
            }
          },
          isPanModifier: () => w.current,
          gestureOrigin: () => B.current,
          connectionState: $.current,
          allowedIds: () => ie.current,
          onPositions: (R) => U.current.onPositions(R),
          onAlign: (R) => Y((V) => R.length > 0 ? R : V),
          onSelectIds: (R) => l == null ? void 0 : l(R),
          onCreateEdge: (R, V) => U.current.onCreateEdge(R, V)
        })
      });
      q.on("node:click", (R) => {
        const V = Jg(R);
        V && U.current.onSelect(V);
      }), q.on("edge:click", (R) => {
        var W, _e, Ee;
        const V = R;
        (Ee = (_e = U.current).onSelectEdge) == null || Ee.call(_e, ((W = V.target) == null ? void 0 : W.id) ?? null);
      }), q.on("node:contextmenu", (R) => {
        var W, _e, Ee;
        const V = R;
        (W = V.target) != null && W.id && x({
          x: ((_e = V.client) == null ? void 0 : _e.x) ?? 0,
          y: ((Ee = V.client) == null ? void 0 : Ee.y) ?? 0,
          type: "node",
          id: V.target.id
        });
      }), q.on("edge:contextmenu", (R) => {
        var W, _e, Ee;
        const V = R;
        (W = V.target) != null && W.id && x({
          x: ((_e = V.client) == null ? void 0 : _e.x) ?? 0,
          y: ((Ee = V.client) == null ? void 0 : Ee.y) ?? 0,
          type: "edge",
          id: V.target.id
        });
      }), q.on("canvas:click", () => U.current.onSelect(null)), q.on("pointerdown", (R) => {
        const V = R;
        B.current = V.client ? { x: V.client.x, y: V.client.y } : null;
      }), q.on("pointerup", () => {
        queueMicrotask(() => {
          $.current.armed = !1, B.current = null;
        });
      }), S.current = q, H.__industrialGraph = q, d == null || d(q), O.current = !0, q.render();
    }), () => {
      k = !0;
    };
  }, []), Te(() => {
    const H = S.current;
    !H || !O.current || (H.setData(X), H.draw());
  }, [X]), Te(() => () => {
    var H;
    (H = S.current) == null || H.destroy(), S.current = null, O.current = !1;
  }, []);
  const j = () => {
    const H = S.current;
    if (!H) return;
    const k = H.getNodeData().map((q) => ({
      id: String(q.id),
      data: q.data ?? {},
      style: q.style ?? {}
    })), J = au({ nodes: k }, ie.current);
    U.current.onPositions(J);
    const A = lp(J);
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
          const k = H.dataTransfer.getData("application/x-industrial-node") || H.dataTransfer.getData("text/plain");
          if (!k) return;
          const J = S.current, A = m.current;
          if (!J || !A) return;
          const q = A.getBoundingClientRect(), R = J.getCanvasByViewport([
            H.clientX - q.left,
            H.clientY - q.top
          ]);
          U.current.onDropNode(k, R[0], R[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    b && /* @__PURE__ */ f("div", { className: "industrial-context-menu", style: { left: b.x, top: b.y }, children: b.type === "node" ? /* @__PURE__ */ E(Tr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        y == null || y(b.id), x(null);
      }, children: "复制节点" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        g == null || g(b.id), x(null);
      }, children: "删除节点" })
    ] }) : /* @__PURE__ */ E(Tr, { children: [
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
function Zg({ descriptors: e, loading: r, error: t, onAdd: n }) {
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
    r && /* @__PURE__ */ f(ip, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ f(z.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ f(ap, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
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
              /* @__PURE__ */ f(er, { bordered: !1, color: "blue", children: u.version }),
              /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 11 }, children: u.nodeTypeId })
            ] }),
            /* @__PURE__ */ E("div", { className: "industrial-palette-node-ports", children: [
              u.inputs.map((c) => /* @__PURE__ */ E(er, { bordered: !1, color: "default", children: [
                "in ",
                c.name,
                ": ",
                c.type
              ] }, `in-${c.name}`)),
              u.outputs.map((c) => /* @__PURE__ */ E(er, { bordered: !1, color: "green", children: [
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
function ev(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function en(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: ev(e), x: t, y: n };
}
function or(e, r) {
  return e.get(r);
}
function Et(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function cu(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function mt(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (cu(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const Ge = (e, r, t) => ({ path: e, code: r, message: t });
function dp(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function rv(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((l) => l.id === r.source), i = e.nodes.find((l) => l.id === r.target);
  if (!a || !i)
    return { definition: e, issue: Ge(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((l) => dp(l, r)))
    return { definition: e };
  const s = or(t, a.type), o = or(t, i.type);
  if (!s || !o)
    return { definition: e, issue: Ge(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const u = Et(s, r.sourcePort, "outputs"), c = Et(o, r.targetPort, "inputs");
  return !u || !c ? { definition: e, issue: Ge(n, "PORT_MISSING", "declared port does not exist") } : cu(u.type, c.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: Ge(
      n,
      "PORT_TYPE_INCOMPATIBLE",
      `${u.type} → ${c.type} is not a legal connection`
    )
  };
}
function rn(e, r) {
  return {
    ...e,
    nodes: e.nodes.filter((t) => t.id !== r),
    edges: e.edges.filter((t) => t.source !== r && t.target !== r)
  };
}
function tn(e, r) {
  return { ...e, edges: e.edges.filter((t, n) => n !== r) };
}
function tv(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function nv(e, r, t) {
  return {
    ...e,
    nodes: e.nodes.map((n) => n.id === r ? { ...n, config: t } : n)
  };
}
function nn(e, r) {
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
function av(e) {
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
function Ku(e, r, t) {
  const n = [];
  e.workflowId.trim() || n.push(Ge("workflow", "INVALID_IDENTITY", "workflowId is required")), e.version < 1 && n.push(Ge("workflow", "INVALID_VERSION", "version must be positive"));
  const a = /* @__PURE__ */ new Map();
  for (const o of e.nodes)
    a.has(o.id) && n.push(Ge(`nodes.${o.id}`, "DUPLICATE_NODE_ID", `duplicate node '${o.id}'`)), a.set(o.id, o);
  const i = /* @__PURE__ */ new Map();
  for (const o of e.nodes) {
    const u = or(r, o.type);
    if (!u) {
      n.push(Ge(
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
    const d = i.get(o.source), p = i.get(o.target);
    if (!d || !p) return;
    const g = Et(d, o.sourcePort, "outputs"), y = Et(p, o.targetPort, "inputs");
    if (!g || !y) {
      n.push(Ge(`edges.${u}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    cu(g.type, y.type) || n.push(Ge(
      `edges.${u}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${g.type} → ${y.type} is not a legal connection`
    ));
  });
  for (const o of e.nodes) {
    const u = i.get(o.id);
    if (u)
      for (const c of u.inputs.filter((l) => l.required))
        e.edges.some((l) => l.target === o.id && l.targetPort === c.name && a.has(l.source)) || n.push(Ge(
          `nodes.${o.id}.inputs.${c.name}`,
          "MISSING_INPUT",
          `required input '${c.name}' is not connected`
        ));
  }
  const s = av(e);
  return s && n.push(Ge(`nodes.${s[0]}`, "GRAPH_CYCLE", `cycle: ${s.join(" → ")}`)), n;
}
const iu = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function iv(e) {
  const r = iu(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function fp(e) {
  return e.format === "resource" ? "resource" : Array.isArray(e.enum) && e.enum.length > 0 ? "enum" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "boolean" : e.type === "array" && iu(e.items).type === "string" ? "string-list" : e.type === "object" && iu(e.additionalProperties).type === "string" ? "key-value" : e.type === "object" || e.type === "array" ? "json" : "text";
}
function su(e) {
  return e === null || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, r]) => r != null && typeof r != "object").map(([r, t]) => ({ key: r, value: String(t) }));
}
function Vu(e) {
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
function sv(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const [n, a] of Object.entries(e))
    if (fp(a) === "key-value")
      for (const i of su(r[n]))
        i.key.trim() && t.add(i.key.trim());
  return [...t];
}
function ov({
  value: e,
  onChange: r,
  valueOptions: t,
  keyTitle: n = "目标字段",
  valueTitle: a = "来源字段",
  testId: i
}) {
  const s = JSON.stringify(e ?? {}), [o, u] = C(() => su(e)), [c, l] = C(s);
  Te(() => {
    s !== c && (u(su(e)), l(s));
  }, [s, c, e]);
  const d = (g) => {
    u(g), r == null || r(Vu(g).record);
  }, { duplicateKeys: p } = Vu(o);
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
        xe,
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
function uv({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(bt(e)), [i, s] = C(() => bt(e)), [o, u] = C(a);
  Te(() => {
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
function lv({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = C(t), [i, s] = C(null);
  Te(() => {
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
function cv({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: i }) {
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
function dv({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: i, config: s, onCreateResource: o }) {
  let u, c = "value";
  switch (fp(r)) {
    case "resource":
      u = /* @__PURE__ */ f(
        cv,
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
        xe,
        {
          allowClear: !0,
          options: (r.enum ?? []).map((l) => ({ label: String(l), value: l }))
        }
      );
      break;
    case "number":
      u = /* @__PURE__ */ f(lt, { style: { width: "100%" } });
      break;
    case "boolean":
      u = /* @__PURE__ */ f(Hr, {}), c = "checked";
      break;
    case "key-value":
      u = /* @__PURE__ */ f(
        ov,
        {
          testId: `field-${e}`,
          valueOptions: iv(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      u = /* @__PURE__ */ f(uv, { testId: `field-${e}`, suggestions: sv(i, s) });
      break;
    case "json":
      u = /* @__PURE__ */ f(lv, {});
      break;
    default:
      u = /* @__PURE__ */ f(G, { placeholder: r.description });
      break;
  }
  return /* @__PURE__ */ f(
    nu.Item,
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
function fv(e) {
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
  } = e, [S] = nu.useForm(), [O, w] = C("{}"), [$, B] = C(null), [b, x] = C(), [N, Y] = C(), [U, F] = C(!1), [X, ee] = C(!1);
  Te(() => {
    S.setFieldsValue((r == null ? void 0 : r.config) ?? {}), w(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), B(null);
  }, [S, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const ie = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), j = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), oe = () => {
    if (j.length > 0) {
      S.validateFields().then((A) => u(tv((r == null ? void 0 : r.config) ?? {}, A)));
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
  }, k = (r && !U ? a.map((A, q) => ({ edge: A, index: q })).filter(({ edge: A }) => A.source === r.id || A.target === r.id) : a.map((A, q) => ({ edge: A, index: q }))).map(({ edge: A, index: q }) => ({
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
          onChange: (R) => p(q.index, { ...q, source: R.target.value }),
          children: n.map((R) => /* @__PURE__ */ f("option", { value: R.id, children: R.id }, R.id))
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
          onChange: (R) => p(q.index, { ...q, target: R.target.value }),
          children: n.map((R) => /* @__PURE__ */ f("option", { value: R.id, children: R.id }, R.id))
        }
      )
    },
    {
      title: "端口",
      key: "ports",
      render: (A, q) => {
        const R = i.get(q.source), V = i.get(q.target);
        return /* @__PURE__ */ E("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ f(
            xe,
            {
              size: "small",
              value: q.sourcePort,
              style: { width: 110 },
              onChange: (W) => p(q.index, { ...q, sourcePort: W }),
              options: ((R == null ? void 0 : R.outputs) ?? []).map((W) => ({ label: `${W.name} (${W.type})`, value: W.name }))
            }
          ),
          /* @__PURE__ */ f(
            xe,
            {
              size: "small",
              value: q.targetPort,
              style: { width: 110 },
              onChange: (W) => p(q.index, { ...q, targetPort: W }),
              options: ((V == null ? void 0 : V.inputs) ?? []).map((W) => ({ label: `${W.name} (${W.type})`, value: W.name }))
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
    !r && /* @__PURE__ */ f(ap, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ E(Tr, { children: [
      /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ f(z.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ E(Q, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ f(er, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ E(er, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((A) => /* @__PURE__ */ E(er, { color: A.required ? "red" : "default", children: [
          "输入 ",
          A.name,
          " · ",
          A.type
        ] }, `in-${A.name}`)),
        t == null ? void 0 : t.outputs.map((A) => /* @__PURE__ */ E(er, { color: "green", children: [
          "输出 ",
          A.name,
          " · ",
          A.type
        ] }, `out-${A.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && m && m.length > 0 && /* @__PURE__ */ E(Tr, { children: [
        /* @__PURE__ */ f(z.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ f("pre", { className: "industrial-sample-preview", children: m.join(`
`) })
      ] }),
      /* @__PURE__ */ f(nu, { form: S, layout: "vertical", size: "small", style: { marginTop: 12 }, children: j.map(([A, q]) => /* @__PURE__ */ f(
        dv,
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
      /* @__PURE__ */ f(D, { type: "link", size: "small", onClick: () => ee((A) => !A), children: X ? "收起高级配置" : "高级配置" }),
      X && /* @__PURE__ */ E(Tr, { children: [
        /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ f(
          G.TextArea,
          {
            rows: 8,
            value: O,
            style: { marginTop: 6 },
            onChange: (A) => w(A.target.value)
          }
        ),
        $ && /* @__PURE__ */ f(z.Text, { type: "danger", style: { fontSize: 12 }, children: $ }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ E(z.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ f(D, { type: "primary", block: !0, onClick: oe, children: "应用配置" }),
      /* @__PURE__ */ f(D, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: c, children: "删除节点" })
    ] }),
    v && (() => {
      const A = a.findIndex((R) => `e:${R.source}:${R.sourcePort}>${R.target}:${R.targetPort}` === v);
      if (A < 0) return null;
      const q = a[A];
      return /* @__PURE__ */ f(
        $e,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${q.source}.${q.sourcePort} → ${q.target}.${q.targetPort}`,
          description: /* @__PURE__ */ f(D, { size: "small", danger: !0, onClick: () => l(A), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ E(zu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      k.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ f(D, { type: "link", size: "small", onClick: () => F((A) => !A), children: U ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ E(Q, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ E(
        "select",
        {
          "aria-label": "连线起点",
          value: b ?? "",
          onChange: (A) => x(A.target.value || void 0),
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
    a.length === 0 ? /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ f(ze, { size: "small", columns: J, dataSource: k, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ E(Tr, { children: [
      /* @__PURE__ */ E(zu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((A, q) => /* @__PURE__ */ E("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ f(er, { color: "red", children: A.code }),
        /* @__PURE__ */ E(
          z.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const R = /^nodes\.([^.]+)/.exec(A.path);
              R && g(R[1]);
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
const hv = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class pv extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const he = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, Ne = (e) => Array.isArray(e) ? e : [], M = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", Re = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, _ = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function Be(e) {
  const r = he(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new pv(`${r.code}: ${r.message}`);
  return e;
}
function gv(e) {
  const r = M(e).trim().toLowerCase();
  return hv.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function vv(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = he(e), t = M(_(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: gv(_(r, "type", "portType", "dataType")),
    required: _(r, "required", "isRequired") === !0
  } : null;
}
function Hu(e) {
  const r = Ne(e).map(vv).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const yv = (e) => {
  const r = he(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function mv(e) {
  const r = he(e), t = M(_(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: M(_(r, "name", "title"), t),
    description: M(_(r, "description", "desc")),
    category: M(_(r, "category", "group"), "General"),
    icon: M(_(r, "icon"), "AppstoreOutlined"),
    version: M(_(r, "version"), "1.0.0"),
    inputs: Hu(_(r, "inputs", "inputPorts", "input_ports")),
    outputs: Hu(_(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: yv(_(r, "configurationSchema", "configSchema", "schema")),
    activityType: M(_(r, "activityType", "activity_type")),
    dependencies: Ne(_(r, "dependencies")).map((n) => M(n)).filter(Boolean)
  } : null;
}
function hp(e) {
  const r = Be(e), t = Array.isArray(r) ? r : Ne(_(he(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(mv).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function pp(e) {
  const r = Be(e), t = Array.isArray(r) ? r : Ne(_(he(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const i = he(a), s = M(_(i, "id")).trim();
    return !s || n.has(s) ? null : (n.add(s), {
      id: s,
      name: M(_(i, "name"), s),
      type: M(_(i, "type"), "unknown"),
      enabled: i.enabled !== !1,
      credentialId: typeof i.credentialId == "string" ? i.credentialId : null,
      credentialName: typeof i.credentialName == "string" ? i.credentialName : null
    });
  }).filter((a) => a !== null);
}
function gp(e) {
  const r = he(e), t = M(_(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: M(_(r, "name", "title"), t),
    version: Re(_(r, "version"), 1)
  } : null;
}
function vp(e) {
  const r = Be(e);
  return (Array.isArray(r) ? r : Ne(_(he(r), "workflows", "items"))).map(gp).filter((n) => n !== null);
}
function St(e) {
  const r = he(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function bv(e) {
  const r = he(e), t = M(_(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = he(_(r, "position", "layout"));
  return {
    id: t,
    type: M(_(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: St(_(r, "config", "configuration")),
    x: Re(_(r, "x") ?? _(n, "x"), 0),
    y: Re(_(r, "y") ?? _(n, "y"), 0)
  };
}
function _v(e) {
  const r = he(e), t = M(_(r, "source", "from", "sourceId")).trim(), n = M(_(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: M(_(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: M(_(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function Wu(e) {
  const r = Be(e), t = he(r), n = gp(t) ?? { workflowId: "", name: "", version: 1 }, a = Ne(_(t, "nodes")).map(bv).filter((u) => u !== null), i = Ne(_(t, "edges")).map(_v).filter((u) => u !== null), s = he(_(t, "trigger")), o = {
    kind: M(_(s, "kind", "type"), "manual"),
    cron: _(s, "cron") === void 0 ? null : M(s.cron),
    eventName: _(s, "eventName", "event_name") === void 0 ? null : M(_(s, "eventName", "event_name")),
    config: St(_(s, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: i,
    trigger: o,
    resourceReferences: Ne(_(t, "resourceReferences", "resource_references")).map((u) => M(u)).filter(Boolean),
    layout: St(_(t, "layout"))
  };
}
const Vr = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function wv(e) {
  const r = Be(e);
  return (Array.isArray(r) ? r : Ne(_(he(r), "resources", "items"))).map((n) => {
    const a = he(n), i = _(a, "credentialId", "credential_id");
    return {
      id: M(_(a, "id"), "—"),
      name: M(_(a, "name"), "—"),
      type: M(_(a, "type"), "—"),
      provider: M(_(a, "provider"), "—"),
      enabled: Vr(_(a, "enabled")),
      credentialId: i == null ? null : M(i),
      credentialName: _(a, "credentialName") == null ? null : M(_(a, "credentialName")),
      config: St(_(a, "config", "configuration"))
    };
  });
}
function yp(e) {
  const r = Be(e);
  return (Array.isArray(r) ? r : Ne(_(he(r), "credentials", "items"))).map((n) => {
    const a = he(n);
    return {
      id: M(_(a, "id"), "—"),
      name: M(_(a, "name"), "—"),
      kind: M(_(a, "kind"), "—"),
      version: Re(_(a, "version"))
    };
  });
}
function Iv(e) {
  const r = Be(e);
  return (Array.isArray(r) ? r : Ne(_(he(r), "tests", "items"))).map((n) => {
    const a = he(n);
    return {
      resourceId: M(_(a, "resourceId", "resource_id"), "—"),
      ok: Vr(_(a, "ok")),
      detail: M(_(a, "detail"), "")
    };
  });
}
const mp = (e) => {
  if (e == null) return null;
  const r = he(e);
  return Object.keys(r).length === 0 ? null : {
    code: M(_(r, "code"), "OTHER"),
    message: M(_(r, "message"), ""),
    action: M(_(r, "action"), "")
  };
};
function Cv(e) {
  const r = Be(e);
  return Ne(_(he(r), "triggers", "items")).map((n) => {
    const a = he(n), i = (s) => _(a, s) == null ? null : M(_(a, s));
    return {
      workflowId: M(_(a, "workflowId", "workflow_id"), "—"),
      version: Re(_(a, "version")),
      kind: M(_(a, "kind"), "manual"),
      cron: i("cron"),
      eventName: i("eventName"),
      timezone: i("timezone"),
      resourceId: i("resourceId"),
      nextRun: i("nextRun"),
      lastStatus: i("lastStatus"),
      lastStartedAt: i("lastStartedAt"),
      lastFireStatus: i("lastFireStatus"),
      lastFireDueAt: i("lastFireDueAt"),
      lastFireAttempts: _(a, "lastFireAttempts") == null ? null : Re(_(a, "lastFireAttempts")),
      skippedFires: _(a, "skippedFires") == null ? null : Re(_(a, "skippedFires")),
      backlogTruncated: _(a, "backlogTruncated") == null ? null : _(a, "backlogTruncated") === !0,
      lastError: i("lastError")
    };
  });
}
function qv(e) {
  if (e == null) return null;
  const r = Be(e), t = he(r);
  if (Object.keys(t).length === 0) return null;
  const n = Ne(_(t, "files")).map((i) => {
    const s = he(i);
    return {
      path: M(_(s, "path"), "—"),
      sourceDate: M(_(s, "sourceDate"), ""),
      inLedger: Vr(_(s, "inLedger")),
      expectedTargets: Re(_(s, "expectedTargets")),
      succeededTargets: Re(_(s, "succeededTargets")),
      incompleteTargets: Re(_(s, "incompleteTargets")),
      missingTargets: M(_(s, "missingTargets"), ""),
      wouldSkip: Vr(_(s, "wouldSkip")),
      wouldCollect: Vr(_(s, "wouldCollect")),
      duplicateRisk: Vr(_(s, "duplicateRisk"))
    };
  }), a = he(_(t, "summary"));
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
function Ev(e) {
  const r = Be(e);
  return (Array.isArray(r) ? r : Ne(_(he(r), "files", "items"))).map((n) => {
    const a = he(n);
    return {
      id: M(_(a, "id"), "—"),
      path: M(_(a, "path"), "—"),
      identityKey: M(_(a, "identityKey"), ""),
      sourceResourceId: M(_(a, "sourceResourceId"), ""),
      length: Re(_(a, "length")),
      sourceDate: M(_(a, "sourceDate"), ""),
      collectedAt: M(_(a, "collectedAt"), ""),
      status: M(_(a, "status"), "—"),
      deliveries: Ne(_(a, "deliveries")).map((i) => {
        const s = he(i);
        return {
          id: M(_(s, "id"), "—"),
          collectionFileId: M(_(s, "collectionFileId"), ""),
          targetId: M(_(s, "targetId"), "—"),
          targetKind: M(_(s, "targetKind"), "record"),
          status: M(_(s, "status"), "—"),
          attempts: Re(_(s, "attempts")),
          records: Re(_(s, "records")),
          error: _(s, "error") == null ? null : M(_(s, "error")),
          accepted: Re(_(s, "accepted")),
          rejected: Re(_(s, "rejected")),
          warnings: Re(_(s, "warnings")),
          diagnosis: mp(_(s, "diagnosis"))
        };
      })
    };
  });
}
function Sv(e) {
  const r = Be(e), t = he(r), n = Ne(_(t, "runs")).map((i) => {
    const s = he(i);
    return {
      id: M(_(s, "id"), "—"),
      workflowId: M(_(s, "workflowId", "workflow_id"), "—"),
      status: M(_(s, "status"), "—"),
      startedAt: M(_(s, "startedAt", "started_at"), ""),
      finishedAt: _(s, "finishedAt", "finished_at") == null ? null : M(_(s, "finishedAt", "finished_at")),
      error: _(s, "error") == null ? null : M(_(s, "error"))
    };
  }), a = Ne(_(t, "deliveries")).map((i) => {
    const s = he(i);
    return {
      id: M(_(s, "id"), "—"),
      collectionFileId: M(_(s, "collectionFileId", "collection_file_id"), ""),
      targetId: M(_(s, "targetId", "target_id"), "—"),
      targetKind: M(_(s, "targetKind", "target_kind"), "record"),
      status: M(_(s, "status"), "—"),
      attempts: Re(_(s, "attempts")),
      records: Re(_(s, "records")),
      error: _(s, "error") == null ? null : M(_(s, "error")),
      diagnosis: mp(_(s, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function xv(e) {
  if (e == null) return null;
  const r = Be(e), t = he(r);
  if (Object.keys(t).length === 0) return null;
  const n = Ne(_(t, "nodes")).slice(0, 64).map((a) => {
    const i = he(a);
    return {
      nodeId: M(_(i, "nodeId", "node_id"), "—"),
      status: M(_(i, "status"), "—"),
      records: Re(_(i, "records")),
      files: Re(_(i, "files")),
      error: _(i, "error") == null ? null : M(_(i, "error"), void 0),
      samples: Ne(_(i, "samples")).slice(0, 3).map((s) => M(s))
    };
  });
  return {
    status: M(_(t, "status"), "—"),
    error: _(t, "error") == null ? null : M(_(t, "error"), void 0),
    executed: Ne(_(t, "executed")).map((a) => M(a)),
    instanceId: _(t, "instanceId") == null ? null : M(_(t, "instanceId"), void 0),
    definitionId: _(t, "definitionId") == null ? null : M(_(t, "definitionId"), void 0),
    nodes: n
  };
}
const Rv = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], Tv = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function kv({
  open: e,
  onClose: r,
  trigger: t,
  resourceIds: n,
  onSave: a,
  ctx: i,
  workflowId: s
}) {
  const [o, u] = C(t), [c, l] = C([]), [d, p] = C(null);
  Te(() => {
    u(t);
  }, [t]), Te(() => {
    e && i.hubQuery("industrial/trigger-status").then((v) => l(Cv(v))).catch((v) => p(v instanceof Error ? v.message : String(v)));
  }, [i, e]);
  const g = c.find((v) => v.workflowId === s);
  return /* @__PURE__ */ f(
    Ar,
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
        if (o.kind === "file" && !Qu(o)) {
          p("监听单个文件需要选择运行资源");
          return;
        }
        p(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ E(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ E(Q, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(z.Text, { children: "触发方式" }),
          /* @__PURE__ */ f(Q, { wrap: !0, children: Rv.map((v) => /* @__PURE__ */ f(
            D,
            {
              type: o.kind === v.value ? "primary" : "default",
              onClick: () => u({ ...o, kind: v.value }),
              children: v.label
            },
            v.value
          )) })
        ] }),
        /* @__PURE__ */ f(Q, { wrap: !0, children: /* @__PURE__ */ f(
          xe,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: Qu(o),
            options: n.map((v) => ({ value: v, label: v })),
            onChange: (v) => u({
              ...o,
              config: { ...o.config, resourceId: v ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ E(Q, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(z.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ E(Q, { wrap: !0, children: [
            /* @__PURE__ */ f(z.Text, { children: "常用" }),
            Tv.map((v) => /* @__PURE__ */ f(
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
              value: Pv(o),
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
          ze,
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
function Qu(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function Pv(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function Av({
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
      }), o(qv(await t.hubQuery("industrial/backfill-preview")));
    } catch (g) {
      c(g instanceof Error ? g.message : String(g));
    } finally {
      d(!1);
    }
  }, [t, i, a, n]);
  return /* @__PURE__ */ f(
    Ar,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ f(D, { loading: l, onClick: () => void p(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ f(D, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ E(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ E(Q, { children: [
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
        u && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: u }),
        s && /* @__PURE__ */ E(Tr, { children: [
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
            ze,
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
function Ov(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function du(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var an, Yu;
function Nv() {
  if (Yu) return an;
  Yu = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return an = e, an;
}
var sn, Ju;
function Wr() {
  if (Ju) return sn;
  Ju = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return sn = e, sn;
}
var on, Xu;
function Pt() {
  if (Xu) return on;
  Xu = 1;
  var e = Wr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return on = r, on;
}
var un, Zu;
function Dv() {
  if (Zu) return un;
  Zu = 1;
  var e = Pt(), r = Array.prototype, t = r.splice;
  function n(a) {
    var i = this.__data__, s = e(i, a);
    if (s < 0)
      return !1;
    var o = i.length - 1;
    return s == o ? i.pop() : t.call(i, s, 1), --this.size, !0;
  }
  return un = n, un;
}
var ln, el;
function Mv() {
  if (el) return ln;
  el = 1;
  var e = Pt();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return ln = r, ln;
}
var cn, rl;
function $v() {
  if (rl) return cn;
  rl = 1;
  var e = Pt();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return cn = r, cn;
}
var dn, tl;
function Lv() {
  if (tl) return dn;
  tl = 1;
  var e = Pt();
  function r(t, n) {
    var a = this.__data__, i = e(a, t);
    return i < 0 ? (++this.size, a.push([t, n])) : a[i][1] = n, this;
  }
  return dn = r, dn;
}
var fn, nl;
function At() {
  if (nl) return fn;
  nl = 1;
  var e = Nv(), r = Dv(), t = Mv(), n = $v(), a = Lv();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, fn = i, fn;
}
var hn, al;
function jv() {
  if (al) return hn;
  al = 1;
  var e = At();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return hn = r, hn;
}
var pn, il;
function Fv() {
  if (il) return pn;
  il = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return pn = e, pn;
}
var gn, sl;
function zv() {
  if (sl) return gn;
  sl = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return gn = e, gn;
}
var vn, ol;
function Bv() {
  if (ol) return vn;
  ol = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return vn = e, vn;
}
var yn, ul;
function bp() {
  if (ul) return yn;
  ul = 1;
  var e = typeof _t == "object" && _t && _t.Object === Object && _t;
  return yn = e, yn;
}
var mn, ll;
function ur() {
  if (ll) return mn;
  ll = 1;
  var e = bp(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return mn = t, mn;
}
var bn, cl;
function Qr() {
  if (cl) return bn;
  cl = 1;
  var e = ur(), r = e.Symbol;
  return bn = r, bn;
}
var _n, dl;
function Gv() {
  if (dl) return _n;
  dl = 1;
  var e = Qr(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, a = e ? e.toStringTag : void 0;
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
  return _n = i, _n;
}
var wn, fl;
function Uv() {
  if (fl) return wn;
  fl = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return wn = t, wn;
}
var In, hl;
function jr() {
  if (hl) return In;
  hl = 1;
  var e = Qr(), r = Gv(), t = Uv(), n = "[object Null]", a = "[object Undefined]", i = e ? e.toStringTag : void 0;
  function s(o) {
    return o == null ? o === void 0 ? a : n : i && i in Object(o) ? r(o) : t(o);
  }
  return In = s, In;
}
var Cn, pl;
function ar() {
  if (pl) return Cn;
  pl = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return Cn = e, Cn;
}
var qn, gl;
function ft() {
  if (gl) return qn;
  gl = 1;
  var e = jr(), r = ar(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", i = "[object Proxy]";
  function s(o) {
    if (!r(o))
      return !1;
    var u = e(o);
    return u == n || u == a || u == t || u == i;
  }
  return qn = s, qn;
}
var En, vl;
function Kv() {
  if (vl) return En;
  vl = 1;
  var e = ur(), r = e["__core-js_shared__"];
  return En = r, En;
}
var Sn, yl;
function Vv() {
  if (yl) return Sn;
  yl = 1;
  var e = Kv(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return Sn = t, Sn;
}
var xn, ml;
function _p() {
  if (ml) return xn;
  ml = 1;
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
  return xn = t, xn;
}
var Rn, bl;
function Hv() {
  if (bl) return Rn;
  bl = 1;
  var e = ft(), r = Vv(), t = ar(), n = _p(), a = /[\\^$.*+?()[\]{}|]/g, i = /^\[object .+?Constructor\]$/, s = Function.prototype, o = Object.prototype, u = s.toString, c = o.hasOwnProperty, l = RegExp(
    "^" + u.call(c).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function d(p) {
    if (!t(p) || r(p))
      return !1;
    var g = e(p) ? l : i;
    return g.test(n(p));
  }
  return Rn = d, Rn;
}
var Tn, _l;
function Wv() {
  if (_l) return Tn;
  _l = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return Tn = e, Tn;
}
var kn, wl;
function Fr() {
  if (wl) return kn;
  wl = 1;
  var e = Hv(), r = Wv();
  function t(n, a) {
    var i = r(n, a);
    return e(i) ? i : void 0;
  }
  return kn = t, kn;
}
var Pn, Il;
function fu() {
  if (Il) return Pn;
  Il = 1;
  var e = Fr(), r = ur(), t = e(r, "Map");
  return Pn = t, Pn;
}
var An, Cl;
function Ot() {
  if (Cl) return An;
  Cl = 1;
  var e = Fr(), r = e(Object, "create");
  return An = r, An;
}
var On, ql;
function Qv() {
  if (ql) return On;
  ql = 1;
  var e = Ot();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return On = r, On;
}
var Nn, El;
function Yv() {
  if (El) return Nn;
  El = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return Nn = e, Nn;
}
var Dn, Sl;
function Jv() {
  if (Sl) return Dn;
  Sl = 1;
  var e = Ot(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function a(i) {
    var s = this.__data__;
    if (e) {
      var o = s[i];
      return o === r ? void 0 : o;
    }
    return n.call(s, i) ? s[i] : void 0;
  }
  return Dn = a, Dn;
}
var Mn, xl;
function Xv() {
  if (xl) return Mn;
  xl = 1;
  var e = Ot(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var i = this.__data__;
    return e ? i[a] !== void 0 : t.call(i, a);
  }
  return Mn = n, Mn;
}
var $n, Rl;
function Zv() {
  if (Rl) return $n;
  Rl = 1;
  var e = Ot(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var i = this.__data__;
    return this.size += this.has(n) ? 0 : 1, i[n] = e && a === void 0 ? r : a, this;
  }
  return $n = t, $n;
}
var Ln, Tl;
function ey() {
  if (Tl) return Ln;
  Tl = 1;
  var e = Qv(), r = Yv(), t = Jv(), n = Xv(), a = Zv();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, Ln = i, Ln;
}
var jn, kl;
function ry() {
  if (kl) return jn;
  kl = 1;
  var e = ey(), r = At(), t = fu();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return jn = n, jn;
}
var Fn, Pl;
function ty() {
  if (Pl) return Fn;
  Pl = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Fn = e, Fn;
}
var zn, Al;
function Nt() {
  if (Al) return zn;
  Al = 1;
  var e = ty();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return zn = r, zn;
}
var Bn, Ol;
function ny() {
  if (Ol) return Bn;
  Ol = 1;
  var e = Nt();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return Bn = r, Bn;
}
var Gn, Nl;
function ay() {
  if (Nl) return Gn;
  Nl = 1;
  var e = Nt();
  function r(t) {
    return e(this, t).get(t);
  }
  return Gn = r, Gn;
}
var Un, Dl;
function iy() {
  if (Dl) return Un;
  Dl = 1;
  var e = Nt();
  function r(t) {
    return e(this, t).has(t);
  }
  return Un = r, Un;
}
var Kn, Ml;
function sy() {
  if (Ml) return Kn;
  Ml = 1;
  var e = Nt();
  function r(t, n) {
    var a = e(this, t), i = a.size;
    return a.set(t, n), this.size += a.size == i ? 0 : 1, this;
  }
  return Kn = r, Kn;
}
var Vn, $l;
function hu() {
  if ($l) return Vn;
  $l = 1;
  var e = ry(), r = ny(), t = ay(), n = iy(), a = sy();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, Vn = i, Vn;
}
var Hn, Ll;
function oy() {
  if (Ll) return Hn;
  Ll = 1;
  var e = At(), r = fu(), t = hu(), n = 200;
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
  return Hn = a, Hn;
}
var Wn, jl;
function Dt() {
  if (jl) return Wn;
  jl = 1;
  var e = At(), r = jv(), t = Fv(), n = zv(), a = Bv(), i = oy();
  function s(o) {
    var u = this.__data__ = new e(o);
    this.size = u.size;
  }
  return s.prototype.clear = r, s.prototype.delete = t, s.prototype.get = n, s.prototype.has = a, s.prototype.set = i, Wn = s, Wn;
}
var Qn, Fl;
function pu() {
  if (Fl) return Qn;
  Fl = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return Qn = e, Qn;
}
var Yn, zl;
function wp() {
  if (zl) return Yn;
  zl = 1;
  var e = Fr(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return Yn = r, Yn;
}
var Jn, Bl;
function Mt() {
  if (Bl) return Jn;
  Bl = 1;
  var e = wp();
  function r(t, n, a) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: a,
      writable: !0
    }) : t[n] = a;
  }
  return Jn = r, Jn;
}
var Xn, Gl;
function $t() {
  if (Gl) return Xn;
  Gl = 1;
  var e = Mt(), r = Wr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(i, s, o) {
    var u = i[s];
    (!(n.call(i, s) && r(u, o)) || o === void 0 && !(s in i)) && e(i, s, o);
  }
  return Xn = a, Xn;
}
var Zn, Ul;
function ht() {
  if (Ul) return Zn;
  Ul = 1;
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
  return Zn = t, Zn;
}
var ea, Kl;
function uy() {
  if (Kl) return ea;
  Kl = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return ea = e, ea;
}
var ra, Vl;
function gr() {
  if (Vl) return ra;
  Vl = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return ra = e, ra;
}
var ta, Hl;
function ly() {
  if (Hl) return ta;
  Hl = 1;
  var e = jr(), r = gr(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ta = n, ta;
}
var na, Wl;
function pt() {
  if (Wl) return na;
  Wl = 1;
  var e = ly(), r = gr(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, i = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(s) {
    return r(s) && n.call(s, "callee") && !a.call(s, "callee");
  };
  return na = i, na;
}
var aa, Ql;
function De() {
  if (Ql) return aa;
  Ql = 1;
  var e = Array.isArray;
  return aa = e, aa;
}
var nt = { exports: {} }, ia, Yl;
function cy() {
  if (Yl) return ia;
  Yl = 1;
  function e() {
    return !1;
  }
  return ia = e, ia;
}
nt.exports;
var Jl;
function Yr() {
  return Jl || (Jl = 1, function(e, r) {
    var t = ur(), n = cy(), a = r && !r.nodeType && r, i = a && !0 && e && !e.nodeType && e, s = i && i.exports === a, o = s ? t.Buffer : void 0, u = o ? o.isBuffer : void 0, c = u || n;
    e.exports = c;
  }(nt, nt.exports)), nt.exports;
}
var sa, Xl;
function Lt() {
  if (Xl) return sa;
  Xl = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var i = typeof n;
    return a = a ?? e, !!a && (i == "number" || i != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return sa = t, sa;
}
var oa, Zl;
function gu() {
  if (Zl) return oa;
  Zl = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return oa = r, oa;
}
var ua, ec;
function dy() {
  if (ec) return ua;
  ec = 1;
  var e = jr(), r = gu(), t = gr(), n = "[object Arguments]", a = "[object Array]", i = "[object Boolean]", s = "[object Date]", o = "[object Error]", u = "[object Function]", c = "[object Map]", l = "[object Number]", d = "[object Object]", p = "[object RegExp]", g = "[object Set]", y = "[object String]", v = "[object WeakMap]", m = "[object ArrayBuffer]", S = "[object DataView]", O = "[object Float32Array]", w = "[object Float64Array]", $ = "[object Int8Array]", B = "[object Int16Array]", b = "[object Int32Array]", x = "[object Uint8Array]", N = "[object Uint8ClampedArray]", Y = "[object Uint16Array]", U = "[object Uint32Array]", F = {};
  F[O] = F[w] = F[$] = F[B] = F[b] = F[x] = F[N] = F[Y] = F[U] = !0, F[n] = F[a] = F[m] = F[i] = F[S] = F[s] = F[o] = F[u] = F[c] = F[l] = F[d] = F[p] = F[g] = F[y] = F[v] = !1;
  function X(ee) {
    return t(ee) && r(ee.length) && !!F[e(ee)];
  }
  return ua = X, ua;
}
var la, rc;
function jt() {
  if (rc) return la;
  rc = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return la = e, la;
}
var at = { exports: {} };
at.exports;
var tc;
function vu() {
  return tc || (tc = 1, function(e, r) {
    var t = bp(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, i = a && a.exports === n, s = i && t.process, o = function() {
      try {
        var u = a && a.require && a.require("util").types;
        return u || s && s.binding && s.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(at, at.exports)), at.exports;
}
var ca, nc;
function gt() {
  if (nc) return ca;
  nc = 1;
  var e = dy(), r = jt(), t = vu(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return ca = a, ca;
}
var da, ac;
function Ip() {
  if (ac) return da;
  ac = 1;
  var e = uy(), r = pt(), t = De(), n = Yr(), a = Lt(), i = gt(), s = Object.prototype, o = s.hasOwnProperty;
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
  return da = u, da;
}
var fa, ic;
function Ft() {
  if (ic) return fa;
  ic = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return fa = r, fa;
}
var ha, sc;
function Cp() {
  if (sc) return ha;
  sc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return ha = e, ha;
}
var pa, oc;
function fy() {
  if (oc) return pa;
  oc = 1;
  var e = Cp(), r = e(Object.keys, Object);
  return pa = r, pa;
}
var ga, uc;
function yu() {
  if (uc) return ga;
  uc = 1;
  var e = Ft(), r = fy(), t = Object.prototype, n = t.hasOwnProperty;
  function a(i) {
    if (!e(i))
      return r(i);
    var s = [];
    for (var o in Object(i))
      n.call(i, o) && o != "constructor" && s.push(o);
    return s;
  }
  return ga = a, ga;
}
var va, lc;
function Ir() {
  if (lc) return va;
  lc = 1;
  var e = ft(), r = gu();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return va = t, va;
}
var ya, cc;
function Or() {
  if (cc) return ya;
  cc = 1;
  var e = Ip(), r = yu(), t = Ir();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return ya = n, ya;
}
var ma, dc;
function hy() {
  if (dc) return ma;
  dc = 1;
  var e = ht(), r = Or();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return ma = t, ma;
}
var ba, fc;
function py() {
  if (fc) return ba;
  fc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return ba = e, ba;
}
var _a, hc;
function gy() {
  if (hc) return _a;
  hc = 1;
  var e = ar(), r = Ft(), t = py(), n = Object.prototype, a = n.hasOwnProperty;
  function i(s) {
    if (!e(s))
      return t(s);
    var o = r(s), u = [];
    for (var c in s)
      c == "constructor" && (o || !a.call(s, c)) || u.push(c);
    return u;
  }
  return _a = i, _a;
}
var wa, pc;
function zr() {
  if (pc) return wa;
  pc = 1;
  var e = Ip(), r = gy(), t = Ir();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return wa = n, wa;
}
var Ia, gc;
function vy() {
  if (gc) return Ia;
  gc = 1;
  var e = ht(), r = zr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return Ia = t, Ia;
}
var it = { exports: {} };
it.exports;
var vc;
function qp() {
  return vc || (vc = 1, function(e, r) {
    var t = ur(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, i = a && a.exports === n, s = i ? t.Buffer : void 0, o = s ? s.allocUnsafe : void 0;
    function u(c, l) {
      if (l)
        return c.slice();
      var d = c.length, p = o ? o(d) : new c.constructor(d);
      return c.copy(p), p;
    }
    e.exports = u;
  }(it, it.exports)), it.exports;
}
var Ca, yc;
function Ep() {
  if (yc) return Ca;
  yc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return Ca = e, Ca;
}
var qa, mc;
function Sp() {
  if (mc) return qa;
  mc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, i = 0, s = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (s[i++] = o);
    }
    return s;
  }
  return qa = e, qa;
}
var Ea, bc;
function xp() {
  if (bc) return Ea;
  bc = 1;
  function e() {
    return [];
  }
  return Ea = e, Ea;
}
var Sa, _c;
function mu() {
  if (_c) return Sa;
  _c = 1;
  var e = Sp(), r = xp(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, i = a ? function(s) {
    return s == null ? [] : (s = Object(s), e(a(s), function(o) {
      return n.call(s, o);
    }));
  } : r;
  return Sa = i, Sa;
}
var xa, wc;
function yy() {
  if (wc) return xa;
  wc = 1;
  var e = ht(), r = mu();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return xa = t, xa;
}
var Ra, Ic;
function bu() {
  if (Ic) return Ra;
  Ic = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, i = r.length; ++n < a; )
      r[i + n] = t[n];
    return r;
  }
  return Ra = e, Ra;
}
var Ta, Cc;
function zt() {
  if (Cc) return Ta;
  Cc = 1;
  var e = Cp(), r = e(Object.getPrototypeOf, Object);
  return Ta = r, Ta;
}
var ka, qc;
function Rp() {
  if (qc) return ka;
  qc = 1;
  var e = bu(), r = zt(), t = mu(), n = xp(), a = Object.getOwnPropertySymbols, i = a ? function(s) {
    for (var o = []; s; )
      e(o, t(s)), s = r(s);
    return o;
  } : n;
  return ka = i, ka;
}
var Pa, Ec;
function my() {
  if (Ec) return Pa;
  Ec = 1;
  var e = ht(), r = Rp();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Pa = t, Pa;
}
var Aa, Sc;
function Tp() {
  if (Sc) return Aa;
  Sc = 1;
  var e = bu(), r = De();
  function t(n, a, i) {
    var s = a(n);
    return r(n) ? s : e(s, i(n));
  }
  return Aa = t, Aa;
}
var Oa, xc;
function kp() {
  if (xc) return Oa;
  xc = 1;
  var e = Tp(), r = mu(), t = Or();
  function n(a) {
    return e(a, t, r);
  }
  return Oa = n, Oa;
}
var Na, Rc;
function by() {
  if (Rc) return Na;
  Rc = 1;
  var e = Tp(), r = Rp(), t = zr();
  function n(a) {
    return e(a, t, r);
  }
  return Na = n, Na;
}
var Da, Tc;
function _y() {
  if (Tc) return Da;
  Tc = 1;
  var e = Fr(), r = ur(), t = e(r, "DataView");
  return Da = t, Da;
}
var Ma, kc;
function wy() {
  if (kc) return Ma;
  kc = 1;
  var e = Fr(), r = ur(), t = e(r, "Promise");
  return Ma = t, Ma;
}
var $a, Pc;
function Pp() {
  if (Pc) return $a;
  Pc = 1;
  var e = Fr(), r = ur(), t = e(r, "Set");
  return $a = t, $a;
}
var La, Ac;
function Iy() {
  if (Ac) return La;
  Ac = 1;
  var e = Fr(), r = ur(), t = e(r, "WeakMap");
  return La = t, La;
}
var ja, Oc;
function Jr() {
  if (Oc) return ja;
  Oc = 1;
  var e = _y(), r = fu(), t = wy(), n = Pp(), a = Iy(), i = jr(), s = _p(), o = "[object Map]", u = "[object Object]", c = "[object Promise]", l = "[object Set]", d = "[object WeakMap]", p = "[object DataView]", g = s(e), y = s(r), v = s(t), m = s(n), S = s(a), O = i;
  return (e && O(new e(new ArrayBuffer(1))) != p || r && O(new r()) != o || t && O(t.resolve()) != c || n && O(new n()) != l || a && O(new a()) != d) && (O = function(w) {
    var $ = i(w), B = $ == u ? w.constructor : void 0, b = B ? s(B) : "";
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
  }), ja = O, ja;
}
var Fa, Nc;
function Cy() {
  if (Nc) return Fa;
  Nc = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, i = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (i.index = n.index, i.input = n.input), i;
  }
  return Fa = t, Fa;
}
var za, Dc;
function Ap() {
  if (Dc) return za;
  Dc = 1;
  var e = ur(), r = e.Uint8Array;
  return za = r, za;
}
var Ba, Mc;
function _u() {
  if (Mc) return Ba;
  Mc = 1;
  var e = Ap();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Ba = r, Ba;
}
var Ga, $c;
function qy() {
  if ($c) return Ga;
  $c = 1;
  var e = _u();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return Ga = r, Ga;
}
var Ua, Lc;
function Ey() {
  if (Lc) return Ua;
  Lc = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Ua = r, Ua;
}
var Ka, jc;
function Sy() {
  if (jc) return Ka;
  jc = 1;
  var e = Qr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return Ka = n, Ka;
}
var Va, Fc;
function Op() {
  if (Fc) return Va;
  Fc = 1;
  var e = _u();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return Va = r, Va;
}
var Ha, zc;
function xy() {
  if (zc) return Ha;
  zc = 1;
  var e = _u(), r = qy(), t = Ey(), n = Sy(), a = Op(), i = "[object Boolean]", s = "[object Date]", o = "[object Map]", u = "[object Number]", c = "[object RegExp]", l = "[object Set]", d = "[object String]", p = "[object Symbol]", g = "[object ArrayBuffer]", y = "[object DataView]", v = "[object Float32Array]", m = "[object Float64Array]", S = "[object Int8Array]", O = "[object Int16Array]", w = "[object Int32Array]", $ = "[object Uint8Array]", B = "[object Uint8ClampedArray]", b = "[object Uint16Array]", x = "[object Uint32Array]";
  function N(Y, U, F) {
    var X = Y.constructor;
    switch (U) {
      case g:
        return e(Y);
      case i:
      case s:
        return new X(+Y);
      case y:
        return r(Y, F);
      case v:
      case m:
      case S:
      case O:
      case w:
      case $:
      case B:
      case b:
      case x:
        return a(Y, F);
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
  return Ha = N, Ha;
}
var Wa, Bc;
function Np() {
  if (Bc) return Wa;
  Bc = 1;
  var e = ar(), r = Object.create, t = /* @__PURE__ */ function() {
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
  return Wa = t, Wa;
}
var Qa, Gc;
function Dp() {
  if (Gc) return Qa;
  Gc = 1;
  var e = Np(), r = zt(), t = Ft();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return Qa = n, Qa;
}
var Ya, Uc;
function Ry() {
  if (Uc) return Ya;
  Uc = 1;
  var e = Jr(), r = gr(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return Ya = n, Ya;
}
var Ja, Kc;
function Ty() {
  if (Kc) return Ja;
  Kc = 1;
  var e = Ry(), r = jt(), t = vu(), n = t && t.isMap, a = n ? r(n) : e;
  return Ja = a, Ja;
}
var Xa, Vc;
function ky() {
  if (Vc) return Xa;
  Vc = 1;
  var e = Jr(), r = gr(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return Xa = n, Xa;
}
var Za, Hc;
function Py() {
  if (Hc) return Za;
  Hc = 1;
  var e = ky(), r = jt(), t = vu(), n = t && t.isSet, a = n ? r(n) : e;
  return Za = a, Za;
}
var ei, Wc;
function Mp() {
  if (Wc) return ei;
  Wc = 1;
  var e = Dt(), r = pu(), t = $t(), n = hy(), a = vy(), i = qp(), s = Ep(), o = yy(), u = my(), c = kp(), l = by(), d = Jr(), p = Cy(), g = xy(), y = Dp(), v = De(), m = Yr(), S = Ty(), O = ar(), w = Py(), $ = Or(), B = zr(), b = 1, x = 2, N = 4, Y = "[object Arguments]", U = "[object Array]", F = "[object Boolean]", X = "[object Date]", ee = "[object Error]", ie = "[object Function]", j = "[object GeneratorFunction]", oe = "[object Map]", H = "[object Number]", k = "[object Object]", J = "[object RegExp]", A = "[object Set]", q = "[object String]", R = "[object Symbol]", V = "[object WeakMap]", W = "[object ArrayBuffer]", _e = "[object DataView]", Ee = "[object Float32Array]", Se = "[object Float64Array]", cr = "[object Int8Array]", Ur = "[object Int16Array]", Nr = "[object Int32Array]", Kr = "[object Uint8Array]", dr = "[object Uint8ClampedArray]", qr = "[object Uint16Array]", sr = "[object Uint32Array]", pe = {};
  pe[Y] = pe[U] = pe[W] = pe[_e] = pe[F] = pe[X] = pe[Ee] = pe[Se] = pe[cr] = pe[Ur] = pe[Nr] = pe[oe] = pe[H] = pe[k] = pe[J] = pe[A] = pe[q] = pe[R] = pe[Kr] = pe[dr] = pe[qr] = pe[sr] = !0, pe[ee] = pe[ie] = pe[V] = !1;
  function Ue(ce, fe, je, we, Ye, Ke) {
    var Oe, re = fe & b, Me = fe & x, Dr = fe & N;
    if (je && (Oe = Ye ? je(ce, we, Ye, Ke) : je(ce)), Oe !== void 0)
      return Oe;
    if (!O(ce))
      return ce;
    var ge = v(ce);
    if (ge) {
      if (Oe = p(ce), !re)
        return s(ce, Oe);
    } else {
      var Fe = d(ce), fr = Fe == ie || Fe == j;
      if (m(ce))
        return i(ce, re);
      if (Fe == k || Fe == Y || fr && !Ye) {
        if (Oe = Me || fr ? {} : y(ce), !re)
          return Me ? u(ce, a(Oe, ce)) : o(ce, n(Oe, ce));
      } else {
        if (!pe[Fe])
          return Ye ? ce : {};
        Oe = g(ce, Fe, re);
      }
    }
    Ke || (Ke = new e());
    var Je = Ke.get(ce);
    if (Je)
      return Je;
    Ke.set(ce, Oe), w(ce) ? ce.forEach(function(rr) {
      Oe.add(Ue(rr, fe, je, rr, ce, Ke));
    }) : S(ce) && ce.forEach(function(rr, Ve) {
      Oe.set(Ve, Ue(rr, fe, je, Ve, ce, Ke));
    });
    var Mr = Dr ? Me ? l : c : Me ? B : $, Xe = ge ? void 0 : Mr(ce);
    return r(Xe || ce, function(rr, Ve) {
      Xe && (Ve = rr, rr = ce[Ve]), t(Oe, Ve, Ue(rr, fe, je, Ve, ce, Ke));
    }), Oe;
  }
  return ei = Ue, ei;
}
var ri, Qc;
function Ay() {
  if (Qc) return ri;
  Qc = 1;
  var e = Mp(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return ri = t, ri;
}
var ti, Yc;
function wu() {
  if (Yc) return ti;
  Yc = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return ti = e, ti;
}
var ni, Jc;
function Oy() {
  if (Jc) return ni;
  Jc = 1;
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
  return ni = e, ni;
}
var ai, Xc;
function Iu() {
  if (Xc) return ai;
  Xc = 1;
  var e = Oy(), r = e();
  return ai = r, ai;
}
var ii, Zc;
function Cu() {
  if (Zc) return ii;
  Zc = 1;
  var e = Iu(), r = Or();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return ii = t, ii;
}
var si, ed;
function Ny() {
  if (ed) return si;
  ed = 1;
  var e = Ir();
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
  return si = r, si;
}
var oi, rd;
function Bt() {
  if (rd) return oi;
  rd = 1;
  var e = Cu(), r = Ny(), t = r(e);
  return oi = t, oi;
}
var ui, td;
function Br() {
  if (td) return ui;
  td = 1;
  function e(r) {
    return r;
  }
  return ui = e, ui;
}
var li, nd;
function $p() {
  if (nd) return li;
  nd = 1;
  var e = Br();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return li = r, li;
}
var ci, ad;
function Lp() {
  if (ad) return ci;
  ad = 1;
  var e = pu(), r = Bt(), t = $p(), n = De();
  function a(i, s) {
    var o = n(i) ? e : r;
    return o(i, t(s));
  }
  return ci = a, ci;
}
var di, id;
function jp() {
  return id || (id = 1, di = Lp()), di;
}
var fi, sd;
function Dy() {
  if (sd) return fi;
  sd = 1;
  var e = Bt();
  function r(t, n) {
    var a = [];
    return e(t, function(i, s, o) {
      n(i, s, o) && a.push(i);
    }), a;
  }
  return fi = r, fi;
}
var hi, od;
function My() {
  if (od) return hi;
  od = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return hi = r, hi;
}
var pi, ud;
function $y() {
  if (ud) return pi;
  ud = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return pi = e, pi;
}
var gi, ld;
function Fp() {
  if (ld) return gi;
  ld = 1;
  var e = hu(), r = My(), t = $y();
  function n(a) {
    var i = -1, s = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++i < s; )
      this.add(a[i]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, gi = n, gi;
}
var vi, cd;
function Ly() {
  if (cd) return vi;
  cd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return vi = e, vi;
}
var yi, dd;
function zp() {
  if (dd) return yi;
  dd = 1;
  function e(r, t) {
    return r.has(t);
  }
  return yi = e, yi;
}
var mi, fd;
function Bp() {
  if (fd) return mi;
  fd = 1;
  var e = Fp(), r = Ly(), t = zp(), n = 1, a = 2;
  function i(s, o, u, c, l, d) {
    var p = u & n, g = s.length, y = o.length;
    if (g != y && !(p && y > g))
      return !1;
    var v = d.get(s), m = d.get(o);
    if (v && m)
      return v == o && m == s;
    var S = -1, O = !0, w = u & a ? new e() : void 0;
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
      if (w) {
        if (!r(o, function(x, N) {
          if (!t(w, N) && ($ === x || l($, x, u, c, d)))
            return w.push(N);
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
  return mi = i, mi;
}
var bi, hd;
function jy() {
  if (hd) return bi;
  hd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, i) {
      n[++t] = [i, a];
    }), n;
  }
  return bi = e, bi;
}
var _i, pd;
function qu() {
  if (pd) return _i;
  pd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return _i = e, _i;
}
var wi, gd;
function Fy() {
  if (gd) return wi;
  gd = 1;
  var e = Qr(), r = Ap(), t = Wr(), n = Bp(), a = jy(), i = qu(), s = 1, o = 2, u = "[object Boolean]", c = "[object Date]", l = "[object Error]", d = "[object Map]", p = "[object Number]", g = "[object RegExp]", y = "[object Set]", v = "[object String]", m = "[object Symbol]", S = "[object ArrayBuffer]", O = "[object DataView]", w = e ? e.prototype : void 0, $ = w ? w.valueOf : void 0;
  function B(b, x, N, Y, U, F, X) {
    switch (N) {
      case O:
        if (b.byteLength != x.byteLength || b.byteOffset != x.byteOffset)
          return !1;
        b = b.buffer, x = x.buffer;
      case S:
        return !(b.byteLength != x.byteLength || !F(new r(b), new r(x)));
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
        var ee = a;
      case y:
        var ie = Y & s;
        if (ee || (ee = i), b.size != x.size && !ie)
          return !1;
        var j = X.get(b);
        if (j)
          return j == x;
        Y |= o, X.set(b, x);
        var oe = n(ee(b), ee(x), Y, U, F, X);
        return X.delete(b), oe;
      case m:
        if ($)
          return $.call(b) == $.call(x);
    }
    return !1;
  }
  return wi = B, wi;
}
var Ii, vd;
function zy() {
  if (vd) return Ii;
  vd = 1;
  var e = kp(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(i, s, o, u, c, l) {
    var d = o & r, p = e(i), g = p.length, y = e(s), v = y.length;
    if (g != v && !d)
      return !1;
    for (var m = g; m--; ) {
      var S = p[m];
      if (!(d ? S in s : n.call(s, S)))
        return !1;
    }
    var O = l.get(i), w = l.get(s);
    if (O && w)
      return O == s && w == i;
    var $ = !0;
    l.set(i, s), l.set(s, i);
    for (var B = d; ++m < g; ) {
      S = p[m];
      var b = i[S], x = s[S];
      if (u)
        var N = d ? u(x, b, S, s, i, l) : u(b, x, S, i, s, l);
      if (!(N === void 0 ? b === x || c(b, x, o, u, l) : N)) {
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
  return Ii = a, Ii;
}
var Ci, yd;
function By() {
  if (yd) return Ci;
  yd = 1;
  var e = Dt(), r = Bp(), t = Fy(), n = zy(), a = Jr(), i = De(), s = Yr(), o = gt(), u = 1, c = "[object Arguments]", l = "[object Array]", d = "[object Object]", p = Object.prototype, g = p.hasOwnProperty;
  function y(v, m, S, O, w, $) {
    var B = i(v), b = i(m), x = B ? l : a(v), N = b ? l : a(m);
    x = x == c ? d : x, N = N == c ? d : N;
    var Y = x == d, U = N == d, F = x == N;
    if (F && s(v)) {
      if (!s(m))
        return !1;
      B = !0, Y = !1;
    }
    if (F && !Y)
      return $ || ($ = new e()), B || o(v) ? r(v, m, S, O, w, $) : t(v, m, x, S, O, w, $);
    if (!(S & u)) {
      var X = Y && g.call(v, "__wrapped__"), ee = U && g.call(m, "__wrapped__");
      if (X || ee) {
        var ie = X ? v.value() : v, j = ee ? m.value() : m;
        return $ || ($ = new e()), w(ie, j, S, O, $);
      }
    }
    return F ? ($ || ($ = new e()), n(v, m, S, O, w, $)) : !1;
  }
  return Ci = y, Ci;
}
var qi, md;
function Gp() {
  if (md) return qi;
  md = 1;
  var e = By(), r = gr();
  function t(n, a, i, s, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, i, s, t, o);
  }
  return qi = t, qi;
}
var Ei, bd;
function Gy() {
  if (bd) return Ei;
  bd = 1;
  var e = Dt(), r = Gp(), t = 1, n = 2;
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
  return Ei = a, Ei;
}
var Si, _d;
function Up() {
  if (_d) return Si;
  _d = 1;
  var e = ar();
  function r(t) {
    return t === t && !e(t);
  }
  return Si = r, Si;
}
var xi, wd;
function Uy() {
  if (wd) return xi;
  wd = 1;
  var e = Up(), r = Or();
  function t(n) {
    for (var a = r(n), i = a.length; i--; ) {
      var s = a[i], o = n[s];
      a[i] = [s, o, e(o)];
    }
    return a;
  }
  return xi = t, xi;
}
var Ri, Id;
function Kp() {
  if (Id) return Ri;
  Id = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return Ri = e, Ri;
}
var Ti, Cd;
function Ky() {
  if (Cd) return Ti;
  Cd = 1;
  var e = Gy(), r = Uy(), t = Kp();
  function n(a) {
    var i = r(a);
    return i.length == 1 && i[0][2] ? t(i[0][0], i[0][1]) : function(s) {
      return s === a || e(s, a, i);
    };
  }
  return Ti = n, Ti;
}
var ki, qd;
function Xr() {
  if (qd) return ki;
  qd = 1;
  var e = jr(), r = gr(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return ki = n, ki;
}
var Pi, Ed;
function Eu() {
  if (Ed) return Pi;
  Ed = 1;
  var e = De(), r = Xr(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(i, s) {
    if (e(i))
      return !1;
    var o = typeof i;
    return o == "number" || o == "symbol" || o == "boolean" || i == null || r(i) ? !0 : n.test(i) || !t.test(i) || s != null && i in Object(s);
  }
  return Pi = a, Pi;
}
var Ai, Sd;
function Vy() {
  if (Sd) return Ai;
  Sd = 1;
  var e = hu(), r = "Expected a function";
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
var Oi, xd;
function Hy() {
  if (xd) return Oi;
  xd = 1;
  var e = Vy(), r = 500;
  function t(n) {
    var a = e(n, function(s) {
      return i.size === r && i.clear(), s;
    }), i = a.cache;
    return a;
  }
  return Oi = t, Oi;
}
var Ni, Rd;
function Wy() {
  if (Rd) return Ni;
  Rd = 1;
  var e = Hy(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var i = [];
    return a.charCodeAt(0) === 46 && i.push(""), a.replace(r, function(s, o, u, c) {
      i.push(u ? c.replace(t, "$1") : o || s);
    }), i;
  });
  return Ni = n, Ni;
}
var Di, Td;
function Gt() {
  if (Td) return Di;
  Td = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, i = Array(a); ++n < a; )
      i[n] = t(r[n], n, r);
    return i;
  }
  return Di = e, Di;
}
var Mi, kd;
function Qy() {
  if (kd) return Mi;
  kd = 1;
  var e = Qr(), r = Gt(), t = De(), n = Xr(), a = e ? e.prototype : void 0, i = a ? a.toString : void 0;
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
  return Mi = s, Mi;
}
var $i, Pd;
function Vp() {
  if (Pd) return $i;
  Pd = 1;
  var e = Qy();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return $i = r, $i;
}
var Li, Ad;
function Ut() {
  if (Ad) return Li;
  Ad = 1;
  var e = De(), r = Eu(), t = Wy(), n = Vp();
  function a(i, s) {
    return e(i) ? i : r(i, s) ? [i] : t(n(i));
  }
  return Li = a, Li;
}
var ji, Od;
function vt() {
  if (Od) return ji;
  Od = 1;
  var e = Xr();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return ji = r, ji;
}
var Fi, Nd;
function Kt() {
  if (Nd) return Fi;
  Nd = 1;
  var e = Ut(), r = vt();
  function t(n, a) {
    a = e(a, n);
    for (var i = 0, s = a.length; n != null && i < s; )
      n = n[r(a[i++])];
    return i && i == s ? n : void 0;
  }
  return Fi = t, Fi;
}
var zi, Dd;
function Yy() {
  if (Dd) return zi;
  Dd = 1;
  var e = Kt();
  function r(t, n, a) {
    var i = t == null ? void 0 : e(t, n);
    return i === void 0 ? a : i;
  }
  return zi = r, zi;
}
var Bi, Md;
function Jy() {
  if (Md) return Bi;
  Md = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Bi = e, Bi;
}
var Gi, $d;
function Hp() {
  if ($d) return Gi;
  $d = 1;
  var e = Ut(), r = pt(), t = De(), n = Lt(), a = gu(), i = vt();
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
  return Gi = s, Gi;
}
var Ui, Ld;
function Wp() {
  if (Ld) return Ui;
  Ld = 1;
  var e = Jy(), r = Hp();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Ui = t, Ui;
}
var Ki, jd;
function Xy() {
  if (jd) return Ki;
  jd = 1;
  var e = Gp(), r = Yy(), t = Wp(), n = Eu(), a = Up(), i = Kp(), s = vt(), o = 1, u = 2;
  function c(l, d) {
    return n(l) && a(d) ? i(s(l), d) : function(p) {
      var g = r(p, l);
      return g === void 0 && g === d ? t(p, l) : e(d, g, o | u);
    };
  }
  return Ki = c, Ki;
}
var Vi, Fd;
function Qp() {
  if (Fd) return Vi;
  Fd = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Vi = e, Vi;
}
var Hi, zd;
function Zy() {
  if (zd) return Hi;
  zd = 1;
  var e = Kt();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return Hi = r, Hi;
}
var Wi, Bd;
function em() {
  if (Bd) return Wi;
  Bd = 1;
  var e = Qp(), r = Zy(), t = Eu(), n = vt();
  function a(i) {
    return t(i) ? e(n(i)) : r(i);
  }
  return Wi = a, Wi;
}
var Qi, Gd;
function Cr() {
  if (Gd) return Qi;
  Gd = 1;
  var e = Ky(), r = Xy(), t = Br(), n = De(), a = em();
  function i(s) {
    return typeof s == "function" ? s : s == null ? t : typeof s == "object" ? n(s) ? r(s[0], s[1]) : e(s) : a(s);
  }
  return Qi = i, Qi;
}
var Yi, Ud;
function Yp() {
  if (Ud) return Yi;
  Ud = 1;
  var e = Sp(), r = Dy(), t = Cr(), n = De();
  function a(i, s) {
    var o = n(i) ? e : r;
    return o(i, t(s, 3));
  }
  return Yi = a, Yi;
}
var Ji, Kd;
function rm() {
  if (Kd) return Ji;
  Kd = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return Ji = t, Ji;
}
var Xi, Vd;
function Jp() {
  if (Vd) return Xi;
  Vd = 1;
  var e = rm(), r = Hp();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Xi = t, Xi;
}
var Zi, Hd;
function tm() {
  if (Hd) return Zi;
  Hd = 1;
  var e = yu(), r = Jr(), t = pt(), n = De(), a = Ir(), i = Yr(), s = Ft(), o = gt(), u = "[object Map]", c = "[object Set]", l = Object.prototype, d = l.hasOwnProperty;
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
  return Zi = p, Zi;
}
var es, Wd;
function Xp() {
  if (Wd) return es;
  Wd = 1;
  function e(r) {
    return r === void 0;
  }
  return es = e, es;
}
var rs, Qd;
function Zp() {
  if (Qd) return rs;
  Qd = 1;
  var e = Bt(), r = Ir();
  function t(n, a) {
    var i = -1, s = r(n) ? Array(n.length) : [];
    return e(n, function(o, u, c) {
      s[++i] = a(o, u, c);
    }), s;
  }
  return rs = t, rs;
}
var ts, Yd;
function eg() {
  if (Yd) return ts;
  Yd = 1;
  var e = Gt(), r = Cr(), t = Zp(), n = De();
  function a(i, s) {
    var o = n(i) ? e : t;
    return o(i, r(s, 3));
  }
  return ts = a, ts;
}
var ns, Jd;
function nm() {
  if (Jd) return ns;
  Jd = 1;
  function e(r, t, n, a) {
    var i = -1, s = r == null ? 0 : r.length;
    for (a && s && (n = r[++i]); ++i < s; )
      n = t(n, r[i], i, r);
    return n;
  }
  return ns = e, ns;
}
var as, Xd;
function am() {
  if (Xd) return as;
  Xd = 1;
  function e(r, t, n, a, i) {
    return i(r, function(s, o, u) {
      n = a ? (a = !1, s) : t(n, s, o, u);
    }), n;
  }
  return as = e, as;
}
var is, Zd;
function rg() {
  if (Zd) return is;
  Zd = 1;
  var e = nm(), r = Bt(), t = Cr(), n = am(), a = De();
  function i(s, o, u) {
    var c = a(s) ? e : n, l = arguments.length < 3;
    return c(s, t(o, 4), u, l, r);
  }
  return is = i, is;
}
var ss, ef;
function im() {
  if (ef) return ss;
  ef = 1;
  var e = jr(), r = De(), t = gr(), n = "[object String]";
  function a(i) {
    return typeof i == "string" || !r(i) && t(i) && e(i) == n;
  }
  return ss = a, ss;
}
var os, rf;
function sm() {
  if (rf) return os;
  rf = 1;
  var e = Qp(), r = e("length");
  return os = r, os;
}
var us, tf;
function om() {
  if (tf) return us;
  tf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, i = "\\ufe0e\\ufe0f", s = "\\u200d", o = RegExp("[" + s + e + a + i + "]");
  function u(c) {
    return o.test(c);
  }
  return us = u, us;
}
var ls, nf;
function um() {
  if (nf) return ls;
  nf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, i = "\\ufe0e\\ufe0f", s = "[" + e + "]", o = "[" + a + "]", u = "\\ud83c[\\udffb-\\udfff]", c = "(?:" + o + "|" + u + ")", l = "[^" + e + "]", d = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", g = "\\u200d", y = c + "?", v = "[" + i + "]?", m = "(?:" + g + "(?:" + [l, d, p].join("|") + ")" + v + y + ")*", S = v + y + m, O = "(?:" + [l + o + "?", o, d, p, s].join("|") + ")", w = RegExp(u + "(?=" + u + ")|" + O + S, "g");
  function $(B) {
    for (var b = w.lastIndex = 0; w.test(B); )
      ++b;
    return b;
  }
  return ls = $, ls;
}
var cs, af;
function lm() {
  if (af) return cs;
  af = 1;
  var e = sm(), r = om(), t = um();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return cs = n, cs;
}
var ds, sf;
function cm() {
  if (sf) return ds;
  sf = 1;
  var e = yu(), r = Jr(), t = Ir(), n = im(), a = lm(), i = "[object Map]", s = "[object Set]";
  function o(u) {
    if (u == null)
      return 0;
    if (t(u))
      return n(u) ? a(u) : u.length;
    var c = r(u);
    return c == i || c == s ? u.size : e(u).length;
  }
  return ds = o, ds;
}
var fs, of;
function dm() {
  if (of) return fs;
  of = 1;
  var e = pu(), r = Np(), t = Cu(), n = Cr(), a = zt(), i = De(), s = Yr(), o = ft(), u = ar(), c = gt();
  function l(d, p, g) {
    var y = i(d), v = y || s(d) || c(d);
    if (p = n(p, 4), g == null) {
      var m = d && d.constructor;
      v ? g = y ? new m() : [] : u(d) ? g = o(m) ? r(a(d)) : {} : g = {};
    }
    return (v ? e : t)(d, function(S, O, w) {
      return p(g, S, O, w);
    }), g;
  }
  return fs = l, fs;
}
var hs, uf;
function fm() {
  if (uf) return hs;
  uf = 1;
  var e = Qr(), r = pt(), t = De(), n = e ? e.isConcatSpreadable : void 0;
  function a(i) {
    return t(i) || r(i) || !!(n && i && i[n]);
  }
  return hs = a, hs;
}
var ps, lf;
function Su() {
  if (lf) return ps;
  lf = 1;
  var e = bu(), r = fm();
  function t(n, a, i, s, o) {
    var u = -1, c = n.length;
    for (i || (i = r), o || (o = []); ++u < c; ) {
      var l = n[u];
      a > 0 && i(l) ? a > 1 ? t(l, a - 1, i, s, o) : e(o, l) : s || (o[o.length] = l);
    }
    return o;
  }
  return ps = t, ps;
}
var gs, cf;
function hm() {
  if (cf) return gs;
  cf = 1;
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
  return gs = e, gs;
}
var vs, df;
function tg() {
  if (df) return vs;
  df = 1;
  var e = hm(), r = Math.max;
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
var ys, ff;
function pm() {
  if (ff) return ys;
  ff = 1;
  var e = wu(), r = wp(), t = Br(), n = r ? function(a, i) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(i),
      writable: !0
    });
  } : t;
  return ys = n, ys;
}
var ms, hf;
function gm() {
  if (hf) return ms;
  hf = 1;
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
  return ms = n, ms;
}
var bs, pf;
function ng() {
  if (pf) return bs;
  pf = 1;
  var e = pm(), r = gm(), t = r(e);
  return bs = t, bs;
}
var _s, gf;
function Vt() {
  if (gf) return _s;
  gf = 1;
  var e = Br(), r = tg(), t = ng();
  function n(a, i) {
    return t(r(a, i, e), a + "");
  }
  return _s = n, _s;
}
var ws, vf;
function ag() {
  if (vf) return ws;
  vf = 1;
  function e(r, t, n, a) {
    for (var i = r.length, s = n + (a ? 1 : -1); a ? s-- : ++s < i; )
      if (t(r[s], s, r))
        return s;
    return -1;
  }
  return ws = e, ws;
}
var Is, yf;
function vm() {
  if (yf) return Is;
  yf = 1;
  function e(r) {
    return r !== r;
  }
  return Is = e, Is;
}
var Cs, mf;
function ym() {
  if (mf) return Cs;
  mf = 1;
  function e(r, t, n) {
    for (var a = n - 1, i = r.length; ++a < i; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return Cs = e, Cs;
}
var qs, bf;
function mm() {
  if (bf) return qs;
  bf = 1;
  var e = ag(), r = vm(), t = ym();
  function n(a, i, s) {
    return i === i ? t(a, i, s) : e(a, r, s);
  }
  return qs = n, qs;
}
var Es, _f;
function bm() {
  if (_f) return Es;
  _f = 1;
  var e = mm();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return Es = r, Es;
}
var Ss, wf;
function _m() {
  if (wf) return Ss;
  wf = 1;
  function e(r, t, n) {
    for (var a = -1, i = r == null ? 0 : r.length; ++a < i; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return Ss = e, Ss;
}
var xs, If;
function wm() {
  if (If) return xs;
  If = 1;
  function e() {
  }
  return xs = e, xs;
}
var Rs, Cf;
function Im() {
  if (Cf) return Rs;
  Cf = 1;
  var e = Pp(), r = wm(), t = qu(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(i) {
    return new e(i);
  } : r;
  return Rs = a, Rs;
}
var Ts, qf;
function Cm() {
  if (qf) return Ts;
  qf = 1;
  var e = Fp(), r = bm(), t = _m(), n = zp(), a = Im(), i = qu(), s = 200;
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
        var O = u[d], w = c ? c(O) : O;
        if (O = l || O !== 0 ? O : 0, y && w === w) {
          for (var $ = m.length; $--; )
            if (m[$] === w)
              continue e;
          c && m.push(w), v.push(O);
        } else p(m, w, l) || (m !== v && m.push(w), v.push(O));
      }
    return v;
  }
  return Ts = o, Ts;
}
var ks, Ef;
function ig() {
  if (Ef) return ks;
  Ef = 1;
  var e = Ir(), r = gr();
  function t(n) {
    return r(n) && e(n);
  }
  return ks = t, ks;
}
var Ps, Sf;
function qm() {
  if (Sf) return Ps;
  Sf = 1;
  var e = Su(), r = Vt(), t = Cm(), n = ig(), a = r(function(i) {
    return t(e(i, 1, n, !0));
  });
  return Ps = a, Ps;
}
var As, xf;
function Em() {
  if (xf) return As;
  xf = 1;
  var e = Gt();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return As = r, As;
}
var Os, Rf;
function sg() {
  if (Rf) return Os;
  Rf = 1;
  var e = Em(), r = Or();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Os = t, Os;
}
var Ns, Tf;
function ir() {
  if (Tf) return Ns;
  Tf = 1;
  var e;
  if (typeof du == "function")
    try {
      e = {
        clone: Ay(),
        constant: wu(),
        each: jp(),
        filter: Yp(),
        has: Jp(),
        isArray: De(),
        isEmpty: tm(),
        isFunction: ft(),
        isUndefined: Xp(),
        keys: Or(),
        map: eg(),
        reduce: rg(),
        size: cm(),
        transform: dm(),
        union: qm(),
        values: sg()
      };
    } catch {
    }
  return e || (e = window._), Ns = e, Ns;
}
var Ds, kf;
function xu() {
  if (kf) return Ds;
  kf = 1;
  var e = ir();
  Ds = a;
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
  return Ds;
}
var Ms, Pf;
function Sm() {
  return Pf || (Pf = 1, Ms = "2.1.8"), Ms;
}
var $s, Af;
function xm() {
  return Af || (Af = 1, $s = {
    Graph: xu(),
    version: Sm()
  }), $s;
}
var Ls, Of;
function Rm() {
  if (Of) return Ls;
  Of = 1;
  var e = ir(), r = xu();
  Ls = {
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
  return Ls;
}
var js, Nf;
function Tm() {
  if (Nf) return js;
  Nf = 1;
  var e = ir();
  js = r;
  function r(t) {
    var n = {}, a = [], i;
    function s(o) {
      e.has(n, o) || (n[o] = !0, i.push(o), e.each(t.successors(o), s), e.each(t.predecessors(o), s));
    }
    return e.each(t.nodes(), function(o) {
      i = [], s(o), i.length && a.push(i);
    }), a;
  }
  return js;
}
var Fs, Df;
function og() {
  if (Df) return Fs;
  Df = 1;
  var e = ir();
  Fs = r;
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
  }, Fs;
}
var zs, Mf;
function ug() {
  if (Mf) return zs;
  Mf = 1;
  var e = ir(), r = og();
  zs = n;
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
  return zs;
}
var Bs, $f;
function km() {
  if ($f) return Bs;
  $f = 1;
  var e = ug(), r = ir();
  Bs = t;
  function t(n, a, i) {
    return r.transform(n.nodes(), function(s, o) {
      s[o] = e(n, o, a, i);
    }, {});
  }
  return Bs;
}
var Gs, Lf;
function lg() {
  if (Lf) return Gs;
  Lf = 1;
  var e = ir();
  Gs = r;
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
  return Gs;
}
var Us, jf;
function Pm() {
  if (jf) return Us;
  jf = 1;
  var e = ir(), r = lg();
  Us = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return Us;
}
var Ks, Ff;
function Am() {
  if (Ff) return Ks;
  Ff = 1;
  var e = ir();
  Ks = t;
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
  return Ks;
}
var Vs, zf;
function cg() {
  if (zf) return Vs;
  zf = 1;
  var e = ir();
  Vs = r, r.CycleException = t;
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
  return t.prototype = new Error(), Vs;
}
var Hs, Bf;
function Om() {
  if (Bf) return Hs;
  Bf = 1;
  var e = cg();
  Hs = r;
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
  return Hs;
}
var Ws, Gf;
function dg() {
  if (Gf) return Ws;
  Gf = 1;
  var e = ir();
  Ws = r;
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
  return Ws;
}
var Qs, Uf;
function Nm() {
  if (Uf) return Qs;
  Uf = 1;
  var e = dg();
  Qs = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return Qs;
}
var Ys, Kf;
function Dm() {
  if (Kf) return Ys;
  Kf = 1;
  var e = dg();
  Ys = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return Ys;
}
var Js, Vf;
function Mm() {
  if (Vf) return Js;
  Vf = 1;
  var e = ir(), r = xu(), t = og();
  Js = n;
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
  return Js;
}
var Xs, Hf;
function $m() {
  return Hf || (Hf = 1, Xs = {
    components: Tm(),
    dijkstra: ug(),
    dijkstraAll: km(),
    findCycles: Pm(),
    floydWarshall: Am(),
    isAcyclic: Om(),
    postorder: Nm(),
    preorder: Dm(),
    prim: Mm(),
    tarjan: lg(),
    topsort: cg()
  }), Xs;
}
var Zs, Wf;
function Lm() {
  if (Wf) return Zs;
  Wf = 1;
  var e = xm();
  return Zs = {
    Graph: e.Graph,
    json: Rm(),
    alg: $m(),
    version: e.version
  }, Zs;
}
var xt;
if (typeof du == "function")
  try {
    xt = Lm();
  } catch {
  }
xt || (xt = window.graphlib);
var lr = xt, eo, Qf;
function jm() {
  if (Qf) return eo;
  Qf = 1;
  var e = Mp(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return eo = n, eo;
}
var ro, Yf;
function Ht() {
  if (Yf) return ro;
  Yf = 1;
  var e = Wr(), r = Ir(), t = Lt(), n = ar();
  function a(i, s, o) {
    if (!n(o))
      return !1;
    var u = typeof s;
    return (u == "number" ? r(o) && t(s, o.length) : u == "string" && s in o) ? e(o[s], i) : !1;
  }
  return ro = a, ro;
}
var to, Jf;
function Fm() {
  if (Jf) return to;
  Jf = 1;
  var e = Vt(), r = Wr(), t = Ht(), n = zr(), a = Object.prototype, i = a.hasOwnProperty, s = e(function(o, u) {
    o = Object(o);
    var c = -1, l = u.length, d = l > 2 ? u[2] : void 0;
    for (d && t(u[0], u[1], d) && (l = 1); ++c < l; )
      for (var p = u[c], g = n(p), y = -1, v = g.length; ++y < v; ) {
        var m = g[y], S = o[m];
        (S === void 0 || r(S, a[m]) && !i.call(o, m)) && (o[m] = p[m]);
      }
    return o;
  });
  return to = s, to;
}
var no, Xf;
function zm() {
  if (Xf) return no;
  Xf = 1;
  var e = Cr(), r = Ir(), t = Or();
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
  return no = n, no;
}
var ao, Zf;
function Bm() {
  if (Zf) return ao;
  Zf = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return ao = r, ao;
}
var io, eh;
function Gm() {
  if (eh) return io;
  eh = 1;
  var e = Bm(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return io = t, io;
}
var so, rh;
function Um() {
  if (rh) return so;
  rh = 1;
  var e = Gm(), r = ar(), t = Xr(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, i = /^0b[01]+$/i, s = /^0o[0-7]+$/i, o = parseInt;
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
  return so = u, so;
}
var oo, th;
function fg() {
  if (th) return oo;
  th = 1;
  var e = Um(), r = 1 / 0, t = 17976931348623157e292;
  function n(a) {
    if (!a)
      return a === 0 ? a : 0;
    if (a = e(a), a === r || a === -r) {
      var i = a < 0 ? -1 : 1;
      return i * t;
    }
    return a === a ? a : 0;
  }
  return oo = n, oo;
}
var uo, nh;
function Km() {
  if (nh) return uo;
  nh = 1;
  var e = fg();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return uo = r, uo;
}
var lo, ah;
function Vm() {
  if (ah) return lo;
  ah = 1;
  var e = ag(), r = Cr(), t = Km(), n = Math.max;
  function a(i, s, o) {
    var u = i == null ? 0 : i.length;
    if (!u)
      return -1;
    var c = o == null ? 0 : t(o);
    return c < 0 && (c = n(u + c, 0)), e(i, r(s, 3), c);
  }
  return lo = a, lo;
}
var co, ih;
function Hm() {
  if (ih) return co;
  ih = 1;
  var e = zm(), r = Vm(), t = e(r);
  return co = t, co;
}
var fo, sh;
function hg() {
  if (sh) return fo;
  sh = 1;
  var e = Su();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return fo = r, fo;
}
var ho, oh;
function Wm() {
  if (oh) return ho;
  oh = 1;
  var e = Iu(), r = $p(), t = zr();
  function n(a, i) {
    return a == null ? a : e(a, r(i), t);
  }
  return ho = n, ho;
}
var po, uh;
function Qm() {
  if (uh) return po;
  uh = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return po = e, po;
}
var go, lh;
function Ym() {
  if (lh) return go;
  lh = 1;
  var e = Mt(), r = Cu(), t = Cr();
  function n(a, i) {
    var s = {};
    return i = t(i, 3), r(a, function(o, u, c) {
      e(s, u, i(o, u, c));
    }), s;
  }
  return go = n, go;
}
var vo, ch;
function Ru() {
  if (ch) return vo;
  ch = 1;
  var e = Xr();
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
var yo, dh;
function Jm() {
  if (dh) return yo;
  dh = 1;
  function e(r, t) {
    return r > t;
  }
  return yo = e, yo;
}
var mo, fh;
function Xm() {
  if (fh) return mo;
  fh = 1;
  var e = Ru(), r = Jm(), t = Br();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return mo = n, mo;
}
var bo, hh;
function pg() {
  if (hh) return bo;
  hh = 1;
  var e = Mt(), r = Wr();
  function t(n, a, i) {
    (i !== void 0 && !r(n[a], i) || i === void 0 && !(a in n)) && e(n, a, i);
  }
  return bo = t, bo;
}
var _o, ph;
function Zm() {
  if (ph) return _o;
  ph = 1;
  var e = jr(), r = zt(), t = gr(), n = "[object Object]", a = Function.prototype, i = Object.prototype, s = a.toString, o = i.hasOwnProperty, u = s.call(Object);
  function c(l) {
    if (!t(l) || e(l) != n)
      return !1;
    var d = r(l);
    if (d === null)
      return !0;
    var p = o.call(d, "constructor") && d.constructor;
    return typeof p == "function" && p instanceof p && s.call(p) == u;
  }
  return _o = c, _o;
}
var wo, gh;
function gg() {
  if (gh) return wo;
  gh = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return wo = e, wo;
}
var Io, vh;
function eb() {
  if (vh) return Io;
  vh = 1;
  var e = ht(), r = zr();
  function t(n) {
    return e(n, r(n));
  }
  return Io = t, Io;
}
var Co, yh;
function rb() {
  if (yh) return Co;
  yh = 1;
  var e = pg(), r = qp(), t = Op(), n = Ep(), a = Dp(), i = pt(), s = De(), o = ig(), u = Yr(), c = ft(), l = ar(), d = Zm(), p = gt(), g = gg(), y = eb();
  function v(m, S, O, w, $, B, b) {
    var x = g(m, O), N = g(S, O), Y = b.get(N);
    if (Y) {
      e(m, O, Y);
      return;
    }
    var U = B ? B(x, N, O + "", m, S, b) : void 0, F = U === void 0;
    if (F) {
      var X = s(N), ee = !X && u(N), ie = !X && !ee && p(N);
      U = N, X || ee || ie ? s(x) ? U = x : o(x) ? U = n(x) : ee ? (F = !1, U = r(N, !0)) : ie ? (F = !1, U = t(N, !0)) : U = [] : d(N) || i(N) ? (U = x, i(x) ? U = y(x) : (!l(x) || c(x)) && (U = a(N))) : F = !1;
    }
    F && (b.set(N, U), $(U, N, w, B, b), b.delete(N)), e(m, O, U);
  }
  return Co = v, Co;
}
var qo, mh;
function tb() {
  if (mh) return qo;
  mh = 1;
  var e = Dt(), r = pg(), t = Iu(), n = rb(), a = ar(), i = zr(), s = gg();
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
  return qo = o, qo;
}
var Eo, bh;
function nb() {
  if (bh) return Eo;
  bh = 1;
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
  return Eo = t, Eo;
}
var So, _h;
function ab() {
  if (_h) return So;
  _h = 1;
  var e = tb(), r = nb(), t = r(function(n, a, i) {
    e(n, a, i);
  });
  return So = t, So;
}
var xo, wh;
function vg() {
  if (wh) return xo;
  wh = 1;
  function e(r, t) {
    return r < t;
  }
  return xo = e, xo;
}
var Ro, Ih;
function ib() {
  if (Ih) return Ro;
  Ih = 1;
  var e = Ru(), r = vg(), t = Br();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return Ro = n, Ro;
}
var To, Ch;
function sb() {
  if (Ch) return To;
  Ch = 1;
  var e = Ru(), r = Cr(), t = vg();
  function n(a, i) {
    return a && a.length ? e(a, r(i, 2), t) : void 0;
  }
  return To = n, To;
}
var ko, qh;
function ob() {
  if (qh) return ko;
  qh = 1;
  var e = ur(), r = function() {
    return e.Date.now();
  };
  return ko = r, ko;
}
var Po, Eh;
function ub() {
  if (Eh) return Po;
  Eh = 1;
  var e = $t(), r = Ut(), t = Lt(), n = ar(), a = vt();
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
  return Po = i, Po;
}
var Ao, Sh;
function lb() {
  if (Sh) return Ao;
  Sh = 1;
  var e = Kt(), r = ub(), t = Ut();
  function n(a, i, s) {
    for (var o = -1, u = i.length, c = {}; ++o < u; ) {
      var l = i[o], d = e(a, l);
      s(d, l) && r(c, t(l, a), d);
    }
    return c;
  }
  return Ao = n, Ao;
}
var Oo, xh;
function cb() {
  if (xh) return Oo;
  xh = 1;
  var e = lb(), r = Wp();
  function t(n, a) {
    return e(n, a, function(i, s) {
      return r(n, s);
    });
  }
  return Oo = t, Oo;
}
var No, Rh;
function db() {
  if (Rh) return No;
  Rh = 1;
  var e = hg(), r = tg(), t = ng();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return No = n, No;
}
var Do, Th;
function fb() {
  if (Th) return Do;
  Th = 1;
  var e = cb(), r = db(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return Do = t, Do;
}
var Mo, kh;
function hb() {
  if (kh) return Mo;
  kh = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, i, s) {
    for (var o = -1, u = r(e((a - n) / (i || 1)), 0), c = Array(u); u--; )
      c[s ? u : ++o] = n, n += i;
    return c;
  }
  return Mo = t, Mo;
}
var $o, Ph;
function pb() {
  if (Ph) return $o;
  Ph = 1;
  var e = hb(), r = Ht(), t = fg();
  function n(a) {
    return function(i, s, o) {
      return o && typeof o != "number" && r(i, s, o) && (s = o = void 0), i = t(i), s === void 0 ? (s = i, i = 0) : s = t(s), o = o === void 0 ? i < s ? 1 : -1 : t(o), e(i, s, o, a);
    };
  }
  return $o = n, $o;
}
var Lo, Ah;
function gb() {
  if (Ah) return Lo;
  Ah = 1;
  var e = pb(), r = e();
  return Lo = r, Lo;
}
var jo, Oh;
function vb() {
  if (Oh) return jo;
  Oh = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return jo = e, jo;
}
var Fo, Nh;
function yb() {
  if (Nh) return Fo;
  Nh = 1;
  var e = Xr();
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
  return Fo = r, Fo;
}
var zo, Dh;
function mb() {
  if (Dh) return zo;
  Dh = 1;
  var e = yb();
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
  return zo = r, zo;
}
var Bo, Mh;
function bb() {
  if (Mh) return Bo;
  Mh = 1;
  var e = Gt(), r = Kt(), t = Cr(), n = Zp(), a = vb(), i = jt(), s = mb(), o = Br(), u = De();
  function c(l, d, p) {
    d.length ? d = e(d, function(v) {
      return u(v) ? function(m) {
        return r(m, v.length === 1 ? v[0] : v);
      } : v;
    }) : d = [o];
    var g = -1;
    d = e(d, i(t));
    var y = n(l, function(v, m, S) {
      var O = e(d, function(w) {
        return w(v);
      });
      return { criteria: O, index: ++g, value: v };
    });
    return a(y, function(v, m) {
      return s(v, m, p);
    });
  }
  return Bo = c, Bo;
}
var Go, $h;
function _b() {
  if ($h) return Go;
  $h = 1;
  var e = Su(), r = bb(), t = Vt(), n = Ht(), a = t(function(i, s) {
    if (i == null)
      return [];
    var o = s.length;
    return o > 1 && n(i, s[0], s[1]) ? s = [] : o > 2 && n(s[0], s[1], s[2]) && (s = [s[0]]), r(i, e(s, 1), []);
  });
  return Go = a, Go;
}
var Uo, Lh;
function wb() {
  if (Lh) return Uo;
  Lh = 1;
  var e = Vp(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return Uo = t, Uo;
}
var Ko, jh;
function Ib() {
  if (jh) return Ko;
  jh = 1;
  function e(r, t, n) {
    for (var a = -1, i = r.length, s = t.length, o = {}; ++a < i; ) {
      var u = a < s ? t[a] : void 0;
      n(o, r[a], u);
    }
    return o;
  }
  return Ko = e, Ko;
}
var Vo, Fh;
function Cb() {
  if (Fh) return Vo;
  Fh = 1;
  var e = $t(), r = Ib();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return Vo = t, Vo;
}
var Rt;
if (typeof du == "function")
  try {
    Rt = {
      cloneDeep: jm(),
      constant: wu(),
      defaults: Fm(),
      each: jp(),
      filter: Yp(),
      find: Hm(),
      flatten: hg(),
      forEach: Lp(),
      forIn: Wm(),
      has: Jp(),
      isUndefined: Xp(),
      last: Qm(),
      map: eg(),
      mapValues: Ym(),
      max: Xm(),
      merge: ab(),
      min: ib(),
      minBy: sb(),
      now: ob(),
      pick: fb(),
      range: gb(),
      reduce: rg(),
      sortBy: _b(),
      uniqueId: wb(),
      values: sg(),
      zipObject: Cb()
    };
  } catch {
  }
Rt || (Rt = window._);
var ke = Rt, qb = Wt;
function Wt() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
Wt.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return yg(r), r;
};
Wt.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && yg(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Wt.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, Eb)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function yg(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function Eb(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var br = ke, Sb = lr.Graph, xb = qb, Rb = kb, Tb = br.constant(1);
function kb(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = Ab(e, r || Tb), n = Pb(t.graph, t.buckets, t.zeroIdx);
  return br.flatten(br.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function Pb(e, r, t) {
  for (var n = [], a = r[r.length - 1], i = r[0], s; e.nodeCount(); ) {
    for (; s = i.dequeue(); )
      Ho(e, r, t, s);
    for (; s = a.dequeue(); )
      Ho(e, r, t, s);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (s = r[o].dequeue(), s) {
          n = n.concat(Ho(e, r, t, s, !0));
          break;
        }
    }
  }
  return n;
}
function Ho(e, r, t, n, a) {
  var i = a ? [] : void 0;
  return br.forEach(e.inEdges(n.v), function(s) {
    var o = e.edge(s), u = e.node(s.v);
    a && i.push({ v: s.v, w: s.w }), u.out -= o, ou(r, t, u);
  }), br.forEach(e.outEdges(n.v), function(s) {
    var o = e.edge(s), u = s.w, c = e.node(u);
    c.in -= o, ou(r, t, c);
  }), e.removeNode(n.v), i;
}
function Ab(e, r) {
  var t = new Sb(), n = 0, a = 0;
  br.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), br.forEach(e.edges(), function(o) {
    var u = t.edge(o.v, o.w) || 0, c = r(o), l = u + c;
    t.setEdge(o.v, o.w, l), a = Math.max(a, t.node(o.v).out += c), n = Math.max(n, t.node(o.w).in += c);
  });
  var i = br.range(a + n + 3).map(function() {
    return new xb();
  }), s = n + 1;
  return br.forEach(t.nodes(), function(o) {
    ou(i, s, t.node(o));
  }), { graph: t, buckets: i, zeroIdx: s };
}
function ou(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var Lr = ke, Ob = Rb, Nb = {
  run: Db,
  undo: $b
};
function Db(e) {
  var r = e.graph().acyclicer === "greedy" ? Ob(e, t(e)) : Mb(e);
  Lr.forEach(r, function(n) {
    var a = e.edge(n);
    e.removeEdge(n), a.forwardName = n.name, a.reversed = !0, e.setEdge(n.w, n.v, a, Lr.uniqueId("rev"));
  });
  function t(n) {
    return function(a) {
      return n.edge(a).weight;
    };
  }
}
function Mb(e) {
  var r = [], t = {}, n = {};
  function a(i) {
    Lr.has(n, i) || (n[i] = !0, t[i] = !0, Lr.forEach(e.outEdges(i), function(s) {
      Lr.has(t, s.w) ? r.push(s) : a(s.w);
    }), delete t[i]);
  }
  return Lr.forEach(e.nodes(), a), r;
}
function $b(e) {
  Lr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var be = ke, mg = lr.Graph, Qe = {
  addDummyNode: bg,
  simplify: Lb,
  asNonCompoundGraph: jb,
  successorWeights: Fb,
  predecessorWeights: zb,
  intersectRect: Bb,
  buildLayerMatrix: Gb,
  normalizeRanks: Ub,
  removeEmptyRanks: Kb,
  addBorderNode: Vb,
  maxRank: _g,
  partition: Hb,
  time: Wb,
  notime: Qb
};
function bg(e, r, t, n) {
  var a;
  do
    a = be.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function Lb(e) {
  var r = new mg().setGraph(e.graph());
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
function jb(e) {
  var r = new mg({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return be.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), be.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function Fb(e) {
  var r = be.map(e.nodes(), function(t) {
    var n = {};
    return be.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return be.zipObject(e.nodes(), r);
}
function zb(e) {
  var r = be.map(e.nodes(), function(t) {
    var n = {};
    return be.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return be.zipObject(e.nodes(), r);
}
function Bb(e, r) {
  var t = e.x, n = e.y, a = r.x - t, i = r.y - n, s = e.width / 2, o = e.height / 2;
  if (!a && !i)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var u, c;
  return Math.abs(i) * s > Math.abs(a) * o ? (i < 0 && (o = -o), u = o * a / i, c = o) : (a < 0 && (s = -s), u = s, c = s * i / a), { x: t + u, y: n + c };
}
function Gb(e) {
  var r = be.map(be.range(_g(e) + 1), function() {
    return [];
  });
  return be.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    be.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function Ub(e) {
  var r = be.min(be.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  be.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    be.has(n, "rank") && (n.rank -= r);
  });
}
function Kb(e) {
  var r = be.min(be.map(e.nodes(), function(i) {
    return e.node(i).rank;
  })), t = [];
  be.forEach(e.nodes(), function(i) {
    var s = e.node(i).rank - r;
    t[s] || (t[s] = []), t[s].push(i);
  });
  var n = 0, a = e.graph().nodeRankFactor;
  be.forEach(t, function(i, s) {
    be.isUndefined(i) && s % a !== 0 ? --n : n && be.forEach(i, function(o) {
      e.node(o).rank += n;
    });
  });
}
function Vb(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), bg(e, "border", a, r);
}
function _g(e) {
  return be.max(be.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!be.isUndefined(t))
      return t;
  }));
}
function Hb(e, r) {
  var t = { lhs: [], rhs: [] };
  return be.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function Wb(e, r) {
  var t = be.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (be.now() - t) + "ms");
  }
}
function Qb(e, r) {
  return r();
}
var wg = ke, Yb = Qe, Jb = {
  run: Xb,
  undo: e_
};
function Xb(e) {
  e.graph().dummyChains = [], wg.forEach(e.edges(), function(r) {
    Zb(e, r);
  });
}
function Zb(e, r) {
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
      }, c = Yb.addDummyNode(e, "edge", l, "_d"), n === u && (l.width = o.width, l.height = o.height, l.dummy = "edge-label", l.labelpos = o.labelpos), e.setEdge(t, c, { weight: o.weight }, s), d === 0 && e.graph().dummyChains.push(c), t = c;
    e.setEdge(t, a, { weight: o.weight }, s);
  }
}
function e_(e) {
  wg.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var wt = ke, Qt = {
  longestPath: r_,
  slack: t_
};
function r_(e) {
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
function t_(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var Tt = ke, n_ = lr.Graph, kt = Qt.slack, Ig = a_;
function a_(e) {
  var r = new n_({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, i; i_(r, e) < n; )
    a = s_(r, e), i = r.hasNode(a.v) ? kt(e, a) : -kt(e, a), o_(r, e, i);
  return r;
}
function i_(e, r) {
  function t(n) {
    Tt.forEach(r.nodeEdges(n), function(a) {
      var i = a.v, s = n === i ? a.w : i;
      !e.hasNode(s) && !kt(r, a) && (e.setNode(s, {}), e.setEdge(n, s, {}), t(s));
    });
  }
  return Tt.forEach(e.nodes(), t), e.nodeCount();
}
function s_(e, r) {
  return Tt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return kt(r, t);
  });
}
function o_(e, r, t) {
  Tt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var wr = ke, u_ = Ig, l_ = Qt.slack, c_ = Qt.longestPath, d_ = lr.alg.preorder, f_ = lr.alg.postorder, h_ = Qe.simplify, p_ = Gr;
Gr.initLowLimValues = ku;
Gr.initCutValues = Tu;
Gr.calcCutValue = Cg;
Gr.leaveEdge = Eg;
Gr.enterEdge = Sg;
Gr.exchangeEdges = xg;
function Gr(e) {
  e = h_(e), c_(e);
  var r = u_(e);
  ku(r), Tu(r, e);
  for (var t, n; t = Eg(r); )
    n = Sg(r, e, t), xg(r, e, t, n);
}
function Tu(e, r) {
  var t = f_(e, e.nodes());
  t = t.slice(0, t.length - 1), wr.forEach(t, function(n) {
    g_(e, r, n);
  });
}
function g_(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = Cg(e, r, t);
}
function Cg(e, r, t) {
  var n = e.node(t), a = n.parent, i = !0, s = r.edge(t, a), o = 0;
  return s || (i = !1, s = r.edge(a, t)), o = s.weight, wr.forEach(r.nodeEdges(t), function(u) {
    var c = u.v === t, l = c ? u.w : u.v;
    if (l !== a) {
      var d = c === i, p = r.edge(u).weight;
      if (o += d ? p : -p, y_(e, t, l)) {
        var g = e.edge(t, l).cutvalue;
        o += d ? -g : g;
      }
    }
  }), o;
}
function ku(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), qg(e, {}, 1, r);
}
function qg(e, r, t, n, a) {
  var i = t, s = e.node(n);
  return r[n] = !0, wr.forEach(e.neighbors(n), function(o) {
    wr.has(r, o) || (t = qg(e, r, t, o, n));
  }), s.low = i, s.lim = t++, a ? s.parent = a : delete s.parent, t;
}
function Eg(e) {
  return wr.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function Sg(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var i = e.node(n), s = e.node(a), o = i, u = !1;
  i.lim > s.lim && (o = s, u = !0);
  var c = wr.filter(r.edges(), function(l) {
    return u === zh(e, e.node(l.v), o) && u !== zh(e, e.node(l.w), o);
  });
  return wr.minBy(c, function(l) {
    return l_(r, l);
  });
}
function xg(e, r, t, n) {
  var a = t.v, i = t.w;
  e.removeEdge(a, i), e.setEdge(n.v, n.w, {}), ku(e), Tu(e, r), v_(e, r);
}
function v_(e, r) {
  var t = wr.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = d_(e, t);
  n = n.slice(1), wr.forEach(n, function(a) {
    var i = e.node(a).parent, s = r.edge(a, i), o = !1;
    s || (s = r.edge(i, a), o = !0), r.node(a).rank = r.node(i).rank + (o ? s.minlen : -s.minlen);
  });
}
function y_(e, r, t) {
  return e.hasEdge(r, t);
}
function zh(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var m_ = Qt, Rg = m_.longestPath, b_ = Ig, __ = p_, w_ = I_;
function I_(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      Bh(e);
      break;
    case "tight-tree":
      q_(e);
      break;
    case "longest-path":
      C_(e);
      break;
    default:
      Bh(e);
  }
}
var C_ = Rg;
function q_(e) {
  Rg(e), b_(e);
}
function Bh(e) {
  __(e);
}
var uu = ke, E_ = S_;
function S_(e) {
  var r = R_(e);
  uu.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, i = x_(e, r, a.v, a.w), s = i.path, o = i.lca, u = 0, c = s[u], l = !0; t !== a.w; ) {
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
function x_(e, r, t, n) {
  var a = [], i = [], s = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), u, c;
  u = t;
  do
    u = e.parent(u), a.push(u);
  while (u && (r[u].low > s || o > r[u].lim));
  for (c = u, u = n; (u = e.parent(u)) !== c; )
    i.push(u);
  return { path: a.concat(i.reverse()), lca: c };
}
function R_(e) {
  var r = {}, t = 0;
  function n(a) {
    var i = t;
    uu.forEach(e.children(a), n), r[a] = { low: i, lim: t++ };
  }
  return uu.forEach(e.children(), n), r;
}
var _r = ke, lu = Qe, T_ = {
  run: k_,
  cleanup: O_
};
function k_(e) {
  var r = lu.addDummyNode(e, "root", {}, "_root"), t = P_(e), n = _r.max(_r.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, _r.forEach(e.edges(), function(s) {
    e.edge(s).minlen *= a;
  });
  var i = A_(e) + 1;
  _r.forEach(e.children(), function(s) {
    Tg(e, r, a, i, n, t, s);
  }), e.graph().nodeRankFactor = a;
}
function Tg(e, r, t, n, a, i, s) {
  var o = e.children(s);
  if (!o.length) {
    s !== r && e.setEdge(r, s, { weight: 0, minlen: t });
    return;
  }
  var u = lu.addBorderNode(e, "_bt"), c = lu.addBorderNode(e, "_bb"), l = e.node(s);
  e.setParent(u, s), l.borderTop = u, e.setParent(c, s), l.borderBottom = c, _r.forEach(o, function(d) {
    Tg(e, r, t, n, a, i, d);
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
function P_(e) {
  var r = {};
  function t(n, a) {
    var i = e.children(n);
    i && i.length && _r.forEach(i, function(s) {
      t(s, a + 1);
    }), r[n] = a;
  }
  return _r.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function A_(e) {
  return _r.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function O_(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, _r.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var Wo = ke, N_ = Qe, D_ = M_;
function M_(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && Wo.forEach(n, r), Wo.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var i = a.minRank, s = a.maxRank + 1; i < s; ++i)
        Gh(e, "borderLeft", "_bl", t, a, i), Gh(e, "borderRight", "_br", t, a, i);
    }
  }
  Wo.forEach(e.children(), r);
}
function Gh(e, r, t, n, a, i) {
  var s = { width: 0, height: 0, rank: i, borderType: r }, o = a[r][i - 1], u = N_.addDummyNode(e, "border", s, t);
  a[r][i] = u, e.setParent(u, n), o && e.setEdge(o, u, { weight: 1 });
}
var pr = ke, $_ = {
  adjust: L_,
  undo: j_
};
function L_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && kg(e);
}
function j_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && F_(e), (r === "lr" || r === "rl") && (z_(e), kg(e));
}
function kg(e) {
  pr.forEach(e.nodes(), function(r) {
    Uh(e.node(r));
  }), pr.forEach(e.edges(), function(r) {
    Uh(e.edge(r));
  });
}
function Uh(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function F_(e) {
  pr.forEach(e.nodes(), function(r) {
    Qo(e.node(r));
  }), pr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    pr.forEach(t.points, Qo), pr.has(t, "y") && Qo(t);
  });
}
function Qo(e) {
  e.y = -e.y;
}
function z_(e) {
  pr.forEach(e.nodes(), function(r) {
    Yo(e.node(r));
  }), pr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    pr.forEach(t.points, Yo), pr.has(t, "x") && Yo(t);
  });
}
function Yo(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var mr = ke, B_ = G_;
function G_(e) {
  var r = {}, t = mr.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = mr.max(mr.map(t, function(o) {
    return e.node(o).rank;
  })), a = mr.map(mr.range(n + 1), function() {
    return [];
  });
  function i(o) {
    if (!mr.has(r, o)) {
      r[o] = !0;
      var u = e.node(o);
      a[u.rank].push(o), mr.forEach(e.successors(o), i);
    }
  }
  var s = mr.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return mr.forEach(s, i), a;
}
var Sr = ke, U_ = K_;
function K_(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += V_(e, r[n - 1], r[n]);
  return t;
}
function V_(e, r, t) {
  for (var n = Sr.zipObject(
    t,
    Sr.map(t, function(c, l) {
      return l;
    })
  ), a = Sr.flatten(Sr.map(r, function(c) {
    return Sr.sortBy(Sr.map(e.outEdges(c), function(l) {
      return { pos: n[l.w], weight: e.edge(l).weight };
    }), "pos");
  }), !0), i = 1; i < t.length; ) i <<= 1;
  var s = 2 * i - 1;
  i -= 1;
  var o = Sr.map(new Array(s), function() {
    return 0;
  }), u = 0;
  return Sr.forEach(a.forEach(function(c) {
    var l = c.pos + i;
    o[l] += c.weight;
    for (var d = 0; l > 0; )
      l % 2 && (d += o[l + 1]), l = l - 1 >> 1, o[l] += c.weight;
    u += c.weight * d;
  })), u;
}
var Kh = ke, H_ = W_;
function W_(e, r) {
  return Kh.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = Kh.reduce(n, function(i, s) {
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
var Ze = ke, Q_ = Y_;
function Y_(e, r) {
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
  return J_(n);
}
function J_(e) {
  var r = [];
  function t(i) {
    return function(s) {
      s.merged || (Ze.isUndefined(s.barycenter) || Ze.isUndefined(i.barycenter) || s.barycenter >= i.barycenter) && X_(i, s);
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
function X_(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var st = ke, Z_ = Qe, ew = rw;
function rw(e, r) {
  var t = Z_.partition(e, function(l) {
    return st.has(l, "barycenter");
  }), n = t.lhs, a = st.sortBy(t.rhs, function(l) {
    return -l.i;
  }), i = [], s = 0, o = 0, u = 0;
  n.sort(tw(!!r)), u = Vh(i, a, u), st.forEach(n, function(l) {
    u += l.vs.length, i.push(l.vs), s += l.barycenter * l.weight, o += l.weight, u = Vh(i, a, u);
  });
  var c = { vs: st.flatten(i, !0) };
  return o && (c.barycenter = s / o, c.weight = o), c;
}
function Vh(e, r, t) {
  for (var n; r.length && (n = st.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function tw(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Rr = ke, nw = H_, aw = Q_, iw = ew, sw = Pg;
function Pg(e, r, t, n) {
  var a = e.children(r), i = e.node(r), s = i ? i.borderLeft : void 0, o = i ? i.borderRight : void 0, u = {};
  s && (a = Rr.filter(a, function(y) {
    return y !== s && y !== o;
  }));
  var c = nw(e, a);
  Rr.forEach(c, function(y) {
    if (e.children(y.v).length) {
      var v = Pg(e, y.v, t, n);
      u[y.v] = v, Rr.has(v, "barycenter") && uw(y, v);
    }
  });
  var l = aw(c, t);
  ow(l, u);
  var d = iw(l, n);
  if (s && (d.vs = Rr.flatten([s, d.vs, o], !0), e.predecessors(s).length)) {
    var p = e.node(e.predecessors(s)[0]), g = e.node(e.predecessors(o)[0]);
    Rr.has(d, "barycenter") || (d.barycenter = 0, d.weight = 0), d.barycenter = (d.barycenter * d.weight + p.order + g.order) / (d.weight + 2), d.weight += 2;
  }
  return d;
}
function ow(e, r) {
  Rr.forEach(e, function(t) {
    t.vs = Rr.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function uw(e, r) {
  Rr.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var ot = ke, lw = lr.Graph, cw = dw;
function dw(e, r, t) {
  var n = fw(e), a = new lw({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(i) {
    return e.node(i);
  });
  return ot.forEach(e.nodes(), function(i) {
    var s = e.node(i), o = e.parent(i);
    (s.rank === r || s.minRank <= r && r <= s.maxRank) && (a.setNode(i), a.setParent(i, o || n), ot.forEach(e[t](i), function(u) {
      var c = u.v === i ? u.w : u.v, l = a.edge(c, i), d = ot.isUndefined(l) ? 0 : l.weight;
      a.setEdge(c, i, { weight: e.edge(u).weight + d });
    }), ot.has(s, "minRank") && a.setNode(i, {
      borderLeft: s.borderLeft[r],
      borderRight: s.borderRight[r]
    }));
  }), a;
}
function fw(e) {
  for (var r; e.hasNode(r = ot.uniqueId("_root")); ) ;
  return r;
}
var hw = ke, pw = gw;
function gw(e, r, t) {
  var n = {}, a;
  hw.forEach(t, function(i) {
    for (var s = e.parent(i), o, u; s; ) {
      if (o = e.parent(s), o ? (u = n[o], n[o] = s) : (u = a, a = s), u && u !== s) {
        r.setEdge(u, s);
        return;
      }
      s = o;
    }
  });
}
var kr = ke, vw = B_, yw = U_, mw = sw, bw = cw, _w = pw, ww = lr.Graph, Hh = Qe, Iw = Cw;
function Cw(e) {
  var r = Hh.maxRank(e), t = Wh(e, kr.range(1, r + 1), "inEdges"), n = Wh(e, kr.range(r - 1, -1, -1), "outEdges"), a = vw(e);
  Qh(e, a);
  for (var i = Number.POSITIVE_INFINITY, s, o = 0, u = 0; u < 4; ++o, ++u) {
    qw(o % 2 ? t : n, o % 4 >= 2), a = Hh.buildLayerMatrix(e);
    var c = yw(e, a);
    c < i && (u = 0, s = kr.cloneDeep(a), i = c);
  }
  Qh(e, s);
}
function Wh(e, r, t) {
  return kr.map(r, function(n) {
    return bw(e, n, t);
  });
}
function qw(e, r) {
  var t = new ww();
  kr.forEach(e, function(n) {
    var a = n.graph().root, i = mw(n, a, t, r);
    kr.forEach(i.vs, function(s, o) {
      n.node(s).order = o;
    }), _w(n, t, i.vs);
  });
}
function Qh(e, r) {
  kr.forEach(r, function(t) {
    kr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var ne = ke, Ew = lr.Graph, Sw = Qe, xw = {
  positionX: Lw
};
function Rw(e, r) {
  var t = {};
  function n(a, i) {
    var s = 0, o = 0, u = a.length, c = ne.last(i);
    return ne.forEach(i, function(l, d) {
      var p = kw(e, l), g = p ? e.node(p).order : u;
      (p || l === c) && (ne.forEach(i.slice(o, d + 1), function(y) {
        ne.forEach(e.predecessors(y), function(v) {
          var m = e.node(v), S = m.order;
          (S < s || g < S) && !(m.dummy && e.node(y).dummy) && Ag(t, v, y);
        });
      }), o = d + 1, s = g);
    }), i;
  }
  return ne.reduce(r, n), t;
}
function Tw(e, r) {
  var t = {};
  function n(i, s, o, u, c) {
    var l;
    ne.forEach(ne.range(s, o), function(d) {
      l = i[d], e.node(l).dummy && ne.forEach(e.predecessors(l), function(p) {
        var g = e.node(p);
        g.dummy && (g.order < u || g.order > c) && Ag(t, p, l);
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
function kw(e, r) {
  if (e.node(r).dummy)
    return ne.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function Ag(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var a = e[r];
  a || (e[r] = a = {}), a[t] = !0;
}
function Pw(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return ne.has(e[r], t);
}
function Aw(e, r, t, n) {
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
          i[c] === c && u < s[y] && !Pw(t, c, y) && (i[y] = c, i[c] = a[c] = a[y], u = s[y]);
        }
      }
    });
  }), { root: a, align: i };
}
function Ow(e, r, t, n, a) {
  var i = {}, s = Nw(e, r, t, a), o = a ? "borderLeft" : "borderRight";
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
function Nw(e, r, t, n) {
  var a = new Ew(), i = e.graph(), s = jw(i.nodesep, i.edgesep, n);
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
function Dw(e, r) {
  return ne.minBy(ne.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return ne.forIn(t, function(i, s) {
      var o = Fw(e, s) / 2;
      n = Math.max(i + o, n), a = Math.min(i - o, a);
    }), n - a;
  });
}
function Mw(e, r) {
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
function $w(e, r) {
  return ne.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = ne.sortBy(ne.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function Lw(e) {
  var r = Sw.buildLayerMatrix(e), t = ne.merge(
    Rw(e, r),
    Tw(e, r)
  ), n = {}, a;
  ne.forEach(["u", "d"], function(s) {
    a = s === "u" ? r : ne.values(r).reverse(), ne.forEach(["l", "r"], function(o) {
      o === "r" && (a = ne.map(a, function(d) {
        return ne.values(d).reverse();
      }));
      var u = (s === "u" ? e.predecessors : e.successors).bind(e), c = Aw(e, a, t, u), l = Ow(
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
  var i = Dw(e, n);
  return Mw(n, i), $w(n, e.graph().align);
}
function jw(e, r, t) {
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
function Fw(e, r) {
  return e.node(r).width;
}
var ut = ke, Og = Qe, zw = xw.positionX, Bw = Gw;
function Gw(e) {
  e = Og.asNonCompoundGraph(e), Uw(e), ut.forEach(zw(e), function(r, t) {
    e.node(t).x = r;
  });
}
function Uw(e) {
  var r = Og.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  ut.forEach(r, function(a) {
    var i = ut.max(ut.map(a, function(s) {
      return e.node(s).height;
    }));
    ut.forEach(a, function(s) {
      e.node(s).y = n + i / 2;
    }), n += i + t;
  });
}
var le = ke, Yh = Nb, Jh = Jb, Kw = w_, Vw = Qe.normalizeRanks, Hw = E_, Ww = Qe.removeEmptyRanks, Xh = T_, Qw = D_, Zh = $_, Yw = Iw, Jw = Bw, Pr = Qe, Xw = lr.Graph, Zw = e1;
function e1(e, r) {
  var t = r && r.debugTiming ? Pr.time : Pr.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return d1(e);
    });
    t("  runLayout", function() {
      r1(n, t);
    }), t("  updateInputGraph", function() {
      t1(e, n);
    });
  });
}
function r1(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    f1(e);
  }), r("    removeSelfEdges", function() {
    w1(e);
  }), r("    acyclic", function() {
    Yh.run(e);
  }), r("    nestingGraph.run", function() {
    Xh.run(e);
  }), r("    rank", function() {
    Kw(Pr.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    h1(e);
  }), r("    removeEmptyRanks", function() {
    Ww(e);
  }), r("    nestingGraph.cleanup", function() {
    Xh.cleanup(e);
  }), r("    normalizeRanks", function() {
    Vw(e);
  }), r("    assignRankMinMax", function() {
    p1(e);
  }), r("    removeEdgeLabelProxies", function() {
    g1(e);
  }), r("    normalize.run", function() {
    Jh.run(e);
  }), r("    parentDummyChains", function() {
    Hw(e);
  }), r("    addBorderSegments", function() {
    Qw(e);
  }), r("    order", function() {
    Yw(e);
  }), r("    insertSelfEdges", function() {
    I1(e);
  }), r("    adjustCoordinateSystem", function() {
    Zh.adjust(e);
  }), r("    position", function() {
    Jw(e);
  }), r("    positionSelfEdges", function() {
    C1(e);
  }), r("    removeBorderNodes", function() {
    _1(e);
  }), r("    normalize.undo", function() {
    Jh.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    m1(e);
  }), r("    undoCoordinateSystem", function() {
    Zh.undo(e);
  }), r("    translateGraph", function() {
    v1(e);
  }), r("    assignNodeIntersects", function() {
    y1(e);
  }), r("    reversePoints", function() {
    b1(e);
  }), r("    acyclic.undo", function() {
    Yh.undo(e);
  });
}
function t1(e, r) {
  le.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), le.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, le.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var n1 = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], a1 = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, i1 = ["acyclicer", "ranker", "rankdir", "align"], s1 = ["width", "height"], o1 = { width: 0, height: 0 }, u1 = ["minlen", "weight", "width", "height", "labeloffset"], l1 = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, c1 = ["labelpos"];
function d1(e) {
  var r = new Xw({ multigraph: !0, compound: !0 }), t = Xo(e.graph());
  return r.setGraph(le.merge(
    {},
    a1,
    Jo(t, n1),
    le.pick(t, i1)
  )), le.forEach(e.nodes(), function(n) {
    var a = Xo(e.node(n));
    r.setNode(n, le.defaults(Jo(a, s1), o1)), r.setParent(n, e.parent(n));
  }), le.forEach(e.edges(), function(n) {
    var a = Xo(e.edge(n));
    r.setEdge(n, le.merge(
      {},
      l1,
      Jo(a, u1),
      le.pick(a, c1)
    ));
  }), r;
}
function f1(e) {
  var r = e.graph();
  r.ranksep /= 2, le.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function h1(e) {
  le.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), i = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      Pr.addDummyNode(e, "edge-proxy", i, "_ep");
    }
  });
}
function p1(e) {
  var r = 0;
  le.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = le.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function g1(e) {
  le.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function v1(e) {
  var r = Number.POSITIVE_INFINITY, t = 0, n = Number.POSITIVE_INFINITY, a = 0, i = e.graph(), s = i.marginx || 0, o = i.marginy || 0;
  function u(c) {
    var l = c.x, d = c.y, p = c.width, g = c.height;
    r = Math.min(r, l - p / 2), t = Math.max(t, l + p / 2), n = Math.min(n, d - g / 2), a = Math.max(a, d + g / 2);
  }
  le.forEach(e.nodes(), function(c) {
    u(e.node(c));
  }), le.forEach(e.edges(), function(c) {
    var l = e.edge(c);
    le.has(l, "x") && u(l);
  }), r -= s, n -= o, le.forEach(e.nodes(), function(c) {
    var l = e.node(c);
    l.x -= r, l.y -= n;
  }), le.forEach(e.edges(), function(c) {
    var l = e.edge(c);
    le.forEach(l.points, function(d) {
      d.x -= r, d.y -= n;
    }), le.has(l, "x") && (l.x -= r), le.has(l, "y") && (l.y -= n);
  }), i.width = t - r + s, i.height = a - n + o;
}
function y1(e) {
  le.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), i, s;
    t.points ? (i = t.points[0], s = t.points[t.points.length - 1]) : (t.points = [], i = a, s = n), t.points.unshift(Pr.intersectRect(n, i)), t.points.push(Pr.intersectRect(a, s));
  });
}
function m1(e) {
  le.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (le.has(t, "x"))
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
function b1(e) {
  le.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function _1(e) {
  le.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), i = e.node(le.last(t.borderLeft)), s = e.node(le.last(t.borderRight));
      t.width = Math.abs(s.x - i.x), t.height = Math.abs(a.y - n.y), t.x = i.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), le.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function w1(e) {
  le.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function I1(e) {
  var r = Pr.buildLayerMatrix(e);
  le.forEach(r, function(t) {
    var n = 0;
    le.forEach(t, function(a, i) {
      var s = e.node(a);
      s.order = i + n, le.forEach(s.selfEdges, function(o) {
        Pr.addDummyNode(e, "selfedge", {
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
function C1(e) {
  le.forEach(e.nodes(), function(r) {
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
function Jo(e, r) {
  return le.mapValues(le.pick(e, r), Number);
}
function Xo(e) {
  var r = {};
  return le.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var It = ke, q1 = Qe, E1 = lr.Graph, S1 = {
  debugOrdering: x1
};
function x1(e) {
  var r = q1.buildLayerMatrix(e), t = new E1({ compound: !0, multigraph: !0 }).setGraph({});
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
var R1 = "0.8.5", T1 = {
  graphlib: lr,
  layout: Zw,
  debug: S1,
  util: {
    time: Qe.time,
    notime: Qe.notime
  },
  version: R1
};
const ep = /* @__PURE__ */ Ov(T1), ct = 148, dt = 46, Pu = 80, Au = 44;
function k1(e) {
  if (e.nodes.length === 0) return e;
  const r = new ep.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: ct, height: dt });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  ep.layout(r);
  const t = {};
  for (const n of e.nodes) {
    const a = r.node(n.id);
    t[n.id] = a ? { x: Math.round(a.x - ct / 2), y: Math.round(a.y - dt / 2) } : { x: n.x, y: n.y };
  }
  return {
    ...e,
    nodes: e.nodes.map((n) => ({ ...n, ...t[n.id] })),
    layout: { ...e.layout, positions: t }
  };
}
const Ng = (e, r) => Math.abs(e.x - r.x) < ct + Pu && Math.abs(e.y - r.y) < dt + Au;
function rp(e) {
  const r = [], t = e.nodes.map((a) => {
    let i = Number.isFinite(a.x) ? a.x : 0, s = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((u) => Ng({ x: i, y: s }, u)) && o++ < 200; )
      i += ct + Pu, i > 2400 && (i = 80, s += dt + Au);
    return r.push({ x: i, y: s }), { ...a, x: i, y: s };
  });
  if (t.every((a, i) => a.x === e.nodes[i].x && a.y === e.nodes[i].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function Zo(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((i) => Ng(n, i)) && a++ < 200; )
    n = { x: n.x + ct + Pu, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + dt + Au });
  return n;
}
const { Header: P1, Content: A1 } = Kg;
function O1({ ctx: e }) {
  var yr, yt;
  const [r, t] = Vg.useMessage(), [n, a] = C([]), [i, s] = C([]), [o, u] = C([]), [c, l] = C([]), [d, p] = C(""), [g, y] = C(1), [v, m] = C(!0), [S, O] = C([]), [w, $] = C(() => qt()), [B, b] = C([]), x = B[0] ?? null, [N, Y] = C(null), [U, F] = C([]), [X, ee] = C(!1), [ie, j] = C(!0), [oe, H] = C(!1), [k, J] = C(!1), [A, q] = C(0), R = Le([]), V = Le([]), W = Le(null), _e = Le([]), Ee = Le(null), [Se, cr] = C(null), [Ur, Nr] = C({}), [Kr, dr] = C(!1), [qr, sr] = C(!1), pe = Le(1), Ue = Le(e);
  Ue.current = e;
  const ce = Le(w.trigger);
  Te(() => {
    ce.current = w.trigger;
  }, [w.trigger]), Te(() => {
    let I = !0;
    const P = Ue.current.hubQuery;
    return Promise.allSettled([
      P("industrial/nodes"),
      P("industrial/workflows"),
      P("industrial/resources")
    ]).then(async ([Z, te, se]) => {
      var Ae;
      if (!I) return;
      const ae = [];
      if (Z.status === "fulfilled" ? a(hp(Z.value)) : ae.push(`节点描述: ${String(Z.reason)}`), te.status === "fulfilled") {
        const ye = vp(te.value);
        s(ye);
        const ve = new URLSearchParams(window.location.search).get("workflowId"), Ce = ve && ye.some((nr) => nr.workflowId === ve) ? ve : (Ae = ye[0]) == null ? void 0 : Ae.workflowId;
        Ce && Ke(Ce);
      } else ae.push(`工作流: ${String(te.reason)}`);
      if (se.status === "fulfilled") {
        const ye = pp(se.value);
        l(ye);
        const ve = ye.map((Ce) => Ce.id);
        u(ve), p((Ce) => Ce || ve[0] || "");
      } else ae.push(`资源: ${String(se.reason)}`);
      O(ae);
      try {
        const ye = await Ue.current.hubQuery("industrial/file-samples");
        I && Nr((ye == null ? void 0 : ye.data) ?? ye ?? {});
      } catch {
      }
    }).finally(() => {
      I && m(!1);
    }), () => {
      I = !1;
    };
  }, []);
  const fe = xr(
    () => new Map(n.map((I) => [I.nodeTypeId, I])),
    [n]
  ), je = w.nodes.find((I) => I.id === x) ?? null, we = L((I) => {
    const P = I.filter(Boolean);
    b(P), Y(null), P.length && H(!0);
  }, []), Ye = L(async (I, P, Z) => {
    ee(!0);
    try {
      return await We().api.hubCommand(I, P), r.success(Z), !0;
    } catch (te) {
      return r.error(`${I} failed: ${te instanceof Error ? te.message : String(te)}`), !1;
    } finally {
      ee(!1);
    }
  }, [r]), Ke = L(async (I) => {
    try {
      const P = await e.hubQuery("industrial/workflow-definitions"), te = (Be(P) ?? []).find((ye) => {
        const ve = ye;
        return String((ve == null ? void 0 : ve.workflowId) ?? "") === I;
      }), se = te === void 0 ? { ...qt(I), name: I } : Wu(te), ae = rp(se);
      $(ae), R.current = [], V.current = [], q((ye) => ye + 1), y(Number(ae.layout.lookbackDays ?? 1) || 1);
      const Ae = se.nodes.map((ye) => /^n(\d+)$/.exec(ye.id)).filter(Boolean).reduce((ye, ve) => Math.max(ye, Number(ve[1])), 0);
      pe.current = Ae + 1, b([]), Y(null), cr(null), H(!1), F([]), J(!1);
    } catch (P) {
      r.error(`加载工作流失败: ${P instanceof Error ? P.message : String(P)}`);
    }
  }, [e, r]);
  Te(() => {
    w.workflowId && F(Ku(w, fe, new Set(c.map((I) => I.id))));
  }, [fe, w, c]);
  const Oe = L(async () => {
    try {
      const I = xv(await e.hubQuery("industrial/execution"));
      if (I === null) return;
      cr(I);
    } catch {
    }
  }, [e]), re = L(async () => {
    var Z;
    const I = new Set(w.resourceReferences ?? []);
    for (const te of w.nodes)
      for (const se of ["resourceId", "targetResourceId"]) {
        const ae = (Z = te.config) == null ? void 0 : Z[se];
        typeof ae == "string" && ae.trim() && I.add(ae.trim());
      }
    const P = {
      ...w,
      trigger: ce.current,
      resourceReferences: [...I],
      layout: { ...w.layout, lookbackDays: g }
    };
    await Ye("industrial/save-workflow", P, "已保存") && ($(P), J(!1));
  }, [Ye, w, g]), Me = L(async () => {
    if (k) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await Ye("industrial/publish-workflow", { workflowId: w.workflowId }, "已发布") && await Oe();
  }, [Ye, w.workflowId, k, r, Oe]), Dr = L(async () => {
    if (k) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await Ye(
      "industrial/run-workflow",
      { workflowId: w.workflowId, resourceId: d },
      "采集已启动"
    ) && await Oe();
  }, [Ye, w.workflowId, k, r, Oe, d]), ge = L((I) => {
    I !== w && (R.current.length >= 50 && R.current.shift(), R.current.push(w), V.current = [], q((P) => P + 1), $(I), J(!0));
  }, [w]), Fe = L(() => {
    const I = R.current.pop();
    I && (V.current.push(w), $(I), J(!0), q((P) => P + 1));
  }, [w]), fr = L(() => {
    const I = V.current.pop();
    I && (R.current.push(w), $(I), J(!0), q((P) => P + 1));
  }, [w]), Je = L(() => {
    if (N) {
      const I = w.edges.findIndex((P) => up(P) === N);
      I >= 0 && ge(tn(w, I)), Y(null);
      return;
    }
    B.length && (ge(B.reduce((I, P) => rn(I, P), w)), we([]));
  }, [ge, w, we, N, B]), Mr = L((I) => {
    const P = I === "duplicate" ? w.nodes.filter((se) => B.includes(se.id)) : _e.current;
    if (!P.length) return;
    let Z = w;
    const te = [];
    for (const se of P) {
      const ae = or(fe, se.type);
      if (!ae) continue;
      const Ae = `n${pe.current++}`, ye = Zo(Z, se.x + 40, se.y + 40);
      Z = { ...Z, nodes: [
        ...Z.nodes,
        { ...en(ae, Ae, ye.x, ye.y), config: { ...se.config } }
      ] }, te.push(Ae);
    }
    te.length && (ge(Z), we(te));
  }, [fe, ge, w, we, B]);
  Te(() => {
    const I = (P) => {
      const Z = P.target;
      if (Z && /INPUT|TEXTAREA|SELECT/.test(Z.tagName)) return;
      const te = P.key.toLowerCase(), se = P.ctrlKey || P.metaKey;
      if (se && te === "z") {
        P.preventDefault(), P.shiftKey ? fr() : Fe();
        return;
      }
      if (se && te === "y") {
        P.preventDefault(), fr();
        return;
      }
      if (P.key === "Escape") {
        we([]), Y(null);
        return;
      }
      if (P.key === "Delete" || P.key === "Backspace") {
        P.preventDefault(), Je();
        return;
      }
      if (se && te === "a") {
        P.preventDefault(), we(w.nodes.map((ae) => ae.id));
        return;
      }
      if (se && te === "c") {
        _e.current = w.nodes.filter((ae) => B.includes(ae.id));
        return;
      }
      if (se && te === "d") {
        P.preventDefault(), Mr("duplicate");
        return;
      }
      if (se && te === "v") {
        P.preventDefault(), Mr("paste");
        return;
      }
      if (B.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(P.key)) {
        P.preventDefault();
        const ae = se ? 10 : 1, Ae = P.key === "ArrowLeft" ? -ae : P.key === "ArrowRight" ? ae : 0, ye = P.key === "ArrowUp" ? -ae : P.key === "ArrowDown" ? ae : 0, ve = Object.fromEntries(w.nodes.filter((Ce) => B.includes(Ce.id)).map((Ce) => [Ce.id, { x: Ce.x + Ae, y: Ce.y + ye }]));
        ge(nn(w, ve));
      }
    };
    return window.addEventListener("keydown", I), () => window.removeEventListener("keydown", I);
  }, [Mr, ge, w, Je, fr, we, B, Fe]);
  const Xe = L(() => {
    var P, Z;
    const I = Se == null ? void 0 : Se.nodes.find((te) => !!te.error || /fail|error|interrupted/i.test(te.status ?? ""));
    if (!I) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!w.nodes.some((te) => te.id === I.nodeId)) {
      r.warning(`失败节点 ${I.nodeId} 不在当前工作流中`);
      return;
    }
    (Z = (P = W.current) == null ? void 0 : P.focusElement) == null || Z.call(P, I.nodeId), we([I.nodeId]), r.warning(I.error || `节点 ${I.nodeId} 运行失败`);
  }, [w.nodes, Se, r, we]), rr = L(() => {
    ge(k1(w)), requestAnimationFrame(() => {
      var I, P;
      return (P = (I = W.current) == null ? void 0 : I.fitView) == null ? void 0 : P.call(I, { when: "always" });
    });
  }, [ge, w]), Ve = L((I, P, Z) => {
    const te = or(fe, I);
    if (!te) return;
    const se = `n${pe.current++}`, ae = Zo(w, P, Z);
    ge({ ...w, nodes: [...w.nodes, en(te, se, ae.x, ae.y)] }), we([se]), F([]);
  }, [fe, ge, w, we]), de = L((I) => {
    const P = pe.current - 1;
    Ve(I, 80 + P % 3 * 190, 80 + Math.floor(P / 3) * 130);
  }, [Ve]), tr = L((I, P) => {
    const Z = w.nodes.find((nr) => nr.id === I), te = w.nodes.find((nr) => nr.id === P);
    if (!Z || !te)
      return r.warning("连线失败：端点不在画布上"), null;
    const se = or(fe, Z.type), ae = or(fe, te.type);
    if (!se || !ae) return null;
    let Ae = Z, ye = te, ve = mt(se, ae);
    if (!ve) {
      const nr = mt(ae, se);
      if (!nr)
        return r.warning(`端口类型不兼容：${se.name} → ${ae.name}`), null;
      Ae = te, ye = Z, ve = nr;
    }
    const Ce = rv(w, {
      source: Ae.id,
      sourcePort: ve.sourcePort,
      target: ye.id,
      targetPort: ve.targetPort
    }, fe);
    return Ce.issue ? (r.warning(`${Ce.issue.code}: ${Ce.issue.message}`), F((nr) => [...nr, Ce.issue]), null) : Ce.definition === w ? (r.info("这条连线已经存在"), null) : (ge(Ce.definition), ve);
  }, [fe, ge, w, r]), Ie = L(() => {
    const I = Ku(w, fe, new Set(o));
    F(I), I.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${I.length} 个问题，见属性抽屉定位列表`), H(!0));
  }, [w, fe, o, r]), Pe = L((I) => {
    ge(rn(w, I)), B.includes(I) && we(B.filter((P) => P !== I));
  }, [ge, w, we, B]), Er = L((I) => {
    const P = w.nodes.find((ae) => ae.id === I);
    if (!P) return;
    const Z = or(fe, P.type);
    if (!Z) return;
    const te = `n${pe.current++}`, se = Zo(w, P.x + 40, P.y + 40);
    ge({ ...w, nodes: [
      ...w.nodes,
      { ...en(Z, te, se.x, se.y), config: { ...P.config } }
    ] }), we([te]);
  }, [fe, ge, w, we]), vr = L((I) => {
    const P = w.edges.findIndex((Z) => `e:${Z.source}:${Z.sourcePort}>${Z.target}:${Z.targetPort}` === I);
    P >= 0 && ge(tn(w, P));
  }, [ge, w]), $r = L((I, P) => {
    const Z = w.nodes.find((ve) => ve.id === P.source), te = w.nodes.find((ve) => ve.id === P.target), se = Z && or(fe, Z.type), ae = te && or(fe, te.type);
    if (!se || !ae) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let Ae = P;
    const ye = mt(se, ae);
    if (ye)
      Ae = { ...P, sourcePort: ye.sourcePort, targetPort: ye.targetPort };
    else {
      const ve = mt(ae, se);
      if (!ve) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      Ae = {
        source: P.target,
        sourcePort: ve.sourcePort,
        target: P.source,
        targetPort: ve.targetPort
      };
    }
    if (w.edges.some((ve, Ce) => Ce !== I && dp(ve, Ae))) {
      r.info("这条连线已经存在");
      return;
    }
    ge({
      ...w,
      edges: w.edges.map((ve, Ce) => Ce === I ? Ae : ve)
    });
  }, [fe, ge, w, r]), hr = L(() => {
    if (B.length < 2) return;
    const I = w.nodes.find((P) => P.id === x);
    I && ge(nn(
      w,
      Object.fromEntries(B.map((P) => [P, { x: I.x, y: I.y }]))
    ));
  }, [ge, w, x, B]), Yt = L(() => {
    const I = {
      ...w,
      trigger: ce.current,
      resourceReferences: w.resourceReferences ?? [],
      layout: { ...w.layout, lookbackDays: g }
    }, P = URL.createObjectURL(new Blob(
      [JSON.stringify(I, null, 2)],
      { type: "application/json" }
    )), Z = document.createElement("a");
    Z.href = P, Z.download = `${w.workflowId || "workflow"}.json`, Z.click(), URL.revokeObjectURL(P), r.success("设计图 JSON 已导出");
  }, [g, w, r]), Jt = L(async (I) => {
    if (I)
      try {
        const P = rp(Wu(JSON.parse(await I.text())));
        ce.current = P.trigger, $(P), R.current = [], V.current = [], q((Z) => Z + 1), y(Number(P.layout.lookbackDays ?? 1) || 1), we([]), Y(null), F([]), J(!0), r.success("设计图已导入，请检查后保存");
      } catch (P) {
        r.error(`图导入失败: ${P instanceof Error ? P.message : String(P)}`);
      }
  }, [r, we]);
  return v ? /* @__PURE__ */ f(ip, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ E("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ E(P1, { className: "industrial-header", children: [
      /* @__PURE__ */ E("div", { className: "industrial-title", children: [
        /* @__PURE__ */ f(z.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ f(z.Text, { type: "secondary", children: w.name || w.workflowId }),
        k && /* @__PURE__ */ f(er, { color: "orange", children: "未保存" }),
        Se && /* @__PURE__ */ f(er, { color: Se.error ? "error" : "success", children: Se.status })
      ] }),
      /* @__PURE__ */ E("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": ie,
            onClick: () => j((I) => !I),
            children: ie ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => H((I) => !I),
            children: "属性"
          }
        ),
        /* @__PURE__ */ f(D, { size: "small", "data-testid": "open-trigger", onClick: () => dr(!0), children: "触发器" }),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => sr(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: R.current.length === 0,
            onClick: Fe,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: V.current.length === 0,
            onClick: fr,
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
            onClick: hr,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(Se != null && Se.nodes.some((I) => !!I.error || /fail|error|interrupted/i.test(I.status ?? ""))),
            onClick: Xe,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ f(D, { size: "small", "data-testid": "designer-auto-layout", onClick: rr, children: "自动布局" }),
        /* @__PURE__ */ f(D, { size: "small", "data-testid": "designer-export", onClick: Yt, children: "导出图" }),
        /* @__PURE__ */ f(D, { size: "small", "data-testid": "designer-import", onClick: () => {
          var I;
          return (I = Ee.current) == null ? void 0 : I.click();
        }, children: "导入图" }),
        /* @__PURE__ */ f(
          "input",
          {
            ref: Ee,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (I) => {
              var P;
              Jt((P = I.target.files) == null ? void 0 : P[0]), I.target.value = "";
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
              var I, P;
              return (P = (I = W.current) == null ? void 0 : I.fitView) == null ? void 0 : P.call(I, { when: "always" });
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
              var I, P;
              return (P = (I = W.current) == null ? void 0 : I.fitCenter) == null ? void 0 : P.call(I);
            },
            children: "居中"
          }
        ),
        /* @__PURE__ */ f("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ E(Q, { size: 4, children: [
          /* @__PURE__ */ f(D, { size: "small", loading: X, onClick: () => void re(), children: "保存" }),
          /* @__PURE__ */ f(D, { size: "small", onClick: Ie, children: "校验" }),
          /* @__PURE__ */ f(D, { size: "small", loading: X, onClick: () => void Me(), children: "发布" }),
          /* @__PURE__ */ f(D, { size: "small", type: "primary", loading: X, onClick: () => void Dr(), children: "运行" })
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
          lt,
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
    /* @__PURE__ */ E(A1, { className: `industrial-body${ie ? "" : " industrial-body--collapsed"}`, children: [
      ie ? /* @__PURE__ */ E("aside", { className: "industrial-palette", children: [
        i.length > 0 && /* @__PURE__ */ f(
          xe,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: w.workflowId,
            placeholder: "选择工作流",
            onChange: (I) => void Ke(I),
            options: i.map((I) => ({ value: I.workflowId, label: I.name }))
          }
        ),
        /* @__PURE__ */ f(Zg, { descriptors: n, loading: !1, onAdd: de })
      ] }) : /* @__PURE__ */ f("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ f(D, { type: "text", size: "small", onClick: () => j(!0), children: "节点库" }) }),
      /* @__PURE__ */ E("section", { className: "industrial-center", children: [
        S.length > 0 && /* @__PURE__ */ f(
          $e,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: S.join("；")
          }
        ),
        /* @__PURE__ */ f(
          Xg,
          {
            definition: w,
            catalog: fe,
            selectedId: x,
            selectedIds: B,
            execution: Se,
            onSelect: (I) => we(I ? [I] : []),
            onDropNode: Ve,
            onCreateEdge: tr,
            onPositions: (I) => ge(nn(w, I)),
            onSelectIds: (I) => we(I),
            onGraphReady: (I) => {
              W.current = I;
            },
            onSelectEdge: (I) => Y(I),
            onDeleteNodeById: Pe,
            onDuplicateNode: Er,
            onDeleteEdgeById: vr
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ E(
      Ug,
      {
        className: "industrial-properties-drawer",
        title: "节点属性",
        placement: "right",
        width: 420,
        open: oe,
        mask: !1,
        getContainer: !1,
        onClose: () => H(!1),
        children: [
          Se && /* @__PURE__ */ f(
            $e,
            {
              style: { marginBottom: 12 },
              type: Se.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${Se.status}`,
              description: /* @__PURE__ */ E(Q, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                Se.error && /* @__PURE__ */ f("span", { children: Se.error }),
                Se.executed.length > 0 && /* @__PURE__ */ E("span", { children: [
                  "已执行节点: ",
                  Se.executed.join(", ")
                ] }),
                Se.nodes.length > 0 && /* @__PURE__ */ f(
                  ze,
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
                        render: (I, P) => P.error ?? (P.samples.length > 0 ? P.samples.join(", ") : "—")
                      }
                    ]
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ f(
            fv,
            {
              node: je,
              descriptor: je ? or(fe, je.type) ?? null : null,
              nodes: w.nodes,
              edges: w.edges,
              catalog: fe,
              resources: c,
              issues: U,
              onApplyConfig: (I) => {
                x && ge(nv(w, x, I));
              },
              onDeleteNode: () => {
                x && ge(rn(w, x)), we([]);
              },
              onDeleteEdge: (I) => ge(tn(w, I)),
              onCreateEdge: (I, P) => void tr(I, P),
              onUpdateEdge: $r,
              onCreateResource: () => {
                var I;
                return (I = e.navigate) == null ? void 0 : I.call(e, "/industrial/resources");
              },
              selectedEdgeId: N,
              sampleLines: je ? Ur[String(((yr = je.config) == null ? void 0 : yr.resourceId) ?? ((yt = je.config) == null ? void 0 : yt.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (I) => we([I])
            }
          )
        ]
      }
    ),
    Kr && /* @__PURE__ */ f(
      kv,
      {
        open: Kr,
        onClose: () => dr(!1),
        trigger: w.trigger,
        resourceIds: o,
        workflowId: w.workflowId,
        ctx: e,
        onSave: (I) => {
          ce.current = I, ge({ ...w, trigger: I });
        }
      }
    ),
    qr && /* @__PURE__ */ f(
      Av,
      {
        open: qr,
        onClose: () => sr(!1),
        ctx: e,
        workflowId: w.workflowId,
        resourceId: d,
        lookbackDays: g
      }
    )
  ] });
}
function N1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(!1), [s, o] = C(""), [u, c] = C(null), [l, d] = C(!1), p = L(async () => {
    try {
      n(vp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (v) {
      c(v instanceof Error ? v.message : String(v));
    }
  }, [e == null ? void 0 : e.query, r]);
  Te(() => {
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
  return /* @__PURE__ */ E(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(Q, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "采集工作流" }),
      /* @__PURE__ */ f(D, { type: "primary", onClick: () => i(!0), children: "新建工作流" })
    ] }),
    u && /* @__PURE__ */ f(z.Text, { type: "danger", children: u }),
    /* @__PURE__ */ f(
      ze,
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
      Ar,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: l,
        onCancel: () => i(!1),
        onOk: () => void g(),
        children: /* @__PURE__ */ E(Q, { direction: "vertical", style: { width: "100%" }, children: [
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
}, D1 = [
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
}, tp = {
  sqlserver: { table: "IndustrialRecords" },
  ftp: { port: "21", root: "/" },
  postgresql: { port: "5432" },
  mysql: { port: "3306" }
};
function M1(e) {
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
function $1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C(Zr), [l, d] = C(!1), [p, g] = C(null), [y, v] = C(!1), m = L(async () => {
    try {
      const [b, x, N] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(wv(b)), i(yp(x)), o(Iv(N));
    } catch (b) {
      g(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  Te(() => {
    m();
  }, [m]);
  const S = L((b) => {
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
      provider: Ct[b.type] ?? b.provider,
      root: x("root", "path"),
      host: x("server", "host", "dataSource", "data_source"),
      database: x("database", "initialCatalog", "initial_catalog", "path"),
      port: x("port"),
      table: x("table"),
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
        config: M1(u),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: u.credentialId || null,
        enabled: u.enabled
      }), o((x) => x.filter((N) => N.resourceId !== b)), d(!1), c(Zr), await m();
    } catch (x) {
      g(x instanceof Error ? x.message : String(x));
    } finally {
      v(!1);
    }
  }, [r, u, m]), w = L(async (b) => {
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
  }, [r, m]), B = new Map(s.map((b) => [b.resourceId, b]));
  return /* @__PURE__ */ E(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(Q, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ E(Q, { children: [
        /* @__PURE__ */ f(D, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ f(D, { type: "primary", onClick: () => {
          const b = tp[Zr.type] ?? {};
          c({ ...Zr, ...b, provider: Ct[Zr.type] ?? "manual" }), d(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    p && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: p }),
    /* @__PURE__ */ f(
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
            render: (b, x) => {
              const N = B.get(x.id);
              return N ? /* @__PURE__ */ f(z.Text, { type: N.ok ? "success" : "danger", children: N.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (b, x) => /* @__PURE__ */ E(Q, { size: 4, children: [
              /* @__PURE__ */ f(D, { size: "small", onClick: () => void w(x.id), children: "测试连接" }),
              /* @__PURE__ */ f(D, { size: "small", onClick: () => S(x), children: "编辑" }),
              /* @__PURE__ */ f(D, { size: "small", danger: !0, onClick: () => void $(x.id), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Ar,
      {
        open: l,
        title: u.id ? "编辑资源" : "新建资源",
        okText: "保存资源",
        cancelText: "取消",
        confirmLoading: y,
        onCancel: () => d(!1),
        onOk: () => void O(),
        children: /* @__PURE__ */ E(Q, { direction: "vertical", style: { width: "100%" }, children: [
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
          /* @__PURE__ */ f(Q, { wrap: !0, children: D1.map((b) => /* @__PURE__ */ f(
            D,
            {
              size: "small",
              type: u.type === b.value ? "primary" : "default",
              onClick: () => {
                const x = tp[b.value] ?? {};
                c({
                  ...u,
                  type: b.value,
                  provider: Ct[b.value] ?? "manual",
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
          u.type === "ftp" && /* @__PURE__ */ E(Q, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ f(
              G,
              {
                "aria-label": "FTP 主机",
                placeholder: "FTP 服务器地址",
                value: u.host,
                onChange: (b) => c({ ...u, host: b.target.value })
              }
            ),
            /* @__PURE__ */ E(Q, { children: [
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
              xe,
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
              Hr,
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
          (u.type === "sqlserver" || u.type === "postgresql" || u.type === "mysql") && /* @__PURE__ */ E(Q, { children: [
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
            xe,
            {
              "aria-label": "凭证",
              allowClear: !0,
              placeholder: "凭证（可选）",
              value: u.credentialId || void 0,
              options: a.map((b) => ({ value: b.id, label: b.name })),
              onChange: (b) => c({ ...u, credentialId: b ?? "" })
            }
          ),
          /* @__PURE__ */ E(Q, { children: [
            /* @__PURE__ */ f(
              Hr,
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
const eu = ["username-password", "domain-account", "api-token"];
function L1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(eu), [s, o] = C(!1), [u, c] = C(""), [l, d] = C(""), [p, g] = C(eu[0]), [y, v] = C(""), [m, S] = C(""), [O, w] = C(""), [$, B] = C(""), [b, x] = C(""), [N, Y] = C(!1), [U, F] = C(null), [X, ee] = C(!1), ie = L(async () => {
    try {
      n(yp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const q = await r.hubQuery("industrial/credential-types"), R = Array.isArray(q) ? q : Array.isArray(q == null ? void 0 : q.data) ? q.data : [];
      R.length && i(R.map((V) => V.kind));
    } catch (q) {
      F(q instanceof Error ? q.message : String(q));
    }
  }, [e == null ? void 0 : e.query, r]);
  Te(() => {
    ie();
  }, [ie]);
  const j = L(() => {
    c(""), d(""), g(eu[0]), v(""), S(""), w(""), B(""), x(""), Y(!1), F(null);
  }, []), oe = L(() => {
    j(), o(!0);
  }, [j]), H = L((q) => {
    j(), c(q.id), d(q.name), a.includes(q.kind) && g(q.kind), Y(!0), o(!0);
  }, [a, j]), k = L(() => b.trim() ? b.trim() : p === "api-token" ? $.trim() ? JSON.stringify({ token: $.trim() }) : null : !y.trim() || !m.trim() ? null : JSON.stringify(p === "domain-account" ? { username: y.trim(), password: m.trim(), domain: O.trim() } : { username: y.trim(), password: m.trim() }), [O, p, m, b, $, y]), J = L(async () => {
    if (!u.trim()) {
      F("请输入凭证 ID");
      return;
    }
    const q = k();
    if (!q) {
      F("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    ee(!0), F(null);
    try {
      N ? await r.hubCommand("industrial/rotate-credential", { id: u, secret: q }) : await r.hubCommand("industrial/save-credential", { id: u, name: l || u, kind: p, secret: q }), o(!1), await ie();
    } catch (R) {
      F(R instanceof Error ? R.message : String(R));
    } finally {
      ee(!1);
    }
  }, [k, r, u, p, ie, l, N, b]), A = L(async (q) => {
    F(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: q.id }), await ie();
    } catch (R) {
      F(R instanceof Error ? R.message : String(R));
    }
  }, [r, ie]);
  return /* @__PURE__ */ E(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(Q, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ f(D, { type: "primary", onClick: oe, children: "新建凭证" })
    ] }),
    U && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: U }),
    /* @__PURE__ */ f(
      ze,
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
            render: (q, R) => /* @__PURE__ */ E(Q, { children: [
              /* @__PURE__ */ f(D, { size: "small", onClick: () => H(R), children: "轮换" }),
              /* @__PURE__ */ f(D, { size: "small", danger: !0, onClick: () => void A(R), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Ar,
      {
        open: s,
        title: N ? "轮换凭证" : "新建凭证",
        okText: N ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: X,
        onCancel: () => o(!1),
        onOk: () => void J(),
        children: /* @__PURE__ */ E(Q, { direction: "vertical", style: { width: "100%" }, children: [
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
            xe,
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
          ) : /* @__PURE__ */ E(Tr, { children: [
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
              onChange: (q) => x(q.target.value)
            }
          ),
          U && /* @__PURE__ */ f(z.Text, { type: "danger", children: U })
        ] })
      }
    )
  ] });
}
const np = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function j1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [u, c] = C(null), [l, d] = C(null), [p, g] = C(!1), y = L(async () => {
    try {
      const m = Sv(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/execution-center"));
      n(m.runs), i(m.deliveries);
    } catch (m) {
      c(m instanceof Error ? m.message : String(m));
    }
  }, [e == null ? void 0 : e.query, r]);
  Te(() => {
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
  return /* @__PURE__ */ E(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    u && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: u }),
    l && /* @__PURE__ */ f($e, { type: "success", showIcon: !0, message: l }),
    s && /* @__PURE__ */ E(Q, { children: [
      /* @__PURE__ */ E(z.Text, { type: "secondary", children: [
        "来自采集配置：仅显示工作流 ",
        s,
        " 的运行"
      ] }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => o(""), children: "显示全部运行" })
    ] }),
    /* @__PURE__ */ f(
      ze,
      {
        rowKey: "id",
        dataSource: s ? t.filter((m) => m.workflowId === s) : t,
        pagination: !1,
        title: () => "采集运行",
        columns: [
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", render: (m) => /* @__PURE__ */ f(er, { color: np(m), children: m }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (m) => m ?? "—" },
          { title: "错误", dataIndex: "error", render: (m) => m ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ f(
      ze,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        title: () => "交付目标",
        columns: [
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (m) => /* @__PURE__ */ f(er, { color: np(m), children: m }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (m, S) => S.diagnosis ? /* @__PURE__ */ E(Q, { direction: "vertical", size: 0, children: [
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
function F1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(null), s = L(async () => {
    try {
      n(Ev(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-details")));
    } catch (u) {
      i(u instanceof Error ? u.message : String(u));
    }
  }, [e == null ? void 0 : e.query, r]);
  Te(() => {
    s();
  }, [s]);
  const o = (u) => /* @__PURE__ */ f(
    ze,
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
          render: (c, l) => l.diagnosis ? /* @__PURE__ */ E(Q, { direction: "vertical", size: 0, children: [
            /* @__PURE__ */ f(z.Text, { children: l.diagnosis.message }),
            /* @__PURE__ */ f(z.Text, { type: "secondary", children: l.diagnosis.action }),
            l.error && /* @__PURE__ */ f(z.Text, { type: "secondary", children: l.error })
          ] }) : l.error ?? "—"
        }
      ]
    }
  );
  return /* @__PURE__ */ E(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    a && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: a }),
    /* @__PURE__ */ f(
      ze,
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
const ru = (e) => {
  const r = Be(e);
  return Array.isArray(r) ? r : [];
}, z1 = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function B1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C(null), [l, d] = C(""), [p, g] = C(""), [y, v] = C(), [m, S] = C(""), [O, w] = C(!0), [$, B] = C(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [b, x] = C(null), N = L(async () => {
    try {
      n(ru(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), i(ru(await r.hubQuery("industrial/resources"))), o(ru(await r.hubQuery("industrial/credentials")));
    } catch (j) {
      x(j instanceof Error ? j.message : String(j));
    }
  }, [e == null ? void 0 : e.query, r]);
  Te(() => {
    N();
  }, [N]);
  const Y = L(() => {
    c({ id: z1(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), d(""), g(""), v(void 0), S(""), w(!0), x(null);
  }, []), U = L((j) => {
    c(j), d(j.name), g(j.endpoint), v(j.credentialId ?? void 0), S(j.group ?? ""), w(j.enabled), x(null);
  }, []), F = L(async () => {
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
          enabled: O,
          group: m.trim() || null
        }), c(null), await N();
      } catch (j) {
        x(j instanceof Error ? j.message : String(j));
      }
    }
  }, [r, y, u, p, O, m, N, l]), X = L(async (j) => {
    x(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: j.id }), await N();
    } catch (oe) {
      x(oe instanceof Error ? oe.message : String(oe));
    }
  }, [r, N]), ee = L(async (j, oe) => {
    x(null);
    try {
      await r.hubCommand("industrial/save-machine", {
        id: j.id,
        name: j.name,
        endpoint: j.endpoint,
        credentialId: j.credentialId,
        enabled: oe
      }), await N();
    } catch (H) {
      x(H instanceof Error ? H.message : String(H));
    }
  }, [r, N]), ie = L(async (j, oe) => {
    x(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: j.id,
        machineId: oe || null
      }), await N();
    } catch (H) {
      x(H instanceof Error ? H.message : String(H));
    }
  }, [r, N]);
  return /* @__PURE__ */ E(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(Q, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ f(D, { type: "primary", onClick: Y, children: "新增设备" })
    ] }),
    /* @__PURE__ */ f(z.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    b && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: b }),
    $ && /* @__PURE__ */ E(Q, { children: [
      /* @__PURE__ */ E(z.Text, { type: "secondary", children: [
        "来自采集配置：定位设备 ",
        $
      ] }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => B(""), children: "显示全部设备" })
    ] }),
    /* @__PURE__ */ f(
      ze,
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
              var oe;
              return ((oe = s.find((H) => H.id === j)) == null ? void 0 : oe.name) ?? "—";
            }
          },
          {
            title: "启用",
            dataIndex: "enabled",
            render: (j, oe) => /* @__PURE__ */ f(
              Hr,
              {
                "aria-label": `设备 ${oe.name} 启用`,
                checked: j,
                onChange: (H) => void ee(oe, H)
              }
            )
          },
          { title: "操作", key: "actions", render: (j, oe) => /* @__PURE__ */ E(Q, { children: [
            /* @__PURE__ */ f(D, { size: "small", onClick: () => U(oe), children: "编辑" }),
            /* @__PURE__ */ f(
              D,
              {
                size: "small",
                onClick: () => {
                  window.location.href = `/industrial/bindings?machineId=${encodeURIComponent(oe.id)}`;
                },
                children: "采集配置"
              }
            ),
            /* @__PURE__ */ f(D, { size: "small", danger: !0, onClick: () => void X(oe), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ f(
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
            render: (j, oe) => /* @__PURE__ */ f(
              xe,
              {
                "aria-label": `资源 ${oe.name} 的设备`,
                style: { width: 220 },
                value: oe.machineId ?? void 0,
                allowClear: !0,
                onChange: (H) => void ie(oe, H ?? ""),
                options: t.map((H) => ({ value: H.id, label: H.name }))
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Ar,
      {
        open: u !== null,
        title: u != null && u.name ? "编辑设备" : "新增设备",
        okText: "保存设备",
        cancelText: "取消",
        onCancel: () => c(null),
        onOk: () => void F(),
        children: /* @__PURE__ */ E(Q, { direction: "vertical", style: { width: "100%" }, children: [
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
            xe,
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
const G1 = ["filesystem.local", "filesystem.unc"], U1 = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql"];
function K1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C(""), [u, c] = C(""), [l, d] = C("csv"), [p, g] = C([]), [y, v] = C(null), [m, S] = C(!1);
  Te(() => {
    (async () => {
      try {
        n(pp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"))), i(hp(await r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes")));
      } catch (b) {
        v(b instanceof Error ? b.message : String(b));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const O = t.filter((b) => G1.includes(b.type)), w = t.filter((b) => U1.some((x) => b.type === x.split(".")[1])), $ = xr(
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
      const N = `quick-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`, U = `industrial.${t.find((k) => k.id === u).type}`, F = `industrial.reader.${l}`, X = (k, J, A, q, R) => ({ id: k, type: J, config: R, x: A, y: q }), ee = (k, J) => {
        var R, V;
        const A = $.get(j[k]), q = $.get(j[J]);
        return {
          source: k,
          sourcePort: ((R = A.outputs[0]) == null ? void 0 : R.name) ?? "output",
          target: J,
          targetPort: ((V = q.inputs[0]) == null ? void 0 : V.name) ?? "input"
        };
      }, ie = [
        X("src", U, 80, 120, { resourceId: u }),
        X("read", F, 280, 120, {}),
        ...p.map((k, J) => X(
          `sink${J + 1}`,
          `industrial.sink.${t.find((A) => A.id === k).type}`,
          500,
          80 + J * 120,
          { targetResourceId: k }
        ))
      ], j = Object.fromEntries(ie.map((k) => [k.id, k.type])), oe = [ee("src", "read"), ...p.map((k, J) => ee("read", `sink${J + 1}`))], H = {
        ...qt(N),
        name: s.trim(),
        nodes: ie,
        edges: oe,
        resourceReferences: [u, ...p],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", H), await r.hubCommand("industrial/publish-workflow", { workflowId: N }), (b = r.navigate) == null || b.call(r, `/industrial/designer?workflowId=${encodeURIComponent(N)}`);
    } catch (x) {
      v(x instanceof Error ? x.message : String(x));
    } finally {
      S(!1);
    }
  }, [r, l, $, s, t, u, p]);
  return /* @__PURE__ */ E(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ f(z.Text, { type: "secondary", children: "生成标准工作流，可在设计器中继续修改。" }),
    y && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: y }),
    /* @__PURE__ */ f(
      G,
      {
        "aria-label": "任务名称",
        placeholder: "任务名称",
        value: s,
        onChange: (b) => o(b.target.value)
      }
    ),
    /* @__PURE__ */ E(Q, { wrap: !0, children: [
      /* @__PURE__ */ f(
        xe,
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
        xe,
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
        children: w.map((b) => /* @__PURE__ */ E("option", { value: b.id, children: [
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
const V1 = (e) => {
  const r = Be(e);
  return Array.isArray(r) ? r : [];
}, H1 = () => ({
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
function W1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(null), [s, o] = C(""), [u, c] = C(""), [l, d] = C(""), [p, g] = C(""), [y, v] = C("0"), [m, S] = C(""), [O, w] = C(""), [$, B] = C(""), [b, x] = C(""), [N, Y] = C(null), [U, F] = C(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [X, ee] = C(null), ie = L(async () => {
    try {
      n(V1(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (k) {
      ee(k instanceof Error ? k.message : String(k));
    }
  }, [e == null ? void 0 : e.query, r]);
  Te(() => {
    ie();
  }, [ie]);
  const j = L((k) => {
    const J = k ? { ...k } : H1();
    i(J), Y(null), o(Object.entries(J.mapping ?? {}).map(([q, R]) => `${q}=${R}`).join(",")), c((J.requiredFields ?? []).join(",")), d((J.metadataRules ?? []).map((q) => `${q.from}|${q.pattern}|${q.key}|${q.required}`).join(`
`));
    const A = J.readerOptions;
    g(((A == null ? void 0 : A.extensions) ?? []).join(",")), v(String((A == null ? void 0 : A.skipLines) ?? 0)), S((A == null ? void 0 : A.commentPrefix) ?? ""), w(Object.entries((A == null ? void 0 : A.columnMap) ?? {}).map(([q, R]) => `${q}=${R}`).join(",")), B(((A == null ? void 0 : A.contentMetadataRules) ?? []).map((q) => `${q.pattern}|${q.key}|${q.required}`).join(`
`)), ee(null);
  }, []), oe = L(async () => {
    if (a) {
      if (!a.name.trim()) {
        ee("请输入配置名称");
        return;
      }
      ee(null);
      try {
        const k = {};
        for (const R of s.split(/[,;]/)) {
          const [V, W] = R.split("=").map((_e) => _e == null ? void 0 : _e.trim());
          V && W && (k[V] = W);
        }
        const J = l.split(/\r?\n/).map((R) => R.split("|")).filter((R) => R.length >= 3 && R[0].trim() && R[1].trim() && R[2].trim()).map((R, V) => {
          var _e;
          const W = R[1].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(W);
          } catch (Ee) {
            throw new Error(`元数据规则第 ${V + 1} 行正则无效：${Ee instanceof Error ? Ee.message : String(Ee)}`);
          }
          return {
            from: R[0].trim(),
            pattern: W,
            key: R[2].trim(),
            required: ((_e = R[3]) == null ? void 0 : _e.trim()) !== "false"
          };
        }), A = {};
        for (const R of O.split(/[,;]/)) {
          const [V, W] = R.split("=").map((_e) => _e == null ? void 0 : _e.trim());
          V && W && (A[V] = W);
        }
        const q = $.split(/\r?\n/).map((R) => R.split("|")).filter((R) => R.length >= 2 && R[0].trim() && R[1].trim()).map((R, V) => {
          var _e;
          const W = R[0].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(W);
          } catch (Ee) {
            throw new Error(`内容元数据规则第 ${V + 1} 行正则无效：${Ee instanceof Error ? Ee.message : String(Ee)}`);
          }
          return { pattern: W, key: R[1].trim(), required: ((_e = R[2]) == null ? void 0 : _e.trim()) !== "false" };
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
          required: u.split(/[,;]/).map((R) => R.trim()).filter(Boolean),
          directoryPattern: a.directoryPattern,
          datePattern: a.datePattern,
          flat: a.flat,
          metadataRules: J,
          reader: {
            extensions: p.split(/[,;]/).map((R) => R.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
            commentPrefix: m,
            columnMap: A,
            contentMetadataRules: q
          }
        }), i(null), await ie();
      } catch (k) {
        ee(k instanceof Error ? k.message : String(k));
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
      ee(null), Y(null);
      try {
        const k = {};
        for (const q of O.split(/[,;]/)) {
          const [R, V] = q.split("=").map((W) => W == null ? void 0 : W.trim());
          R && V && (k[R] = V);
        }
        const J = $.split(/\r?\n/).map((q) => q.split("|")).filter((q) => q.length >= 2 && q[0].trim() && q[1].trim()).map((q) => {
          var V;
          const R = q[0].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(R);
          } catch (W) {
            throw new Error(`内容元数据规则正则无效：${W instanceof Error ? W.message : String(W)}`);
          }
          return { pattern: R, key: q[1].trim(), required: ((V = q[2]) == null ? void 0 : V.trim()) !== "false" };
        }), A = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `trial-${Date.now()}`;
        await r.hubCommand("industrial/preview-file-profile", {
          requestId: A,
          sample: b,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
          commentPrefix: m,
          columnMap: k,
          contentMetadataRules: J
        }), Y(await r.hubQuery(`industrial/preview-result/${A}`));
      } catch (k) {
        ee(k instanceof Error ? k.message : String(k));
      }
    }
  }, [O, m, $, r, a, b, y]);
  return /* @__PURE__ */ E(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(Q, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ f(D, { type: "primary", onClick: () => j(), children: "新建文件配置" })
    ] }),
    X && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: X }),
    U && /* @__PURE__ */ E(Q, { children: [
      /* @__PURE__ */ E(z.Text, { type: "secondary", children: [
        "来自采集配置：定位格式 ",
        U
      ] }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => F(""), children: "显示全部格式" })
    ] }),
    /* @__PURE__ */ f(
      ze,
      {
        rowKey: "id",
        dataSource: U ? t.filter((k) => k.id === U) : t,
        pagination: !1,
        columns: [
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (k, J) => /* @__PURE__ */ f(D, { size: "small", onClick: () => j(J), children: "编辑" }) }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Ar,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => i(null),
        onOk: () => void oe(),
        children: a && /* @__PURE__ */ E(Q, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "配置名称",
              placeholder: "配置名称",
              value: a.name,
              onChange: (k) => i({ ...a, name: k.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "文件匹配规则",
              placeholder: "文件匹配，例如 *.csv",
              value: a.fileNamePattern,
              onChange: (k) => i({ ...a, fileNamePattern: k.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "文件格式",
              placeholder: "csv / excel / json",
              value: a.format,
              onChange: (k) => i({ ...a, format: k.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "分隔符",
              placeholder: "分隔符",
              value: a.delimiter,
              onChange: (k) => i({ ...a, delimiter: k.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "编码",
              placeholder: "编码",
              value: a.encoding,
              onChange: (k) => i({ ...a, encoding: k.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Hr,
            {
              "aria-label": "首行为表头",
              checked: a.hasHeader,
              onChange: (k) => i({ ...a, hasHeader: k })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "字段映射",
              placeholder: "目标字段=来源字段，逗号分隔",
              value: s,
              onChange: (k) => o(k.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "必填字段",
              placeholder: "必填字段，逗号分隔",
              value: u,
              onChange: (k) => c(k.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "日期目录模板",
              placeholder: "YYYY-MM-DD / 留空按递归扫描",
              value: a.directoryPattern,
              onChange: (k) => i({ ...a, directoryPattern: k.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "日期文件模板",
              placeholder: "yyyyMMdd-*.csv / 留空按文件名解析",
              value: a.datePattern,
              onChange: (k) => i({ ...a, datePattern: k.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Hr,
            {
              "aria-label": "单文件模式",
              checked: a.flat,
              onChange: (k) => i({ ...a, flat: k })
            }
          ),
          /* @__PURE__ */ f(
            G.TextArea,
            {
              "aria-label": "元数据规则",
              rows: 3,
              placeholder: "每行：filename|正则(?P<value>...)|字段名|required",
              value: l,
              onChange: (k) => d(k.target.value)
            }
          ),
          /* @__PURE__ */ f(z.Text, { type: "secondary", children: "文件格式（可选）：.log/.txt 等扩展名、无表头列映射、工单元数据" }),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "扩展名",
              placeholder: ".log,.txt（逗号分隔）",
              value: p,
              onChange: (k) => g(k.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "跳过行数",
              placeholder: "跳过文件头部行数",
              value: y,
              onChange: (k) => v(k.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "注释前缀",
              placeholder: "注释行前缀，例如 #",
              value: m,
              onChange: (k) => S(k.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "无表头列映射",
              placeholder: "目标字段=Column1,目标字段=Column2",
              value: O,
              onChange: (k) => w(k.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G.TextArea,
            {
              "aria-label": "内容元数据规则",
              rows: 2,
              placeholder: "每行：正则(?P<value>...)|字段名|required，从原始数据行提取工单等字段",
              value: $,
              onChange: (k) => B(k.target.value)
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
              onChange: (k) => x(k.target.value)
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
              ze,
              {
                rowKey: "__index",
                size: "small",
                pagination: !1,
                dataSource: (N.records ?? []).map((k, J) => ({ ...k, __index: J })),
                columns: [...new Set((N.records ?? []).flatMap((k) => Object.keys(k)))].filter((k) => k !== "__index").map((k) => ({ title: k, dataIndex: k, key: k }))
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
const et = (e) => {
  const r = Be(e);
  return Array.isArray(r) ? r : [];
}, Q1 = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
});
function Y1({ block: e, ctx: r }) {
  var Nu, Du, Mu, $u, Lu, ju, Fu;
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C([]), [l, d] = C([]), [p, g] = C([]), [y, v] = C([]), [m, S] = C(), [O, w] = C(1), [$, B] = C("resource-{machine}"), [b, x] = C([]), [N, Y] = C(""), [U, F] = C(""), [X, ee] = C(null), [ie, j] = C(""), [oe, H] = C(""), [k, J] = C(null), [A, q] = C("manual"), [R, V] = C(""), [W, _e] = C(""), [Ee, Se] = C(""), [cr, Ur] = C(""), [Nr, Kr] = C(""), [dr, qr] = C(""), [sr, pe] = C(null), [Ue, ce] = C(null), [fe, je] = C(null), [we, Ye] = C(1), [Ke, Oe] = C(""), [re, Me] = C(null), [Dr, ge] = C(""), [Fe, fr] = C(""), [Je, Mr] = C(), [Xe, rr] = C(), [Ve, de] = C(null), [tr, Ie] = C(!1), Pe = L(async () => {
    try {
      n(et(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/bindings")));
      const h = et(await r.hubQuery("industrial/machines"));
      i(h), g((T) => T.filter((K) => h.some((me) => me.id === K))), o(et(await r.hubQuery("industrial/file-profiles"))), c(et(await r.hubQuery("industrial/workflows"))), d(et(await r.hubQuery("industrial/resources")));
      try {
        J(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (h) {
      de(h instanceof Error ? h.message : String(h));
    }
  }, [e == null ? void 0 : e.query, r]);
  Te(() => {
    Pe();
  }, [Pe]), Te(() => {
    const h = new URLSearchParams(window.location.search).get("machineId");
    h && g((T) => T.includes(h) ? T : [...T, h]);
  }, []);
  const Er = (h, T) => `${h}:${T}`, vr = xr(
    () => p.flatMap((h) => y.map((T) => Er(h, T))),
    [p, y]
  ), $r = xr(
    () => new Set(dr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean)),
    [dr]
  ), hr = xr(
    () => new Set(vr.filter((h) => !$r.has(h))),
    [vr, $r]
  ), Yt = xr(
    () => [...new Set(a.map((h) => h.group).filter(Boolean))].sort(),
    [a]
  ), Jt = xr(
    () => a.filter((h) => p.includes(h.id) && (!Fe || h.group === Fe)),
    [Fe, p, a]
  ), yr = L((h) => {
    const T = [...$r].filter((me) => !vr.includes(me)), K = vr.filter((me) => !h.has(me));
    qr([.../* @__PURE__ */ new Set([...T, ...K])].join(","));
  }, [vr, $r]), yt = L((h, T) => {
    const K = new Set(hr), me = Er(h, T);
    K.has(me) ? K.delete(me) : K.add(me), yr(K);
  }, [hr, yr]), I = L(() => {
    if (!Je || !Xe || Je === Xe) return;
    const h = new Set(hr);
    for (const T of y)
      hr.has(Er(Je, T)) ? h.add(Er(Xe, T)) : h.delete(Er(Xe, T));
    yr(h);
  }, [Je, Xe, y, hr, yr]), P = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, Z = L((h) => {
    Me({ ...h }), ge(Object.entries(h.parameters ?? {}).map(([T, K]) => `${T}=${K}`).join(";")), de(null);
  }, []), te = L(async () => {
    var h, T, K, me, He;
    if (re) {
      Ie(!0), de(null);
      try {
        await r.hubCommand("industrial/save-binding", {
          id: re.id,
          name: re.name,
          workflowId: re.workflowId,
          workflowVersion: Number(re.workflowVersion) || 1,
          machineId: re.machineId,
          fileProfileId: re.fileProfileId,
          sourceResourceId: re.sourceResourceId,
          targetResourceIds: re.targetResourceIds ?? [],
          triggerKind: ((h = re.trigger) == null ? void 0 : h.kind) ?? "manual",
          cron: ((T = re.trigger) == null ? void 0 : T.cron) ?? null,
          eventName: ((K = re.trigger) == null ? void 0 : K.eventName) ?? null,
          timezone: ((He = (me = re.trigger) == null ? void 0 : me.config) == null ? void 0 : He.timezone) ?? null,
          parameters: Object.fromEntries(Dr.split(";").map((ue) => ue.split("=")).filter((ue) => ue.length === 2 && ue[0].trim() && ue[1].trim()).map((ue) => [ue[0].trim(), ue[1].trim()])),
          enabled: re.enabled
        }), Me(null), await Pe();
      } catch (ue) {
        de(ue instanceof Error ? ue.message : String(ue));
      } finally {
        Ie(!1);
      }
    }
  }, [Dr, r, re, Pe]), se = () => {
    if (A !== "schedule") return null;
    const h = R.trim().split(/\s+/).filter(Boolean);
    if (h.length < 5 || h.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      W.trim() && new Intl.DateTimeFormat("en-US", { timeZone: W.trim() });
    } catch {
      return `无效的时区：${W}`;
    }
    return null;
  }, ae = L(() => ({
    machineIds: p,
    fileProfileIds: y,
    workflowId: m,
    workflowVersion: O,
    sourceResourcePattern: $,
    targetResourceIds: b,
    triggerKind: A,
    cron: R || null,
    timezone: W || null,
    parameters: Object.fromEntries(Nr.split(";").map((h) => h.split("=")).filter((h) => h.length === 2 && h[0].trim() && h[1].trim()).map((h) => [h[0].trim(), h[1].trim()])),
    exclusions: dr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean),
    // Explicit relation set: only checked matrix cells become bindings.
    combinations: [...hr].map((h) => {
      const [T, K] = h.split(":");
      return { machineId: T, fileProfileId: K };
    })
  }), [
    R,
    dr,
    p,
    y,
    Nr,
    hr,
    $,
    b,
    W,
    A,
    O,
    m
  ]), Ae = L(async (h) => {
    const T = P();
    await r.hubCommand("industrial/preview-combinations", { ...h, requestId: T });
    const K = await r.hubQuery(`industrial/preview-result/${T}`);
    return pe(K), K;
  }, [r]), ye = L(async () => {
    var K, me, He;
    if (!m || p.length === 0 || y.length === 0 || b.length === 0) {
      de("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const h = se();
    if (h) {
      de(h);
      return;
    }
    const T = ae();
    Ie(!0), de(null);
    try {
      const ue = await Ae(T);
      if ((((K = ue == null ? void 0 : ue.errors) == null ? void 0 : K.length) ?? 0) > 0 || (((me = ue == null ? void 0 : ue.missing) == null ? void 0 : me.length) ?? 0) > 0 || (((He = ue == null ? void 0 : ue.conflicts) == null ? void 0 : He.length) ?? 0) > 0) {
        de("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((ue == null ? void 0 : ue.create) ?? 0) === 0) {
        de("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      await r.hubCommand("industrial/create-combinations", T), await Pe();
    } catch (ue) {
      de(ue instanceof Error ? ue.message : String(ue));
    } finally {
      Ie(!1);
    }
  }, [ae, r, Pe, p, y, Ae, b, m]), ve = L(async (h, T) => {
    Ie(!0), de(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: h.id, enabled: T }), await Pe();
    } catch (K) {
      de(K instanceof Error ? K.message : String(K));
    } finally {
      Ie(!1);
    }
  }, [r, Pe]), Ce = L(async (h, T) => {
    Ie(!0), de(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: h.id,
        lookbackDays: T
      }), J(await r.hubQuery("industrial/binding-status"));
    } catch (K) {
      de(K instanceof Error ? K.message : String(K));
    } finally {
      Ie(!1);
    }
  }, [r]), nr = L(async () => {
    Ie(!0), de(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: Ee }), Se(""), await Pe();
    } catch (h) {
      de(h instanceof Error ? h.message : String(h));
    } finally {
      Ie(!1);
    }
  }, [r, Pe, Ee]), Dg = L(async () => {
    Ie(!0), de(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: cr }), Ur(""), await Pe();
    } catch (h) {
      de(h instanceof Error ? h.message : String(h));
    } finally {
      Ie(!1);
    }
  }, [r, Pe, cr]), Xt = L(async (h, T) => {
    if (T) {
      Ie(!0), de(null);
      try {
        const K = h === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${h}`;
        await r.hubCommand(K, { xlsx: await Q1(T) }), await Pe();
      } catch (K) {
        de(K instanceof Error ? K.message : String(K));
      } finally {
        Ie(!1);
      }
    }
  }, [r, Pe]), Mg = L(async () => {
    const h = se();
    if (h) {
      de(h);
      return;
    }
    Ie(!0), de(null);
    try {
      await Ae(ae());
    } catch (T) {
      de(T instanceof Error ? T.message : String(T));
    } finally {
      Ie(!1);
    }
  }, [ae, Ae]), $g = L(async () => {
    Ie(!0), de(null);
    try {
      const h = P();
      await r.hubCommand("industrial/preview-import", { csv: cr, requestId: h }), ce(await r.hubQuery(`industrial/preview-result/${h}`));
    } catch (h) {
      de(h instanceof Error ? h.message : String(h));
    } finally {
      Ie(!1);
    }
  }, [r, cr]), Lg = L(async () => {
    Ie(!0), de(null);
    try {
      const h = t.filter((T) => T.workflowId === m).map((T) => T.id);
      await r.hubCommand("industrial/upgrade-binding-version", { ids: h, version: we }), await Pe();
    } catch (h) {
      de(h instanceof Error ? h.message : String(h));
    } finally {
      Ie(!1);
    }
  }, [t, r, Pe, we, m]), jg = L(async () => {
    Ie(!0), de(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: N }), Y(""), await Pe();
    } catch (h) {
      de(h instanceof Error ? h.message : String(h));
    } finally {
      Ie(!1);
    }
  }, [r, N, Pe]), Fg = L(async () => {
    de(null);
    try {
      const h = await r.hubQuery("industrial/export-config"), T = (h == null ? void 0 : h.data) ?? h, K = JSON.stringify(T, null, 2);
      F(K), ee(T);
      const me = new Blob([K], { type: "application/json" }), He = window.URL.createObjectURL(me), ue = document.createElement("a");
      ue.href = He, ue.download = `gocordis-industrial-config-v${(T == null ? void 0 : T.formatVersion) ?? 1}.json`, ue.click(), window.URL.revokeObjectURL(He);
    } catch (h) {
      de(h instanceof Error ? h.message : String(h));
    }
  }, [r]), Ou = (h) => {
    const T = {};
    for (const K of h.split(/[\n,;]/)) {
      const [me, He] = K.split("=").map((ue) => ue == null ? void 0 : ue.trim());
      me && He && (T[me] = He);
    }
    return T;
  }, zg = L(async (h) => {
    if (h) {
      de(null);
      try {
        const T = await h.text();
        F(T), ee(JSON.parse(T));
      } catch (T) {
        de(T instanceof Error ? T.message : String(T));
      }
    }
  }, []), Bg = L(async () => {
    Ie(!0), de(null), je(null);
    try {
      const h = JSON.parse(U), T = Ou(ie), K = Ou(oe);
      Object.keys(T).length > 0 && (h.resourceMap = { ...h.resourceMap ?? {}, ...T }), Object.keys(K).length > 0 && (h.credentialMap = { ...h.credentialMap ?? {}, ...K });
      const me = P();
      await r.hubCommand("industrial/import-config", { ...h, requestId: me }), je(await r.hubQuery(`industrial/preview-result/${me}`)), await Pe();
    } catch (h) {
      de(h instanceof Error ? h.message : String(h));
    } finally {
      Ie(!1);
    }
  }, [r, oe, Pe, U, ie]);
  return /* @__PURE__ */ E(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "采集任务绑定" }),
    Ve && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: Ve }),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "1. 选择采集配置" }),
    /* @__PURE__ */ E(Q, { wrap: !0, children: [
      /* @__PURE__ */ f(
        xe,
        {
          "aria-label": "选择工作流",
          placeholder: "选择已发布工作流",
          value: m || void 0,
          style: { minWidth: 240 },
          onChange: (h) => {
            S(h);
            const T = u.find((K) => K.workflowId === h);
            T && w(Number(T.version) || 1);
          },
          options: u.map((h) => ({
            value: h.workflowId,
            label: `${h.name} (v${h.version})`
          }))
        }
      ),
      /* @__PURE__ */ f(
        xe,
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
        xe,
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
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "2. 设备 × 格式关系（显式组合）" }),
    /* @__PURE__ */ f(z.Text, { type: "secondary", children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
    /* @__PURE__ */ E(Q, { wrap: !0, children: [
      /* @__PURE__ */ f(
        xe,
        {
          "aria-label": "设备分组筛选",
          allowClear: !0,
          placeholder: "全部设备分组",
          value: Fe || void 0,
          style: { width: 200 },
          onChange: (h) => fr(h ?? ""),
          options: Yt.map((h) => ({ value: h, label: h }))
        }
      ),
      /* @__PURE__ */ f(D, { size: "small", disabled: !Fe, onClick: () => fr(""), children: "清除分组" }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => yr(new Set(vr)), children: "全选关系" }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => yr(/* @__PURE__ */ new Set()), children: "清空关系" }),
      /* @__PURE__ */ f(
        xe,
        {
          "aria-label": "复制来源设备",
          allowClear: !0,
          placeholder: "复制来源设备",
          value: Je,
          onChange: (h) => Mr(h),
          options: p.map((h) => {
            var T;
            return { value: h, label: ((T = a.find((K) => K.id === h)) == null ? void 0 : T.name) ?? h };
          })
        }
      ),
      /* @__PURE__ */ f(
        xe,
        {
          "aria-label": "复制目标设备",
          allowClear: !0,
          placeholder: "复制目标设备",
          value: Xe,
          onChange: (h) => rr(h),
          options: p.map((h) => {
            var T;
            return { value: h, label: ((T = a.find((K) => K.id === h)) == null ? void 0 : T.name) ?? h };
          })
        }
      ),
      /* @__PURE__ */ f(
        D,
        {
          size: "small",
          disabled: !Je || !Xe || Je === Xe,
          onClick: I,
          children: "复制设备关系"
        }
      )
    ] }),
    /* @__PURE__ */ f("div", { "data-testid": "binding-relation-matrix", style: { overflowX: "auto" }, children: /* @__PURE__ */ E("table", { style: { borderCollapse: "collapse", width: "100%", fontSize: 12 }, children: [
      /* @__PURE__ */ f("thead", { children: /* @__PURE__ */ E("tr", { children: [
        /* @__PURE__ */ f("th", { style: { textAlign: "left", padding: 4 }, children: "设备 / 格式" }),
        y.map((h) => {
          var T;
          return /* @__PURE__ */ f("th", { style: { padding: 4 }, children: ((T = s.find((K) => K.id === h)) == null ? void 0 : T.name) ?? h }, h);
        })
      ] }) }),
      /* @__PURE__ */ f("tbody", { children: Jt.map((h) => /* @__PURE__ */ E("tr", { "data-testid": `relation-row-${h.id}`, children: [
        /* @__PURE__ */ E("td", { style: { padding: 4, whiteSpace: "nowrap" }, children: [
          h.name,
          " ",
          /* @__PURE__ */ E(z.Text, { type: "secondary", children: [
            "(",
            h.group || "未分组",
            ")"
          ] })
        ] }),
        y.map((T) => {
          var He;
          const K = Er(h.id, T), me = hr.has(K);
          return /* @__PURE__ */ f("td", { style: { textAlign: "center", padding: 4 }, children: /* @__PURE__ */ f(
            "input",
            {
              type: "checkbox",
              "aria-label": `${h.name} 使用 ${((He = s.find((ue) => ue.id === T)) == null ? void 0 : He.name) ?? T}`,
              checked: me,
              onChange: () => yt(h.id, T)
            }
          ) }, T);
        })
      ] }, h.id)) })
    ] }) }),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "3. 采集流程与参数" }),
    /* @__PURE__ */ E("details", { open: !0, children: [
      /* @__PURE__ */ f("summary", { children: "高级：直接编辑工作流 ID、模板版本、来源资源模板等字段" }),
      /* @__PURE__ */ E(Q, { wrap: !0, children: [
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
          lt,
          {
            "aria-label": "模板版本",
            min: 1,
            value: O,
            onChange: (h) => w(Number(h) || 1)
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "机台 ID 列表",
            placeholder: "机台 ID，逗号分隔",
            value: p.join(","),
            onChange: (h) => g(h.target.value.split(",").map((T) => T.trim()).filter(Boolean))
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "文件配置 ID 列表",
            placeholder: "文件配置 ID，逗号分隔",
            value: y.join(","),
            onChange: (h) => v(h.target.value.split(",").map((T) => T.trim()).filter(Boolean))
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "目标资源 ID 列表",
            placeholder: "目标资源 ID，逗号分隔",
            value: b.join(","),
            onChange: (h) => x(h.target.value.split(",").map((T) => T.trim()).filter(Boolean))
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
            value: R,
            onChange: (h) => V(h.target.value)
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "绑定时区",
            placeholder: "时区（可选，如 Asia/Shanghai）",
            value: W,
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
            value: Nr,
            onChange: (h) => Kr(h.target.value)
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "例外规则",
            placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
            value: dr,
            onChange: (h) => qr(h.target.value)
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "4. 预览并创建" }),
    /* @__PURE__ */ E(Q, { wrap: !0, children: [
      /* @__PURE__ */ f(D, { size: "small", onClick: () => g(a.map((h) => h.id)), children: "全选机台" }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => v(s.map((h) => h.id)), children: "全选文件配置" }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => {
        qr([...$r].filter((h) => !vr.includes(h)).join(",")), g([]), v([]);
      }, children: "清空范围" })
    ] }),
    /* @__PURE__ */ E(Q, { wrap: !0, children: [
      /* @__PURE__ */ f(D, { type: "primary", loading: tr, onClick: () => void ye(), children: "生成绑定" }),
      /* @__PURE__ */ f(D, { loading: tr, onClick: () => void Mg(), children: "预览绑定" }),
      /* @__PURE__ */ f(D, { loading: tr, onClick: () => void $g(), children: "预览导入" })
    ] }),
    sr && /* @__PURE__ */ f(
      $e,
      {
        type: "info",
        showIcon: !0,
        "data-testid": "binding-preview-report",
        message: `批量预览：${sr.total} 组合，创建 ${sr.create}`,
        description: `冲突 ${((Nu = sr.conflicts) == null ? void 0 : Nu.length) ?? 0}；缺失 ${((Du = sr.missing) == null ? void 0 : Du.length) ?? 0}；错误 ${((Mu = sr.errors) == null ? void 0 : Mu.length) ?? 0}`
      }
    ),
    Ue && /* @__PURE__ */ f(
      $e,
      {
        type: ($u = Ue.errors) != null && $u.length ? "warning" : "success",
        showIcon: !0,
        "data-testid": "import-preview-report",
        message: `导入预览：${Ue.valid ?? 0}/${Ue.total ?? 0} 行有效`,
        description: (Ue.errors ?? []).map((h, T) => /* @__PURE__ */ E("div", { "data-testid": `import-error-row-${h.row}`, children: [
          "第 ",
          h.row,
          " 行：",
          h.message
        ] }, T))
      }
    ),
    /* @__PURE__ */ E(Q, { wrap: !0, children: [
      /* @__PURE__ */ f(
        lt,
        {
          "aria-label": "升级到模板版本",
          min: 1,
          value: we,
          onChange: (h) => Ye(Number(h) || 1)
        }
      ),
      /* @__PURE__ */ f(D, { loading: tr, onClick: () => void Lg(), children: "升级当前工作流绑定版本" })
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
    /* @__PURE__ */ f(D, { loading: tr, onClick: () => void jg(), children: "导入机台" }),
    /* @__PURE__ */ E("details", { open: !0, children: [
      /* @__PURE__ */ f("summary", { children: "更多批量导入：文件格式、采集绑定、Excel 与配置包" }),
      /* @__PURE__ */ f(
        G.TextArea,
        {
          "aria-label": "文件配置 CSV",
          rows: 3,
          value: Ee,
          placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
          onChange: (h) => Se(h.target.value)
        }
      ),
      /* @__PURE__ */ f(D, { loading: tr, onClick: () => void nr(), children: "导入文件配置" }),
      /* @__PURE__ */ f(
        G.TextArea,
        {
          "aria-label": "绑定 CSV",
          rows: 3,
          value: cr,
          placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
          onChange: (h) => Ur(h.target.value)
        }
      ),
      /* @__PURE__ */ f(D, { loading: tr, onClick: () => void Dg(), children: "导入采集绑定" }),
      /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
      /* @__PURE__ */ E(Q, { wrap: !0, children: [
        /* @__PURE__ */ E("label", { children: [
          "机台 Excel",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".xlsx",
              "aria-label": "机台 Excel 文件",
              onChange: (h) => {
                var T;
                return void Xt("machines", (T = h.target.files) == null ? void 0 : T[0]);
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
                var T;
                return void Xt("profiles", (T = h.target.files) == null ? void 0 : T[0]);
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
                var T;
                return void Xt("bindings", (T = h.target.files) == null ? void 0 : T[0]);
              }
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
      /* @__PURE__ */ E(Q, { wrap: !0, children: [
        /* @__PURE__ */ f(D, { onClick: () => void Fg(), children: "导出配置" }),
        /* @__PURE__ */ f(D, { loading: tr, onClick: () => void Bg(), children: "导入配置" }),
        /* @__PURE__ */ E("label", { children: [
          "上传配置文件",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".json,application/json",
              "aria-label": "上传配置文件",
              onChange: (h) => {
                var T;
                return void zg((T = h.target.files) == null ? void 0 : T[0]);
              }
            }
          )
        ] })
      ] }),
      fe && /* @__PURE__ */ f(
        $e,
        {
          type: "warning",
          showIcon: !0,
          "data-testid": "config-import-report",
          message: `配置导入：工作流 ${fe.workflows ?? 0} · 机台 ${fe.machines ?? 0} · 资源 ${fe.resources ?? 0} · 绑定 ${fe.bindings ?? 0}`,
          description: fe.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : fe.message
        }
      ),
      (X == null ? void 0 : X.dependencies) && /* @__PURE__ */ f(
        $e,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "package-dependencies",
          message: `配置包 v${X.formatVersion ?? 1} · ${X.dependencies.length} 项依赖`,
          description: X.dependencies.map((h, T) => /* @__PURE__ */ E("div", { children: [
            h.kind,
            ": ",
            h.id,
            h.version ? ` @ ${h.version}` : ""
          ] }, T))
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
          value: oe,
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
      ((Lu = k == null ? void 0 : k.runs) == null ? void 0 : Lu.length) ?? 0,
      " 次运行， 失败交付 ",
      ((k == null ? void 0 : k.deliveries) ?? []).filter((h) => h.status === "Failed").length,
      " 条（不按绑定归属拆分）"
    ] }),
    /* @__PURE__ */ f(
      G,
      {
        "aria-label": "绑定筛选",
        placeholder: "按绑定名称/ID筛选",
        value: Ke,
        onChange: (h) => Oe(h.target.value)
      }
    ),
    /* @__PURE__ */ f(
      ze,
      {
        rowKey: "id",
        dataSource: t.filter((h) => {
          const T = Ke.trim().toLocaleLowerCase();
          return T ? [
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
          ].some((K) => String(K ?? "").toLocaleLowerCase().includes(T)) : !0;
        }),
        pagination: { pageSize: 20 },
        columns: [
          { title: "绑定", dataIndex: "name" },
          { title: "机台", dataIndex: "machineId" },
          { title: "文件配置", dataIndex: "fileProfileId" },
          { title: "模板版本", dataIndex: "workflowVersion" },
          { title: "运行参数", key: "parameters", render: (h, T) => /* @__PURE__ */ f("span", { "data-testid": `binding-parameters-${T.id}`, children: Object.entries(T.parameters ?? {}).map(([K, me]) => `${K}=${me}`).join(";") || "—" }) },
          { title: "状态", dataIndex: "enabled", render: (h, T) => /* @__PURE__ */ E(Q, { children: [
            /* @__PURE__ */ f(D, { size: "small", onClick: () => Z(T), children: "编辑" }),
            /* @__PURE__ */ f(D, { size: "small", onClick: () => void ve(T, !T.enabled), children: T.enabled ? "暂停" : "恢复" }),
            /* @__PURE__ */ f(D, { size: "small", onClick: () => void Ce(T, 7), children: "补采 7 天" }),
            /* @__PURE__ */ f(D, { size: "small", onClick: () => void Ce(T, 1), children: "运行" })
          ] }) },
          { title: "关联对象", key: "links", render: (h, T) => /* @__PURE__ */ E(Q, { size: 2, children: [
            /* @__PURE__ */ f(D, { size: "small", onClick: () => {
              window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(T.workflowId)}`;
            }, children: "流程" }),
            /* @__PURE__ */ f(D, { size: "small", onClick: () => {
              window.location.href = `/industrial/machines?machineId=${encodeURIComponent(T.machineId)}`;
            }, children: "设备" }),
            /* @__PURE__ */ f(D, { size: "small", onClick: () => {
              window.location.href = `/industrial/file-profiles?profileId=${encodeURIComponent(T.fileProfileId)}`;
            }, children: "格式" }),
            /* @__PURE__ */ f(D, { size: "small", onClick: () => {
              window.location.href = `/industrial/executions?workflowId=${encodeURIComponent(T.workflowId)}`;
            }, children: "诊断" })
          ] }) },
          { title: "排障", key: "diagnostics", render: (h, T) => {
            const K = ((k == null ? void 0 : k.runs) ?? []).filter((me) => me.workflowId === T.workflowId);
            return /* @__PURE__ */ f(z.Text, { style: { fontSize: 11 }, children: K.length ? `最近运行 ${K[0].status}` : "暂无运行" });
          } }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Ar,
      {
        open: re !== null,
        title: "编辑采集绑定",
        okText: "保存绑定",
        cancelText: "取消",
        onCancel: () => Me(null),
        onOk: () => void te(),
        width: 720,
        confirmLoading: tr,
        children: re && /* @__PURE__ */ E(Q, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "绑定名称",
              value: re.name ?? "",
              onChange: (h) => Me({ ...re, name: h.target.value })
            }
          ),
          /* @__PURE__ */ f(
            xe,
            {
              "aria-label": "编辑工作流",
              value: re.workflowId || void 0,
              onChange: (h) => Me({ ...re, workflowId: h }),
              options: u.map((h) => ({ value: h.workflowId, label: `${h.name} (v${h.version})` }))
            }
          ),
          /* @__PURE__ */ f(
            lt,
            {
              "aria-label": "编辑工作流版本",
              min: 1,
              value: Number(re.workflowVersion) || 1,
              onChange: (h) => Me({
                ...re,
                workflowVersion: Number(h) || 1
              })
            }
          ),
          /* @__PURE__ */ f(
            xe,
            {
              "aria-label": "编辑机台",
              value: re.machineId || void 0,
              options: a.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => Me({ ...re, machineId: h })
            }
          ),
          /* @__PURE__ */ f(
            xe,
            {
              "aria-label": "编辑文件格式",
              value: re.fileProfileId || void 0,
              options: s.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => Me({ ...re, fileProfileId: h })
            }
          ),
          /* @__PURE__ */ f(
            xe,
            {
              "aria-label": "编辑来源资源",
              value: re.sourceResourceId || void 0,
              options: l.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => Me({ ...re, sourceResourceId: h })
            }
          ),
          /* @__PURE__ */ f(
            xe,
            {
              "aria-label": "编辑目标资源",
              mode: "multiple",
              value: re.targetResourceIds ?? [],
              options: l.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => Me({ ...re, targetResourceIds: h })
            }
          ),
          /* @__PURE__ */ f(
            xe,
            {
              "aria-label": "编辑触发策略",
              value: ((ju = re.trigger) == null ? void 0 : ju.kind) ?? "manual",
              onChange: (h) => Me({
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
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "编辑 Cron",
              value: ((Fu = re.trigger) == null ? void 0 : Fu.cron) ?? "",
              placeholder: "定时策略的 cron",
              onChange: (h) => Me({
                ...re,
                trigger: { ...re.trigger, cron: h.target.value || null }
              })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "编辑运行参数",
              value: Dr,
              placeholder: "key=value;key2=value2",
              onChange: (h) => ge(h.target.value)
            }
          )
        ] })
      }
    )
  ] });
}
const J1 = `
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
function X1(e) {
  Gg(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = J1, document.head.appendChild(r));
  const t = ({ ctx: i }) => tu(O1, { ctx: i });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (i, s) => {
    const o = ({ block: u, ctx: c }) => tu(s, { block: u, ctx: c });
    return o.displayName = i, e.blocks.register(i, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", N1),
    n("industrial-resource-console", $1),
    n("industrial-credential-console", L1),
    n("industrial-execution-center", j1),
    n("industrial-file-details", F1),
    n("industrial-machine-console", B1),
    n("industrial-collection-wizard", K1),
    n("industrial-file-profiles", W1),
    n("industrial-binding-console", Y1)
  ];
  return () => {
    for (const i of a) i == null || i();
    r == null || r.remove();
  };
}
export {
  Ov as g,
  X1 as r
};
