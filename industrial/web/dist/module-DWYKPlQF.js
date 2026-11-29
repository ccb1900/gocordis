let et = null;
function Yg(e) {
  et = e;
}
function We() {
  if (!et && typeof globalThis < "u" && (et = globalThis.__CORDIS_CONSOLE ?? null), !et)
    throw new Error("[industrial-designer] console facade is not available");
  return et;
}
const f = (...e) => We().jsxRuntime.jsx(...e), E = (...e) => We().jsxRuntime.jsxs(...e), xr = (e) => We().jsxRuntime.jsx(We().jsxRuntime.Fragment, e), au = (...e) => We().React.createElement(...e), L = (...e) => We().React.useCallback(...e), ke = (...e) => We().React.useEffect(...e), Er = (...e) => We().React.useMemo(...e), Le = (...e) => We().React.useRef(...e), C = (...e) => We().React.useState(...e), qe = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, i) => a == null ? void 0 : a[i], We().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return au(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, $e = qe("Alert"), D = qe("Button"), Ku = qe("Divider"), Jg = qe("Drawer"), up = qe("Empty"), iu = Object.assign(qe("Form"), {
  Item: qe("Form.Item"),
  useForm: (...e) => We().antd.Form.useForm(...e)
}), G = Object.assign(qe("Input"), {
  Number: qe("InputNumber"),
  TextArea: qe("Input.TextArea"),
  Password: qe("Input.Password")
}), ut = qe("InputNumber"), Xg = Object.assign(qe("Layout"), {
  Header: qe("Layout.Header"),
  Content: qe("Layout.Content")
}), kr = qe("Modal"), Ce = qe("Select"), Q = qe("Space"), lp = qe("Spin"), Kr = qe("Switch"), Be = qe("Table"), tr = qe("Tag"), z = Object.assign(qe("Typography"), {
  Title: qe("Typography.Title"),
  Text: qe("Typography.Text"),
  Paragraph: qe("Typography.Paragraph")
}), Zg = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = We().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), cp = 148, dp = 46, Vu = {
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
}, Hu = (e) => Vu[e] ?? Vu[e.split(".")[0]] ?? "#4d6bfe";
function fp(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function ev(e, r = /* @__PURE__ */ new Map(), t, n) {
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
          fill: Hu(u),
          stroke: i.has(s.id) ? "#ff4d4f" : c ? "#111111" : Hu(u),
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
      id: fp(s),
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
const rt = 20;
function hp(e, r) {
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
      x: Math.round(s / rt) * rt,
      y: Math.round(o / rt) * rt
    });
  }
  return a;
}
function rv(e, r) {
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
        size: [cp, dp],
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
      { type: "grid-line", size: rt, stroke: "#e8edf4" },
      { type: "minimap", size: [180, 110], position: "right-bottom" },
      { type: "snapline", lineWidth: 1, stroke: "#4d6bfe" }
    ],
    behaviors: pp()
  };
}
const tv = "__industrial_drag_target__", nv = "__industrial_connect_source__", rn = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, Wu = (e, r) => {
  var l, d;
  if (r.targetType !== "node" || !((l = r.target) != null && l.id)) return !1;
  const t = ((d = e.gestureOrigin) == null ? void 0 : d.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((p) => String(p.id) === n), i = a == null ? void 0 : a.style;
  if (typeof (i == null ? void 0 : i.x) != "number" || typeof i.y != "number") return !1;
  const [s, o] = e.graph.getCanvasByClient([t.x, t.y]), u = Math.abs(s - i.x), c = Math.abs(o - i.y);
  return Math.abs(u - cp / 2) <= 14 && c <= dp / 2 + 10;
};
function pp(e = {}) {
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
    (d = e.onAlign) == null || d.call(e, hp(u, i));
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
      state: tv,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !Wu(e, n) && !rn(e, n),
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
      state: nv,
      enable: (n) => rn(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : Wu(e, n) ? (r.armed = !0, !0) : !1,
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
const av = (e) => {
  var t;
  const r = e;
  return (r == null ? void 0 : r.targetType) === "node" ? (t = r.target) == null ? void 0 : t.id : void 0;
};
function iv(e) {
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
  } = e, m = Le(null), S = Le(null), O = Le(!1), I = Le(!1), $ = Le({ armed: !1 }), B = Le(null), [b, R] = C(null), [N, Y] = C([]), U = Le({ onSelect: s, onDropNode: o, onCreateEdge: u, onPositions: c });
  U.current = { onSelect: s, onDropNode: o, onCreateEdge: u, onPositions: c, onSelectIds: l, onSelectEdge: p };
  const F = a.length ? a : n ? [n] : [], X = Er(
    () => ev(r, t, F, i),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, i]
  ), re = Le(X);
  re.current = X;
  const ie = Le(/* @__PURE__ */ new Set());
  ie.current = new Set(r.nodes.map((H) => H.id)), ke(() => {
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
  }, []), ke(() => {
    const H = m.current;
    if (!H || O.current) return;
    let P = !1;
    return import("./esm-DNphmaC7.js").then(({ Graph: J }) => {
      if (P || !m.current || O.current) return;
      const A = rv(re.current, H), q = new J({
        ...A,
        behaviors: pp({
          graph: {
            getNodeData: () => {
              var T;
              return ((T = S.current) == null ? void 0 : T.getNodeData()) ?? [];
            },
            getCanvasByClient: (T) => {
              var W;
              const V = ((W = S.current) == null ? void 0 : W.getCanvasByClient(T)) ?? T;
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
        const V = av(T);
        V && U.current.onSelect(V);
      }), q.on("edge:click", (T) => {
        var W, _e, Ee;
        const V = T;
        (Ee = (_e = U.current).onSelectEdge) == null || Ee.call(_e, ((W = V.target) == null ? void 0 : W.id) ?? null);
      }), q.on("node:contextmenu", (T) => {
        var W, _e, Ee;
        const V = T;
        (W = V.target) != null && W.id && R({
          x: ((_e = V.client) == null ? void 0 : _e.x) ?? 0,
          y: ((Ee = V.client) == null ? void 0 : Ee.y) ?? 0,
          type: "node",
          id: V.target.id
        });
      }), q.on("edge:contextmenu", (T) => {
        var W, _e, Ee;
        const V = T;
        (W = V.target) != null && W.id && R({
          x: ((_e = V.client) == null ? void 0 : _e.x) ?? 0,
          y: ((Ee = V.client) == null ? void 0 : Ee.y) ?? 0,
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
  }, []), ke(() => {
    const H = S.current;
    !H || !O.current || (H.setData(X), H.draw());
  }, [X]), ke(() => () => {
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
    const A = hp(J);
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
    b && /* @__PURE__ */ f("div", { className: "industrial-context-menu", style: { left: b.x, top: b.y }, children: b.type === "node" ? /* @__PURE__ */ E(xr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        y == null || y(b.id), R(null);
      }, children: "复制节点" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        g == null || g(b.id), R(null);
      }, children: "删除节点" })
    ] }) : /* @__PURE__ */ E(xr, { children: [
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
function sv({ descriptors: e, loading: r, error: t, onAdd: n }) {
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
    r && /* @__PURE__ */ f(lp, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ f(z.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ f(up, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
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
              /* @__PURE__ */ f(tr, { bordered: !1, color: "blue", children: u.version }),
              /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 11 }, children: u.nodeTypeId })
            ] }),
            /* @__PURE__ */ E("div", { className: "industrial-palette-node-ports", children: [
              u.inputs.map((c) => /* @__PURE__ */ E(tr, { bordered: !1, color: "default", children: [
                "in ",
                c.name,
                ": ",
                c.type
              ] }, `in-${c.name}`)),
              u.outputs.map((c) => /* @__PURE__ */ E(tr, { bordered: !1, color: "green", children: [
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
function ov(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function tn(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: ov(e), x: t, y: n };
}
function or(e, r) {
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
const Ue = (e, r, t) => ({ path: e, code: r, message: t });
function gp(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function uv(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((l) => l.id === r.source), i = e.nodes.find((l) => l.id === r.target);
  if (!a || !i)
    return { definition: e, issue: Ue(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((l) => gp(l, r)))
    return { definition: e };
  const s = or(t, a.type), o = or(t, i.type);
  if (!s || !o)
    return { definition: e, issue: Ue(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const u = St(s, r.sourcePort, "outputs"), c = St(o, r.targetPort, "inputs");
  return !u || !c ? { definition: e, issue: Ue(n, "PORT_MISSING", "declared port does not exist") } : fu(u.type, c.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: Ue(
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
function lv(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function cv(e, r, t) {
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
function dv(e) {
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
function Qu(e, r, t) {
  const n = [];
  e.workflowId.trim() || n.push(Ue("workflow", "INVALID_IDENTITY", "workflowId is required")), e.version < 1 && n.push(Ue("workflow", "INVALID_VERSION", "version must be positive"));
  const a = /* @__PURE__ */ new Map();
  for (const o of e.nodes)
    a.has(o.id) && n.push(Ue(`nodes.${o.id}`, "DUPLICATE_NODE_ID", `duplicate node '${o.id}'`)), a.set(o.id, o);
  const i = /* @__PURE__ */ new Map();
  for (const o of e.nodes) {
    const u = or(r, o.type);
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
    const d = i.get(o.source), p = i.get(o.target);
    if (!d || !p) return;
    const g = St(d, o.sourcePort, "outputs"), y = St(p, o.targetPort, "inputs");
    if (!g || !y) {
      n.push(Ue(`edges.${u}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    fu(g.type, y.type) || n.push(Ue(
      `edges.${u}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${g.type} → ${y.type} is not a legal connection`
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
  const s = dv(e);
  return s && n.push(Ue(`nodes.${s[0]}`, "GRAPH_CYCLE", `cycle: ${s.join(" → ")}`)), n;
}
const ou = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function fv(e) {
  const r = ou(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function vp(e) {
  return e.format === "resource" ? "resource" : Array.isArray(e.enum) && e.enum.length > 0 ? "enum" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "boolean" : e.type === "array" && ou(e.items).type === "string" ? "string-list" : e.type === "object" && ou(e.additionalProperties).type === "string" ? "key-value" : e.type === "object" || e.type === "array" ? "json" : "text";
}
function uu(e) {
  return e === null || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, r]) => r != null && typeof r != "object").map(([r, t]) => ({ key: r, value: String(t) }));
}
function Yu(e) {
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
function hv(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const [n, a] of Object.entries(e))
    if (vp(a) === "key-value")
      for (const i of uu(r[n]))
        i.key.trim() && t.add(i.key.trim());
  return [...t];
}
function pv({
  value: e,
  onChange: r,
  valueOptions: t,
  keyTitle: n = "目标字段",
  valueTitle: a = "来源字段",
  testId: i
}) {
  const s = JSON.stringify(e ?? {}), [o, u] = C(() => uu(e)), [c, l] = C(s);
  ke(() => {
    s !== c && (u(uu(e)), l(s));
  }, [s, c, e]);
  const d = (g) => {
    u(g), r == null || r(Yu(g).record);
  }, { duplicateKeys: p } = Yu(o);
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
        Ce,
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
function gv({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(_t(e)), [i, s] = C(() => _t(e)), [o, u] = C(a);
  ke(() => {
    a !== o && (s(_t(e)), u(a));
  }, [a, o, e]);
  const c = (l) => {
    s(l), r == null || r(_t(l));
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
function vv({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = C(t), [i, s] = C(null);
  ke(() => {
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
function yv({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: i }) {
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
function mv({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: i, config: s, onCreateResource: o }) {
  let u, c = "value";
  switch (vp(r)) {
    case "resource":
      u = /* @__PURE__ */ f(
        yv,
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
        Ce,
        {
          allowClear: !0,
          options: (r.enum ?? []).map((l) => ({ label: String(l), value: l }))
        }
      );
      break;
    case "number":
      u = /* @__PURE__ */ f(ut, { style: { width: "100%" } });
      break;
    case "boolean":
      u = /* @__PURE__ */ f(Kr, {}), c = "checked";
      break;
    case "key-value":
      u = /* @__PURE__ */ f(
        pv,
        {
          testId: `field-${e}`,
          valueOptions: fv(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      u = /* @__PURE__ */ f(gv, { testId: `field-${e}`, suggestions: hv(i, s) });
      break;
    case "json":
      u = /* @__PURE__ */ f(vv, {});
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
function bv(e) {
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
  } = e, [S] = iu.useForm(), [O, I] = C("{}"), [$, B] = C(null), [b, R] = C(), [N, Y] = C(), [U, F] = C(!1), [X, re] = C(!1);
  ke(() => {
    S.setFieldsValue((r == null ? void 0 : r.config) ?? {}), I(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), B(null);
  }, [S, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const ie = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), j = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), se = () => {
    if (j.length > 0) {
      S.validateFields().then((A) => u(lv((r == null ? void 0 : r.config) ?? {}, A)));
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
            Ce,
            {
              size: "small",
              value: q.sourcePort,
              style: { width: 110 },
              onChange: (W) => p(q.index, { ...q, sourcePort: W }),
              options: ((T == null ? void 0 : T.outputs) ?? []).map((W) => ({ label: `${W.name} (${W.type})`, value: W.name }))
            }
          ),
          /* @__PURE__ */ f(
            Ce,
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
    !r && /* @__PURE__ */ f(up, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ E(xr, { children: [
      /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ f(z.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ E(Q, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ f(tr, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ E(tr, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((A) => /* @__PURE__ */ E(tr, { color: A.required ? "red" : "default", children: [
          "输入 ",
          A.name,
          " · ",
          A.type
        ] }, `in-${A.name}`)),
        t == null ? void 0 : t.outputs.map((A) => /* @__PURE__ */ E(tr, { color: "green", children: [
          "输出 ",
          A.name,
          " · ",
          A.type
        ] }, `out-${A.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && m && m.length > 0 && /* @__PURE__ */ E(xr, { children: [
        /* @__PURE__ */ f(z.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ f("pre", { className: "industrial-sample-preview", children: m.join(`
`) })
      ] }),
      /* @__PURE__ */ f(iu, { form: S, layout: "vertical", size: "small", style: { marginTop: 12 }, children: j.map(([A, q]) => /* @__PURE__ */ f(
        mv,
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
      /* @__PURE__ */ f(D, { type: "link", size: "small", onClick: () => re((A) => !A), children: X ? "收起高级配置" : "高级配置" }),
      X && /* @__PURE__ */ E(xr, { children: [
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
    /* @__PURE__ */ E(Ku, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      P.length,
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
    a.length === 0 ? /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ f(Be, { size: "small", columns: J, dataSource: P, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ E(xr, { children: [
      /* @__PURE__ */ E(Ku, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((A, q) => /* @__PURE__ */ E("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ f(tr, { color: "red", children: A.code }),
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
const _v = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class wv extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const pe = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, Oe = (e) => Array.isArray(e) ? e : [], M = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", Te = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, _ = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function Ge(e) {
  const r = pe(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new wv(`${r.code}: ${r.message}`);
  return e;
}
function Iv(e) {
  const r = M(e).trim().toLowerCase();
  return _v.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function Cv(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = pe(e), t = M(_(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: Iv(_(r, "type", "portType", "dataType")),
    required: _(r, "required", "isRequired") === !0
  } : null;
}
function Ju(e) {
  const r = Oe(e).map(Cv).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const qv = (e) => {
  const r = pe(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function Ev(e) {
  const r = pe(e), t = M(_(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: M(_(r, "name", "title"), t),
    description: M(_(r, "description", "desc")),
    category: M(_(r, "category", "group"), "General"),
    icon: M(_(r, "icon"), "AppstoreOutlined"),
    version: M(_(r, "version"), "1.0.0"),
    inputs: Ju(_(r, "inputs", "inputPorts", "input_ports")),
    outputs: Ju(_(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: qv(_(r, "configurationSchema", "configSchema", "schema")),
    activityType: M(_(r, "activityType", "activity_type")),
    dependencies: Oe(_(r, "dependencies")).map((n) => M(n)).filter(Boolean)
  } : null;
}
function yp(e) {
  const r = Ge(e), t = Array.isArray(r) ? r : Oe(_(pe(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(Ev).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function mp(e) {
  const r = Ge(e), t = Array.isArray(r) ? r : Oe(_(pe(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const i = pe(a), s = M(_(i, "id")).trim();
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
function bp(e) {
  const r = pe(e), t = M(_(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: M(_(r, "name", "title"), t),
    version: Te(_(r, "version"), 1)
  } : null;
}
function _p(e) {
  const r = Ge(e);
  return (Array.isArray(r) ? r : Oe(_(pe(r), "workflows", "items"))).map(bp).filter((n) => n !== null);
}
function xt(e) {
  const r = pe(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function Sv(e) {
  const r = pe(e), t = M(_(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = pe(_(r, "position", "layout"));
  return {
    id: t,
    type: M(_(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: xt(_(r, "config", "configuration")),
    x: Te(_(r, "x") ?? _(n, "x"), 0),
    y: Te(_(r, "y") ?? _(n, "y"), 0)
  };
}
function xv(e) {
  const r = pe(e), t = M(_(r, "source", "from", "sourceId")).trim(), n = M(_(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: M(_(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: M(_(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function Xu(e) {
  const r = Ge(e), t = pe(r), n = bp(t) ?? { workflowId: "", name: "", version: 1 }, a = Oe(_(t, "nodes")).map(Sv).filter((u) => u !== null), i = Oe(_(t, "edges")).map(xv).filter((u) => u !== null), s = pe(_(t, "trigger")), o = {
    kind: M(_(s, "kind", "type"), "manual"),
    cron: _(s, "cron") === void 0 ? null : M(s.cron),
    eventName: _(s, "eventName", "event_name") === void 0 ? null : M(_(s, "eventName", "event_name")),
    config: xt(_(s, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: i,
    trigger: o,
    resourceReferences: Oe(_(t, "resourceReferences", "resource_references")).map((u) => M(u)).filter(Boolean),
    layout: xt(_(t, "layout"))
  };
}
const Ur = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function Rv(e) {
  const r = Ge(e);
  return (Array.isArray(r) ? r : Oe(_(pe(r), "resources", "items"))).map((n) => {
    const a = pe(n), i = _(a, "credentialId", "credential_id");
    return {
      id: M(_(a, "id"), "—"),
      name: M(_(a, "name"), "—"),
      type: M(_(a, "type"), "—"),
      provider: M(_(a, "provider"), "—"),
      enabled: Ur(_(a, "enabled")),
      credentialId: i == null ? null : M(i),
      credentialName: _(a, "credentialName") == null ? null : M(_(a, "credentialName")),
      config: xt(_(a, "config", "configuration"))
    };
  });
}
function wp(e) {
  const r = Ge(e);
  return (Array.isArray(r) ? r : Oe(_(pe(r), "credentials", "items"))).map((n) => {
    const a = pe(n);
    return {
      id: M(_(a, "id"), "—"),
      name: M(_(a, "name"), "—"),
      kind: M(_(a, "kind"), "—"),
      version: Te(_(a, "version"))
    };
  });
}
function Tv(e) {
  const r = Ge(e);
  return (Array.isArray(r) ? r : Oe(_(pe(r), "tests", "items"))).map((n) => {
    const a = pe(n);
    return {
      resourceId: M(_(a, "resourceId", "resource_id"), "—"),
      ok: Ur(_(a, "ok")),
      detail: M(_(a, "detail"), "")
    };
  });
}
const Ip = (e) => {
  if (e == null) return null;
  const r = pe(e);
  return Object.keys(r).length === 0 ? null : {
    code: M(_(r, "code"), "OTHER"),
    message: M(_(r, "message"), ""),
    action: M(_(r, "action"), "")
  };
};
function kv(e) {
  const r = Ge(e);
  return Oe(_(pe(r), "triggers", "items")).map((n) => {
    const a = pe(n), i = (s) => _(a, s) == null ? null : M(_(a, s));
    return {
      workflowId: M(_(a, "workflowId", "workflow_id"), "—"),
      version: Te(_(a, "version")),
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
      lastFireAttempts: _(a, "lastFireAttempts") == null ? null : Te(_(a, "lastFireAttempts")),
      skippedFires: _(a, "skippedFires") == null ? null : Te(_(a, "skippedFires")),
      backlogTruncated: _(a, "backlogTruncated") == null ? null : _(a, "backlogTruncated") === !0,
      lastError: i("lastError")
    };
  });
}
function Pv(e) {
  if (e == null) return null;
  const r = Ge(e), t = pe(r);
  if (Object.keys(t).length === 0) return null;
  const n = Oe(_(t, "files")).map((i) => {
    const s = pe(i);
    return {
      path: M(_(s, "path"), "—"),
      sourceDate: M(_(s, "sourceDate"), ""),
      inLedger: Ur(_(s, "inLedger")),
      expectedTargets: Te(_(s, "expectedTargets")),
      succeededTargets: Te(_(s, "succeededTargets")),
      incompleteTargets: Te(_(s, "incompleteTargets")),
      missingTargets: M(_(s, "missingTargets"), ""),
      wouldSkip: Ur(_(s, "wouldSkip")),
      wouldCollect: Ur(_(s, "wouldCollect")),
      duplicateRisk: Ur(_(s, "duplicateRisk"))
    };
  }), a = pe(_(t, "summary"));
  return {
    resourceId: M(_(t, "resourceId"), "—"),
    from: M(_(t, "from"), ""),
    to: M(_(t, "to"), ""),
    files: n,
    summary: {
      discovered: Te(_(a, "discovered")),
      alreadyComplete: Te(_(a, "alreadyComplete")),
      needsCollection: Te(_(a, "needsCollection")),
      duplicateRisk: Te(_(a, "duplicateRisk"))
    }
  };
}
function Av(e) {
  const r = Ge(e);
  return (Array.isArray(r) ? r : Oe(_(pe(r), "files", "items"))).map((n) => {
    const a = pe(n);
    return {
      id: M(_(a, "id"), "—"),
      path: M(_(a, "path"), "—"),
      identityKey: M(_(a, "identityKey"), ""),
      sourceResourceId: M(_(a, "sourceResourceId"), ""),
      length: Te(_(a, "length")),
      sourceDate: M(_(a, "sourceDate"), ""),
      collectedAt: M(_(a, "collectedAt"), ""),
      status: M(_(a, "status"), "—"),
      deliveries: Oe(_(a, "deliveries")).map((i) => {
        const s = pe(i);
        return {
          id: M(_(s, "id"), "—"),
          collectionFileId: M(_(s, "collectionFileId"), ""),
          targetId: M(_(s, "targetId"), "—"),
          targetKind: M(_(s, "targetKind"), "record"),
          status: M(_(s, "status"), "—"),
          attempts: Te(_(s, "attempts")),
          records: Te(_(s, "records")),
          error: _(s, "error") == null ? null : M(_(s, "error")),
          accepted: Te(_(s, "accepted")),
          rejected: Te(_(s, "rejected")),
          warnings: Te(_(s, "warnings")),
          diagnosis: Ip(_(s, "diagnosis"))
        };
      })
    };
  });
}
function Ov(e) {
  const r = Ge(e), t = pe(r), n = Oe(_(t, "runs")).map((i) => {
    const s = pe(i);
    return {
      id: M(_(s, "id"), "—"),
      workflowId: M(_(s, "workflowId", "workflow_id"), "—"),
      status: M(_(s, "status"), "—"),
      startedAt: M(_(s, "startedAt", "started_at"), ""),
      finishedAt: _(s, "finishedAt", "finished_at") == null ? null : M(_(s, "finishedAt", "finished_at")),
      error: _(s, "error") == null ? null : M(_(s, "error"))
    };
  }), a = Oe(_(t, "deliveries")).map((i) => {
    const s = pe(i);
    return {
      id: M(_(s, "id"), "—"),
      collectionFileId: M(_(s, "collectionFileId", "collection_file_id"), ""),
      targetId: M(_(s, "targetId", "target_id"), "—"),
      targetKind: M(_(s, "targetKind", "target_kind"), "record"),
      status: M(_(s, "status"), "—"),
      attempts: Te(_(s, "attempts")),
      records: Te(_(s, "records")),
      error: _(s, "error") == null ? null : M(_(s, "error")),
      diagnosis: Ip(_(s, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function Nv(e) {
  if (e == null) return null;
  const r = Ge(e), t = pe(r);
  if (Object.keys(t).length === 0) return null;
  const n = Oe(_(t, "nodes")).slice(0, 64).map((a) => {
    const i = pe(a);
    return {
      nodeId: M(_(i, "nodeId", "node_id"), "—"),
      status: M(_(i, "status"), "—"),
      records: Te(_(i, "records")),
      files: Te(_(i, "files")),
      error: _(i, "error") == null ? null : M(_(i, "error"), void 0),
      samples: Oe(_(i, "samples")).slice(0, 3).map((s) => M(s))
    };
  });
  return {
    status: M(_(t, "status"), "—"),
    error: _(t, "error") == null ? null : M(_(t, "error"), void 0),
    executed: Oe(_(t, "executed")).map((a) => M(a)),
    instanceId: _(t, "instanceId") == null ? null : M(_(t, "instanceId"), void 0),
    definitionId: _(t, "definitionId") == null ? null : M(_(t, "definitionId"), void 0),
    nodes: n
  };
}
const Dv = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], Mv = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function $v({
  open: e,
  onClose: r,
  trigger: t,
  resourceIds: n,
  onSave: a,
  ctx: i,
  workflowId: s
}) {
  const [o, u] = C(t), [c, l] = C([]), [d, p] = C(null);
  ke(() => {
    u(t);
  }, [t]), ke(() => {
    e && i.hubQuery("industrial/trigger-status").then((v) => l(kv(v))).catch((v) => p(v instanceof Error ? v.message : String(v)));
  }, [i, e]);
  const g = c.find((v) => v.workflowId === s);
  return /* @__PURE__ */ f(
    kr,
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
        if (o.kind === "file" && !Zu(o)) {
          p("监听单个文件需要选择运行资源");
          return;
        }
        p(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ E(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ E(Q, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(z.Text, { children: "触发方式" }),
          /* @__PURE__ */ f(Q, { wrap: !0, children: Dv.map((v) => /* @__PURE__ */ f(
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
          Ce,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: Zu(o),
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
            Mv.map((v) => /* @__PURE__ */ f(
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
              value: Lv(o),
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
          Be,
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
function Zu(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function Lv(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function jv({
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
      }), o(Pv(await t.hubQuery("industrial/backfill-preview")));
    } catch (g) {
      c(g instanceof Error ? g.message : String(g));
    } finally {
      d(!1);
    }
  }, [t, i, a, n]);
  return /* @__PURE__ */ f(
    kr,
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
        s && /* @__PURE__ */ E(xr, { children: [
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
            Be,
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
var wt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Fv(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function hu(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var on, el;
function zv() {
  if (el) return on;
  el = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return on = e, on;
}
var un, rl;
function Vr() {
  if (rl) return un;
  rl = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return un = e, un;
}
var ln, tl;
function At() {
  if (tl) return ln;
  tl = 1;
  var e = Vr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return ln = r, ln;
}
var cn, nl;
function Bv() {
  if (nl) return cn;
  nl = 1;
  var e = At(), r = Array.prototype, t = r.splice;
  function n(a) {
    var i = this.__data__, s = e(i, a);
    if (s < 0)
      return !1;
    var o = i.length - 1;
    return s == o ? i.pop() : t.call(i, s, 1), --this.size, !0;
  }
  return cn = n, cn;
}
var dn, al;
function Gv() {
  if (al) return dn;
  al = 1;
  var e = At();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return dn = r, dn;
}
var fn, il;
function Uv() {
  if (il) return fn;
  il = 1;
  var e = At();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return fn = r, fn;
}
var hn, sl;
function Kv() {
  if (sl) return hn;
  sl = 1;
  var e = At();
  function r(t, n) {
    var a = this.__data__, i = e(a, t);
    return i < 0 ? (++this.size, a.push([t, n])) : a[i][1] = n, this;
  }
  return hn = r, hn;
}
var pn, ol;
function Ot() {
  if (ol) return pn;
  ol = 1;
  var e = zv(), r = Bv(), t = Gv(), n = Uv(), a = Kv();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, pn = i, pn;
}
var gn, ul;
function Vv() {
  if (ul) return gn;
  ul = 1;
  var e = Ot();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return gn = r, gn;
}
var vn, ll;
function Hv() {
  if (ll) return vn;
  ll = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return vn = e, vn;
}
var yn, cl;
function Wv() {
  if (cl) return yn;
  cl = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return yn = e, yn;
}
var mn, dl;
function Qv() {
  if (dl) return mn;
  dl = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return mn = e, mn;
}
var bn, fl;
function Cp() {
  if (fl) return bn;
  fl = 1;
  var e = typeof wt == "object" && wt && wt.Object === Object && wt;
  return bn = e, bn;
}
var _n, hl;
function ur() {
  if (hl) return _n;
  hl = 1;
  var e = Cp(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return _n = t, _n;
}
var wn, pl;
function Hr() {
  if (pl) return wn;
  pl = 1;
  var e = ur(), r = e.Symbol;
  return wn = r, wn;
}
var In, gl;
function Yv() {
  if (gl) return In;
  gl = 1;
  var e = Hr(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, a = e ? e.toStringTag : void 0;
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
var Cn, vl;
function Jv() {
  if (vl) return Cn;
  vl = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return Cn = t, Cn;
}
var qn, yl;
function $r() {
  if (yl) return qn;
  yl = 1;
  var e = Hr(), r = Yv(), t = Jv(), n = "[object Null]", a = "[object Undefined]", i = e ? e.toStringTag : void 0;
  function s(o) {
    return o == null ? o === void 0 ? a : n : i && i in Object(o) ? r(o) : t(o);
  }
  return qn = s, qn;
}
var En, ml;
function ar() {
  if (ml) return En;
  ml = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return En = e, En;
}
var Sn, bl;
function dt() {
  if (bl) return Sn;
  bl = 1;
  var e = $r(), r = ar(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", i = "[object Proxy]";
  function s(o) {
    if (!r(o))
      return !1;
    var u = e(o);
    return u == n || u == a || u == t || u == i;
  }
  return Sn = s, Sn;
}
var xn, _l;
function Xv() {
  if (_l) return xn;
  _l = 1;
  var e = ur(), r = e["__core-js_shared__"];
  return xn = r, xn;
}
var Rn, wl;
function Zv() {
  if (wl) return Rn;
  wl = 1;
  var e = Xv(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return Rn = t, Rn;
}
var Tn, Il;
function qp() {
  if (Il) return Tn;
  Il = 1;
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
var kn, Cl;
function ey() {
  if (Cl) return kn;
  Cl = 1;
  var e = dt(), r = Zv(), t = ar(), n = qp(), a = /[\\^$.*+?()[\]{}|]/g, i = /^\[object .+?Constructor\]$/, s = Function.prototype, o = Object.prototype, u = s.toString, c = o.hasOwnProperty, l = RegExp(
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
var Pn, ql;
function ry() {
  if (ql) return Pn;
  ql = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return Pn = e, Pn;
}
var An, El;
function Lr() {
  if (El) return An;
  El = 1;
  var e = ey(), r = ry();
  function t(n, a) {
    var i = r(n, a);
    return e(i) ? i : void 0;
  }
  return An = t, An;
}
var On, Sl;
function pu() {
  if (Sl) return On;
  Sl = 1;
  var e = Lr(), r = ur(), t = e(r, "Map");
  return On = t, On;
}
var Nn, xl;
function Nt() {
  if (xl) return Nn;
  xl = 1;
  var e = Lr(), r = e(Object, "create");
  return Nn = r, Nn;
}
var Dn, Rl;
function ty() {
  if (Rl) return Dn;
  Rl = 1;
  var e = Nt();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Dn = r, Dn;
}
var Mn, Tl;
function ny() {
  if (Tl) return Mn;
  Tl = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return Mn = e, Mn;
}
var $n, kl;
function ay() {
  if (kl) return $n;
  kl = 1;
  var e = Nt(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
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
var Ln, Pl;
function iy() {
  if (Pl) return Ln;
  Pl = 1;
  var e = Nt(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var i = this.__data__;
    return e ? i[a] !== void 0 : t.call(i, a);
  }
  return Ln = n, Ln;
}
var jn, Al;
function sy() {
  if (Al) return jn;
  Al = 1;
  var e = Nt(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var i = this.__data__;
    return this.size += this.has(n) ? 0 : 1, i[n] = e && a === void 0 ? r : a, this;
  }
  return jn = t, jn;
}
var Fn, Ol;
function oy() {
  if (Ol) return Fn;
  Ol = 1;
  var e = ty(), r = ny(), t = ay(), n = iy(), a = sy();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, Fn = i, Fn;
}
var zn, Nl;
function uy() {
  if (Nl) return zn;
  Nl = 1;
  var e = oy(), r = Ot(), t = pu();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return zn = n, zn;
}
var Bn, Dl;
function ly() {
  if (Dl) return Bn;
  Dl = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Bn = e, Bn;
}
var Gn, Ml;
function Dt() {
  if (Ml) return Gn;
  Ml = 1;
  var e = ly();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Gn = r, Gn;
}
var Un, $l;
function cy() {
  if ($l) return Un;
  $l = 1;
  var e = Dt();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return Un = r, Un;
}
var Kn, Ll;
function dy() {
  if (Ll) return Kn;
  Ll = 1;
  var e = Dt();
  function r(t) {
    return e(this, t).get(t);
  }
  return Kn = r, Kn;
}
var Vn, jl;
function fy() {
  if (jl) return Vn;
  jl = 1;
  var e = Dt();
  function r(t) {
    return e(this, t).has(t);
  }
  return Vn = r, Vn;
}
var Hn, Fl;
function hy() {
  if (Fl) return Hn;
  Fl = 1;
  var e = Dt();
  function r(t, n) {
    var a = e(this, t), i = a.size;
    return a.set(t, n), this.size += a.size == i ? 0 : 1, this;
  }
  return Hn = r, Hn;
}
var Wn, zl;
function gu() {
  if (zl) return Wn;
  zl = 1;
  var e = uy(), r = cy(), t = dy(), n = fy(), a = hy();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, Wn = i, Wn;
}
var Qn, Bl;
function py() {
  if (Bl) return Qn;
  Bl = 1;
  var e = Ot(), r = pu(), t = gu(), n = 200;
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
var Yn, Gl;
function Mt() {
  if (Gl) return Yn;
  Gl = 1;
  var e = Ot(), r = Vv(), t = Hv(), n = Wv(), a = Qv(), i = py();
  function s(o) {
    var u = this.__data__ = new e(o);
    this.size = u.size;
  }
  return s.prototype.clear = r, s.prototype.delete = t, s.prototype.get = n, s.prototype.has = a, s.prototype.set = i, Yn = s, Yn;
}
var Jn, Ul;
function vu() {
  if (Ul) return Jn;
  Ul = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return Jn = e, Jn;
}
var Xn, Kl;
function Ep() {
  if (Kl) return Xn;
  Kl = 1;
  var e = Lr(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return Xn = r, Xn;
}
var Zn, Vl;
function $t() {
  if (Vl) return Zn;
  Vl = 1;
  var e = Ep();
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
var ea, Hl;
function Lt() {
  if (Hl) return ea;
  Hl = 1;
  var e = $t(), r = Vr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(i, s, o) {
    var u = i[s];
    (!(n.call(i, s) && r(u, o)) || o === void 0 && !(s in i)) && e(i, s, o);
  }
  return ea = a, ea;
}
var ra, Wl;
function ft() {
  if (Wl) return ra;
  Wl = 1;
  var e = Lt(), r = $t();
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
var ta, Ql;
function gy() {
  if (Ql) return ta;
  Ql = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return ta = e, ta;
}
var na, Yl;
function gr() {
  if (Yl) return na;
  Yl = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return na = e, na;
}
var aa, Jl;
function vy() {
  if (Jl) return aa;
  Jl = 1;
  var e = $r(), r = gr(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return aa = n, aa;
}
var ia, Xl;
function ht() {
  if (Xl) return ia;
  Xl = 1;
  var e = vy(), r = gr(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, i = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(s) {
    return r(s) && n.call(s, "callee") && !a.call(s, "callee");
  };
  return ia = i, ia;
}
var sa, Zl;
function Ne() {
  if (Zl) return sa;
  Zl = 1;
  var e = Array.isArray;
  return sa = e, sa;
}
var tt = { exports: {} }, oa, ec;
function yy() {
  if (ec) return oa;
  ec = 1;
  function e() {
    return !1;
  }
  return oa = e, oa;
}
tt.exports;
var rc;
function Wr() {
  return rc || (rc = 1, function(e, r) {
    var t = ur(), n = yy(), a = r && !r.nodeType && r, i = a && !0 && e && !e.nodeType && e, s = i && i.exports === a, o = s ? t.Buffer : void 0, u = o ? o.isBuffer : void 0, c = u || n;
    e.exports = c;
  }(tt, tt.exports)), tt.exports;
}
var ua, tc;
function jt() {
  if (tc) return ua;
  tc = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var i = typeof n;
    return a = a ?? e, !!a && (i == "number" || i != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return ua = t, ua;
}
var la, nc;
function yu() {
  if (nc) return la;
  nc = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return la = r, la;
}
var ca, ac;
function my() {
  if (ac) return ca;
  ac = 1;
  var e = $r(), r = yu(), t = gr(), n = "[object Arguments]", a = "[object Array]", i = "[object Boolean]", s = "[object Date]", o = "[object Error]", u = "[object Function]", c = "[object Map]", l = "[object Number]", d = "[object Object]", p = "[object RegExp]", g = "[object Set]", y = "[object String]", v = "[object WeakMap]", m = "[object ArrayBuffer]", S = "[object DataView]", O = "[object Float32Array]", I = "[object Float64Array]", $ = "[object Int8Array]", B = "[object Int16Array]", b = "[object Int32Array]", R = "[object Uint8Array]", N = "[object Uint8ClampedArray]", Y = "[object Uint16Array]", U = "[object Uint32Array]", F = {};
  F[O] = F[I] = F[$] = F[B] = F[b] = F[R] = F[N] = F[Y] = F[U] = !0, F[n] = F[a] = F[m] = F[i] = F[S] = F[s] = F[o] = F[u] = F[c] = F[l] = F[d] = F[p] = F[g] = F[y] = F[v] = !1;
  function X(re) {
    return t(re) && r(re.length) && !!F[e(re)];
  }
  return ca = X, ca;
}
var da, ic;
function Ft() {
  if (ic) return da;
  ic = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return da = e, da;
}
var nt = { exports: {} };
nt.exports;
var sc;
function mu() {
  return sc || (sc = 1, function(e, r) {
    var t = Cp(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, i = a && a.exports === n, s = i && t.process, o = function() {
      try {
        var u = a && a.require && a.require("util").types;
        return u || s && s.binding && s.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(nt, nt.exports)), nt.exports;
}
var fa, oc;
function pt() {
  if (oc) return fa;
  oc = 1;
  var e = my(), r = Ft(), t = mu(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return fa = a, fa;
}
var ha, uc;
function Sp() {
  if (uc) return ha;
  uc = 1;
  var e = gy(), r = ht(), t = Ne(), n = Wr(), a = jt(), i = pt(), s = Object.prototype, o = s.hasOwnProperty;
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
var pa, lc;
function zt() {
  if (lc) return pa;
  lc = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return pa = r, pa;
}
var ga, cc;
function xp() {
  if (cc) return ga;
  cc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return ga = e, ga;
}
var va, dc;
function by() {
  if (dc) return va;
  dc = 1;
  var e = xp(), r = e(Object.keys, Object);
  return va = r, va;
}
var ya, fc;
function bu() {
  if (fc) return ya;
  fc = 1;
  var e = zt(), r = by(), t = Object.prototype, n = t.hasOwnProperty;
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
var ma, hc;
function wr() {
  if (hc) return ma;
  hc = 1;
  var e = dt(), r = yu();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return ma = t, ma;
}
var ba, pc;
function Pr() {
  if (pc) return ba;
  pc = 1;
  var e = Sp(), r = bu(), t = wr();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return ba = n, ba;
}
var _a, gc;
function _y() {
  if (gc) return _a;
  gc = 1;
  var e = ft(), r = Pr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return _a = t, _a;
}
var wa, vc;
function wy() {
  if (vc) return wa;
  vc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return wa = e, wa;
}
var Ia, yc;
function Iy() {
  if (yc) return Ia;
  yc = 1;
  var e = ar(), r = zt(), t = wy(), n = Object.prototype, a = n.hasOwnProperty;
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
var Ca, mc;
function jr() {
  if (mc) return Ca;
  mc = 1;
  var e = Sp(), r = Iy(), t = wr();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return Ca = n, Ca;
}
var qa, bc;
function Cy() {
  if (bc) return qa;
  bc = 1;
  var e = ft(), r = jr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return qa = t, qa;
}
var at = { exports: {} };
at.exports;
var _c;
function Rp() {
  return _c || (_c = 1, function(e, r) {
    var t = ur(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, i = a && a.exports === n, s = i ? t.Buffer : void 0, o = s ? s.allocUnsafe : void 0;
    function u(c, l) {
      if (l)
        return c.slice();
      var d = c.length, p = o ? o(d) : new c.constructor(d);
      return c.copy(p), p;
    }
    e.exports = u;
  }(at, at.exports)), at.exports;
}
var Ea, wc;
function Tp() {
  if (wc) return Ea;
  wc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return Ea = e, Ea;
}
var Sa, Ic;
function kp() {
  if (Ic) return Sa;
  Ic = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, i = 0, s = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (s[i++] = o);
    }
    return s;
  }
  return Sa = e, Sa;
}
var xa, Cc;
function Pp() {
  if (Cc) return xa;
  Cc = 1;
  function e() {
    return [];
  }
  return xa = e, xa;
}
var Ra, qc;
function _u() {
  if (qc) return Ra;
  qc = 1;
  var e = kp(), r = Pp(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, i = a ? function(s) {
    return s == null ? [] : (s = Object(s), e(a(s), function(o) {
      return n.call(s, o);
    }));
  } : r;
  return Ra = i, Ra;
}
var Ta, Ec;
function qy() {
  if (Ec) return Ta;
  Ec = 1;
  var e = ft(), r = _u();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Ta = t, Ta;
}
var ka, Sc;
function wu() {
  if (Sc) return ka;
  Sc = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, i = r.length; ++n < a; )
      r[i + n] = t[n];
    return r;
  }
  return ka = e, ka;
}
var Pa, xc;
function Bt() {
  if (xc) return Pa;
  xc = 1;
  var e = xp(), r = e(Object.getPrototypeOf, Object);
  return Pa = r, Pa;
}
var Aa, Rc;
function Ap() {
  if (Rc) return Aa;
  Rc = 1;
  var e = wu(), r = Bt(), t = _u(), n = Pp(), a = Object.getOwnPropertySymbols, i = a ? function(s) {
    for (var o = []; s; )
      e(o, t(s)), s = r(s);
    return o;
  } : n;
  return Aa = i, Aa;
}
var Oa, Tc;
function Ey() {
  if (Tc) return Oa;
  Tc = 1;
  var e = ft(), r = Ap();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Oa = t, Oa;
}
var Na, kc;
function Op() {
  if (kc) return Na;
  kc = 1;
  var e = wu(), r = Ne();
  function t(n, a, i) {
    var s = a(n);
    return r(n) ? s : e(s, i(n));
  }
  return Na = t, Na;
}
var Da, Pc;
function Np() {
  if (Pc) return Da;
  Pc = 1;
  var e = Op(), r = _u(), t = Pr();
  function n(a) {
    return e(a, t, r);
  }
  return Da = n, Da;
}
var Ma, Ac;
function Sy() {
  if (Ac) return Ma;
  Ac = 1;
  var e = Op(), r = Ap(), t = jr();
  function n(a) {
    return e(a, t, r);
  }
  return Ma = n, Ma;
}
var $a, Oc;
function xy() {
  if (Oc) return $a;
  Oc = 1;
  var e = Lr(), r = ur(), t = e(r, "DataView");
  return $a = t, $a;
}
var La, Nc;
function Ry() {
  if (Nc) return La;
  Nc = 1;
  var e = Lr(), r = ur(), t = e(r, "Promise");
  return La = t, La;
}
var ja, Dc;
function Dp() {
  if (Dc) return ja;
  Dc = 1;
  var e = Lr(), r = ur(), t = e(r, "Set");
  return ja = t, ja;
}
var Fa, Mc;
function Ty() {
  if (Mc) return Fa;
  Mc = 1;
  var e = Lr(), r = ur(), t = e(r, "WeakMap");
  return Fa = t, Fa;
}
var za, $c;
function Qr() {
  if ($c) return za;
  $c = 1;
  var e = xy(), r = pu(), t = Ry(), n = Dp(), a = Ty(), i = $r(), s = qp(), o = "[object Map]", u = "[object Object]", c = "[object Promise]", l = "[object Set]", d = "[object WeakMap]", p = "[object DataView]", g = s(e), y = s(r), v = s(t), m = s(n), S = s(a), O = i;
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
var Ba, Lc;
function ky() {
  if (Lc) return Ba;
  Lc = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, i = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (i.index = n.index, i.input = n.input), i;
  }
  return Ba = t, Ba;
}
var Ga, jc;
function Mp() {
  if (jc) return Ga;
  jc = 1;
  var e = ur(), r = e.Uint8Array;
  return Ga = r, Ga;
}
var Ua, Fc;
function Iu() {
  if (Fc) return Ua;
  Fc = 1;
  var e = Mp();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Ua = r, Ua;
}
var Ka, zc;
function Py() {
  if (zc) return Ka;
  zc = 1;
  var e = Iu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return Ka = r, Ka;
}
var Va, Bc;
function Ay() {
  if (Bc) return Va;
  Bc = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Va = r, Va;
}
var Ha, Gc;
function Oy() {
  if (Gc) return Ha;
  Gc = 1;
  var e = Hr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return Ha = n, Ha;
}
var Wa, Uc;
function $p() {
  if (Uc) return Wa;
  Uc = 1;
  var e = Iu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return Wa = r, Wa;
}
var Qa, Kc;
function Ny() {
  if (Kc) return Qa;
  Kc = 1;
  var e = Iu(), r = Py(), t = Ay(), n = Oy(), a = $p(), i = "[object Boolean]", s = "[object Date]", o = "[object Map]", u = "[object Number]", c = "[object RegExp]", l = "[object Set]", d = "[object String]", p = "[object Symbol]", g = "[object ArrayBuffer]", y = "[object DataView]", v = "[object Float32Array]", m = "[object Float64Array]", S = "[object Int8Array]", O = "[object Int16Array]", I = "[object Int32Array]", $ = "[object Uint8Array]", B = "[object Uint8ClampedArray]", b = "[object Uint16Array]", R = "[object Uint32Array]";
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
      case I:
      case $:
      case B:
      case b:
      case R:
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
  return Qa = N, Qa;
}
var Ya, Vc;
function Lp() {
  if (Vc) return Ya;
  Vc = 1;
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
  return Ya = t, Ya;
}
var Ja, Hc;
function jp() {
  if (Hc) return Ja;
  Hc = 1;
  var e = Lp(), r = Bt(), t = zt();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return Ja = n, Ja;
}
var Xa, Wc;
function Dy() {
  if (Wc) return Xa;
  Wc = 1;
  var e = Qr(), r = gr(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return Xa = n, Xa;
}
var Za, Qc;
function My() {
  if (Qc) return Za;
  Qc = 1;
  var e = Dy(), r = Ft(), t = mu(), n = t && t.isMap, a = n ? r(n) : e;
  return Za = a, Za;
}
var ei, Yc;
function $y() {
  if (Yc) return ei;
  Yc = 1;
  var e = Qr(), r = gr(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ei = n, ei;
}
var ri, Jc;
function Ly() {
  if (Jc) return ri;
  Jc = 1;
  var e = $y(), r = Ft(), t = mu(), n = t && t.isSet, a = n ? r(n) : e;
  return ri = a, ri;
}
var ti, Xc;
function Fp() {
  if (Xc) return ti;
  Xc = 1;
  var e = Mt(), r = vu(), t = Lt(), n = _y(), a = Cy(), i = Rp(), s = Tp(), o = qy(), u = Ey(), c = Np(), l = Sy(), d = Qr(), p = ky(), g = Ny(), y = jp(), v = Ne(), m = Wr(), S = My(), O = ar(), I = Ly(), $ = Pr(), B = jr(), b = 1, R = 2, N = 4, Y = "[object Arguments]", U = "[object Array]", F = "[object Boolean]", X = "[object Date]", re = "[object Error]", ie = "[object Function]", j = "[object GeneratorFunction]", se = "[object Map]", H = "[object Number]", P = "[object Object]", J = "[object RegExp]", A = "[object Set]", q = "[object String]", T = "[object Symbol]", V = "[object WeakMap]", W = "[object ArrayBuffer]", _e = "[object DataView]", Ee = "[object Float32Array]", Se = "[object Float64Array]", cr = "[object Int8Array]", Br = "[object Int16Array]", Ar = "[object Int32Array]", Gr = "[object Uint8Array]", dr = "[object Uint8ClampedArray]", Cr = "[object Uint16Array]", sr = "[object Uint32Array]", ge = {};
  ge[Y] = ge[U] = ge[W] = ge[_e] = ge[F] = ge[X] = ge[Ee] = ge[Se] = ge[cr] = ge[Br] = ge[Ar] = ge[se] = ge[H] = ge[P] = ge[J] = ge[A] = ge[q] = ge[T] = ge[Gr] = ge[dr] = ge[Cr] = ge[sr] = !0, ge[re] = ge[ie] = ge[V] = !1;
  function Ke(de, fe, je, Ie, Ye, Ve) {
    var Ae, te = fe & b, De = fe & R, Or = fe & N;
    if (je && (Ae = Ye ? je(de, Ie, Ye, Ve) : je(de)), Ae !== void 0)
      return Ae;
    if (!O(de))
      return de;
    var ve = v(de);
    if (ve) {
      if (Ae = p(de), !te)
        return s(de, Ae);
    } else {
      var Fe = d(de), fr = Fe == ie || Fe == j;
      if (m(de))
        return i(de, te);
      if (Fe == P || Fe == Y || fr && !Ye) {
        if (Ae = De || fr ? {} : y(de), !te)
          return De ? u(de, a(Ae, de)) : o(de, n(Ae, de));
      } else {
        if (!ge[Fe])
          return Ye ? de : {};
        Ae = g(de, Fe, te);
      }
    }
    Ve || (Ve = new e());
    var Je = Ve.get(de);
    if (Je)
      return Je;
    Ve.set(de, Ae), I(de) ? de.forEach(function(nr) {
      Ae.add(Ke(nr, fe, je, nr, de, Ve));
    }) : S(de) && de.forEach(function(nr, ze) {
      Ae.set(ze, Ke(nr, fe, je, ze, de, Ve));
    });
    var Nr = Or ? De ? l : c : De ? B : $, Xe = ve ? void 0 : Nr(de);
    return r(Xe || de, function(nr, ze) {
      Xe && (ze = nr, nr = de[ze]), t(Ae, ze, Ke(nr, fe, je, ze, de, Ve));
    }), Ae;
  }
  return ti = Ke, ti;
}
var ni, Zc;
function jy() {
  if (Zc) return ni;
  Zc = 1;
  var e = Fp(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return ni = t, ni;
}
var ai, ed;
function Cu() {
  if (ed) return ai;
  ed = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return ai = e, ai;
}
var ii, rd;
function Fy() {
  if (rd) return ii;
  rd = 1;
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
var si, td;
function qu() {
  if (td) return si;
  td = 1;
  var e = Fy(), r = e();
  return si = r, si;
}
var oi, nd;
function Eu() {
  if (nd) return oi;
  nd = 1;
  var e = qu(), r = Pr();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return oi = t, oi;
}
var ui, ad;
function zy() {
  if (ad) return ui;
  ad = 1;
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
var li, id;
function Gt() {
  if (id) return li;
  id = 1;
  var e = Eu(), r = zy(), t = r(e);
  return li = t, li;
}
var ci, sd;
function Fr() {
  if (sd) return ci;
  sd = 1;
  function e(r) {
    return r;
  }
  return ci = e, ci;
}
var di, od;
function zp() {
  if (od) return di;
  od = 1;
  var e = Fr();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return di = r, di;
}
var fi, ud;
function Bp() {
  if (ud) return fi;
  ud = 1;
  var e = vu(), r = Gt(), t = zp(), n = Ne();
  function a(i, s) {
    var o = n(i) ? e : r;
    return o(i, t(s));
  }
  return fi = a, fi;
}
var hi, ld;
function Gp() {
  return ld || (ld = 1, hi = Bp()), hi;
}
var pi, cd;
function By() {
  if (cd) return pi;
  cd = 1;
  var e = Gt();
  function r(t, n) {
    var a = [];
    return e(t, function(i, s, o) {
      n(i, s, o) && a.push(i);
    }), a;
  }
  return pi = r, pi;
}
var gi, dd;
function Gy() {
  if (dd) return gi;
  dd = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return gi = r, gi;
}
var vi, fd;
function Uy() {
  if (fd) return vi;
  fd = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return vi = e, vi;
}
var yi, hd;
function Up() {
  if (hd) return yi;
  hd = 1;
  var e = gu(), r = Gy(), t = Uy();
  function n(a) {
    var i = -1, s = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++i < s; )
      this.add(a[i]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, yi = n, yi;
}
var mi, pd;
function Ky() {
  if (pd) return mi;
  pd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return mi = e, mi;
}
var bi, gd;
function Kp() {
  if (gd) return bi;
  gd = 1;
  function e(r, t) {
    return r.has(t);
  }
  return bi = e, bi;
}
var _i, vd;
function Vp() {
  if (vd) return _i;
  vd = 1;
  var e = Up(), r = Ky(), t = Kp(), n = 1, a = 2;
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
var wi, yd;
function Vy() {
  if (yd) return wi;
  yd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, i) {
      n[++t] = [i, a];
    }), n;
  }
  return wi = e, wi;
}
var Ii, md;
function Su() {
  if (md) return Ii;
  md = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return Ii = e, Ii;
}
var Ci, bd;
function Hy() {
  if (bd) return Ci;
  bd = 1;
  var e = Hr(), r = Mp(), t = Vr(), n = Vp(), a = Vy(), i = Su(), s = 1, o = 2, u = "[object Boolean]", c = "[object Date]", l = "[object Error]", d = "[object Map]", p = "[object Number]", g = "[object RegExp]", y = "[object Set]", v = "[object String]", m = "[object Symbol]", S = "[object ArrayBuffer]", O = "[object DataView]", I = e ? e.prototype : void 0, $ = I ? I.valueOf : void 0;
  function B(b, R, N, Y, U, F, X) {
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
        var j = X.get(b);
        if (j)
          return j == R;
        Y |= o, X.set(b, R);
        var se = n(re(b), re(R), Y, U, F, X);
        return X.delete(b), se;
      case m:
        if ($)
          return $.call(b) == $.call(R);
    }
    return !1;
  }
  return Ci = B, Ci;
}
var qi, _d;
function Wy() {
  if (_d) return qi;
  _d = 1;
  var e = Np(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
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
var Ei, wd;
function Qy() {
  if (wd) return Ei;
  wd = 1;
  var e = Mt(), r = Vp(), t = Hy(), n = Wy(), a = Qr(), i = Ne(), s = Wr(), o = pt(), u = 1, c = "[object Arguments]", l = "[object Array]", d = "[object Object]", p = Object.prototype, g = p.hasOwnProperty;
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
      var X = Y && g.call(v, "__wrapped__"), re = U && g.call(m, "__wrapped__");
      if (X || re) {
        var ie = X ? v.value() : v, j = re ? m.value() : m;
        return $ || ($ = new e()), I(ie, j, S, O, $);
      }
    }
    return F ? ($ || ($ = new e()), n(v, m, S, O, I, $)) : !1;
  }
  return Ei = y, Ei;
}
var Si, Id;
function Hp() {
  if (Id) return Si;
  Id = 1;
  var e = Qy(), r = gr();
  function t(n, a, i, s, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, i, s, t, o);
  }
  return Si = t, Si;
}
var xi, Cd;
function Yy() {
  if (Cd) return xi;
  Cd = 1;
  var e = Mt(), r = Hp(), t = 1, n = 2;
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
var Ri, qd;
function Wp() {
  if (qd) return Ri;
  qd = 1;
  var e = ar();
  function r(t) {
    return t === t && !e(t);
  }
  return Ri = r, Ri;
}
var Ti, Ed;
function Jy() {
  if (Ed) return Ti;
  Ed = 1;
  var e = Wp(), r = Pr();
  function t(n) {
    for (var a = r(n), i = a.length; i--; ) {
      var s = a[i], o = n[s];
      a[i] = [s, o, e(o)];
    }
    return a;
  }
  return Ti = t, Ti;
}
var ki, Sd;
function Qp() {
  if (Sd) return ki;
  Sd = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return ki = e, ki;
}
var Pi, xd;
function Xy() {
  if (xd) return Pi;
  xd = 1;
  var e = Yy(), r = Jy(), t = Qp();
  function n(a) {
    var i = r(a);
    return i.length == 1 && i[0][2] ? t(i[0][0], i[0][1]) : function(s) {
      return s === a || e(s, a, i);
    };
  }
  return Pi = n, Pi;
}
var Ai, Rd;
function Yr() {
  if (Rd) return Ai;
  Rd = 1;
  var e = $r(), r = gr(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return Ai = n, Ai;
}
var Oi, Td;
function xu() {
  if (Td) return Oi;
  Td = 1;
  var e = Ne(), r = Yr(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(i, s) {
    if (e(i))
      return !1;
    var o = typeof i;
    return o == "number" || o == "symbol" || o == "boolean" || i == null || r(i) ? !0 : n.test(i) || !t.test(i) || s != null && i in Object(s);
  }
  return Oi = a, Oi;
}
var Ni, kd;
function Zy() {
  if (kd) return Ni;
  kd = 1;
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
var Di, Pd;
function em() {
  if (Pd) return Di;
  Pd = 1;
  var e = Zy(), r = 500;
  function t(n) {
    var a = e(n, function(s) {
      return i.size === r && i.clear(), s;
    }), i = a.cache;
    return a;
  }
  return Di = t, Di;
}
var Mi, Ad;
function rm() {
  if (Ad) return Mi;
  Ad = 1;
  var e = em(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var i = [];
    return a.charCodeAt(0) === 46 && i.push(""), a.replace(r, function(s, o, u, c) {
      i.push(u ? c.replace(t, "$1") : o || s);
    }), i;
  });
  return Mi = n, Mi;
}
var $i, Od;
function Ut() {
  if (Od) return $i;
  Od = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, i = Array(a); ++n < a; )
      i[n] = t(r[n], n, r);
    return i;
  }
  return $i = e, $i;
}
var Li, Nd;
function tm() {
  if (Nd) return Li;
  Nd = 1;
  var e = Hr(), r = Ut(), t = Ne(), n = Yr(), a = e ? e.prototype : void 0, i = a ? a.toString : void 0;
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
var ji, Dd;
function Yp() {
  if (Dd) return ji;
  Dd = 1;
  var e = tm();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return ji = r, ji;
}
var Fi, Md;
function Kt() {
  if (Md) return Fi;
  Md = 1;
  var e = Ne(), r = xu(), t = rm(), n = Yp();
  function a(i, s) {
    return e(i) ? i : r(i, s) ? [i] : t(n(i));
  }
  return Fi = a, Fi;
}
var zi, $d;
function gt() {
  if ($d) return zi;
  $d = 1;
  var e = Yr();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return zi = r, zi;
}
var Bi, Ld;
function Vt() {
  if (Ld) return Bi;
  Ld = 1;
  var e = Kt(), r = gt();
  function t(n, a) {
    a = e(a, n);
    for (var i = 0, s = a.length; n != null && i < s; )
      n = n[r(a[i++])];
    return i && i == s ? n : void 0;
  }
  return Bi = t, Bi;
}
var Gi, jd;
function nm() {
  if (jd) return Gi;
  jd = 1;
  var e = Vt();
  function r(t, n, a) {
    var i = t == null ? void 0 : e(t, n);
    return i === void 0 ? a : i;
  }
  return Gi = r, Gi;
}
var Ui, Fd;
function am() {
  if (Fd) return Ui;
  Fd = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Ui = e, Ui;
}
var Ki, zd;
function Jp() {
  if (zd) return Ki;
  zd = 1;
  var e = Kt(), r = ht(), t = Ne(), n = jt(), a = yu(), i = gt();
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
var Vi, Bd;
function Xp() {
  if (Bd) return Vi;
  Bd = 1;
  var e = am(), r = Jp();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Vi = t, Vi;
}
var Hi, Gd;
function im() {
  if (Gd) return Hi;
  Gd = 1;
  var e = Hp(), r = nm(), t = Xp(), n = xu(), a = Wp(), i = Qp(), s = gt(), o = 1, u = 2;
  function c(l, d) {
    return n(l) && a(d) ? i(s(l), d) : function(p) {
      var g = r(p, l);
      return g === void 0 && g === d ? t(p, l) : e(d, g, o | u);
    };
  }
  return Hi = c, Hi;
}
var Wi, Ud;
function Zp() {
  if (Ud) return Wi;
  Ud = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Wi = e, Wi;
}
var Qi, Kd;
function sm() {
  if (Kd) return Qi;
  Kd = 1;
  var e = Vt();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return Qi = r, Qi;
}
var Yi, Vd;
function om() {
  if (Vd) return Yi;
  Vd = 1;
  var e = Zp(), r = sm(), t = xu(), n = gt();
  function a(i) {
    return t(i) ? e(n(i)) : r(i);
  }
  return Yi = a, Yi;
}
var Ji, Hd;
function Ir() {
  if (Hd) return Ji;
  Hd = 1;
  var e = Xy(), r = im(), t = Fr(), n = Ne(), a = om();
  function i(s) {
    return typeof s == "function" ? s : s == null ? t : typeof s == "object" ? n(s) ? r(s[0], s[1]) : e(s) : a(s);
  }
  return Ji = i, Ji;
}
var Xi, Wd;
function eg() {
  if (Wd) return Xi;
  Wd = 1;
  var e = kp(), r = By(), t = Ir(), n = Ne();
  function a(i, s) {
    var o = n(i) ? e : r;
    return o(i, t(s, 3));
  }
  return Xi = a, Xi;
}
var Zi, Qd;
function um() {
  if (Qd) return Zi;
  Qd = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return Zi = t, Zi;
}
var es, Yd;
function rg() {
  if (Yd) return es;
  Yd = 1;
  var e = um(), r = Jp();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return es = t, es;
}
var rs, Jd;
function lm() {
  if (Jd) return rs;
  Jd = 1;
  var e = bu(), r = Qr(), t = ht(), n = Ne(), a = wr(), i = Wr(), s = zt(), o = pt(), u = "[object Map]", c = "[object Set]", l = Object.prototype, d = l.hasOwnProperty;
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
var ts, Xd;
function tg() {
  if (Xd) return ts;
  Xd = 1;
  function e(r) {
    return r === void 0;
  }
  return ts = e, ts;
}
var ns, Zd;
function ng() {
  if (Zd) return ns;
  Zd = 1;
  var e = Gt(), r = wr();
  function t(n, a) {
    var i = -1, s = r(n) ? Array(n.length) : [];
    return e(n, function(o, u, c) {
      s[++i] = a(o, u, c);
    }), s;
  }
  return ns = t, ns;
}
var as, ef;
function ag() {
  if (ef) return as;
  ef = 1;
  var e = Ut(), r = Ir(), t = ng(), n = Ne();
  function a(i, s) {
    var o = n(i) ? e : t;
    return o(i, r(s, 3));
  }
  return as = a, as;
}
var is, rf;
function cm() {
  if (rf) return is;
  rf = 1;
  function e(r, t, n, a) {
    var i = -1, s = r == null ? 0 : r.length;
    for (a && s && (n = r[++i]); ++i < s; )
      n = t(n, r[i], i, r);
    return n;
  }
  return is = e, is;
}
var ss, tf;
function dm() {
  if (tf) return ss;
  tf = 1;
  function e(r, t, n, a, i) {
    return i(r, function(s, o, u) {
      n = a ? (a = !1, s) : t(n, s, o, u);
    }), n;
  }
  return ss = e, ss;
}
var os, nf;
function ig() {
  if (nf) return os;
  nf = 1;
  var e = cm(), r = Gt(), t = Ir(), n = dm(), a = Ne();
  function i(s, o, u) {
    var c = a(s) ? e : n, l = arguments.length < 3;
    return c(s, t(o, 4), u, l, r);
  }
  return os = i, os;
}
var us, af;
function fm() {
  if (af) return us;
  af = 1;
  var e = $r(), r = Ne(), t = gr(), n = "[object String]";
  function a(i) {
    return typeof i == "string" || !r(i) && t(i) && e(i) == n;
  }
  return us = a, us;
}
var ls, sf;
function hm() {
  if (sf) return ls;
  sf = 1;
  var e = Zp(), r = e("length");
  return ls = r, ls;
}
var cs, of;
function pm() {
  if (of) return cs;
  of = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, i = "\\ufe0e\\ufe0f", s = "\\u200d", o = RegExp("[" + s + e + a + i + "]");
  function u(c) {
    return o.test(c);
  }
  return cs = u, cs;
}
var ds, uf;
function gm() {
  if (uf) return ds;
  uf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, i = "\\ufe0e\\ufe0f", s = "[" + e + "]", o = "[" + a + "]", u = "\\ud83c[\\udffb-\\udfff]", c = "(?:" + o + "|" + u + ")", l = "[^" + e + "]", d = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", g = "\\u200d", y = c + "?", v = "[" + i + "]?", m = "(?:" + g + "(?:" + [l, d, p].join("|") + ")" + v + y + ")*", S = v + y + m, O = "(?:" + [l + o + "?", o, d, p, s].join("|") + ")", I = RegExp(u + "(?=" + u + ")|" + O + S, "g");
  function $(B) {
    for (var b = I.lastIndex = 0; I.test(B); )
      ++b;
    return b;
  }
  return ds = $, ds;
}
var fs, lf;
function vm() {
  if (lf) return fs;
  lf = 1;
  var e = hm(), r = pm(), t = gm();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return fs = n, fs;
}
var hs, cf;
function ym() {
  if (cf) return hs;
  cf = 1;
  var e = bu(), r = Qr(), t = wr(), n = fm(), a = vm(), i = "[object Map]", s = "[object Set]";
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
var ps, df;
function mm() {
  if (df) return ps;
  df = 1;
  var e = vu(), r = Lp(), t = Eu(), n = Ir(), a = Bt(), i = Ne(), s = Wr(), o = dt(), u = ar(), c = pt();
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
var gs, ff;
function bm() {
  if (ff) return gs;
  ff = 1;
  var e = Hr(), r = ht(), t = Ne(), n = e ? e.isConcatSpreadable : void 0;
  function a(i) {
    return t(i) || r(i) || !!(n && i && i[n]);
  }
  return gs = a, gs;
}
var vs, hf;
function Ru() {
  if (hf) return vs;
  hf = 1;
  var e = wu(), r = bm();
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
var ys, pf;
function _m() {
  if (pf) return ys;
  pf = 1;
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
var ms, gf;
function sg() {
  if (gf) return ms;
  gf = 1;
  var e = _m(), r = Math.max;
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
var bs, vf;
function wm() {
  if (vf) return bs;
  vf = 1;
  var e = Cu(), r = Ep(), t = Fr(), n = r ? function(a, i) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(i),
      writable: !0
    });
  } : t;
  return bs = n, bs;
}
var _s, yf;
function Im() {
  if (yf) return _s;
  yf = 1;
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
var ws, mf;
function og() {
  if (mf) return ws;
  mf = 1;
  var e = wm(), r = Im(), t = r(e);
  return ws = t, ws;
}
var Is, bf;
function Ht() {
  if (bf) return Is;
  bf = 1;
  var e = Fr(), r = sg(), t = og();
  function n(a, i) {
    return t(r(a, i, e), a + "");
  }
  return Is = n, Is;
}
var Cs, _f;
function ug() {
  if (_f) return Cs;
  _f = 1;
  function e(r, t, n, a) {
    for (var i = r.length, s = n + (a ? 1 : -1); a ? s-- : ++s < i; )
      if (t(r[s], s, r))
        return s;
    return -1;
  }
  return Cs = e, Cs;
}
var qs, wf;
function Cm() {
  if (wf) return qs;
  wf = 1;
  function e(r) {
    return r !== r;
  }
  return qs = e, qs;
}
var Es, If;
function qm() {
  if (If) return Es;
  If = 1;
  function e(r, t, n) {
    for (var a = n - 1, i = r.length; ++a < i; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return Es = e, Es;
}
var Ss, Cf;
function Em() {
  if (Cf) return Ss;
  Cf = 1;
  var e = ug(), r = Cm(), t = qm();
  function n(a, i, s) {
    return i === i ? t(a, i, s) : e(a, r, s);
  }
  return Ss = n, Ss;
}
var xs, qf;
function Sm() {
  if (qf) return xs;
  qf = 1;
  var e = Em();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return xs = r, xs;
}
var Rs, Ef;
function xm() {
  if (Ef) return Rs;
  Ef = 1;
  function e(r, t, n) {
    for (var a = -1, i = r == null ? 0 : r.length; ++a < i; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return Rs = e, Rs;
}
var Ts, Sf;
function Rm() {
  if (Sf) return Ts;
  Sf = 1;
  function e() {
  }
  return Ts = e, Ts;
}
var ks, xf;
function Tm() {
  if (xf) return ks;
  xf = 1;
  var e = Dp(), r = Rm(), t = Su(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(i) {
    return new e(i);
  } : r;
  return ks = a, ks;
}
var Ps, Rf;
function km() {
  if (Rf) return Ps;
  Rf = 1;
  var e = Up(), r = Sm(), t = xm(), n = Kp(), a = Tm(), i = Su(), s = 200;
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
var As, Tf;
function lg() {
  if (Tf) return As;
  Tf = 1;
  var e = wr(), r = gr();
  function t(n) {
    return r(n) && e(n);
  }
  return As = t, As;
}
var Os, kf;
function Pm() {
  if (kf) return Os;
  kf = 1;
  var e = Ru(), r = Ht(), t = km(), n = lg(), a = r(function(i) {
    return t(e(i, 1, n, !0));
  });
  return Os = a, Os;
}
var Ns, Pf;
function Am() {
  if (Pf) return Ns;
  Pf = 1;
  var e = Ut();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return Ns = r, Ns;
}
var Ds, Af;
function cg() {
  if (Af) return Ds;
  Af = 1;
  var e = Am(), r = Pr();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Ds = t, Ds;
}
var Ms, Of;
function ir() {
  if (Of) return Ms;
  Of = 1;
  var e;
  if (typeof hu == "function")
    try {
      e = {
        clone: jy(),
        constant: Cu(),
        each: Gp(),
        filter: eg(),
        has: rg(),
        isArray: Ne(),
        isEmpty: lm(),
        isFunction: dt(),
        isUndefined: tg(),
        keys: Pr(),
        map: ag(),
        reduce: ig(),
        size: ym(),
        transform: mm(),
        union: Pm(),
        values: cg()
      };
    } catch {
    }
  return e || (e = window._), Ms = e, Ms;
}
var $s, Nf;
function Tu() {
  if (Nf) return $s;
  Nf = 1;
  var e = ir();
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
var Ls, Df;
function Om() {
  return Df || (Df = 1, Ls = "2.1.8"), Ls;
}
var js, Mf;
function Nm() {
  return Mf || (Mf = 1, js = {
    Graph: Tu(),
    version: Om()
  }), js;
}
var Fs, $f;
function Dm() {
  if ($f) return Fs;
  $f = 1;
  var e = ir(), r = Tu();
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
var zs, Lf;
function Mm() {
  if (Lf) return zs;
  Lf = 1;
  var e = ir();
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
var Bs, jf;
function dg() {
  if (jf) return Bs;
  jf = 1;
  var e = ir();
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
var Gs, Ff;
function fg() {
  if (Ff) return Gs;
  Ff = 1;
  var e = ir(), r = dg();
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
var Us, zf;
function $m() {
  if (zf) return Us;
  zf = 1;
  var e = fg(), r = ir();
  Us = t;
  function t(n, a, i) {
    return r.transform(n.nodes(), function(s, o) {
      s[o] = e(n, o, a, i);
    }, {});
  }
  return Us;
}
var Ks, Bf;
function hg() {
  if (Bf) return Ks;
  Bf = 1;
  var e = ir();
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
var Vs, Gf;
function Lm() {
  if (Gf) return Vs;
  Gf = 1;
  var e = ir(), r = hg();
  Vs = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return Vs;
}
var Hs, Uf;
function jm() {
  if (Uf) return Hs;
  Uf = 1;
  var e = ir();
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
var Ws, Kf;
function pg() {
  if (Kf) return Ws;
  Kf = 1;
  var e = ir();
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
var Qs, Vf;
function Fm() {
  if (Vf) return Qs;
  Vf = 1;
  var e = pg();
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
var Ys, Hf;
function gg() {
  if (Hf) return Ys;
  Hf = 1;
  var e = ir();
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
var Js, Wf;
function zm() {
  if (Wf) return Js;
  Wf = 1;
  var e = gg();
  Js = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return Js;
}
var Xs, Qf;
function Bm() {
  if (Qf) return Xs;
  Qf = 1;
  var e = gg();
  Xs = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return Xs;
}
var Zs, Yf;
function Gm() {
  if (Yf) return Zs;
  Yf = 1;
  var e = ir(), r = Tu(), t = dg();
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
var eo, Jf;
function Um() {
  return Jf || (Jf = 1, eo = {
    components: Mm(),
    dijkstra: fg(),
    dijkstraAll: $m(),
    findCycles: Lm(),
    floydWarshall: jm(),
    isAcyclic: Fm(),
    postorder: zm(),
    preorder: Bm(),
    prim: Gm(),
    tarjan: hg(),
    topsort: pg()
  }), eo;
}
var ro, Xf;
function Km() {
  if (Xf) return ro;
  Xf = 1;
  var e = Nm();
  return ro = {
    Graph: e.Graph,
    json: Dm(),
    alg: Um(),
    version: e.version
  }, ro;
}
var Rt;
if (typeof hu == "function")
  try {
    Rt = Km();
  } catch {
  }
Rt || (Rt = window.graphlib);
var lr = Rt, to, Zf;
function Vm() {
  if (Zf) return to;
  Zf = 1;
  var e = Fp(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return to = n, to;
}
var no, eh;
function Wt() {
  if (eh) return no;
  eh = 1;
  var e = Vr(), r = wr(), t = jt(), n = ar();
  function a(i, s, o) {
    if (!n(o))
      return !1;
    var u = typeof s;
    return (u == "number" ? r(o) && t(s, o.length) : u == "string" && s in o) ? e(o[s], i) : !1;
  }
  return no = a, no;
}
var ao, rh;
function Hm() {
  if (rh) return ao;
  rh = 1;
  var e = Ht(), r = Vr(), t = Wt(), n = jr(), a = Object.prototype, i = a.hasOwnProperty, s = e(function(o, u) {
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
var io, th;
function Wm() {
  if (th) return io;
  th = 1;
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
var so, nh;
function Qm() {
  if (nh) return so;
  nh = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return so = r, so;
}
var oo, ah;
function Ym() {
  if (ah) return oo;
  ah = 1;
  var e = Qm(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return oo = t, oo;
}
var uo, ih;
function Jm() {
  if (ih) return uo;
  ih = 1;
  var e = Ym(), r = ar(), t = Yr(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, i = /^0b[01]+$/i, s = /^0o[0-7]+$/i, o = parseInt;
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
var lo, sh;
function vg() {
  if (sh) return lo;
  sh = 1;
  var e = Jm(), r = 1 / 0, t = 17976931348623157e292;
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
var co, oh;
function Xm() {
  if (oh) return co;
  oh = 1;
  var e = vg();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return co = r, co;
}
var fo, uh;
function Zm() {
  if (uh) return fo;
  uh = 1;
  var e = ug(), r = Ir(), t = Xm(), n = Math.max;
  function a(i, s, o) {
    var u = i == null ? 0 : i.length;
    if (!u)
      return -1;
    var c = o == null ? 0 : t(o);
    return c < 0 && (c = n(u + c, 0)), e(i, r(s, 3), c);
  }
  return fo = a, fo;
}
var ho, lh;
function eb() {
  if (lh) return ho;
  lh = 1;
  var e = Wm(), r = Zm(), t = e(r);
  return ho = t, ho;
}
var po, ch;
function yg() {
  if (ch) return po;
  ch = 1;
  var e = Ru();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return po = r, po;
}
var go, dh;
function rb() {
  if (dh) return go;
  dh = 1;
  var e = qu(), r = zp(), t = jr();
  function n(a, i) {
    return a == null ? a : e(a, r(i), t);
  }
  return go = n, go;
}
var vo, fh;
function tb() {
  if (fh) return vo;
  fh = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return vo = e, vo;
}
var yo, hh;
function nb() {
  if (hh) return yo;
  hh = 1;
  var e = $t(), r = Eu(), t = Ir();
  function n(a, i) {
    var s = {};
    return i = t(i, 3), r(a, function(o, u, c) {
      e(s, u, i(o, u, c));
    }), s;
  }
  return yo = n, yo;
}
var mo, ph;
function ku() {
  if (ph) return mo;
  ph = 1;
  var e = Yr();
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
var bo, gh;
function ab() {
  if (gh) return bo;
  gh = 1;
  function e(r, t) {
    return r > t;
  }
  return bo = e, bo;
}
var _o, vh;
function ib() {
  if (vh) return _o;
  vh = 1;
  var e = ku(), r = ab(), t = Fr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return _o = n, _o;
}
var wo, yh;
function mg() {
  if (yh) return wo;
  yh = 1;
  var e = $t(), r = Vr();
  function t(n, a, i) {
    (i !== void 0 && !r(n[a], i) || i === void 0 && !(a in n)) && e(n, a, i);
  }
  return wo = t, wo;
}
var Io, mh;
function sb() {
  if (mh) return Io;
  mh = 1;
  var e = $r(), r = Bt(), t = gr(), n = "[object Object]", a = Function.prototype, i = Object.prototype, s = a.toString, o = i.hasOwnProperty, u = s.call(Object);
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
var Co, bh;
function bg() {
  if (bh) return Co;
  bh = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return Co = e, Co;
}
var qo, _h;
function ob() {
  if (_h) return qo;
  _h = 1;
  var e = ft(), r = jr();
  function t(n) {
    return e(n, r(n));
  }
  return qo = t, qo;
}
var Eo, wh;
function ub() {
  if (wh) return Eo;
  wh = 1;
  var e = mg(), r = Rp(), t = $p(), n = Tp(), a = jp(), i = ht(), s = Ne(), o = lg(), u = Wr(), c = dt(), l = ar(), d = sb(), p = pt(), g = bg(), y = ob();
  function v(m, S, O, I, $, B, b) {
    var R = g(m, O), N = g(S, O), Y = b.get(N);
    if (Y) {
      e(m, O, Y);
      return;
    }
    var U = B ? B(R, N, O + "", m, S, b) : void 0, F = U === void 0;
    if (F) {
      var X = s(N), re = !X && u(N), ie = !X && !re && p(N);
      U = N, X || re || ie ? s(R) ? U = R : o(R) ? U = n(R) : re ? (F = !1, U = r(N, !0)) : ie ? (F = !1, U = t(N, !0)) : U = [] : d(N) || i(N) ? (U = R, i(R) ? U = y(R) : (!l(R) || c(R)) && (U = a(N))) : F = !1;
    }
    F && (b.set(N, U), $(U, N, I, B, b), b.delete(N)), e(m, O, U);
  }
  return Eo = v, Eo;
}
var So, Ih;
function lb() {
  if (Ih) return So;
  Ih = 1;
  var e = Mt(), r = mg(), t = qu(), n = ub(), a = ar(), i = jr(), s = bg();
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
var xo, Ch;
function cb() {
  if (Ch) return xo;
  Ch = 1;
  var e = Ht(), r = Wt();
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
var Ro, qh;
function db() {
  if (qh) return Ro;
  qh = 1;
  var e = lb(), r = cb(), t = r(function(n, a, i) {
    e(n, a, i);
  });
  return Ro = t, Ro;
}
var To, Eh;
function _g() {
  if (Eh) return To;
  Eh = 1;
  function e(r, t) {
    return r < t;
  }
  return To = e, To;
}
var ko, Sh;
function fb() {
  if (Sh) return ko;
  Sh = 1;
  var e = ku(), r = _g(), t = Fr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return ko = n, ko;
}
var Po, xh;
function hb() {
  if (xh) return Po;
  xh = 1;
  var e = ku(), r = Ir(), t = _g();
  function n(a, i) {
    return a && a.length ? e(a, r(i, 2), t) : void 0;
  }
  return Po = n, Po;
}
var Ao, Rh;
function pb() {
  if (Rh) return Ao;
  Rh = 1;
  var e = ur(), r = function() {
    return e.Date.now();
  };
  return Ao = r, Ao;
}
var Oo, Th;
function gb() {
  if (Th) return Oo;
  Th = 1;
  var e = Lt(), r = Kt(), t = jt(), n = ar(), a = gt();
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
var No, kh;
function vb() {
  if (kh) return No;
  kh = 1;
  var e = Vt(), r = gb(), t = Kt();
  function n(a, i, s) {
    for (var o = -1, u = i.length, c = {}; ++o < u; ) {
      var l = i[o], d = e(a, l);
      s(d, l) && r(c, t(l, a), d);
    }
    return c;
  }
  return No = n, No;
}
var Do, Ph;
function yb() {
  if (Ph) return Do;
  Ph = 1;
  var e = vb(), r = Xp();
  function t(n, a) {
    return e(n, a, function(i, s) {
      return r(n, s);
    });
  }
  return Do = t, Do;
}
var Mo, Ah;
function mb() {
  if (Ah) return Mo;
  Ah = 1;
  var e = yg(), r = sg(), t = og();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return Mo = n, Mo;
}
var $o, Oh;
function bb() {
  if (Oh) return $o;
  Oh = 1;
  var e = yb(), r = mb(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return $o = t, $o;
}
var Lo, Nh;
function _b() {
  if (Nh) return Lo;
  Nh = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, i, s) {
    for (var o = -1, u = r(e((a - n) / (i || 1)), 0), c = Array(u); u--; )
      c[s ? u : ++o] = n, n += i;
    return c;
  }
  return Lo = t, Lo;
}
var jo, Dh;
function wb() {
  if (Dh) return jo;
  Dh = 1;
  var e = _b(), r = Wt(), t = vg();
  function n(a) {
    return function(i, s, o) {
      return o && typeof o != "number" && r(i, s, o) && (s = o = void 0), i = t(i), s === void 0 ? (s = i, i = 0) : s = t(s), o = o === void 0 ? i < s ? 1 : -1 : t(o), e(i, s, o, a);
    };
  }
  return jo = n, jo;
}
var Fo, Mh;
function Ib() {
  if (Mh) return Fo;
  Mh = 1;
  var e = wb(), r = e();
  return Fo = r, Fo;
}
var zo, $h;
function Cb() {
  if ($h) return zo;
  $h = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return zo = e, zo;
}
var Bo, Lh;
function qb() {
  if (Lh) return Bo;
  Lh = 1;
  var e = Yr();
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
var Go, jh;
function Eb() {
  if (jh) return Go;
  jh = 1;
  var e = qb();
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
var Uo, Fh;
function Sb() {
  if (Fh) return Uo;
  Fh = 1;
  var e = Ut(), r = Vt(), t = Ir(), n = ng(), a = Cb(), i = Ft(), s = Eb(), o = Fr(), u = Ne();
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
var Ko, zh;
function xb() {
  if (zh) return Ko;
  zh = 1;
  var e = Ru(), r = Sb(), t = Ht(), n = Wt(), a = t(function(i, s) {
    if (i == null)
      return [];
    var o = s.length;
    return o > 1 && n(i, s[0], s[1]) ? s = [] : o > 2 && n(s[0], s[1], s[2]) && (s = [s[0]]), r(i, e(s, 1), []);
  });
  return Ko = a, Ko;
}
var Vo, Bh;
function Rb() {
  if (Bh) return Vo;
  Bh = 1;
  var e = Yp(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return Vo = t, Vo;
}
var Ho, Gh;
function Tb() {
  if (Gh) return Ho;
  Gh = 1;
  function e(r, t, n) {
    for (var a = -1, i = r.length, s = t.length, o = {}; ++a < i; ) {
      var u = a < s ? t[a] : void 0;
      n(o, r[a], u);
    }
    return o;
  }
  return Ho = e, Ho;
}
var Wo, Uh;
function kb() {
  if (Uh) return Wo;
  Uh = 1;
  var e = Lt(), r = Tb();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return Wo = t, Wo;
}
var Tt;
if (typeof hu == "function")
  try {
    Tt = {
      cloneDeep: Vm(),
      constant: Cu(),
      defaults: Hm(),
      each: Gp(),
      filter: eg(),
      find: eb(),
      flatten: yg(),
      forEach: Bp(),
      forIn: rb(),
      has: rg(),
      isUndefined: tg(),
      last: tb(),
      map: ag(),
      mapValues: nb(),
      max: ib(),
      merge: db(),
      min: fb(),
      minBy: hb(),
      now: pb(),
      pick: bb(),
      range: Ib(),
      reduce: ig(),
      sortBy: xb(),
      uniqueId: Rb(),
      values: cg(),
      zipObject: kb()
    };
  } catch {
  }
Tt || (Tt = window._);
var Pe = Tt, Pb = Qt;
function Qt() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
Qt.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return wg(r), r;
};
Qt.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && wg(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Qt.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, Ab)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function wg(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function Ab(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var mr = Pe, Ob = lr.Graph, Nb = Pb, Db = $b, Mb = mr.constant(1);
function $b(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = jb(e, r || Mb), n = Lb(t.graph, t.buckets, t.zeroIdx);
  return mr.flatten(mr.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function Lb(e, r, t) {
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
  return mr.forEach(e.inEdges(n.v), function(s) {
    var o = e.edge(s), u = e.node(s.v);
    a && i.push({ v: s.v, w: s.w }), u.out -= o, lu(r, t, u);
  }), mr.forEach(e.outEdges(n.v), function(s) {
    var o = e.edge(s), u = s.w, c = e.node(u);
    c.in -= o, lu(r, t, c);
  }), e.removeNode(n.v), i;
}
function jb(e, r) {
  var t = new Ob(), n = 0, a = 0;
  mr.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), mr.forEach(e.edges(), function(o) {
    var u = t.edge(o.v, o.w) || 0, c = r(o), l = u + c;
    t.setEdge(o.v, o.w, l), a = Math.max(a, t.node(o.v).out += c), n = Math.max(n, t.node(o.w).in += c);
  });
  var i = mr.range(a + n + 3).map(function() {
    return new Nb();
  }), s = n + 1;
  return mr.forEach(t.nodes(), function(o) {
    lu(i, s, t.node(o));
  }), { graph: t, buckets: i, zeroIdx: s };
}
function lu(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var Mr = Pe, Fb = Db, zb = {
  run: Bb,
  undo: Ub
};
function Bb(e) {
  var r = e.graph().acyclicer === "greedy" ? Fb(e, t(e)) : Gb(e);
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
function Gb(e) {
  var r = [], t = {}, n = {};
  function a(i) {
    Mr.has(n, i) || (n[i] = !0, t[i] = !0, Mr.forEach(e.outEdges(i), function(s) {
      Mr.has(t, s.w) ? r.push(s) : a(s.w);
    }), delete t[i]);
  }
  return Mr.forEach(e.nodes(), a), r;
}
function Ub(e) {
  Mr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var be = Pe, Ig = lr.Graph, Qe = {
  addDummyNode: Cg,
  simplify: Kb,
  asNonCompoundGraph: Vb,
  successorWeights: Hb,
  predecessorWeights: Wb,
  intersectRect: Qb,
  buildLayerMatrix: Yb,
  normalizeRanks: Jb,
  removeEmptyRanks: Xb,
  addBorderNode: Zb,
  maxRank: qg,
  partition: e_,
  time: r_,
  notime: t_
};
function Cg(e, r, t, n) {
  var a;
  do
    a = be.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function Kb(e) {
  var r = new Ig().setGraph(e.graph());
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
function Vb(e) {
  var r = new Ig({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return be.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), be.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function Hb(e) {
  var r = be.map(e.nodes(), function(t) {
    var n = {};
    return be.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return be.zipObject(e.nodes(), r);
}
function Wb(e) {
  var r = be.map(e.nodes(), function(t) {
    var n = {};
    return be.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return be.zipObject(e.nodes(), r);
}
function Qb(e, r) {
  var t = e.x, n = e.y, a = r.x - t, i = r.y - n, s = e.width / 2, o = e.height / 2;
  if (!a && !i)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var u, c;
  return Math.abs(i) * s > Math.abs(a) * o ? (i < 0 && (o = -o), u = o * a / i, c = o) : (a < 0 && (s = -s), u = s, c = s * i / a), { x: t + u, y: n + c };
}
function Yb(e) {
  var r = be.map(be.range(qg(e) + 1), function() {
    return [];
  });
  return be.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    be.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function Jb(e) {
  var r = be.min(be.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  be.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    be.has(n, "rank") && (n.rank -= r);
  });
}
function Xb(e) {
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
function Zb(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), Cg(e, "border", a, r);
}
function qg(e) {
  return be.max(be.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!be.isUndefined(t))
      return t;
  }));
}
function e_(e, r) {
  var t = { lhs: [], rhs: [] };
  return be.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function r_(e, r) {
  var t = be.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (be.now() - t) + "ms");
  }
}
function t_(e, r) {
  return r();
}
var Eg = Pe, n_ = Qe, a_ = {
  run: i_,
  undo: o_
};
function i_(e) {
  e.graph().dummyChains = [], Eg.forEach(e.edges(), function(r) {
    s_(e, r);
  });
}
function s_(e, r) {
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
      }, c = n_.addDummyNode(e, "edge", l, "_d"), n === u && (l.width = o.width, l.height = o.height, l.dummy = "edge-label", l.labelpos = o.labelpos), e.setEdge(t, c, { weight: o.weight }, s), d === 0 && e.graph().dummyChains.push(c), t = c;
    e.setEdge(t, a, { weight: o.weight }, s);
  }
}
function o_(e) {
  Eg.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var It = Pe, Yt = {
  longestPath: u_,
  slack: l_
};
function u_(e) {
  var r = {};
  function t(n) {
    var a = e.node(n);
    if (It.has(r, n))
      return a.rank;
    r[n] = !0;
    var i = It.min(It.map(e.outEdges(n), function(s) {
      return t(s.w) - e.edge(s).minlen;
    }));
    return (i === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    i === void 0 || // return value of _.map([]) for Lodash 4
    i === null) && (i = 0), a.rank = i;
  }
  It.forEach(e.sources(), t);
}
function l_(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var kt = Pe, c_ = lr.Graph, Pt = Yt.slack, Sg = d_;
function d_(e) {
  var r = new c_({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, i; f_(r, e) < n; )
    a = h_(r, e), i = r.hasNode(a.v) ? Pt(e, a) : -Pt(e, a), p_(r, e, i);
  return r;
}
function f_(e, r) {
  function t(n) {
    kt.forEach(r.nodeEdges(n), function(a) {
      var i = a.v, s = n === i ? a.w : i;
      !e.hasNode(s) && !Pt(r, a) && (e.setNode(s, {}), e.setEdge(n, s, {}), t(s));
    });
  }
  return kt.forEach(e.nodes(), t), e.nodeCount();
}
function h_(e, r) {
  return kt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return Pt(r, t);
  });
}
function p_(e, r, t) {
  kt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var _r = Pe, g_ = Sg, v_ = Yt.slack, y_ = Yt.longestPath, m_ = lr.alg.preorder, b_ = lr.alg.postorder, __ = Qe.simplify, w_ = zr;
zr.initLowLimValues = Au;
zr.initCutValues = Pu;
zr.calcCutValue = xg;
zr.leaveEdge = Tg;
zr.enterEdge = kg;
zr.exchangeEdges = Pg;
function zr(e) {
  e = __(e), y_(e);
  var r = g_(e);
  Au(r), Pu(r, e);
  for (var t, n; t = Tg(r); )
    n = kg(r, e, t), Pg(r, e, t, n);
}
function Pu(e, r) {
  var t = b_(e, e.nodes());
  t = t.slice(0, t.length - 1), _r.forEach(t, function(n) {
    I_(e, r, n);
  });
}
function I_(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = xg(e, r, t);
}
function xg(e, r, t) {
  var n = e.node(t), a = n.parent, i = !0, s = r.edge(t, a), o = 0;
  return s || (i = !1, s = r.edge(a, t)), o = s.weight, _r.forEach(r.nodeEdges(t), function(u) {
    var c = u.v === t, l = c ? u.w : u.v;
    if (l !== a) {
      var d = c === i, p = r.edge(u).weight;
      if (o += d ? p : -p, q_(e, t, l)) {
        var g = e.edge(t, l).cutvalue;
        o += d ? -g : g;
      }
    }
  }), o;
}
function Au(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), Rg(e, {}, 1, r);
}
function Rg(e, r, t, n, a) {
  var i = t, s = e.node(n);
  return r[n] = !0, _r.forEach(e.neighbors(n), function(o) {
    _r.has(r, o) || (t = Rg(e, r, t, o, n));
  }), s.low = i, s.lim = t++, a ? s.parent = a : delete s.parent, t;
}
function Tg(e) {
  return _r.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function kg(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var i = e.node(n), s = e.node(a), o = i, u = !1;
  i.lim > s.lim && (o = s, u = !0);
  var c = _r.filter(r.edges(), function(l) {
    return u === Kh(e, e.node(l.v), o) && u !== Kh(e, e.node(l.w), o);
  });
  return _r.minBy(c, function(l) {
    return v_(r, l);
  });
}
function Pg(e, r, t, n) {
  var a = t.v, i = t.w;
  e.removeEdge(a, i), e.setEdge(n.v, n.w, {}), Au(e), Pu(e, r), C_(e, r);
}
function C_(e, r) {
  var t = _r.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = m_(e, t);
  n = n.slice(1), _r.forEach(n, function(a) {
    var i = e.node(a).parent, s = r.edge(a, i), o = !1;
    s || (s = r.edge(i, a), o = !0), r.node(a).rank = r.node(i).rank + (o ? s.minlen : -s.minlen);
  });
}
function q_(e, r, t) {
  return e.hasEdge(r, t);
}
function Kh(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var E_ = Yt, Ag = E_.longestPath, S_ = Sg, x_ = w_, R_ = T_;
function T_(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      Vh(e);
      break;
    case "tight-tree":
      P_(e);
      break;
    case "longest-path":
      k_(e);
      break;
    default:
      Vh(e);
  }
}
var k_ = Ag;
function P_(e) {
  Ag(e), S_(e);
}
function Vh(e) {
  x_(e);
}
var cu = Pe, A_ = O_;
function O_(e) {
  var r = D_(e);
  cu.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, i = N_(e, r, a.v, a.w), s = i.path, o = i.lca, u = 0, c = s[u], l = !0; t !== a.w; ) {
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
function N_(e, r, t, n) {
  var a = [], i = [], s = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), u, c;
  u = t;
  do
    u = e.parent(u), a.push(u);
  while (u && (r[u].low > s || o > r[u].lim));
  for (c = u, u = n; (u = e.parent(u)) !== c; )
    i.push(u);
  return { path: a.concat(i.reverse()), lca: c };
}
function D_(e) {
  var r = {}, t = 0;
  function n(a) {
    var i = t;
    cu.forEach(e.children(a), n), r[a] = { low: i, lim: t++ };
  }
  return cu.forEach(e.children(), n), r;
}
var br = Pe, du = Qe, M_ = {
  run: $_,
  cleanup: F_
};
function $_(e) {
  var r = du.addDummyNode(e, "root", {}, "_root"), t = L_(e), n = br.max(br.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, br.forEach(e.edges(), function(s) {
    e.edge(s).minlen *= a;
  });
  var i = j_(e) + 1;
  br.forEach(e.children(), function(s) {
    Og(e, r, a, i, n, t, s);
  }), e.graph().nodeRankFactor = a;
}
function Og(e, r, t, n, a, i, s) {
  var o = e.children(s);
  if (!o.length) {
    s !== r && e.setEdge(r, s, { weight: 0, minlen: t });
    return;
  }
  var u = du.addBorderNode(e, "_bt"), c = du.addBorderNode(e, "_bb"), l = e.node(s);
  e.setParent(u, s), l.borderTop = u, e.setParent(c, s), l.borderBottom = c, br.forEach(o, function(d) {
    Og(e, r, t, n, a, i, d);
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
function L_(e) {
  var r = {};
  function t(n, a) {
    var i = e.children(n);
    i && i.length && br.forEach(i, function(s) {
      t(s, a + 1);
    }), r[n] = a;
  }
  return br.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function j_(e) {
  return br.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function F_(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, br.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var Yo = Pe, z_ = Qe, B_ = G_;
function G_(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && Yo.forEach(n, r), Yo.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var i = a.minRank, s = a.maxRank + 1; i < s; ++i)
        Hh(e, "borderLeft", "_bl", t, a, i), Hh(e, "borderRight", "_br", t, a, i);
    }
  }
  Yo.forEach(e.children(), r);
}
function Hh(e, r, t, n, a, i) {
  var s = { width: 0, height: 0, rank: i, borderType: r }, o = a[r][i - 1], u = z_.addDummyNode(e, "border", s, t);
  a[r][i] = u, e.setParent(u, n), o && e.setEdge(o, u, { weight: 1 });
}
var pr = Pe, U_ = {
  adjust: K_,
  undo: V_
};
function K_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && Ng(e);
}
function V_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && H_(e), (r === "lr" || r === "rl") && (W_(e), Ng(e));
}
function Ng(e) {
  pr.forEach(e.nodes(), function(r) {
    Wh(e.node(r));
  }), pr.forEach(e.edges(), function(r) {
    Wh(e.edge(r));
  });
}
function Wh(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function H_(e) {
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
function W_(e) {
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
var yr = Pe, Q_ = Y_;
function Y_(e) {
  var r = {}, t = yr.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = yr.max(yr.map(t, function(o) {
    return e.node(o).rank;
  })), a = yr.map(yr.range(n + 1), function() {
    return [];
  });
  function i(o) {
    if (!yr.has(r, o)) {
      r[o] = !0;
      var u = e.node(o);
      a[u.rank].push(o), yr.forEach(e.successors(o), i);
    }
  }
  var s = yr.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return yr.forEach(s, i), a;
}
var qr = Pe, J_ = X_;
function X_(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += Z_(e, r[n - 1], r[n]);
  return t;
}
function Z_(e, r, t) {
  for (var n = qr.zipObject(
    t,
    qr.map(t, function(c, l) {
      return l;
    })
  ), a = qr.flatten(qr.map(r, function(c) {
    return qr.sortBy(qr.map(e.outEdges(c), function(l) {
      return { pos: n[l.w], weight: e.edge(l).weight };
    }), "pos");
  }), !0), i = 1; i < t.length; ) i <<= 1;
  var s = 2 * i - 1;
  i -= 1;
  var o = qr.map(new Array(s), function() {
    return 0;
  }), u = 0;
  return qr.forEach(a.forEach(function(c) {
    var l = c.pos + i;
    o[l] += c.weight;
    for (var d = 0; l > 0; )
      l % 2 && (d += o[l + 1]), l = l - 1 >> 1, o[l] += c.weight;
    u += c.weight * d;
  })), u;
}
var Qh = Pe, ew = rw;
function rw(e, r) {
  return Qh.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = Qh.reduce(n, function(i, s) {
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
var rr = Pe, tw = nw;
function nw(e, r) {
  var t = {};
  rr.forEach(e, function(a, i) {
    var s = t[a.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [a.v],
      i
    };
    rr.isUndefined(a.barycenter) || (s.barycenter = a.barycenter, s.weight = a.weight);
  }), rr.forEach(r.edges(), function(a) {
    var i = t[a.v], s = t[a.w];
    !rr.isUndefined(i) && !rr.isUndefined(s) && (s.indegree++, i.out.push(t[a.w]));
  });
  var n = rr.filter(t, function(a) {
    return !a.indegree;
  });
  return aw(n);
}
function aw(e) {
  var r = [];
  function t(i) {
    return function(s) {
      s.merged || (rr.isUndefined(s.barycenter) || rr.isUndefined(i.barycenter) || s.barycenter >= i.barycenter) && iw(i, s);
    };
  }
  function n(i) {
    return function(s) {
      s.in.push(i), --s.indegree === 0 && e.push(s);
    };
  }
  for (; e.length; ) {
    var a = e.pop();
    r.push(a), rr.forEach(a.in.reverse(), t(a)), rr.forEach(a.out, n(a));
  }
  return rr.map(
    rr.filter(r, function(i) {
      return !i.merged;
    }),
    function(i) {
      return rr.pick(i, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function iw(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var it = Pe, sw = Qe, ow = uw;
function uw(e, r) {
  var t = sw.partition(e, function(l) {
    return it.has(l, "barycenter");
  }), n = t.lhs, a = it.sortBy(t.rhs, function(l) {
    return -l.i;
  }), i = [], s = 0, o = 0, u = 0;
  n.sort(lw(!!r)), u = Yh(i, a, u), it.forEach(n, function(l) {
    u += l.vs.length, i.push(l.vs), s += l.barycenter * l.weight, o += l.weight, u = Yh(i, a, u);
  });
  var c = { vs: it.flatten(i, !0) };
  return o && (c.barycenter = s / o, c.weight = o), c;
}
function Yh(e, r, t) {
  for (var n; r.length && (n = it.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function lw(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Sr = Pe, cw = ew, dw = tw, fw = ow, hw = Dg;
function Dg(e, r, t, n) {
  var a = e.children(r), i = e.node(r), s = i ? i.borderLeft : void 0, o = i ? i.borderRight : void 0, u = {};
  s && (a = Sr.filter(a, function(y) {
    return y !== s && y !== o;
  }));
  var c = cw(e, a);
  Sr.forEach(c, function(y) {
    if (e.children(y.v).length) {
      var v = Dg(e, y.v, t, n);
      u[y.v] = v, Sr.has(v, "barycenter") && gw(y, v);
    }
  });
  var l = dw(c, t);
  pw(l, u);
  var d = fw(l, n);
  if (s && (d.vs = Sr.flatten([s, d.vs, o], !0), e.predecessors(s).length)) {
    var p = e.node(e.predecessors(s)[0]), g = e.node(e.predecessors(o)[0]);
    Sr.has(d, "barycenter") || (d.barycenter = 0, d.weight = 0), d.barycenter = (d.barycenter * d.weight + p.order + g.order) / (d.weight + 2), d.weight += 2;
  }
  return d;
}
function pw(e, r) {
  Sr.forEach(e, function(t) {
    t.vs = Sr.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function gw(e, r) {
  Sr.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var st = Pe, vw = lr.Graph, yw = mw;
function mw(e, r, t) {
  var n = bw(e), a = new vw({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(i) {
    return e.node(i);
  });
  return st.forEach(e.nodes(), function(i) {
    var s = e.node(i), o = e.parent(i);
    (s.rank === r || s.minRank <= r && r <= s.maxRank) && (a.setNode(i), a.setParent(i, o || n), st.forEach(e[t](i), function(u) {
      var c = u.v === i ? u.w : u.v, l = a.edge(c, i), d = st.isUndefined(l) ? 0 : l.weight;
      a.setEdge(c, i, { weight: e.edge(u).weight + d });
    }), st.has(s, "minRank") && a.setNode(i, {
      borderLeft: s.borderLeft[r],
      borderRight: s.borderRight[r]
    }));
  }), a;
}
function bw(e) {
  for (var r; e.hasNode(r = st.uniqueId("_root")); ) ;
  return r;
}
var _w = Pe, ww = Iw;
function Iw(e, r, t) {
  var n = {}, a;
  _w.forEach(t, function(i) {
    for (var s = e.parent(i), o, u; s; ) {
      if (o = e.parent(s), o ? (u = n[o], n[o] = s) : (u = a, a = s), u && u !== s) {
        r.setEdge(u, s);
        return;
      }
      s = o;
    }
  });
}
var Rr = Pe, Cw = Q_, qw = J_, Ew = hw, Sw = yw, xw = ww, Rw = lr.Graph, Jh = Qe, Tw = kw;
function kw(e) {
  var r = Jh.maxRank(e), t = Xh(e, Rr.range(1, r + 1), "inEdges"), n = Xh(e, Rr.range(r - 1, -1, -1), "outEdges"), a = Cw(e);
  Zh(e, a);
  for (var i = Number.POSITIVE_INFINITY, s, o = 0, u = 0; u < 4; ++o, ++u) {
    Pw(o % 2 ? t : n, o % 4 >= 2), a = Jh.buildLayerMatrix(e);
    var c = qw(e, a);
    c < i && (u = 0, s = Rr.cloneDeep(a), i = c);
  }
  Zh(e, s);
}
function Xh(e, r, t) {
  return Rr.map(r, function(n) {
    return Sw(e, n, t);
  });
}
function Pw(e, r) {
  var t = new Rw();
  Rr.forEach(e, function(n) {
    var a = n.graph().root, i = Ew(n, a, t, r);
    Rr.forEach(i.vs, function(s, o) {
      n.node(s).order = o;
    }), xw(n, t, i.vs);
  });
}
function Zh(e, r) {
  Rr.forEach(r, function(t) {
    Rr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var ae = Pe, Aw = lr.Graph, Ow = Qe, Nw = {
  positionX: Kw
};
function Dw(e, r) {
  var t = {};
  function n(a, i) {
    var s = 0, o = 0, u = a.length, c = ae.last(i);
    return ae.forEach(i, function(l, d) {
      var p = $w(e, l), g = p ? e.node(p).order : u;
      (p || l === c) && (ae.forEach(i.slice(o, d + 1), function(y) {
        ae.forEach(e.predecessors(y), function(v) {
          var m = e.node(v), S = m.order;
          (S < s || g < S) && !(m.dummy && e.node(y).dummy) && Mg(t, v, y);
        });
      }), o = d + 1, s = g);
    }), i;
  }
  return ae.reduce(r, n), t;
}
function Mw(e, r) {
  var t = {};
  function n(i, s, o, u, c) {
    var l;
    ae.forEach(ae.range(s, o), function(d) {
      l = i[d], e.node(l).dummy && ae.forEach(e.predecessors(l), function(p) {
        var g = e.node(p);
        g.dummy && (g.order < u || g.order > c) && Mg(t, p, l);
      });
    });
  }
  function a(i, s) {
    var o = -1, u, c = 0;
    return ae.forEach(s, function(l, d) {
      if (e.node(l).dummy === "border") {
        var p = e.predecessors(l);
        p.length && (u = e.node(p[0]).order, n(s, c, d, o, u), c = d, o = u);
      }
      n(s, c, s.length, u, i.length);
    }), s;
  }
  return ae.reduce(r, a), t;
}
function $w(e, r) {
  if (e.node(r).dummy)
    return ae.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function Mg(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var a = e[r];
  a || (e[r] = a = {}), a[t] = !0;
}
function Lw(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return ae.has(e[r], t);
}
function jw(e, r, t, n) {
  var a = {}, i = {}, s = {};
  return ae.forEach(r, function(o) {
    ae.forEach(o, function(u, c) {
      a[u] = u, i[u] = u, s[u] = c;
    });
  }), ae.forEach(r, function(o) {
    var u = -1;
    ae.forEach(o, function(c) {
      var l = n(c);
      if (l.length) {
        l = ae.sortBy(l, function(v) {
          return s[v];
        });
        for (var d = (l.length - 1) / 2, p = Math.floor(d), g = Math.ceil(d); p <= g; ++p) {
          var y = l[p];
          i[c] === c && u < s[y] && !Lw(t, c, y) && (i[y] = c, i[c] = a[c] = a[y], u = s[y]);
        }
      }
    });
  }), { root: a, align: i };
}
function Fw(e, r, t, n, a) {
  var i = {}, s = zw(e, r, t, a), o = a ? "borderLeft" : "borderRight";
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
  return u(c, s.predecessors.bind(s)), u(l, s.successors.bind(s)), ae.forEach(n, function(d) {
    i[d] = i[t[d]];
  }), i;
}
function zw(e, r, t, n) {
  var a = new Aw(), i = e.graph(), s = Vw(i.nodesep, i.edgesep, n);
  return ae.forEach(r, function(o) {
    var u;
    ae.forEach(o, function(c) {
      var l = t[c];
      if (a.setNode(l), u) {
        var d = t[u], p = a.edge(d, l);
        a.setEdge(d, l, Math.max(s(e, c, u), p || 0));
      }
      u = c;
    });
  }), a;
}
function Bw(e, r) {
  return ae.minBy(ae.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return ae.forIn(t, function(i, s) {
      var o = Hw(e, s) / 2;
      n = Math.max(i + o, n), a = Math.min(i - o, a);
    }), n - a;
  });
}
function Gw(e, r) {
  var t = ae.values(r), n = ae.min(t), a = ae.max(t);
  ae.forEach(["u", "d"], function(i) {
    ae.forEach(["l", "r"], function(s) {
      var o = i + s, u = e[o], c;
      if (u !== r) {
        var l = ae.values(u);
        c = s === "l" ? n - ae.min(l) : a - ae.max(l), c && (e[o] = ae.mapValues(u, function(d) {
          return d + c;
        }));
      }
    });
  });
}
function Uw(e, r) {
  return ae.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = ae.sortBy(ae.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function Kw(e) {
  var r = Ow.buildLayerMatrix(e), t = ae.merge(
    Dw(e, r),
    Mw(e, r)
  ), n = {}, a;
  ae.forEach(["u", "d"], function(s) {
    a = s === "u" ? r : ae.values(r).reverse(), ae.forEach(["l", "r"], function(o) {
      o === "r" && (a = ae.map(a, function(d) {
        return ae.values(d).reverse();
      }));
      var u = (s === "u" ? e.predecessors : e.successors).bind(e), c = jw(e, a, t, u), l = Fw(
        e,
        a,
        c.root,
        c.align,
        o === "r"
      );
      o === "r" && (l = ae.mapValues(l, function(d) {
        return -d;
      })), n[s + o] = l;
    });
  });
  var i = Bw(e, n);
  return Gw(n, i), Uw(n, e.graph().align);
}
function Vw(e, r, t) {
  return function(n, a, i) {
    var s = n.node(a), o = n.node(i), u = 0, c;
    if (u += s.width / 2, ae.has(s, "labelpos"))
      switch (s.labelpos.toLowerCase()) {
        case "l":
          c = -s.width / 2;
          break;
        case "r":
          c = s.width / 2;
          break;
      }
    if (c && (u += t ? c : -c), c = 0, u += (s.dummy ? r : e) / 2, u += (o.dummy ? r : e) / 2, u += o.width / 2, ae.has(o, "labelpos"))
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
function Hw(e, r) {
  return e.node(r).width;
}
var ot = Pe, $g = Qe, Ww = Nw.positionX, Qw = Yw;
function Yw(e) {
  e = $g.asNonCompoundGraph(e), Jw(e), ot.forEach(Ww(e), function(r, t) {
    e.node(t).x = r;
  });
}
function Jw(e) {
  var r = $g.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  ot.forEach(r, function(a) {
    var i = ot.max(ot.map(a, function(s) {
      return e.node(s).height;
    }));
    ot.forEach(a, function(s) {
      e.node(s).y = n + i / 2;
    }), n += i + t;
  });
}
var ce = Pe, ep = zb, rp = a_, Xw = R_, Zw = Qe.normalizeRanks, e1 = A_, r1 = Qe.removeEmptyRanks, tp = M_, t1 = B_, np = U_, n1 = Tw, a1 = Qw, Tr = Qe, i1 = lr.Graph, s1 = o1;
function o1(e, r) {
  var t = r && r.debugTiming ? Tr.time : Tr.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return m1(e);
    });
    t("  runLayout", function() {
      u1(n, t);
    }), t("  updateInputGraph", function() {
      l1(e, n);
    });
  });
}
function u1(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    b1(e);
  }), r("    removeSelfEdges", function() {
    R1(e);
  }), r("    acyclic", function() {
    ep.run(e);
  }), r("    nestingGraph.run", function() {
    tp.run(e);
  }), r("    rank", function() {
    Xw(Tr.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    _1(e);
  }), r("    removeEmptyRanks", function() {
    r1(e);
  }), r("    nestingGraph.cleanup", function() {
    tp.cleanup(e);
  }), r("    normalizeRanks", function() {
    Zw(e);
  }), r("    assignRankMinMax", function() {
    w1(e);
  }), r("    removeEdgeLabelProxies", function() {
    I1(e);
  }), r("    normalize.run", function() {
    rp.run(e);
  }), r("    parentDummyChains", function() {
    e1(e);
  }), r("    addBorderSegments", function() {
    t1(e);
  }), r("    order", function() {
    n1(e);
  }), r("    insertSelfEdges", function() {
    T1(e);
  }), r("    adjustCoordinateSystem", function() {
    np.adjust(e);
  }), r("    position", function() {
    a1(e);
  }), r("    positionSelfEdges", function() {
    k1(e);
  }), r("    removeBorderNodes", function() {
    x1(e);
  }), r("    normalize.undo", function() {
    rp.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    E1(e);
  }), r("    undoCoordinateSystem", function() {
    np.undo(e);
  }), r("    translateGraph", function() {
    C1(e);
  }), r("    assignNodeIntersects", function() {
    q1(e);
  }), r("    reversePoints", function() {
    S1(e);
  }), r("    acyclic.undo", function() {
    ep.undo(e);
  });
}
function l1(e, r) {
  ce.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), ce.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, ce.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var c1 = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], d1 = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, f1 = ["acyclicer", "ranker", "rankdir", "align"], h1 = ["width", "height"], p1 = { width: 0, height: 0 }, g1 = ["minlen", "weight", "width", "height", "labeloffset"], v1 = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, y1 = ["labelpos"];
function m1(e) {
  var r = new i1({ multigraph: !0, compound: !0 }), t = eu(e.graph());
  return r.setGraph(ce.merge(
    {},
    d1,
    Zo(t, c1),
    ce.pick(t, f1)
  )), ce.forEach(e.nodes(), function(n) {
    var a = eu(e.node(n));
    r.setNode(n, ce.defaults(Zo(a, h1), p1)), r.setParent(n, e.parent(n));
  }), ce.forEach(e.edges(), function(n) {
    var a = eu(e.edge(n));
    r.setEdge(n, ce.merge(
      {},
      v1,
      Zo(a, g1),
      ce.pick(a, y1)
    ));
  }), r;
}
function b1(e) {
  var r = e.graph();
  r.ranksep /= 2, ce.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function _1(e) {
  ce.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), i = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      Tr.addDummyNode(e, "edge-proxy", i, "_ep");
    }
  });
}
function w1(e) {
  var r = 0;
  ce.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = ce.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function I1(e) {
  ce.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function C1(e) {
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
function q1(e) {
  ce.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), i, s;
    t.points ? (i = t.points[0], s = t.points[t.points.length - 1]) : (t.points = [], i = a, s = n), t.points.unshift(Tr.intersectRect(n, i)), t.points.push(Tr.intersectRect(a, s));
  });
}
function E1(e) {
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
function S1(e) {
  ce.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function x1(e) {
  ce.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), i = e.node(ce.last(t.borderLeft)), s = e.node(ce.last(t.borderRight));
      t.width = Math.abs(s.x - i.x), t.height = Math.abs(a.y - n.y), t.x = i.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), ce.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function R1(e) {
  ce.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function T1(e) {
  var r = Tr.buildLayerMatrix(e);
  ce.forEach(r, function(t) {
    var n = 0;
    ce.forEach(t, function(a, i) {
      var s = e.node(a);
      s.order = i + n, ce.forEach(s.selfEdges, function(o) {
        Tr.addDummyNode(e, "selfedge", {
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
function k1(e) {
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
var Ct = Pe, P1 = Qe, A1 = lr.Graph, O1 = {
  debugOrdering: N1
};
function N1(e) {
  var r = P1.buildLayerMatrix(e), t = new A1({ compound: !0, multigraph: !0 }).setGraph({});
  return Ct.forEach(e.nodes(), function(n) {
    t.setNode(n, { label: n }), t.setParent(n, "layer" + e.node(n).rank);
  }), Ct.forEach(e.edges(), function(n) {
    t.setEdge(n.v, n.w, {}, n.name);
  }), Ct.forEach(r, function(n, a) {
    var i = "layer" + a;
    t.setNode(i, { rank: "same" }), Ct.reduce(n, function(s, o) {
      return t.setEdge(s, o, { style: "invis" }), o;
    });
  }), t;
}
var D1 = "0.8.5", M1 = {
  graphlib: lr,
  layout: s1,
  debug: O1,
  util: {
    time: Qe.time,
    notime: Qe.notime
  },
  version: D1
};
const ap = /* @__PURE__ */ Fv(M1), lt = 148, ct = 46, Ou = 80, Nu = 44;
function $1(e) {
  if (e.nodes.length === 0) return e;
  const r = new ap.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: lt, height: ct });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  ap.layout(r);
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
const Lg = (e, r) => Math.abs(e.x - r.x) < lt + Ou && Math.abs(e.y - r.y) < ct + Nu;
function ip(e) {
  const r = [], t = e.nodes.map((a) => {
    let i = Number.isFinite(a.x) ? a.x : 0, s = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((u) => Lg({ x: i, y: s }, u)) && o++ < 200; )
      i += lt + Ou, i > 2400 && (i = 80, s += ct + Nu);
    return r.push({ x: i, y: s }), { ...a, x: i, y: s };
  });
  if (t.every((a, i) => a.x === e.nodes[i].x && a.y === e.nodes[i].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function ru(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((i) => Lg(n, i)) && a++ < 200; )
    n = { x: n.x + lt + Ou, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + ct + Nu });
  return n;
}
const { Header: L1, Content: j1 } = Xg;
function F1({ ctx: e }) {
  var vr, hr;
  const [r, t] = Zg.useMessage(), [n, a] = C([]), [i, s] = C([]), [o, u] = C([]), [c, l] = C([]), [d, p] = C(""), [g, y] = C(1), [v, m] = C(!0), [S, O] = C([]), [I, $] = C(() => Et()), [B, b] = C([]), R = B[0] ?? null, [N, Y] = C(null), [U, F] = C([]), [X, re] = C(!1), [ie, j] = C(!0), [se, H] = C(!1), [P, J] = C(!1), [A, q] = C(0), T = Le([]), V = Le([]), W = Le(null), _e = Le([]), Ee = Le(null), [Se, cr] = C(null), [Br, Ar] = C({}), [Gr, dr] = C(!1), [Cr, sr] = C(!1), ge = Le(1), Ke = Le(e);
  Ke.current = e;
  const de = Le(I.trigger);
  ke(() => {
    de.current = I.trigger;
  }, [I.trigger]), ke(() => {
    let w = !0;
    const k = Ke.current.hubQuery;
    return Promise.allSettled([
      k("industrial/nodes"),
      k("industrial/workflows"),
      k("industrial/resources")
    ]).then(async ([Z, ne, ee]) => {
      var Me;
      if (!w) return;
      const ue = [];
      if (Z.status === "fulfilled" ? a(yp(Z.value)) : ue.push(`节点描述: ${String(Z.reason)}`), ne.status === "fulfilled") {
        const he = _p(ne.value);
        s(he);
        const ye = new URLSearchParams(window.location.search).get("workflowId"), xe = ye && he.some((er) => er.workflowId === ye) ? ye : (Me = he[0]) == null ? void 0 : Me.workflowId;
        xe && Ve(xe);
      } else ue.push(`工作流: ${String(ne.reason)}`);
      if (ee.status === "fulfilled") {
        const he = mp(ee.value);
        l(he);
        const ye = he.map((xe) => xe.id);
        u(ye), p((xe) => xe || ye[0] || "");
      } else ue.push(`资源: ${String(ee.reason)}`);
      O(ue);
      try {
        const he = await Ke.current.hubQuery("industrial/file-samples");
        w && Ar((he == null ? void 0 : he.data) ?? he ?? {});
      } catch {
      }
    }).finally(() => {
      w && m(!1);
    }), () => {
      w = !1;
    };
  }, []);
  const fe = Er(
    () => new Map(n.map((w) => [w.nodeTypeId, w])),
    [n]
  ), je = I.nodes.find((w) => w.id === R) ?? null, Ie = L((w) => {
    const k = w.filter(Boolean);
    b(k), Y(null), k.length && H(!0);
  }, []), Ye = L(async (w, k, Z) => {
    re(!0);
    try {
      return await We().api.hubCommand(w, k), r.success(Z), !0;
    } catch (ne) {
      return r.error(`${w} failed: ${ne instanceof Error ? ne.message : String(ne)}`), !1;
    } finally {
      re(!1);
    }
  }, [r]), Ve = L(async (w) => {
    try {
      const k = await e.hubQuery("industrial/workflow-definitions"), ne = (Ge(k) ?? []).find((he) => {
        const ye = he;
        return String((ye == null ? void 0 : ye.workflowId) ?? "") === w;
      }), ee = ne === void 0 ? { ...Et(w), name: w } : Xu(ne), ue = ip(ee);
      $(ue), T.current = [], V.current = [], q((he) => he + 1), y(Number(ue.layout.lookbackDays ?? 1) || 1);
      const Me = ee.nodes.map((he) => /^n(\d+)$/.exec(he.id)).filter(Boolean).reduce((he, ye) => Math.max(he, Number(ye[1])), 0);
      ge.current = Me + 1, b([]), Y(null), cr(null), H(!1), F([]), J(!1);
    } catch (k) {
      r.error(`加载工作流失败: ${k instanceof Error ? k.message : String(k)}`);
    }
  }, [e, r]);
  ke(() => {
    I.workflowId && F(Qu(I, fe, new Set(c.map((w) => w.id))));
  }, [fe, I, c]);
  const Ae = L(async () => {
    try {
      const w = Nv(await e.hubQuery("industrial/execution"));
      if (w === null) return;
      cr(w);
    } catch {
    }
  }, [e]), te = L(async () => {
    var Z;
    const w = new Set(I.resourceReferences ?? []);
    for (const ne of I.nodes)
      for (const ee of ["resourceId", "targetResourceId"]) {
        const ue = (Z = ne.config) == null ? void 0 : Z[ee];
        typeof ue == "string" && ue.trim() && w.add(ue.trim());
      }
    const k = {
      ...I,
      trigger: de.current,
      resourceReferences: [...w],
      layout: { ...I.layout, lookbackDays: g }
    };
    await Ye("industrial/save-workflow", k, "已保存") && ($(k), J(!1));
  }, [Ye, I, g]), De = L(async () => {
    if (P) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await Ye("industrial/publish-workflow", { workflowId: I.workflowId }, "已发布") && await Ae();
  }, [Ye, I.workflowId, P, r, Ae]), Or = L(async () => {
    if (P) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await Ye(
      "industrial/run-workflow",
      { workflowId: I.workflowId, resourceId: d },
      "采集已启动"
    ) && await Ae();
  }, [Ye, I.workflowId, P, r, Ae, d]), ve = L((w) => {
    w !== I && (T.current.length >= 50 && T.current.shift(), T.current.push(I), V.current = [], q((k) => k + 1), $(w), J(!0));
  }, [I]), Fe = L(() => {
    const w = T.current.pop();
    w && (V.current.push(I), $(w), J(!0), q((k) => k + 1));
  }, [I]), fr = L(() => {
    const w = V.current.pop();
    w && (T.current.push(I), $(w), J(!0), q((k) => k + 1));
  }, [I]), Je = L(() => {
    if (N) {
      const w = I.edges.findIndex((k) => fp(k) === N);
      w >= 0 && ve(an(I, w)), Y(null);
      return;
    }
    B.length && (ve(B.reduce((w, k) => nn(w, k), I)), Ie([]));
  }, [ve, I, Ie, N, B]), Nr = L((w) => {
    const k = w === "duplicate" ? I.nodes.filter((ee) => B.includes(ee.id)) : _e.current;
    if (!k.length) return;
    let Z = I;
    const ne = [];
    for (const ee of k) {
      const ue = or(fe, ee.type);
      if (!ue) continue;
      const Me = `n${ge.current++}`, he = ru(Z, ee.x + 40, ee.y + 40);
      Z = { ...Z, nodes: [
        ...Z.nodes,
        { ...tn(ue, Me, he.x, he.y), config: { ...ee.config } }
      ] }, ne.push(Me);
    }
    ne.length && (ve(Z), Ie(ne));
  }, [fe, ve, I, Ie, B]);
  ke(() => {
    const w = (k) => {
      const Z = k.target;
      if (Z && /INPUT|TEXTAREA|SELECT/.test(Z.tagName)) return;
      const ne = k.key.toLowerCase(), ee = k.ctrlKey || k.metaKey;
      if (ee && ne === "z") {
        k.preventDefault(), k.shiftKey ? fr() : Fe();
        return;
      }
      if (ee && ne === "y") {
        k.preventDefault(), fr();
        return;
      }
      if (k.key === "Escape") {
        Ie([]), Y(null);
        return;
      }
      if (k.key === "Delete" || k.key === "Backspace") {
        k.preventDefault(), Je();
        return;
      }
      if (ee && ne === "a") {
        k.preventDefault(), Ie(I.nodes.map((ue) => ue.id));
        return;
      }
      if (ee && ne === "c") {
        _e.current = I.nodes.filter((ue) => B.includes(ue.id));
        return;
      }
      if (ee && ne === "d") {
        k.preventDefault(), Nr("duplicate");
        return;
      }
      if (ee && ne === "v") {
        k.preventDefault(), Nr("paste");
        return;
      }
      if (B.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(k.key)) {
        k.preventDefault();
        const ue = ee ? 10 : 1, Me = k.key === "ArrowLeft" ? -ue : k.key === "ArrowRight" ? ue : 0, he = k.key === "ArrowUp" ? -ue : k.key === "ArrowDown" ? ue : 0, ye = Object.fromEntries(I.nodes.filter((xe) => B.includes(xe.id)).map((xe) => [xe.id, { x: xe.x + Me, y: xe.y + he }]));
        ve(sn(I, ye));
      }
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [Nr, ve, I, Je, fr, Ie, B, Fe]);
  const Xe = L(() => {
    var k, Z;
    const w = Se == null ? void 0 : Se.nodes.find((ne) => !!ne.error || /fail|error|interrupted/i.test(ne.status ?? ""));
    if (!w) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!I.nodes.some((ne) => ne.id === w.nodeId)) {
      r.warning(`失败节点 ${w.nodeId} 不在当前工作流中`);
      return;
    }
    (Z = (k = W.current) == null ? void 0 : k.focusElement) == null || Z.call(k, w.nodeId), Ie([w.nodeId]), r.warning(w.error || `节点 ${w.nodeId} 运行失败`);
  }, [I.nodes, Se, r, Ie]), nr = L(() => {
    ve($1(I)), requestAnimationFrame(() => {
      var w, k;
      return (k = (w = W.current) == null ? void 0 : w.fitView) == null ? void 0 : k.call(w, { when: "always" });
    });
  }, [ve, I]), ze = L((w, k, Z) => {
    const ne = or(fe, w);
    if (!ne) return;
    const ee = `n${ge.current++}`, ue = ru(I, k, Z);
    ve({ ...I, nodes: [...I.nodes, tn(ne, ee, ue.x, ue.y)] }), Ie([ee]), F([]);
  }, [fe, ve, I, Ie]), Jt = L((w) => {
    const k = ge.current - 1;
    ze(w, 80 + k % 3 * 190, 80 + Math.floor(k / 3) * 130);
  }, [ze]), Dr = L((w, k) => {
    const Z = I.nodes.find((er) => er.id === w), ne = I.nodes.find((er) => er.id === k);
    if (!Z || !ne)
      return r.warning("连线失败：端点不在画布上"), null;
    const ee = or(fe, Z.type), ue = or(fe, ne.type);
    if (!ee || !ue) return null;
    let Me = Z, he = ne, ye = bt(ee, ue);
    if (!ye) {
      const er = bt(ue, ee);
      if (!er)
        return r.warning(`端口类型不兼容：${ee.name} → ${ue.name}`), null;
      Me = ne, he = Z, ye = er;
    }
    const xe = uv(I, {
      source: Me.id,
      sourcePort: ye.sourcePort,
      target: he.id,
      targetPort: ye.targetPort
    }, fe);
    return xe.issue ? (r.warning(`${xe.issue.code}: ${xe.issue.message}`), F((er) => [...er, xe.issue]), null) : xe.definition === I ? (r.info("这条连线已经存在"), null) : (ve(xe.definition), ye);
  }, [fe, ve, I, r]), Xt = L(() => {
    const w = Qu(I, fe, new Set(o));
    F(w), w.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${w.length} 个问题，见属性抽屉定位列表`), H(!0));
  }, [I, fe, o, r]), Jr = L((w) => {
    ve(nn(I, w)), B.includes(w) && Ie(B.filter((k) => k !== w));
  }, [ve, I, Ie, B]), Zt = L((w) => {
    const k = I.nodes.find((ue) => ue.id === w);
    if (!k) return;
    const Z = or(fe, k.type);
    if (!Z) return;
    const ne = `n${ge.current++}`, ee = ru(I, k.x + 40, k.y + 40);
    ve({ ...I, nodes: [
      ...I.nodes,
      { ...tn(Z, ne, ee.x, ee.y), config: { ...k.config } }
    ] }), Ie([ne]);
  }, [fe, ve, I, Ie]), vt = L((w) => {
    const k = I.edges.findIndex((Z) => `e:${Z.source}:${Z.sourcePort}>${Z.target}:${Z.targetPort}` === w);
    k >= 0 && ve(an(I, k));
  }, [ve, I]), oe = L((w, k) => {
    const Z = I.nodes.find((ye) => ye.id === k.source), ne = I.nodes.find((ye) => ye.id === k.target), ee = Z && or(fe, Z.type), ue = ne && or(fe, ne.type);
    if (!ee || !ue) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let Me = k;
    const he = bt(ee, ue);
    if (he)
      Me = { ...k, sourcePort: he.sourcePort, targetPort: he.targetPort };
    else {
      const ye = bt(ue, ee);
      if (!ye) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      Me = {
        source: k.target,
        sourcePort: ye.sourcePort,
        target: k.source,
        targetPort: ye.targetPort
      };
    }
    if (I.edges.some((ye, xe) => xe !== w && gp(ye, Me))) {
      r.info("这条连线已经存在");
      return;
    }
    ve({
      ...I,
      edges: I.edges.map((ye, xe) => xe === w ? Me : ye)
    });
  }, [fe, ve, I, r]), Ze = L(() => {
    if (B.length < 2) return;
    const w = I.nodes.find((k) => k.id === R);
    w && ve(sn(
      I,
      Object.fromEntries(B.map((k) => [k, { x: w.x, y: w.y }]))
    ));
  }, [ve, I, R, B]), we = L(() => {
    const w = {
      ...I,
      trigger: de.current,
      resourceReferences: I.resourceReferences ?? [],
      layout: { ...I.layout, lookbackDays: g }
    }, k = URL.createObjectURL(new Blob(
      [JSON.stringify(w, null, 2)],
      { type: "application/json" }
    )), Z = document.createElement("a");
    Z.href = k, Z.download = `${I.workflowId || "workflow"}.json`, Z.click(), URL.revokeObjectURL(k), r.success("设计图 JSON 已导出");
  }, [g, I, r]), Re = L(async (w) => {
    if (w)
      try {
        const k = ip(Xu(JSON.parse(await w.text())));
        de.current = k.trigger, $(k), T.current = [], V.current = [], q((Z) => Z + 1), y(Number(k.layout.lookbackDays ?? 1) || 1), Ie([]), Y(null), F([]), J(!0), r.success("设计图已导入，请检查后保存");
      } catch (k) {
        r.error(`图导入失败: ${k instanceof Error ? k.message : String(k)}`);
      }
  }, [r, Ie]);
  return v ? /* @__PURE__ */ f(lp, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ E("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ E(L1, { className: "industrial-header", children: [
      /* @__PURE__ */ E("div", { className: "industrial-title", children: [
        /* @__PURE__ */ f(z.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ f(z.Text, { type: "secondary", children: I.name || I.workflowId }),
        P && /* @__PURE__ */ f(tr, { color: "orange", children: "未保存" }),
        Se && /* @__PURE__ */ f(tr, { color: Se.error ? "error" : "success", children: Se.status })
      ] }),
      /* @__PURE__ */ E("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": ie,
            onClick: () => j((w) => !w),
            children: ie ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => H((w) => !w),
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
            disabled: T.current.length === 0,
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
            onClick: Ze,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(Se != null && Se.nodes.some((w) => !!w.error || /fail|error|interrupted/i.test(w.status ?? ""))),
            onClick: Xe,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ f(D, { size: "small", "data-testid": "designer-auto-layout", onClick: nr, children: "自动布局" }),
        /* @__PURE__ */ f(D, { size: "small", "data-testid": "designer-export", onClick: we, children: "导出图" }),
        /* @__PURE__ */ f(D, { size: "small", "data-testid": "designer-import", onClick: () => {
          var w;
          return (w = Ee.current) == null ? void 0 : w.click();
        }, children: "导入图" }),
        /* @__PURE__ */ f(
          "input",
          {
            ref: Ee,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (w) => {
              var k;
              Re((k = w.target.files) == null ? void 0 : k[0]), w.target.value = "";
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
              var w, k;
              return (k = (w = W.current) == null ? void 0 : w.fitView) == null ? void 0 : k.call(w, { when: "always" });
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
              var w, k;
              return (k = (w = W.current) == null ? void 0 : w.fitCenter) == null ? void 0 : k.call(w);
            },
            children: "居中"
          }
        ),
        /* @__PURE__ */ f("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ E(Q, { size: 4, children: [
          /* @__PURE__ */ f(D, { size: "small", loading: X, onClick: () => void te(), children: "保存" }),
          /* @__PURE__ */ f(D, { size: "small", onClick: Xt, children: "校验" }),
          /* @__PURE__ */ f(D, { size: "small", loading: X, onClick: () => void De(), children: "发布" }),
          /* @__PURE__ */ f(D, { size: "small", type: "primary", loading: X, onClick: () => void Or(), children: "运行" })
        ] }),
        /* @__PURE__ */ E(
          "select",
          {
            className: "industrial-resource-select",
            "aria-label": "运行资源",
            value: d,
            onChange: (w) => p(w.target.value),
            children: [
              /* @__PURE__ */ f("option", { value: "", children: "运行资源" }),
              o.map((w) => /* @__PURE__ */ f("option", { value: w, children: w }, w))
            ]
          }
        ),
        /* @__PURE__ */ f(
          ut,
          {
            className: "industrial-backfill-input",
            size: "small",
            min: 1,
            max: 365,
            value: g,
            onChange: (w) => {
              y(Number(w) || 1), J(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ E(j1, { className: `industrial-body${ie ? "" : " industrial-body--collapsed"}`, children: [
      ie ? /* @__PURE__ */ E("aside", { className: "industrial-palette", children: [
        i.length > 0 && /* @__PURE__ */ f(
          Ce,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: I.workflowId,
            placeholder: "选择工作流",
            onChange: (w) => void Ve(w),
            options: i.map((w) => ({ value: w.workflowId, label: w.name }))
          }
        ),
        /* @__PURE__ */ f(sv, { descriptors: n, loading: !1, onAdd: Jt })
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
          iv,
          {
            definition: I,
            catalog: fe,
            selectedId: R,
            selectedIds: B,
            execution: Se,
            onSelect: (w) => Ie(w ? [w] : []),
            onDropNode: ze,
            onCreateEdge: Dr,
            onPositions: (w) => ve(sn(I, w)),
            onSelectIds: (w) => Ie(w),
            onGraphReady: (w) => {
              W.current = w;
            },
            onSelectEdge: (w) => Y(w),
            onDeleteNodeById: Jr,
            onDuplicateNode: Zt,
            onDeleteEdgeById: vt
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ E(
      Jg,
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
                  Be,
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
                        render: (w, k) => k.error ?? (k.samples.length > 0 ? k.samples.join(", ") : "—")
                      }
                    ]
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ f(
            bv,
            {
              node: je,
              descriptor: je ? or(fe, je.type) ?? null : null,
              nodes: I.nodes,
              edges: I.edges,
              catalog: fe,
              resources: c,
              issues: U,
              onApplyConfig: (w) => {
                R && ve(cv(I, R, w));
              },
              onDeleteNode: () => {
                R && ve(nn(I, R)), Ie([]);
              },
              onDeleteEdge: (w) => ve(an(I, w)),
              onCreateEdge: (w, k) => void Dr(w, k),
              onUpdateEdge: oe,
              onCreateResource: () => {
                var w;
                return (w = e.navigate) == null ? void 0 : w.call(e, "/industrial/resources");
              },
              selectedEdgeId: N,
              sampleLines: je ? Br[String(((vr = je.config) == null ? void 0 : vr.resourceId) ?? ((hr = je.config) == null ? void 0 : hr.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (w) => Ie([w])
            }
          )
        ]
      }
    ),
    Gr && /* @__PURE__ */ f(
      $v,
      {
        open: Gr,
        onClose: () => dr(!1),
        trigger: I.trigger,
        resourceIds: o,
        workflowId: I.workflowId,
        ctx: e,
        onSave: (w) => {
          de.current = w, ve({ ...I, trigger: w });
        }
      }
    ),
    Cr && /* @__PURE__ */ f(
      jv,
      {
        open: Cr,
        onClose: () => sr(!1),
        ctx: e,
        workflowId: I.workflowId,
        resourceId: d,
        lookbackDays: g
      }
    )
  ] });
}
function z1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(!1), [s, o] = C(""), [u, c] = C(null), [l, d] = C(!1), p = L(async () => {
    try {
      n(_p(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (v) {
      c(v instanceof Error ? v.message : String(v));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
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
        ...Et(O),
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
      Be,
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
      kr,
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
const Xr = {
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
}, B1 = [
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
}, sp = {
  sqlserver: { table: "IndustrialRecords" },
  ftp: { port: "21", root: "/" },
  postgresql: { port: "5432" },
  mysql: { port: "3306" }
};
function G1(e) {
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
function U1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C(Xr), [l, d] = C(!1), [p, g] = C(null), [y, v] = C(!1), m = L(async () => {
    try {
      const [b, R, N] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(Rv(b)), i(wp(R)), o(Tv(N));
    } catch (b) {
      g(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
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
      provider: qt[b.type] ?? b.provider,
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
        provider: qt[u.type] ?? "manual",
        config: G1(u),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: u.credentialId || null,
        enabled: u.enabled
      }), o((R) => R.filter((N) => N.resourceId !== b)), d(!1), c(Xr), await m();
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
  return /* @__PURE__ */ E(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(Q, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ E(Q, { children: [
        /* @__PURE__ */ f(D, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ f(D, { type: "primary", onClick: () => {
          const b = sp[Xr.type] ?? {};
          c({ ...Xr, ...b, provider: qt[Xr.type] ?? "manual" }), d(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    p && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: p }),
    /* @__PURE__ */ f(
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
            render: (b, R) => {
              const N = B.get(R.id);
              return N ? /* @__PURE__ */ f(z.Text, { type: N.ok ? "success" : "danger", children: N.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (b, R) => /* @__PURE__ */ E(Q, { size: 4, children: [
              /* @__PURE__ */ f(D, { size: "small", onClick: () => void I(R.id), children: "测试连接" }),
              /* @__PURE__ */ f(D, { size: "small", onClick: () => S(R), children: "编辑" }),
              /* @__PURE__ */ f(D, { size: "small", danger: !0, onClick: () => void $(R.id), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      kr,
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
          /* @__PURE__ */ f(Q, { wrap: !0, children: B1.map((b) => /* @__PURE__ */ f(
            D,
            {
              size: "small",
              type: u.type === b.value ? "primary" : "default",
              onClick: () => {
                const R = sp[b.value] ?? {};
                c({
                  ...u,
                  type: b.value,
                  provider: qt[b.value] ?? "manual",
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
              Ce,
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
              Kr,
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
            Ce,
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
              Kr,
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
function K1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(tu), [s, o] = C(!1), [u, c] = C(""), [l, d] = C(""), [p, g] = C(tu[0]), [y, v] = C(""), [m, S] = C(""), [O, I] = C(""), [$, B] = C(""), [b, R] = C(""), [N, Y] = C(!1), [U, F] = C(null), [X, re] = C(!1), ie = L(async () => {
    try {
      n(wp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const q = await r.hubQuery("industrial/credential-types"), T = Array.isArray(q) ? q : Array.isArray(q == null ? void 0 : q.data) ? q.data : [];
      T.length && i(T.map((V) => V.kind));
    } catch (q) {
      F(q instanceof Error ? q.message : String(q));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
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
  return /* @__PURE__ */ E(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(Q, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ f(D, { type: "primary", onClick: se, children: "新建凭证" })
    ] }),
    U && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: U }),
    /* @__PURE__ */ f(
      Be,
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
            render: (q, T) => /* @__PURE__ */ E(Q, { children: [
              /* @__PURE__ */ f(D, { size: "small", onClick: () => H(T), children: "轮换" }),
              /* @__PURE__ */ f(D, { size: "small", danger: !0, onClick: () => void A(T), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      kr,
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
            Ce,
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
          ) : /* @__PURE__ */ E(xr, { children: [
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
const op = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function V1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [u, c] = C(null), [l, d] = C(null), [p, g] = C(!1), y = L(async () => {
    try {
      const m = Ov(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/execution-center"));
      n(m.runs), i(m.deliveries);
    } catch (m) {
      c(m instanceof Error ? m.message : String(m));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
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
      Be,
      {
        rowKey: "id",
        dataSource: s ? t.filter((m) => m.workflowId === s) : t,
        pagination: !1,
        title: () => "采集运行",
        columns: [
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", render: (m) => /* @__PURE__ */ f(tr, { color: op(m), children: m }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (m) => m ?? "—" },
          { title: "错误", dataIndex: "error", render: (m) => m ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Be,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        title: () => "交付目标",
        columns: [
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (m) => /* @__PURE__ */ f(tr, { color: op(m), children: m }) },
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
function H1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(null), s = L(async () => {
    try {
      n(Av(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-details")));
    } catch (u) {
      i(u instanceof Error ? u.message : String(u));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
    s();
  }, [s]);
  const o = (u) => /* @__PURE__ */ f(
    Be,
    {
      rowKey: "id",
      dataSource: u.deliveries,
      pagination: !1,
      size: "small",
      columns: [
        { title: "目标", dataIndex: "targetId" },
        { title: "状态", dataIndex: "status", render: (c) => /* @__PURE__ */ f(tr, { children: c }) },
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
      Be,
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
  const r = Ge(e);
  return Array.isArray(r) ? r : [];
}, W1 = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function Q1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C(null), [l, d] = C(""), [p, g] = C(""), [y, v] = C(), [m, S] = C(""), [O, I] = C(!0), [$, B] = C(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [b, R] = C(null), N = L(async () => {
    try {
      n(nu(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), i(nu(await r.hubQuery("industrial/resources"))), o(nu(await r.hubQuery("industrial/credentials")));
    } catch (j) {
      R(j instanceof Error ? j.message : String(j));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
    N();
  }, [N]);
  const Y = L(() => {
    c({ id: W1(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), d(""), g(""), v(void 0), S(""), I(!0), R(null);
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
  }, [r, y, u, p, O, m, N, l]), X = L(async (j) => {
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
      Be,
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
              Kr,
              {
                "aria-label": `设备 ${se.name} 启用`,
                checked: j,
                onChange: (H) => void re(se, H)
              }
            )
          },
          { title: "操作", key: "actions", render: (j, se) => /* @__PURE__ */ E(Q, { children: [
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
            /* @__PURE__ */ f(D, { size: "small", danger: !0, onClick: () => void X(se), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ f(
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
            render: (j, se) => /* @__PURE__ */ f(
              Ce,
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
      kr,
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
            Ce,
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
const Y1 = ["filesystem.local", "filesystem.unc"], J1 = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql"];
function X1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C(""), [u, c] = C(""), [l, d] = C("csv"), [p, g] = C([]), [y, v] = C(null), [m, S] = C(!1);
  ke(() => {
    (async () => {
      try {
        n(mp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"))), i(yp(await r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes")));
      } catch (b) {
        v(b instanceof Error ? b.message : String(b));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const O = t.filter((b) => Y1.includes(b.type)), I = t.filter((b) => J1.some((R) => b.type === R.split(".")[1])), $ = Er(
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
      const N = `quick-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`, U = `industrial.${t.find((P) => P.id === u).type}`, F = `industrial.reader.${l}`, X = (P, J, A, q, T) => ({ id: P, type: J, config: T, x: A, y: q }), re = (P, J) => {
        var T, V;
        const A = $.get(j[P]), q = $.get(j[J]);
        return {
          source: P,
          sourcePort: ((T = A.outputs[0]) == null ? void 0 : T.name) ?? "output",
          target: J,
          targetPort: ((V = q.inputs[0]) == null ? void 0 : V.name) ?? "input"
        };
      }, ie = [
        X("src", U, 80, 120, { resourceId: u }),
        X("read", F, 280, 120, {}),
        ...p.map((P, J) => X(
          `sink${J + 1}`,
          `industrial.sink.${t.find((A) => A.id === P).type}`,
          500,
          80 + J * 120,
          { targetResourceId: P }
        ))
      ], j = Object.fromEntries(ie.map((P) => [P.id, P.type])), se = [re("src", "read"), ...p.map((P, J) => re("read", `sink${J + 1}`))], H = {
        ...Et(N),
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
        Ce,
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
        Ce,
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
const Z1 = (e) => {
  const r = Ge(e);
  return Array.isArray(r) ? r : [];
}, eI = () => ({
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
function rI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(null), [s, o] = C(""), [u, c] = C(""), [l, d] = C(""), [p, g] = C(""), [y, v] = C("0"), [m, S] = C(""), [O, I] = C(""), [$, B] = C(""), [b, R] = C(""), [N, Y] = C(null), [U, F] = C(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [X, re] = C(null), ie = L(async () => {
    try {
      n(Z1(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (P) {
      re(P instanceof Error ? P.message : String(P));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
    ie();
  }, [ie]);
  const j = L((P) => {
    const J = P ? { ...P } : eI();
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
          const [V, W] = T.split("=").map((_e) => _e == null ? void 0 : _e.trim());
          V && W && (P[V] = W);
        }
        const J = l.split(/\r?\n/).map((T) => T.split("|")).filter((T) => T.length >= 3 && T[0].trim() && T[1].trim() && T[2].trim()).map((T, V) => {
          var _e;
          const W = T[1].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(W);
          } catch (Ee) {
            throw new Error(`元数据规则第 ${V + 1} 行正则无效：${Ee instanceof Error ? Ee.message : String(Ee)}`);
          }
          return {
            from: T[0].trim(),
            pattern: W,
            key: T[2].trim(),
            required: ((_e = T[3]) == null ? void 0 : _e.trim()) !== "false"
          };
        }), A = {};
        for (const T of O.split(/[,;]/)) {
          const [V, W] = T.split("=").map((_e) => _e == null ? void 0 : _e.trim());
          V && W && (A[V] = W);
        }
        const q = $.split(/\r?\n/).map((T) => T.split("|")).filter((T) => T.length >= 2 && T[0].trim() && T[1].trim()).map((T, V) => {
          var _e;
          const W = T[0].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(W);
          } catch (Ee) {
            throw new Error(`内容元数据规则第 ${V + 1} 行正则无效：${Ee instanceof Error ? Ee.message : String(Ee)}`);
          }
          return { pattern: W, key: T[1].trim(), required: ((_e = T[2]) == null ? void 0 : _e.trim()) !== "false" };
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
          const [T, V] = q.split("=").map((W) => W == null ? void 0 : W.trim());
          T && V && (P[T] = V);
        }
        const J = $.split(/\r?\n/).map((q) => q.split("|")).filter((q) => q.length >= 2 && q[0].trim() && q[1].trim()).map((q) => {
          var V;
          const T = q[0].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(T);
          } catch (W) {
            throw new Error(`内容元数据规则正则无效：${W instanceof Error ? W.message : String(W)}`);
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
      Be,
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
      kr,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => i(null),
        onOk: () => void se(),
        children: a && /* @__PURE__ */ E(Q, { direction: "vertical", style: { width: "100%" }, children: [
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
            Kr,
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
            Kr,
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
              Be,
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
const Zr = (e) => {
  const r = Ge(e);
  return Array.isArray(r) ? r : [];
}, tI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
});
function nI({ block: e, ctx: r }) {
  var Lu, ju, Fu, zu, Bu, Gu, Uu;
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C([]), [l, d] = C([]), [p, g] = C([]), [y, v] = C([]), [m, S] = C(), [O, I] = C(1), [$, B] = C("resource-{machine}"), [b, R] = C([]), [N, Y] = C(""), [U, F] = C(""), [X, re] = C(null), [ie, j] = C(""), [se, H] = C(""), [P, J] = C(null), [A, q] = C("manual"), [T, V] = C(""), [W, _e] = C(""), [Ee, Se] = C(""), [cr, Br] = C(""), [Ar, Gr] = C(""), [dr, Cr] = C(""), [sr, ge] = C(null), [Ke, de] = C(null), [fe, je] = C(null), [Ie, Ye] = C(1), [Ve, Ae] = C(""), [te, De] = C(null), [Or, ve] = C(""), [Fe, fr] = C(""), [Je, Nr] = C(), [Xe, nr] = C(), [ze, Jt] = C(), [Dr, Xt] = C(""), [Jr, Zt] = C("machine maintenance"), [vt, oe] = C(null), [Ze, we] = C(!1), Re = L(async () => {
    try {
      n(Zr(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/bindings")));
      const h = Zr(await r.hubQuery("industrial/machines"));
      i(h), g((x) => x.filter((K) => h.some((me) => me.id === K))), o(Zr(await r.hubQuery("industrial/file-profiles"))), c(Zr(await r.hubQuery("industrial/workflows"))), d(Zr(await r.hubQuery("industrial/resources")));
      try {
        J(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
    Re();
  }, [Re]), ke(() => {
    const h = new URLSearchParams(window.location.search).get("machineId");
    h && g((x) => x.includes(h) ? x : [...x, h]);
  }, []);
  const vr = (h, x) => `${h}:${x}`, hr = Er(
    () => p.flatMap((h) => y.map((x) => vr(h, x))),
    [p, y]
  ), w = Er(
    () => new Set(dr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean)),
    [dr]
  ), k = Er(
    () => new Set(hr.filter((h) => !w.has(h))),
    [hr, w]
  ), Z = Er(
    () => [...new Set(a.map((h) => h.group).filter(Boolean))].sort(),
    [a]
  ), ne = Er(
    () => a.filter((h) => p.includes(h.id) && (!Fe || h.group === Fe)),
    [Fe, p, a]
  ), ee = L((h) => {
    const x = [...w].filter((me) => !hr.includes(me)), K = hr.filter((me) => !h.has(me));
    Cr([.../* @__PURE__ */ new Set([...x, ...K])].join(","));
  }, [hr, w]), ue = L((h, x) => {
    const K = new Set(k), me = vr(h, x);
    K.has(me) ? K.delete(me) : K.add(me), ee(K);
  }, [k, ee]), Me = L(() => {
    if (!Je || !Xe || Je === Xe) return;
    const h = new Set(k);
    for (const x of y)
      k.has(vr(Je, x)) ? h.add(vr(Xe, x)) : h.delete(vr(Xe, x));
    ee(h);
  }, [Je, Xe, y, k, ee]), he = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, ye = L((h) => {
    De({ ...h }), ve(Object.entries(h.parameters ?? {}).map(([x, K]) => `${x}=${K}`).join(";")), oe(null);
  }, []), xe = L(async () => {
    var h, x, K, me, He;
    if (te) {
      we(!0), oe(null);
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
          timezone: ((He = (me = te.trigger) == null ? void 0 : me.config) == null ? void 0 : He.timezone) ?? null,
          parameters: Object.fromEntries(Or.split(";").map((le) => le.split("=")).filter((le) => le.length === 2 && le[0].trim() && le[1].trim()).map((le) => [le[0].trim(), le[1].trim()])),
          enabled: te.enabled
        }), De(null), await Re();
      } catch (le) {
        oe(le instanceof Error ? le.message : String(le));
      } finally {
        we(!1);
      }
    }
  }, [Or, r, te, Re]), er = L(async (h) => {
    if (!ze || !/^\d{4}-\d{2}-\d{2}$/.test(Dr)) {
      oe("请选择绑定并输入 yyyy-MM-dd 日期");
      return;
    }
    we(!0), oe(null);
    try {
      await r.hubCommand(h, {
        bindingId: ze,
        date: Dr,
        reason: Jr
      }), await Re();
    } catch (x) {
      oe(x instanceof Error ? x.message : String(x));
    } finally {
      we(!1);
    }
  }, [r, Re, ze, Dr, Jr]), Du = () => {
    if (A !== "schedule") return null;
    const h = T.trim().split(/\s+/).filter(Boolean);
    if (h.length < 5 || h.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      W.trim() && new Intl.DateTimeFormat("en-US", { timeZone: W.trim() });
    } catch {
      return `无效的时区：${W}`;
    }
    return null;
  }, yt = L(() => ({
    machineIds: p,
    fileProfileIds: y,
    workflowId: m,
    workflowVersion: O,
    sourceResourcePattern: $,
    targetResourceIds: b,
    triggerKind: A,
    cron: T || null,
    timezone: W || null,
    parameters: Object.fromEntries(Ar.split(";").map((h) => h.split("=")).filter((h) => h.length === 2 && h[0].trim() && h[1].trim()).map((h) => [h[0].trim(), h[1].trim()])),
    exclusions: dr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean),
    // Explicit relation set: only checked matrix cells become bindings.
    combinations: [...k].map((h) => {
      const [x, K] = h.split(":");
      return { machineId: x, fileProfileId: K };
    })
  }), [
    T,
    dr,
    p,
    y,
    Ar,
    k,
    $,
    b,
    W,
    A,
    O,
    m
  ]), mt = L(async (h) => {
    const x = he();
    await r.hubCommand("industrial/preview-combinations", { ...h, requestId: x });
    const K = await r.hubQuery(`industrial/preview-result/${x}`);
    return ge(K), K;
  }, [r]), jg = L(async () => {
    var K, me, He;
    if (!m || p.length === 0 || y.length === 0 || b.length === 0) {
      oe("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const h = Du();
    if (h) {
      oe(h);
      return;
    }
    const x = yt();
    we(!0), oe(null);
    try {
      const le = await mt(x);
      if ((((K = le == null ? void 0 : le.errors) == null ? void 0 : K.length) ?? 0) > 0 || (((me = le == null ? void 0 : le.missing) == null ? void 0 : me.length) ?? 0) > 0 || (((He = le == null ? void 0 : le.conflicts) == null ? void 0 : He.length) ?? 0) > 0) {
        oe("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((le == null ? void 0 : le.create) ?? 0) === 0) {
        oe("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      await r.hubCommand("industrial/create-combinations", x), await Re();
    } catch (le) {
      oe(le instanceof Error ? le.message : String(le));
    } finally {
      we(!1);
    }
  }, [yt, r, Re, p, y, mt, b, m]), Fg = L(async (h, x) => {
    we(!0), oe(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: h.id, enabled: x }), await Re();
    } catch (K) {
      oe(K instanceof Error ? K.message : String(K));
    } finally {
      we(!1);
    }
  }, [r, Re]), Mu = L(async (h, x) => {
    we(!0), oe(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: h.id,
        lookbackDays: x
      }), J(await r.hubQuery("industrial/binding-status"));
    } catch (K) {
      oe(K instanceof Error ? K.message : String(K));
    } finally {
      we(!1);
    }
  }, [r]), zg = L(async () => {
    we(!0), oe(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: Ee }), Se(""), await Re();
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [r, Re, Ee]), Bg = L(async () => {
    we(!0), oe(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: cr }), Br(""), await Re();
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [r, Re, cr]), en = L(async (h, x) => {
    if (x) {
      we(!0), oe(null);
      try {
        const K = h === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${h}`;
        await r.hubCommand(K, { xlsx: await tI(x) }), await Re();
      } catch (K) {
        oe(K instanceof Error ? K.message : String(K));
      } finally {
        we(!1);
      }
    }
  }, [r, Re]), Gg = L(async () => {
    const h = Du();
    if (h) {
      oe(h);
      return;
    }
    we(!0), oe(null);
    try {
      await mt(yt());
    } catch (x) {
      oe(x instanceof Error ? x.message : String(x));
    } finally {
      we(!1);
    }
  }, [yt, mt]), Ug = L(async () => {
    we(!0), oe(null);
    try {
      const h = he();
      await r.hubCommand("industrial/preview-import", { csv: cr, requestId: h }), de(await r.hubQuery(`industrial/preview-result/${h}`));
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [r, cr]), Kg = L(async () => {
    we(!0), oe(null);
    try {
      const h = t.filter((x) => x.workflowId === m).map((x) => x.id);
      await r.hubCommand("industrial/upgrade-binding-version", { ids: h, version: Ie }), await Re();
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [t, r, Re, Ie, m]), Vg = L(async () => {
    we(!0), oe(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: N }), Y(""), await Re();
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [r, N, Re]), Hg = L(async () => {
    oe(null);
    try {
      const h = await r.hubQuery("industrial/export-config"), x = (h == null ? void 0 : h.data) ?? h, K = JSON.stringify(x, null, 2);
      F(K), re(x);
      const me = new Blob([K], { type: "application/json" }), He = window.URL.createObjectURL(me), le = document.createElement("a");
      le.href = He, le.download = `gocordis-industrial-config-v${(x == null ? void 0 : x.formatVersion) ?? 1}.json`, le.click(), window.URL.revokeObjectURL(He);
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    }
  }, [r]), $u = (h) => {
    const x = {};
    for (const K of h.split(/[\n,;]/)) {
      const [me, He] = K.split("=").map((le) => le == null ? void 0 : le.trim());
      me && He && (x[me] = He);
    }
    return x;
  }, Wg = L(async (h) => {
    if (h) {
      oe(null);
      try {
        const x = await h.text();
        F(x), re(JSON.parse(x));
      } catch (x) {
        oe(x instanceof Error ? x.message : String(x));
      }
    }
  }, []), Qg = L(async () => {
    we(!0), oe(null), je(null);
    try {
      const h = JSON.parse(U), x = $u(ie), K = $u(se);
      Object.keys(x).length > 0 && (h.resourceMap = { ...h.resourceMap ?? {}, ...x }), Object.keys(K).length > 0 && (h.credentialMap = { ...h.credentialMap ?? {}, ...K });
      const me = he();
      await r.hubCommand("industrial/import-config", { ...h, requestId: me }), je(await r.hubQuery(`industrial/preview-result/${me}`)), await Re();
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [r, se, Re, U, ie]);
  return /* @__PURE__ */ E(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "采集任务绑定" }),
    vt && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: vt }),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "1. 选择采集配置" }),
    /* @__PURE__ */ E(Q, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Ce,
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
        Ce,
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
        Ce,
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
    /* @__PURE__ */ E(Q, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Ce,
        {
          "aria-label": "维护绑定",
          allowClear: !0,
          placeholder: "选择绑定以管理业务日期",
          value: ze,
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
          value: Jr,
          onChange: (h) => Zt(h.target.value)
        }
      ),
      /* @__PURE__ */ f(
        D,
        {
          size: "small",
          loading: Ze,
          onClick: () => void er("industrial/mark-date-maintenance"),
          children: "标记维护日"
        }
      ),
      /* @__PURE__ */ f(
        D,
        {
          size: "small",
          loading: Ze,
          onClick: () => void er("industrial/reopen-date"),
          children: "重开日期"
        }
      )
    ] }),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "2. 设备 × 格式关系（显式组合）" }),
    /* @__PURE__ */ f(z.Text, { type: "secondary", children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
    /* @__PURE__ */ E(Q, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Ce,
        {
          "aria-label": "设备分组筛选",
          allowClear: !0,
          placeholder: "全部设备分组",
          value: Fe || void 0,
          style: { width: 200 },
          onChange: (h) => fr(h ?? ""),
          options: Z.map((h) => ({ value: h, label: h }))
        }
      ),
      /* @__PURE__ */ f(D, { size: "small", disabled: !Fe, onClick: () => fr(""), children: "清除分组" }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => ee(new Set(hr)), children: "全选关系" }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => ee(/* @__PURE__ */ new Set()), children: "清空关系" }),
      /* @__PURE__ */ f(
        Ce,
        {
          "aria-label": "复制来源设备",
          allowClear: !0,
          placeholder: "复制来源设备",
          value: Je,
          onChange: (h) => Nr(h),
          options: p.map((h) => {
            var x;
            return { value: h, label: ((x = a.find((K) => K.id === h)) == null ? void 0 : x.name) ?? h };
          })
        }
      ),
      /* @__PURE__ */ f(
        Ce,
        {
          "aria-label": "复制目标设备",
          allowClear: !0,
          placeholder: "复制目标设备",
          value: Xe,
          onChange: (h) => nr(h),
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
          disabled: !Je || !Xe || Je === Xe,
          onClick: Me,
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
      /* @__PURE__ */ f("tbody", { children: ne.map((h) => /* @__PURE__ */ E("tr", { "data-testid": `relation-row-${h.id}`, children: [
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
          var He;
          const K = vr(h.id, x), me = k.has(K);
          return /* @__PURE__ */ f("td", { style: { textAlign: "center", padding: 4 }, children: /* @__PURE__ */ f(
            "input",
            {
              type: "checkbox",
              "aria-label": `${h.name} 使用 ${((He = s.find((le) => le.id === x)) == null ? void 0 : He.name) ?? x}`,
              checked: me,
              onChange: () => ue(h.id, x)
            }
          ) }, x);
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
          ut,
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
            value: Ar,
            onChange: (h) => Gr(h.target.value)
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "例外规则",
            placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
            value: dr,
            onChange: (h) => Cr(h.target.value)
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "4. 预览并创建" }),
    /* @__PURE__ */ E(Q, { wrap: !0, children: [
      /* @__PURE__ */ f(D, { size: "small", onClick: () => g(a.map((h) => h.id)), children: "全选机台" }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => v(s.map((h) => h.id)), children: "全选文件配置" }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => {
        Cr([...w].filter((h) => !hr.includes(h)).join(",")), g([]), v([]);
      }, children: "清空范围" })
    ] }),
    /* @__PURE__ */ E(Q, { wrap: !0, children: [
      /* @__PURE__ */ f(D, { type: "primary", loading: Ze, onClick: () => void jg(), children: "生成绑定" }),
      /* @__PURE__ */ f(D, { loading: Ze, onClick: () => void Gg(), children: "预览绑定" }),
      /* @__PURE__ */ f(D, { loading: Ze, onClick: () => void Ug(), children: "预览导入" })
    ] }),
    sr && /* @__PURE__ */ f(
      $e,
      {
        type: "info",
        showIcon: !0,
        "data-testid": "binding-preview-report",
        message: `批量预览：${sr.total} 组合，创建 ${sr.create}`,
        description: `冲突 ${((Lu = sr.conflicts) == null ? void 0 : Lu.length) ?? 0}；缺失 ${((ju = sr.missing) == null ? void 0 : ju.length) ?? 0}；错误 ${((Fu = sr.errors) == null ? void 0 : Fu.length) ?? 0}`
      }
    ),
    Ke && /* @__PURE__ */ f(
      $e,
      {
        type: (zu = Ke.errors) != null && zu.length ? "warning" : "success",
        showIcon: !0,
        "data-testid": "import-preview-report",
        message: `导入预览：${Ke.valid ?? 0}/${Ke.total ?? 0} 行有效`,
        description: (Ke.errors ?? []).map((h, x) => /* @__PURE__ */ E("div", { "data-testid": `import-error-row-${h.row}`, children: [
          "第 ",
          h.row,
          " 行：",
          h.message
        ] }, x))
      }
    ),
    /* @__PURE__ */ E(Q, { wrap: !0, children: [
      /* @__PURE__ */ f(
        ut,
        {
          "aria-label": "升级到模板版本",
          min: 1,
          value: Ie,
          onChange: (h) => Ye(Number(h) || 1)
        }
      ),
      /* @__PURE__ */ f(D, { loading: Ze, onClick: () => void Kg(), children: "升级当前工作流绑定版本" })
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
    /* @__PURE__ */ f(D, { loading: Ze, onClick: () => void Vg(), children: "导入机台" }),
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
      /* @__PURE__ */ f(D, { loading: Ze, onClick: () => void zg(), children: "导入文件配置" }),
      /* @__PURE__ */ f(
        G.TextArea,
        {
          "aria-label": "绑定 CSV",
          rows: 3,
          value: cr,
          placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
          onChange: (h) => Br(h.target.value)
        }
      ),
      /* @__PURE__ */ f(D, { loading: Ze, onClick: () => void Bg(), children: "导入采集绑定" }),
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
      /* @__PURE__ */ E(Q, { wrap: !0, children: [
        /* @__PURE__ */ f(D, { onClick: () => void Hg(), children: "导出配置" }),
        /* @__PURE__ */ f(D, { loading: Ze, onClick: () => void Qg(), children: "导入配置" }),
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
                return void Wg((x = h.target.files) == null ? void 0 : x[0]);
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
          description: X.dependencies.map((h, x) => /* @__PURE__ */ E("div", { children: [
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
      ((Bu = P == null ? void 0 : P.runs) == null ? void 0 : Bu.length) ?? 0,
      " 次运行， 失败交付 ",
      ((P == null ? void 0 : P.deliveries) ?? []).filter((h) => h.status === "Failed").length,
      " 条（不按绑定归属拆分）"
    ] }),
    /* @__PURE__ */ f(
      G,
      {
        "aria-label": "绑定筛选",
        placeholder: "按绑定名称/ID筛选",
        value: Ve,
        onChange: (h) => Ae(h.target.value)
      }
    ),
    /* @__PURE__ */ f(
      Be,
      {
        rowKey: "id",
        dataSource: t.filter((h) => {
          const x = Ve.trim().toLocaleLowerCase();
          return x ? [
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
          ].some((K) => String(K ?? "").toLocaleLowerCase().includes(x)) : !0;
        }),
        pagination: { pageSize: 20 },
        columns: [
          { title: "绑定", dataIndex: "name" },
          { title: "机台", dataIndex: "machineId" },
          { title: "文件配置", dataIndex: "fileProfileId" },
          { title: "模板版本", dataIndex: "workflowVersion" },
          { title: "运行参数", key: "parameters", render: (h, x) => /* @__PURE__ */ f("span", { "data-testid": `binding-parameters-${x.id}`, children: Object.entries(x.parameters ?? {}).map(([K, me]) => `${K}=${me}`).join(";") || "—" }) },
          { title: "状态", dataIndex: "enabled", render: (h, x) => /* @__PURE__ */ E(Q, { children: [
            /* @__PURE__ */ f(D, { size: "small", onClick: () => ye(x), children: "编辑" }),
            /* @__PURE__ */ f(D, { size: "small", onClick: () => void Fg(x, !x.enabled), children: x.enabled ? "暂停" : "恢复" }),
            /* @__PURE__ */ f(D, { size: "small", onClick: () => void Mu(x, 7), children: "补采 7 天" }),
            /* @__PURE__ */ f(D, { size: "small", onClick: () => void Mu(x, 1), children: "运行" })
          ] }) },
          { title: "关联对象", key: "links", render: (h, x) => /* @__PURE__ */ E(Q, { size: 2, children: [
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
            const K = ((P == null ? void 0 : P.runs) ?? []).filter((me) => me.workflowId === x.workflowId);
            return /* @__PURE__ */ f(z.Text, { style: { fontSize: 11 }, children: K.length ? `最近运行 ${K[0].status}` : "暂无运行" });
          } }
        ]
      }
    ),
    /* @__PURE__ */ f(
      kr,
      {
        open: te !== null,
        title: "编辑采集绑定",
        okText: "保存绑定",
        cancelText: "取消",
        onCancel: () => De(null),
        onOk: () => void xe(),
        width: 720,
        confirmLoading: Ze,
        children: te && /* @__PURE__ */ E(Q, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "绑定名称",
              value: te.name ?? "",
              onChange: (h) => De({ ...te, name: h.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Ce,
            {
              "aria-label": "编辑工作流",
              value: te.workflowId || void 0,
              onChange: (h) => De({ ...te, workflowId: h }),
              options: u.map((h) => ({ value: h.workflowId, label: `${h.name} (v${h.version})` }))
            }
          ),
          /* @__PURE__ */ f(
            ut,
            {
              "aria-label": "编辑工作流版本",
              min: 1,
              value: Number(te.workflowVersion) || 1,
              onChange: (h) => De({
                ...te,
                workflowVersion: Number(h) || 1
              })
            }
          ),
          /* @__PURE__ */ f(
            Ce,
            {
              "aria-label": "编辑机台",
              value: te.machineId || void 0,
              options: a.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => De({ ...te, machineId: h })
            }
          ),
          /* @__PURE__ */ f(
            Ce,
            {
              "aria-label": "编辑文件格式",
              value: te.fileProfileId || void 0,
              options: s.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => De({ ...te, fileProfileId: h })
            }
          ),
          /* @__PURE__ */ f(
            Ce,
            {
              "aria-label": "编辑来源资源",
              value: te.sourceResourceId || void 0,
              options: l.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => De({ ...te, sourceResourceId: h })
            }
          ),
          /* @__PURE__ */ f(
            Ce,
            {
              "aria-label": "编辑目标资源",
              mode: "multiple",
              value: te.targetResourceIds ?? [],
              options: l.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => De({ ...te, targetResourceIds: h })
            }
          ),
          /* @__PURE__ */ f(
            Ce,
            {
              "aria-label": "编辑触发策略",
              value: ((Gu = te.trigger) == null ? void 0 : Gu.kind) ?? "manual",
              onChange: (h) => De({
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
              value: ((Uu = te.trigger) == null ? void 0 : Uu.cron) ?? "",
              placeholder: "定时策略的 cron",
              onChange: (h) => De({
                ...te,
                trigger: { ...te.trigger, cron: h.target.value || null }
              })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "编辑运行参数",
              value: Or,
              placeholder: "key=value;key2=value2",
              onChange: (h) => ve(h.target.value)
            }
          )
        ] })
      }
    )
  ] });
}
const aI = `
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
function iI(e) {
  Yg(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = aI, document.head.appendChild(r));
  const t = ({ ctx: i }) => au(F1, { ctx: i });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (i, s) => {
    const o = ({ block: u, ctx: c }) => au(s, { block: u, ctx: c });
    return o.displayName = i, e.blocks.register(i, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", z1),
    n("industrial-resource-console", U1),
    n("industrial-credential-console", K1),
    n("industrial-execution-center", V1),
    n("industrial-file-details", H1),
    n("industrial-machine-console", Q1),
    n("industrial-collection-wizard", X1),
    n("industrial-file-profiles", rI),
    n("industrial-binding-console", nI)
  ];
  return () => {
    for (const i of a) i == null || i();
    r == null || r.remove();
  };
}
export {
  Fv as g,
  iI as r
};
