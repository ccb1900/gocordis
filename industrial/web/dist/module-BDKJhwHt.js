let et = null;
function pv(e) {
  et = e;
}
function Qe() {
  if (!et && typeof globalThis < "u" && (et = globalThis.__CORDIS_CONSOLE ?? null), !et)
    throw new Error("[industrial-designer] console facade is not available");
  return et;
}
const f = (...e) => Qe().jsxRuntime.jsx(...e), q = (...e) => Qe().jsxRuntime.jsxs(...e), Er = (e) => Qe().jsxRuntime.jsx(Qe().jsxRuntime.Fragment, e), iu = (...e) => Qe().React.createElement(...e), L = (...e) => Qe().React.useCallback(...e), Pe = (...e) => Qe().React.useEffect(...e), qr = (...e) => Qe().React.useMemo(...e), je = (...e) => Qe().React.useRef(...e), C = (...e) => Qe().React.useState(...e), Ce = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, s) => a == null ? void 0 : a[s], Qe().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return iu(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, Le = Ce("Alert"), D = Ce("Button"), il = Ce("Divider"), gv = Ce("Drawer"), Cp = Ce("Empty"), su = Object.assign(Ce("Form"), {
  Item: Ce("Form.Item"),
  useForm: (...e) => Qe().antd.Form.useForm(...e)
}), G = Object.assign(Ce("Input"), {
  Number: Ce("InputNumber"),
  TextArea: Ce("Input.TextArea"),
  Password: Ce("Input.Password")
}), Gr = Ce("InputNumber"), vv = Object.assign(Ce("Layout"), {
  Header: Ce("Layout.Header"),
  Content: Ce("Layout.Content")
}), vr = Ce("Modal"), Te = Ce("Select"), V = Ce("Space"), qp = Ce("Spin"), Kr = Ce("Switch"), Fe = Ce("Table"), er = Ce("Tag"), F = Object.assign(Ce("Typography"), {
  Title: Ce("Typography.Title"),
  Text: Ce("Typography.Text"),
  Paragraph: Ce("Typography.Paragraph")
}), yv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = Qe().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), Sp = 148, Ep = 46, sl = {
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
}, ol = (e) => sl[e] ?? sl[e.split(".")[0]] ?? "#4d6bfe";
function xp(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function mv(e, r = /* @__PURE__ */ new Map(), t, n) {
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
          fill: ol(u),
          stroke: s.has(i.id) ? "#ff4d4f" : c ? "#111111" : ol(u),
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
      id: xp(i),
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
const rt = 20;
function Rp(e, r) {
  const t = r != null && r.length ? new Set(r) : new Set(Object.keys(e)), n = /* @__PURE__ */ new Set(), a = Object.keys(e);
  for (let s = 0; s < a.length; s++)
    for (let i = s + 1; i < a.length; i++) {
      if (!t.has(a[s]) && !t.has(a[i])) continue;
      const o = e[a[s]], u = e[a[i]];
      o.x === u.x && n.add(`x=${o.x}`), o.y === u.y && n.add(`y=${o.y}`);
    }
  return [...n];
}
function ou(e, r, t) {
  const n = t && t.length > 0 ? new Set(t) : null, a = {};
  for (const s of e.nodes) {
    if (!r.has(s.id) || n && !n.has(s.id)) continue;
    const i = s.style.x, o = s.style.y;
    typeof i == "number" && typeof o == "number" && (a[s.id] = {
      x: Math.round(i / rt) * rt,
      y: Math.round(o / rt) * rt
    });
  }
  return a;
}
function bv(e, r) {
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
        size: [Sp, Ep],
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
    behaviors: Tp()
  };
}
const _v = "__industrial_drag_target__", wv = "__industrial_connect_source__", tn = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, ul = (e, r) => {
  var l, d;
  if (r.targetType !== "node" || !((l = r.target) != null && l.id)) return !1;
  const t = ((d = e.gestureOrigin) == null ? void 0 : d.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((p) => String(p.id) === n), s = a == null ? void 0 : a.style;
  if (typeof (s == null ? void 0 : s.x) != "number" || typeof s.y != "number") return !1;
  const [i, o] = e.graph.getCanvasByClient([t.x, t.y]), u = Math.abs(i - s.x), c = Math.abs(o - s.y);
  return Math.abs(u - Sp / 2) <= 14 && c <= Ep / 2 + 10;
};
function Tp(e = {}) {
  const r = e.connectionState ?? { armed: !1 }, t = (n) => {
    var c, l, d;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const s = Array.isArray(n) ? n : n ? [String(n)] : void 0, i = a.getNodeData().map((p) => ({
      id: String(p.id),
      data: p.data ?? {},
      style: p.style ?? {}
    })), o = ou(
      { nodes: i },
      ((c = e.allowedIds) == null ? void 0 : c.call(e)) ?? /* @__PURE__ */ new Set(),
      s
    );
    e.onPositions(o);
    const u = ou(
      { nodes: i },
      ((l = e.allowedIds) == null ? void 0 : l.call(e)) ?? /* @__PURE__ */ new Set()
    );
    (d = e.onAlign) == null || d.call(e, Rp(u, s));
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
      enable: (n) => n.targetType === "canvas" || tn(e, n),
      range: 0.9
    },
    {
      type: "drag-element",
      state: _v,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !ul(e, n) && !tn(e, n),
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
      state: wv,
      enable: (n) => tn(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : ul(e, n) ? (r.armed = !0, !0) : !1,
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
const Iv = (e) => {
  var t;
  const r = e;
  return (r == null ? void 0 : r.targetType) === "node" ? (t = r.target) == null ? void 0 : t.id : void 0;
};
function Cv(e) {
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
  } = e, m = je(null), A = je(null), k = je(!1), w = je(!1), $ = je({ armed: !1 }), B = je(null), [b, x] = C(null), [N, Y] = C([]), U = je({ onSelect: i, onDropNode: o, onCreateEdge: u, onPositions: c });
  U.current = { onSelect: i, onDropNode: o, onCreateEdge: u, onPositions: c, onSelectIds: l, onSelectEdge: p };
  const z = a.length ? a : n ? [n] : [], ee = qr(
    () => mv(r, t, z, s),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, s]
  ), ae = je(ee);
  ae.current = ee;
  const ue = je(/* @__PURE__ */ new Set());
  ue.current = new Set(r.nodes.map((W) => W.id)), Pe(() => {
    const W = (O) => {
      O.code === "Space" && !O.repeat && (w.current = !0);
    }, P = (O) => {
      O.code === "Space" && (w.current = !1);
    }, X = () => {
      w.current = !1;
    };
    return window.addEventListener("keydown", W), window.addEventListener("keyup", P), window.addEventListener("blur", X), () => {
      window.removeEventListener("keydown", W), window.removeEventListener("keyup", P), window.removeEventListener("blur", X);
    };
  }, []), Pe(() => {
    const W = m.current;
    if (!W || k.current) return;
    let P = !1;
    return import("./esm-CQeGdPld.js").then(({ Graph: X }) => {
      if (P || !m.current || k.current) return;
      const O = bv(ae.current, W), S = new X({
        ...O,
        behaviors: Tp({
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
          isPanModifier: () => w.current,
          gestureOrigin: () => B.current,
          connectionState: $.current,
          allowedIds: () => ue.current,
          onPositions: (R) => U.current.onPositions(R),
          onAlign: (R) => Y((H) => R.length > 0 ? R : H),
          onSelectIds: (R) => l == null ? void 0 : l(R),
          onCreateEdge: (R, H) => U.current.onCreateEdge(R, H)
        })
      });
      S.on("node:click", (R) => {
        const H = Iv(R);
        H && U.current.onSelect(H);
      }), S.on("edge:click", (R) => {
        var Q, we, qe;
        const H = R;
        (qe = (we = U.current).onSelectEdge) == null || qe.call(we, ((Q = H.target) == null ? void 0 : Q.id) ?? null);
      }), S.on("node:contextmenu", (R) => {
        var Q, we, qe;
        const H = R;
        (Q = H.target) != null && Q.id && x({
          x: ((we = H.client) == null ? void 0 : we.x) ?? 0,
          y: ((qe = H.client) == null ? void 0 : qe.y) ?? 0,
          type: "node",
          id: H.target.id
        });
      }), S.on("edge:contextmenu", (R) => {
        var Q, we, qe;
        const H = R;
        (Q = H.target) != null && Q.id && x({
          x: ((we = H.client) == null ? void 0 : we.x) ?? 0,
          y: ((qe = H.client) == null ? void 0 : qe.y) ?? 0,
          type: "edge",
          id: H.target.id
        });
      }), S.on("canvas:click", () => U.current.onSelect(null)), S.on("pointerdown", (R) => {
        const H = R;
        B.current = H.client ? { x: H.client.x, y: H.client.y } : null;
      }), S.on("pointerup", () => {
        queueMicrotask(() => {
          $.current.armed = !1, B.current = null;
        });
      }), A.current = S, W.__industrialGraph = S, d == null || d(S), k.current = !0, S.render();
    }), () => {
      P = !0;
    };
  }, []), Pe(() => {
    const W = A.current;
    !W || !k.current || (W.setData(ee), W.draw());
  }, [ee]), Pe(() => () => {
    var W;
    (W = A.current) == null || W.destroy(), A.current = null, k.current = !1;
  }, []);
  const j = () => {
    const W = A.current;
    if (!W) return;
    const P = W.getNodeData().map((S) => ({
      id: String(S.id),
      data: S.data ?? {},
      style: S.style ?? {}
    })), X = ou({ nodes: P }, ue.current);
    U.current.onPositions(X);
    const O = Rp(X);
    Y(O.length > 0 ? O : ["已对齐到网格"]);
  };
  return /* @__PURE__ */ f("div", { className: "industrial-canvas-wrap", children: /* @__PURE__ */ q("div", { className: "industrial-graph", children: [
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
          const X = A.current, O = m.current;
          if (!X || !O) return;
          const S = O.getBoundingClientRect(), R = X.getCanvasByViewport([
            W.clientX - S.left,
            W.clientY - S.top
          ]);
          U.current.onDropNode(P, R[0], R[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    b && /* @__PURE__ */ f("div", { className: "industrial-context-menu", style: { left: b.x, top: b.y }, children: b.type === "node" ? /* @__PURE__ */ q(Er, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        y == null || y(b.id), x(null);
      }, children: "复制节点" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        g == null || g(b.id), x(null);
      }, children: "删除节点" })
    ] }) : /* @__PURE__ */ q(Er, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        p == null || p(b.id), x(null);
      }, children: "编辑连线" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        v == null || v(b.id), x(null);
      }, children: "删除连线" })
    ] }) }),
    N.length > 0 && /* @__PURE__ */ q("div", { className: "industrial-align-guide", "data-testid": "align-guide", children: [
      "已对齐 ",
      N.join(" · ")
    ] }),
    /* @__PURE__ */ q("div", { className: "industrial-graph-hint", children: [
      "红色节点=最近运行失败 · Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ f("button", { type: "button", "data-testid": "designer-snap", onClick: j, children: "对齐到网格" })
    ] })
  ] }) });
}
function qv({ descriptors: e, loading: r, error: t, onAdd: n }) {
  const a = /* @__PURE__ */ new Map();
  for (const i of e) {
    const o = i.category.split(".")[0] || "General", u = a.get(o) ?? [];
    u.push(i), a.set(o, u);
  }
  const s = (i, o) => {
    i.dataTransfer.setData("application/x-industrial-node", o.nodeTypeId), i.dataTransfer.setData("text/plain", o.nodeTypeId), i.dataTransfer.effectAllowed = "copy";
  };
  return /* @__PURE__ */ q("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ f(F.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ f(F.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ f(qp, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ f(F.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ f(Cp, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([i, o]) => /* @__PURE__ */ q("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ f(F.Text, { strong: !0, style: { fontSize: 12 }, children: i }),
      o.map((u) => /* @__PURE__ */ q(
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
            /* @__PURE__ */ q("div", { className: "industrial-palette-node-meta", children: [
              /* @__PURE__ */ f(er, { bordered: !1, color: "blue", children: u.version }),
              /* @__PURE__ */ f(F.Text, { type: "secondary", style: { fontSize: 11 }, children: u.nodeTypeId })
            ] }),
            /* @__PURE__ */ q("div", { className: "industrial-palette-node-ports", children: [
              u.inputs.map((c) => /* @__PURE__ */ q(er, { bordered: !1, color: "default", children: [
                "in ",
                c.name,
                ": ",
                c.type
              ] }, `in-${c.name}`)),
              u.outputs.map((c) => /* @__PURE__ */ q(er, { bordered: !1, color: "green", children: [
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
const St = (e = "daily-collection") => ({
  workflowId: e,
  name: e,
  version: 1,
  nodes: [],
  edges: [],
  trigger: { kind: "manual", cron: null, eventName: null, config: {} },
  resourceReferences: [],
  layout: {}
});
function Sv(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function nn(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: Sv(e), x: t, y: n };
}
function ir(e, r) {
  return e.get(r);
}
function Et(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function hu(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function bt(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (hu(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const Ve = (e, r, t) => ({ path: e, code: r, message: t });
function kp(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function Ev(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((l) => l.id === r.source), s = e.nodes.find((l) => l.id === r.target);
  if (!a || !s)
    return { definition: e, issue: Ve(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((l) => kp(l, r)))
    return { definition: e };
  const i = ir(t, a.type), o = ir(t, s.type);
  if (!i || !o)
    return { definition: e, issue: Ve(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const u = Et(i, r.sourcePort, "outputs"), c = Et(o, r.targetPort, "inputs");
  return !u || !c ? { definition: e, issue: Ve(n, "PORT_MISSING", "declared port does not exist") } : hu(u.type, c.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: Ve(
      n,
      "PORT_TYPE_INCOMPATIBLE",
      `${u.type} → ${c.type} is not a legal connection`
    )
  };
}
function an(e, r) {
  return {
    ...e,
    nodes: e.nodes.filter((t) => t.id !== r),
    edges: e.edges.filter((t) => t.source !== r && t.target !== r)
  };
}
function sn(e, r) {
  return { ...e, edges: e.edges.filter((t, n) => n !== r) };
}
function xv(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function Rv(e, r, t) {
  return {
    ...e,
    nodes: e.nodes.map((n) => n.id === r ? { ...n, config: t } : n)
  };
}
function on(e, r) {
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
function Tv(e) {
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
function ll(e, r, t) {
  const n = [];
  e.workflowId.trim() || n.push(Ve("workflow", "INVALID_IDENTITY", "workflowId is required")), e.version < 1 && n.push(Ve("workflow", "INVALID_VERSION", "version must be positive"));
  const a = /* @__PURE__ */ new Map();
  for (const o of e.nodes)
    a.has(o.id) && n.push(Ve(`nodes.${o.id}`, "DUPLICATE_NODE_ID", `duplicate node '${o.id}'`)), a.set(o.id, o);
  const s = /* @__PURE__ */ new Map();
  for (const o of e.nodes) {
    const u = ir(r, o.type);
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
    const g = Et(d, o.sourcePort, "outputs"), y = Et(p, o.targetPort, "inputs");
    if (!g || !y) {
      n.push(Ve(`edges.${u}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    hu(g.type, y.type) || n.push(Ve(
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
  const i = Tv(e);
  return i && n.push(Ve(`nodes.${i[0]}`, "GRAPH_CYCLE", `cycle: ${i.join(" → ")}`)), n;
}
const uu = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function kv(e) {
  const r = uu(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function Pp(e) {
  return e.format === "resource" ? "resource" : Array.isArray(e.enum) && e.enum.length > 0 ? "enum" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "boolean" : e.type === "array" && uu(e.items).type === "string" ? "string-list" : e.type === "object" && uu(e.additionalProperties).type === "string" ? "key-value" : e.type === "object" || e.type === "array" ? "json" : "text";
}
function lu(e) {
  return e === null || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, r]) => r != null && typeof r != "object").map(([r, t]) => ({ key: r, value: String(t) }));
}
function cl(e) {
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
function Pv(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const [n, a] of Object.entries(e))
    if (Pp(a) === "key-value")
      for (const s of lu(r[n]))
        s.key.trim() && t.add(s.key.trim());
  return [...t];
}
function Av({
  value: e,
  onChange: r,
  valueOptions: t,
  keyTitle: n = "目标字段",
  valueTitle: a = "来源字段",
  testId: s
}) {
  const i = JSON.stringify(e ?? {}), [o, u] = C(() => lu(e)), [c, l] = C(i);
  Pe(() => {
    i !== c && (u(lu(e)), l(i));
  }, [i, c, e]);
  const d = (g) => {
    u(g), r == null || r(cl(g).record);
  }, { duplicateKeys: p } = cl(o);
  return /* @__PURE__ */ q("div", { "data-testid": s, className: "industrial-kv-editor", children: [
    o.map((g, y) => /* @__PURE__ */ q("div", { className: "industrial-kv-row", children: [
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
        Te,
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
    p.length > 0 && /* @__PURE__ */ q(F.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      p.join("、")
    ] })
  ] });
}
function Ov({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(_t(e)), [s, i] = C(() => _t(e)), [o, u] = C(a);
  Pe(() => {
    a !== o && (i(_t(e)), u(a));
  }, [a, o, e]);
  const c = (l) => {
    i(l), r == null || r(_t(l));
  };
  return /* @__PURE__ */ q("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ f("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((l) => /* @__PURE__ */ f("option", { value: l }, l)) }),
    s.map((l, d) => /* @__PURE__ */ q("div", { className: "industrial-list-row", children: [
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
        D,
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
    /* @__PURE__ */ f(D, { size: "small", type: "dashed", block: !0, onClick: () => c([...s, ""]), children: "添加字段" }),
    s.length === 0 && /* @__PURE__ */ f(F.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function Nv({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = C(t), [s, i] = C(null);
  Pe(() => {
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
  return /* @__PURE__ */ q("div", { children: [
    /* @__PURE__ */ f(G.TextArea, { rows: 5, value: n, onChange: (u) => o(u.target.value) }),
    s && /* @__PURE__ */ f(F.Text, { type: "danger", style: { fontSize: 11 }, children: s })
  ] });
}
function Dv({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: s }) {
  const i = t.filter((u) => u.enabled !== !1 && (!n || u.type === n)).map((u) => ({
    value: u.id,
    label: `${u.name} (${u.type})`
  })), o = t.find((u) => u.id === e);
  return /* @__PURE__ */ q("div", { children: [
    /* @__PURE__ */ q(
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
    o && /* @__PURE__ */ q(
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
    /* @__PURE__ */ f(D, { type: "link", size: "small", "data-testid": "resource-picker-create", onClick: s, children: "新建资源" })
  ] });
}
function Mv({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: s, config: i, onCreateResource: o }) {
  let u, c = "value";
  switch (Pp(r)) {
    case "resource":
      u = /* @__PURE__ */ f(
        Dv,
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
        Te,
        {
          allowClear: !0,
          options: (r.enum ?? []).map((l) => ({ label: String(l), value: l }))
        }
      );
      break;
    case "number":
      u = /* @__PURE__ */ f(Gr, { style: { width: "100%" } });
      break;
    case "boolean":
      u = /* @__PURE__ */ f(Kr, {}), c = "checked";
      break;
    case "key-value":
      u = /* @__PURE__ */ f(
        Av,
        {
          testId: `field-${e}`,
          valueOptions: kv(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      u = /* @__PURE__ */ f(Ov, { testId: `field-${e}`, suggestions: Pv(s, i) });
      break;
    case "json":
      u = /* @__PURE__ */ f(Nv, {});
      break;
    default:
      u = /* @__PURE__ */ f(G, { placeholder: r.description });
      break;
  }
  return /* @__PURE__ */ f(
    su.Item,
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
function $v(e) {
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
  } = e, [A] = su.useForm(), [k, w] = C("{}"), [$, B] = C(null), [b, x] = C(), [N, Y] = C(), [U, z] = C(!1), [ee, ae] = C(!1);
  Pe(() => {
    A.setFieldsValue((r == null ? void 0 : r.config) ?? {}), w(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), B(null);
  }, [A, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const ue = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), j = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), le = () => {
    if (j.length > 0) {
      A.validateFields().then((O) => u(xv((r == null ? void 0 : r.config) ?? {}, O)));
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
  }, P = (r && !U ? a.map((O, S) => ({ edge: O, index: S })).filter(({ edge: O }) => O.source === r.id || O.target === r.id) : a.map((O, S) => ({ edge: O, index: S }))).map(({ edge: O, index: S }) => ({
    ...O,
    index: S,
    key: `${S}:${O.source}->${O.target}`
  })), X = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (O, S) => /* @__PURE__ */ f(
        "select",
        {
          "aria-label": `连线 ${S.index} 起点节点`,
          value: S.source,
          onChange: (R) => p(S.index, { ...S, source: R.target.value }),
          children: n.map((R) => /* @__PURE__ */ f("option", { value: R.id, children: R.id }, R.id))
        }
      )
    },
    {
      title: "终点节点",
      key: "reconnect-target",
      width: 108,
      render: (O, S) => /* @__PURE__ */ f(
        "select",
        {
          "aria-label": `连线 ${S.index} 终点节点`,
          value: S.target,
          onChange: (R) => p(S.index, { ...S, target: R.target.value }),
          children: n.map((R) => /* @__PURE__ */ f("option", { value: R.id, children: R.id }, R.id))
        }
      )
    },
    {
      title: "端口",
      key: "ports",
      render: (O, S) => {
        const R = s.get(S.source), H = s.get(S.target);
        return /* @__PURE__ */ q("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ f(
            Te,
            {
              size: "small",
              value: S.sourcePort,
              style: { width: 110 },
              onChange: (Q) => p(S.index, { ...S, sourcePort: Q }),
              options: ((R == null ? void 0 : R.outputs) ?? []).map((Q) => ({ label: `${Q.name} (${Q.type})`, value: Q.name }))
            }
          ),
          /* @__PURE__ */ f(
            Te,
            {
              size: "small",
              value: S.targetPort,
              style: { width: 110 },
              onChange: (Q) => p(S.index, { ...S, targetPort: Q }),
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
      render: (O, S) => /* @__PURE__ */ f(D, { danger: !0, size: "small", type: "text", onClick: () => l(S.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ q("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ f(Cp, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ q(Er, { children: [
      /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ f(F.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ f(F.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ q(V, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ f(er, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ q(er, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((O) => /* @__PURE__ */ q(er, { color: O.required ? "red" : "default", children: [
          "输入 ",
          O.name,
          " · ",
          O.type
        ] }, `in-${O.name}`)),
        t == null ? void 0 : t.outputs.map((O) => /* @__PURE__ */ q(er, { color: "green", children: [
          "输出 ",
          O.name,
          " · ",
          O.type
        ] }, `out-${O.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && m && m.length > 0 && /* @__PURE__ */ q(Er, { children: [
        /* @__PURE__ */ f(F.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ f("pre", { className: "industrial-sample-preview", children: m.join(`
`) })
      ] }),
      /* @__PURE__ */ f(su, { form: A, layout: "vertical", size: "small", style: { marginTop: 12 }, children: j.map(([O, S]) => /* @__PURE__ */ f(
        Mv,
        {
          name: O,
          schema: S,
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
      /* @__PURE__ */ f(D, { type: "link", size: "small", onClick: () => ae((O) => !O), children: ee ? "收起高级配置" : "高级配置" }),
      ee && /* @__PURE__ */ q(Er, { children: [
        /* @__PURE__ */ f(F.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ f(
          G.TextArea,
          {
            rows: 8,
            value: k,
            style: { marginTop: 6 },
            onChange: (O) => w(O.target.value)
          }
        ),
        $ && /* @__PURE__ */ f(F.Text, { type: "danger", style: { fontSize: 12 }, children: $ }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ q(F.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ f(D, { type: "primary", block: !0, onClick: le, children: "应用配置" }),
      /* @__PURE__ */ f(D, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: c, children: "删除节点" })
    ] }),
    v && (() => {
      const O = a.findIndex((R) => `e:${R.source}:${R.sourcePort}>${R.target}:${R.targetPort}` === v);
      if (O < 0) return null;
      const S = a[O];
      return /* @__PURE__ */ f(
        Le,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${S.source}.${S.sourcePort} → ${S.target}.${S.targetPort}`,
          description: /* @__PURE__ */ f(D, { size: "small", danger: !0, onClick: () => l(O), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ q(il, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      P.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ f(D, { type: "link", size: "small", onClick: () => z((O) => !O), children: U ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ q(V, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ q(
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
      /* @__PURE__ */ q(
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
    a.length === 0 ? /* @__PURE__ */ f(F.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ f(Fe, { size: "small", columns: X, dataSource: P, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ q(Er, { children: [
      /* @__PURE__ */ q(il, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((O, S) => /* @__PURE__ */ q("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ f(er, { color: "red", children: O.code }),
        /* @__PURE__ */ q(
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
      ] }, `${O.path}-${S}`))
    ] })
  ] });
}
const Lv = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class jv extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const ve = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, Me = (e) => Array.isArray(e) ? e : [], M = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", ke = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, I = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function Ue(e) {
  const r = ve(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new jv(`${r.code}: ${r.message}`);
  return e;
}
function Fv(e) {
  const r = M(e).trim().toLowerCase();
  return Lv.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function zv(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = ve(e), t = M(I(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: Fv(I(r, "type", "portType", "dataType")),
    required: I(r, "required", "isRequired") === !0
  } : null;
}
function dl(e) {
  const r = Me(e).map(zv).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const Bv = (e) => {
  const r = ve(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function Gv(e) {
  const r = ve(e), t = M(I(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: M(I(r, "name", "title"), t),
    description: M(I(r, "description", "desc")),
    category: M(I(r, "category", "group"), "General"),
    icon: M(I(r, "icon"), "AppstoreOutlined"),
    version: M(I(r, "version"), "1.0.0"),
    inputs: dl(I(r, "inputs", "inputPorts", "input_ports")),
    outputs: dl(I(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: Bv(I(r, "configurationSchema", "configSchema", "schema")),
    activityType: M(I(r, "activityType", "activity_type")),
    dependencies: Me(I(r, "dependencies")).map((n) => M(n)).filter(Boolean)
  } : null;
}
function Ap(e) {
  const r = Ue(e), t = Array.isArray(r) ? r : Me(I(ve(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(Gv).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function Op(e) {
  const r = Ue(e), t = Array.isArray(r) ? r : Me(I(ve(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const s = ve(a), i = M(I(s, "id")).trim();
    return !i || n.has(i) ? null : (n.add(i), {
      id: i,
      name: M(I(s, "name"), i),
      type: M(I(s, "type"), "unknown"),
      enabled: s.enabled !== !1,
      credentialId: typeof s.credentialId == "string" ? s.credentialId : null,
      credentialName: typeof s.credentialName == "string" ? s.credentialName : null
    });
  }).filter((a) => a !== null);
}
function Np(e) {
  const r = ve(e), t = M(I(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: M(I(r, "name", "title"), t),
    version: ke(I(r, "version"), 1)
  } : null;
}
function Dp(e) {
  const r = Ue(e);
  return (Array.isArray(r) ? r : Me(I(ve(r), "workflows", "items"))).map(Np).filter((n) => n !== null);
}
function xt(e) {
  const r = ve(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function Uv(e) {
  const r = ve(e), t = M(I(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = ve(I(r, "position", "layout"));
  return {
    id: t,
    type: M(I(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: xt(I(r, "config", "configuration")),
    x: ke(I(r, "x") ?? I(n, "x"), 0),
    y: ke(I(r, "y") ?? I(n, "y"), 0)
  };
}
function Kv(e) {
  const r = ve(e), t = M(I(r, "source", "from", "sourceId")).trim(), n = M(I(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: M(I(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: M(I(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function fl(e) {
  const r = Ue(e), t = ve(r), n = Np(t) ?? { workflowId: "", name: "", version: 1 }, a = Me(I(t, "nodes")).map(Uv).filter((u) => u !== null), s = Me(I(t, "edges")).map(Kv).filter((u) => u !== null), i = ve(I(t, "trigger")), o = {
    kind: M(I(i, "kind", "type"), "manual"),
    cron: I(i, "cron") === void 0 ? null : M(i.cron),
    eventName: I(i, "eventName", "event_name") === void 0 ? null : M(I(i, "eventName", "event_name")),
    config: xt(I(i, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: s,
    trigger: o,
    resourceReferences: Me(I(t, "resourceReferences", "resource_references")).map((u) => M(u)).filter(Boolean),
    layout: xt(I(t, "layout"))
  };
}
const Ur = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function Vv(e) {
  const r = Ue(e);
  return (Array.isArray(r) ? r : Me(I(ve(r), "resources", "items"))).map((n) => {
    const a = ve(n), s = I(a, "credentialId", "credential_id");
    return {
      id: M(I(a, "id"), "—"),
      name: M(I(a, "name"), "—"),
      type: M(I(a, "type"), "—"),
      provider: M(I(a, "provider"), "—"),
      enabled: Ur(I(a, "enabled")),
      credentialId: s == null ? null : M(s),
      credentialName: I(a, "credentialName") == null ? null : M(I(a, "credentialName")),
      config: xt(I(a, "config", "configuration"))
    };
  });
}
function Mp(e) {
  const r = Ue(e);
  return (Array.isArray(r) ? r : Me(I(ve(r), "credentials", "items"))).map((n) => {
    const a = ve(n);
    return {
      id: M(I(a, "id"), "—"),
      name: M(I(a, "name"), "—"),
      kind: M(I(a, "kind"), "—"),
      version: ke(I(a, "version"))
    };
  });
}
function Hv(e) {
  const r = Ue(e);
  return (Array.isArray(r) ? r : Me(I(ve(r), "tests", "items"))).map((n) => {
    const a = ve(n);
    return {
      resourceId: M(I(a, "resourceId", "resource_id"), "—"),
      ok: Ur(I(a, "ok")),
      detail: M(I(a, "detail"), "")
    };
  });
}
const $p = (e) => {
  if (e == null) return null;
  const r = ve(e);
  return Object.keys(r).length === 0 ? null : {
    code: M(I(r, "code"), "OTHER"),
    message: M(I(r, "message"), ""),
    action: M(I(r, "action"), "")
  };
};
function Wv(e) {
  const r = Ue(e);
  return Me(I(ve(r), "triggers", "items")).map((n) => {
    const a = ve(n), s = (i) => I(a, i) == null ? null : M(I(a, i));
    return {
      workflowId: M(I(a, "workflowId", "workflow_id"), "—"),
      version: ke(I(a, "version")),
      kind: M(I(a, "kind"), "manual"),
      cron: s("cron"),
      eventName: s("eventName"),
      timezone: s("timezone"),
      resourceId: s("resourceId"),
      nextRun: s("nextRun"),
      lastStatus: s("lastStatus"),
      lastStartedAt: s("lastStartedAt"),
      lastFireStatus: s("lastFireStatus"),
      lastFireDueAt: s("lastFireDueAt"),
      lastFireAttempts: I(a, "lastFireAttempts") == null ? null : ke(I(a, "lastFireAttempts")),
      skippedFires: I(a, "skippedFires") == null ? null : ke(I(a, "skippedFires")),
      backlogTruncated: I(a, "backlogTruncated") == null ? null : I(a, "backlogTruncated") === !0,
      lastError: s("lastError")
    };
  });
}
function Qv(e) {
  if (e == null) return null;
  const r = Ue(e), t = ve(r);
  if (Object.keys(t).length === 0) return null;
  const n = Me(I(t, "files")).map((s) => {
    const i = ve(s);
    return {
      path: M(I(i, "path"), "—"),
      sourceDate: M(I(i, "sourceDate"), ""),
      inLedger: Ur(I(i, "inLedger")),
      expectedTargets: ke(I(i, "expectedTargets")),
      succeededTargets: ke(I(i, "succeededTargets")),
      incompleteTargets: ke(I(i, "incompleteTargets")),
      missingTargets: M(I(i, "missingTargets"), ""),
      wouldSkip: Ur(I(i, "wouldSkip")),
      wouldCollect: Ur(I(i, "wouldCollect")),
      duplicateRisk: Ur(I(i, "duplicateRisk"))
    };
  }), a = ve(I(t, "summary"));
  return {
    resourceId: M(I(t, "resourceId"), "—"),
    from: M(I(t, "from"), ""),
    to: M(I(t, "to"), ""),
    files: n,
    summary: {
      discovered: ke(I(a, "discovered")),
      alreadyComplete: ke(I(a, "alreadyComplete")),
      needsCollection: ke(I(a, "needsCollection")),
      duplicateRisk: ke(I(a, "duplicateRisk"))
    }
  };
}
function Yv(e) {
  const r = Ue(e);
  return (Array.isArray(r) ? r : Me(I(ve(r), "files", "items"))).map((n) => {
    const a = ve(n);
    return {
      id: M(I(a, "id"), "—"),
      collectionId: M(I(a, "collectionId", "runId"), ""),
      runId: M(I(a, "runId", "collectionId"), ""),
      path: M(I(a, "path"), "—"),
      identityKey: M(I(a, "identityKey"), ""),
      sourceResourceId: M(I(a, "sourceResourceId"), ""),
      length: ke(I(a, "length")),
      sourceDate: M(I(a, "sourceDate"), ""),
      collectedAt: M(I(a, "collectedAt"), ""),
      status: M(I(a, "status"), "—"),
      deliveries: Me(I(a, "deliveries")).map((s) => {
        const i = ve(s);
        return {
          id: M(I(i, "id"), "—"),
          collectionFileId: M(I(i, "collectionFileId"), ""),
          runId: M(I(i, "runId"), ""),
          collectionId: M(I(i, "collectionId", "runId"), ""),
          targetId: M(I(i, "targetId"), "—"),
          targetKind: M(I(i, "targetKind"), "record"),
          status: M(I(i, "status"), "—"),
          attempts: ke(I(i, "attempts")),
          records: ke(I(i, "records")),
          error: I(i, "error") == null ? null : M(I(i, "error")),
          accepted: ke(I(i, "accepted")),
          rejected: ke(I(i, "rejected")),
          warnings: ke(I(i, "warnings")),
          diagnosis: $p(I(i, "diagnosis"))
        };
      })
    };
  });
}
function Jv(e) {
  const r = Ue(e), t = ve(r), n = Me(I(t, "runs")).map((s) => {
    const i = ve(s);
    return {
      id: M(I(i, "id"), "—"),
      runId: M(I(i, "runId", "id"), "—"),
      collectionId: M(I(i, "collectionId", "id"), "—"),
      workflowId: M(I(i, "workflowId", "workflow_id"), "—"),
      status: M(I(i, "status"), "—"),
      startedAt: M(I(i, "startedAt", "started_at"), ""),
      finishedAt: I(i, "finishedAt", "finished_at") == null ? null : M(I(i, "finishedAt", "finished_at")),
      error: I(i, "error") == null ? null : M(I(i, "error"))
    };
  }), a = Me(I(t, "deliveries")).map((s) => {
    const i = ve(s);
    return {
      id: M(I(i, "id"), "—"),
      collectionFileId: M(I(i, "collectionFileId", "collection_file_id"), ""),
      runId: M(I(i, "runId"), ""),
      collectionId: M(I(i, "collectionId", "runId"), ""),
      targetId: M(I(i, "targetId", "target_id"), "—"),
      targetKind: M(I(i, "targetKind", "target_kind"), "record"),
      status: M(I(i, "status"), "—"),
      attempts: ke(I(i, "attempts")),
      records: ke(I(i, "records")),
      error: I(i, "error") == null ? null : M(I(i, "error")),
      diagnosis: $p(I(i, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function Xv(e) {
  if (e == null) return null;
  const r = Ue(e), t = ve(r);
  if (Object.keys(t).length === 0) return null;
  const n = Me(I(t, "nodes")).slice(0, 64).map((a) => {
    const s = ve(a);
    return {
      nodeId: M(I(s, "nodeId", "node_id"), "—"),
      status: M(I(s, "status"), "—"),
      records: ke(I(s, "records")),
      files: ke(I(s, "files")),
      error: I(s, "error") == null ? null : M(I(s, "error"), void 0),
      samples: Me(I(s, "samples")).slice(0, 3).map((i) => M(i))
    };
  });
  return {
    status: M(I(t, "status"), "—"),
    error: I(t, "error") == null ? null : M(I(t, "error"), void 0),
    executed: Me(I(t, "executed")).map((a) => M(a)),
    instanceId: I(t, "instanceId") == null ? null : M(I(t, "instanceId"), void 0),
    definitionId: I(t, "definitionId") == null ? null : M(I(t, "definitionId"), void 0),
    nodes: n
  };
}
const Zv = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], ey = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function ry({
  open: e,
  onClose: r,
  trigger: t,
  resourceIds: n,
  onSave: a,
  ctx: s,
  workflowId: i
}) {
  const [o, u] = C(t), [c, l] = C([]), [d, p] = C(null);
  Pe(() => {
    u(t);
  }, [t]), Pe(() => {
    e && s.hubQuery("industrial/trigger-status").then((v) => l(Wv(v))).catch((v) => p(v instanceof Error ? v.message : String(v)));
  }, [s, e]);
  const g = c.find((v) => v.workflowId === i);
  return /* @__PURE__ */ f(
    vr,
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
        if (o.kind === "file" && !hl(o)) {
          p("监听单个文件需要选择运行资源");
          return;
        }
        p(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(F.Text, { children: "触发方式" }),
          /* @__PURE__ */ f(V, { wrap: !0, children: Zv.map((v) => /* @__PURE__ */ f(
            D,
            {
              type: o.kind === v.value ? "primary" : "default",
              onClick: () => u({ ...o, kind: v.value }),
              children: v.label
            },
            v.value
          )) })
        ] }),
        /* @__PURE__ */ f(V, { wrap: !0, children: /* @__PURE__ */ f(
          Te,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: hl(o),
            options: n.map((v) => ({ value: v, label: v })),
            onChange: (v) => u({
              ...o,
              config: { ...o.config, resourceId: v ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(F.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ q(V, { wrap: !0, children: [
            /* @__PURE__ */ f(F.Text, { children: "常用" }),
            ey.map((v) => /* @__PURE__ */ f(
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
              value: ty(o),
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
          /* @__PURE__ */ q(F.Text, { type: "secondary", children: [
            "下次运行：",
            (g == null ? void 0 : g.nextRun) ?? "尚未发布定时触发器"
          ] })
        ] }),
        g && /* @__PURE__ */ f(
          Fe,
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
function hl(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function ty(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function ny({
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
      }), o(Qv(await t.hubQuery("industrial/backfill-preview")));
    } catch (g) {
      c(g instanceof Error ? g.message : String(g));
    } finally {
      d(!1);
    }
  }, [t, s, a, n]);
  return /* @__PURE__ */ f(
    vr,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ f(D, { loading: l, onClick: () => void p(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ f(D, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ q(V, { children: [
          /* @__PURE__ */ q(D, { type: "primary", loading: l, onClick: () => void p(), children: [
            "扫描最近 ",
            s,
            " 天"
          ] }),
          /* @__PURE__ */ q(F.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        u && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: u }),
        i && /* @__PURE__ */ q(Er, { children: [
          /* @__PURE__ */ q(F.Text, { children: [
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
            Fe,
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
function ay(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function pu(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var un, pl;
function iy() {
  if (pl) return un;
  pl = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return un = e, un;
}
var ln, gl;
function Vr() {
  if (gl) return ln;
  gl = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return ln = e, ln;
}
var cn, vl;
function At() {
  if (vl) return cn;
  vl = 1;
  var e = Vr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return cn = r, cn;
}
var dn, yl;
function sy() {
  if (yl) return dn;
  yl = 1;
  var e = At(), r = Array.prototype, t = r.splice;
  function n(a) {
    var s = this.__data__, i = e(s, a);
    if (i < 0)
      return !1;
    var o = s.length - 1;
    return i == o ? s.pop() : t.call(s, i, 1), --this.size, !0;
  }
  return dn = n, dn;
}
var fn, ml;
function oy() {
  if (ml) return fn;
  ml = 1;
  var e = At();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return fn = r, fn;
}
var hn, bl;
function uy() {
  if (bl) return hn;
  bl = 1;
  var e = At();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return hn = r, hn;
}
var pn, _l;
function ly() {
  if (_l) return pn;
  _l = 1;
  var e = At();
  function r(t, n) {
    var a = this.__data__, s = e(a, t);
    return s < 0 ? (++this.size, a.push([t, n])) : a[s][1] = n, this;
  }
  return pn = r, pn;
}
var gn, wl;
function Ot() {
  if (wl) return gn;
  wl = 1;
  var e = iy(), r = sy(), t = oy(), n = uy(), a = ly();
  function s(i) {
    var o = -1, u = i == null ? 0 : i.length;
    for (this.clear(); ++o < u; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, gn = s, gn;
}
var vn, Il;
function cy() {
  if (Il) return vn;
  Il = 1;
  var e = Ot();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return vn = r, vn;
}
var yn, Cl;
function dy() {
  if (Cl) return yn;
  Cl = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return yn = e, yn;
}
var mn, ql;
function fy() {
  if (ql) return mn;
  ql = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return mn = e, mn;
}
var bn, Sl;
function hy() {
  if (Sl) return bn;
  Sl = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return bn = e, bn;
}
var _n, El;
function Lp() {
  if (El) return _n;
  El = 1;
  var e = typeof wt == "object" && wt && wt.Object === Object && wt;
  return _n = e, _n;
}
var wn, xl;
function sr() {
  if (xl) return wn;
  xl = 1;
  var e = Lp(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return wn = t, wn;
}
var In, Rl;
function Hr() {
  if (Rl) return In;
  Rl = 1;
  var e = sr(), r = e.Symbol;
  return In = r, In;
}
var Cn, Tl;
function py() {
  if (Tl) return Cn;
  Tl = 1;
  var e = Hr(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, a = e ? e.toStringTag : void 0;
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
  return Cn = s, Cn;
}
var qn, kl;
function gy() {
  if (kl) return qn;
  kl = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return qn = t, qn;
}
var Sn, Pl;
function Dr() {
  if (Pl) return Sn;
  Pl = 1;
  var e = Hr(), r = py(), t = gy(), n = "[object Null]", a = "[object Undefined]", s = e ? e.toStringTag : void 0;
  function i(o) {
    return o == null ? o === void 0 ? a : n : s && s in Object(o) ? r(o) : t(o);
  }
  return Sn = i, Sn;
}
var En, Al;
function nr() {
  if (Al) return En;
  Al = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return En = e, En;
}
var xn, Ol;
function ct() {
  if (Ol) return xn;
  Ol = 1;
  var e = Dr(), r = nr(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", s = "[object Proxy]";
  function i(o) {
    if (!r(o))
      return !1;
    var u = e(o);
    return u == n || u == a || u == t || u == s;
  }
  return xn = i, xn;
}
var Rn, Nl;
function vy() {
  if (Nl) return Rn;
  Nl = 1;
  var e = sr(), r = e["__core-js_shared__"];
  return Rn = r, Rn;
}
var Tn, Dl;
function yy() {
  if (Dl) return Tn;
  Dl = 1;
  var e = vy(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return Tn = t, Tn;
}
var kn, Ml;
function jp() {
  if (Ml) return kn;
  Ml = 1;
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
  return kn = t, kn;
}
var Pn, $l;
function my() {
  if ($l) return Pn;
  $l = 1;
  var e = ct(), r = yy(), t = nr(), n = jp(), a = /[\\^$.*+?()[\]{}|]/g, s = /^\[object .+?Constructor\]$/, i = Function.prototype, o = Object.prototype, u = i.toString, c = o.hasOwnProperty, l = RegExp(
    "^" + u.call(c).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function d(p) {
    if (!t(p) || r(p))
      return !1;
    var g = e(p) ? l : s;
    return g.test(n(p));
  }
  return Pn = d, Pn;
}
var An, Ll;
function by() {
  if (Ll) return An;
  Ll = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return An = e, An;
}
var On, jl;
function Mr() {
  if (jl) return On;
  jl = 1;
  var e = my(), r = by();
  function t(n, a) {
    var s = r(n, a);
    return e(s) ? s : void 0;
  }
  return On = t, On;
}
var Nn, Fl;
function gu() {
  if (Fl) return Nn;
  Fl = 1;
  var e = Mr(), r = sr(), t = e(r, "Map");
  return Nn = t, Nn;
}
var Dn, zl;
function Nt() {
  if (zl) return Dn;
  zl = 1;
  var e = Mr(), r = e(Object, "create");
  return Dn = r, Dn;
}
var Mn, Bl;
function _y() {
  if (Bl) return Mn;
  Bl = 1;
  var e = Nt();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Mn = r, Mn;
}
var $n, Gl;
function wy() {
  if (Gl) return $n;
  Gl = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return $n = e, $n;
}
var Ln, Ul;
function Iy() {
  if (Ul) return Ln;
  Ul = 1;
  var e = Nt(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    var i = this.__data__;
    if (e) {
      var o = i[s];
      return o === r ? void 0 : o;
    }
    return n.call(i, s) ? i[s] : void 0;
  }
  return Ln = a, Ln;
}
var jn, Kl;
function Cy() {
  if (Kl) return jn;
  Kl = 1;
  var e = Nt(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var s = this.__data__;
    return e ? s[a] !== void 0 : t.call(s, a);
  }
  return jn = n, jn;
}
var Fn, Vl;
function qy() {
  if (Vl) return Fn;
  Vl = 1;
  var e = Nt(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var s = this.__data__;
    return this.size += this.has(n) ? 0 : 1, s[n] = e && a === void 0 ? r : a, this;
  }
  return Fn = t, Fn;
}
var zn, Hl;
function Sy() {
  if (Hl) return zn;
  Hl = 1;
  var e = _y(), r = wy(), t = Iy(), n = Cy(), a = qy();
  function s(i) {
    var o = -1, u = i == null ? 0 : i.length;
    for (this.clear(); ++o < u; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, zn = s, zn;
}
var Bn, Wl;
function Ey() {
  if (Wl) return Bn;
  Wl = 1;
  var e = Sy(), r = Ot(), t = gu();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return Bn = n, Bn;
}
var Gn, Ql;
function xy() {
  if (Ql) return Gn;
  Ql = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Gn = e, Gn;
}
var Un, Yl;
function Dt() {
  if (Yl) return Un;
  Yl = 1;
  var e = xy();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Un = r, Un;
}
var Kn, Jl;
function Ry() {
  if (Jl) return Kn;
  Jl = 1;
  var e = Dt();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return Kn = r, Kn;
}
var Vn, Xl;
function Ty() {
  if (Xl) return Vn;
  Xl = 1;
  var e = Dt();
  function r(t) {
    return e(this, t).get(t);
  }
  return Vn = r, Vn;
}
var Hn, Zl;
function ky() {
  if (Zl) return Hn;
  Zl = 1;
  var e = Dt();
  function r(t) {
    return e(this, t).has(t);
  }
  return Hn = r, Hn;
}
var Wn, ec;
function Py() {
  if (ec) return Wn;
  ec = 1;
  var e = Dt();
  function r(t, n) {
    var a = e(this, t), s = a.size;
    return a.set(t, n), this.size += a.size == s ? 0 : 1, this;
  }
  return Wn = r, Wn;
}
var Qn, rc;
function vu() {
  if (rc) return Qn;
  rc = 1;
  var e = Ey(), r = Ry(), t = Ty(), n = ky(), a = Py();
  function s(i) {
    var o = -1, u = i == null ? 0 : i.length;
    for (this.clear(); ++o < u; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Qn = s, Qn;
}
var Yn, tc;
function Ay() {
  if (tc) return Yn;
  tc = 1;
  var e = Ot(), r = gu(), t = vu(), n = 200;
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
  return Yn = a, Yn;
}
var Jn, nc;
function Mt() {
  if (nc) return Jn;
  nc = 1;
  var e = Ot(), r = cy(), t = dy(), n = fy(), a = hy(), s = Ay();
  function i(o) {
    var u = this.__data__ = new e(o);
    this.size = u.size;
  }
  return i.prototype.clear = r, i.prototype.delete = t, i.prototype.get = n, i.prototype.has = a, i.prototype.set = s, Jn = i, Jn;
}
var Xn, ac;
function yu() {
  if (ac) return Xn;
  ac = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return Xn = e, Xn;
}
var Zn, ic;
function Fp() {
  if (ic) return Zn;
  ic = 1;
  var e = Mr(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return Zn = r, Zn;
}
var ea, sc;
function $t() {
  if (sc) return ea;
  sc = 1;
  var e = Fp();
  function r(t, n, a) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: a,
      writable: !0
    }) : t[n] = a;
  }
  return ea = r, ea;
}
var ra, oc;
function Lt() {
  if (oc) return ra;
  oc = 1;
  var e = $t(), r = Vr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o) {
    var u = s[i];
    (!(n.call(s, i) && r(u, o)) || o === void 0 && !(i in s)) && e(s, i, o);
  }
  return ra = a, ra;
}
var ta, uc;
function dt() {
  if (uc) return ta;
  uc = 1;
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
  return ta = t, ta;
}
var na, lc;
function Oy() {
  if (lc) return na;
  lc = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return na = e, na;
}
var aa, cc;
function dr() {
  if (cc) return aa;
  cc = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return aa = e, aa;
}
var ia, dc;
function Ny() {
  if (dc) return ia;
  dc = 1;
  var e = Dr(), r = dr(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ia = n, ia;
}
var sa, fc;
function ft() {
  if (fc) return sa;
  fc = 1;
  var e = Ny(), r = dr(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, s = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(i) {
    return r(i) && n.call(i, "callee") && !a.call(i, "callee");
  };
  return sa = s, sa;
}
var oa, hc;
function $e() {
  if (hc) return oa;
  hc = 1;
  var e = Array.isArray;
  return oa = e, oa;
}
var tt = { exports: {} }, ua, pc;
function Dy() {
  if (pc) return ua;
  pc = 1;
  function e() {
    return !1;
  }
  return ua = e, ua;
}
tt.exports;
var gc;
function Wr() {
  return gc || (gc = 1, function(e, r) {
    var t = sr(), n = Dy(), a = r && !r.nodeType && r, s = a && !0 && e && !e.nodeType && e, i = s && s.exports === a, o = i ? t.Buffer : void 0, u = o ? o.isBuffer : void 0, c = u || n;
    e.exports = c;
  }(tt, tt.exports)), tt.exports;
}
var la, vc;
function jt() {
  if (vc) return la;
  vc = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var s = typeof n;
    return a = a ?? e, !!a && (s == "number" || s != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return la = t, la;
}
var ca, yc;
function mu() {
  if (yc) return ca;
  yc = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return ca = r, ca;
}
var da, mc;
function My() {
  if (mc) return da;
  mc = 1;
  var e = Dr(), r = mu(), t = dr(), n = "[object Arguments]", a = "[object Array]", s = "[object Boolean]", i = "[object Date]", o = "[object Error]", u = "[object Function]", c = "[object Map]", l = "[object Number]", d = "[object Object]", p = "[object RegExp]", g = "[object Set]", y = "[object String]", v = "[object WeakMap]", m = "[object ArrayBuffer]", A = "[object DataView]", k = "[object Float32Array]", w = "[object Float64Array]", $ = "[object Int8Array]", B = "[object Int16Array]", b = "[object Int32Array]", x = "[object Uint8Array]", N = "[object Uint8ClampedArray]", Y = "[object Uint16Array]", U = "[object Uint32Array]", z = {};
  z[k] = z[w] = z[$] = z[B] = z[b] = z[x] = z[N] = z[Y] = z[U] = !0, z[n] = z[a] = z[m] = z[s] = z[A] = z[i] = z[o] = z[u] = z[c] = z[l] = z[d] = z[p] = z[g] = z[y] = z[v] = !1;
  function ee(ae) {
    return t(ae) && r(ae.length) && !!z[e(ae)];
  }
  return da = ee, da;
}
var fa, bc;
function Ft() {
  if (bc) return fa;
  bc = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return fa = e, fa;
}
var nt = { exports: {} };
nt.exports;
var _c;
function bu() {
  return _c || (_c = 1, function(e, r) {
    var t = Lp(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s && t.process, o = function() {
      try {
        var u = a && a.require && a.require("util").types;
        return u || i && i.binding && i.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(nt, nt.exports)), nt.exports;
}
var ha, wc;
function ht() {
  if (wc) return ha;
  wc = 1;
  var e = My(), r = Ft(), t = bu(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return ha = a, ha;
}
var pa, Ic;
function zp() {
  if (Ic) return pa;
  Ic = 1;
  var e = Oy(), r = ft(), t = $e(), n = Wr(), a = jt(), s = ht(), i = Object.prototype, o = i.hasOwnProperty;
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
  return pa = u, pa;
}
var ga, Cc;
function zt() {
  if (Cc) return ga;
  Cc = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return ga = r, ga;
}
var va, qc;
function Bp() {
  if (qc) return va;
  qc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return va = e, va;
}
var ya, Sc;
function $y() {
  if (Sc) return ya;
  Sc = 1;
  var e = Bp(), r = e(Object.keys, Object);
  return ya = r, ya;
}
var ma, Ec;
function _u() {
  if (Ec) return ma;
  Ec = 1;
  var e = zt(), r = $y(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    if (!e(s))
      return r(s);
    var i = [];
    for (var o in Object(s))
      n.call(s, o) && o != "constructor" && i.push(o);
    return i;
  }
  return ma = a, ma;
}
var ba, xc;
function mr() {
  if (xc) return ba;
  xc = 1;
  var e = ct(), r = mu();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return ba = t, ba;
}
var _a, Rc;
function Tr() {
  if (Rc) return _a;
  Rc = 1;
  var e = zp(), r = _u(), t = mr();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return _a = n, _a;
}
var wa, Tc;
function Ly() {
  if (Tc) return wa;
  Tc = 1;
  var e = dt(), r = Tr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return wa = t, wa;
}
var Ia, kc;
function jy() {
  if (kc) return Ia;
  kc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return Ia = e, Ia;
}
var Ca, Pc;
function Fy() {
  if (Pc) return Ca;
  Pc = 1;
  var e = nr(), r = zt(), t = jy(), n = Object.prototype, a = n.hasOwnProperty;
  function s(i) {
    if (!e(i))
      return t(i);
    var o = r(i), u = [];
    for (var c in i)
      c == "constructor" && (o || !a.call(i, c)) || u.push(c);
    return u;
  }
  return Ca = s, Ca;
}
var qa, Ac;
function $r() {
  if (Ac) return qa;
  Ac = 1;
  var e = zp(), r = Fy(), t = mr();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return qa = n, qa;
}
var Sa, Oc;
function zy() {
  if (Oc) return Sa;
  Oc = 1;
  var e = dt(), r = $r();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return Sa = t, Sa;
}
var at = { exports: {} };
at.exports;
var Nc;
function Gp() {
  return Nc || (Nc = 1, function(e, r) {
    var t = sr(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s ? t.Buffer : void 0, o = i ? i.allocUnsafe : void 0;
    function u(c, l) {
      if (l)
        return c.slice();
      var d = c.length, p = o ? o(d) : new c.constructor(d);
      return c.copy(p), p;
    }
    e.exports = u;
  }(at, at.exports)), at.exports;
}
var Ea, Dc;
function Up() {
  if (Dc) return Ea;
  Dc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return Ea = e, Ea;
}
var xa, Mc;
function Kp() {
  if (Mc) return xa;
  Mc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = 0, i = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (i[s++] = o);
    }
    return i;
  }
  return xa = e, xa;
}
var Ra, $c;
function Vp() {
  if ($c) return Ra;
  $c = 1;
  function e() {
    return [];
  }
  return Ra = e, Ra;
}
var Ta, Lc;
function wu() {
  if (Lc) return Ta;
  Lc = 1;
  var e = Kp(), r = Vp(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, s = a ? function(i) {
    return i == null ? [] : (i = Object(i), e(a(i), function(o) {
      return n.call(i, o);
    }));
  } : r;
  return Ta = s, Ta;
}
var ka, jc;
function By() {
  if (jc) return ka;
  jc = 1;
  var e = dt(), r = wu();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return ka = t, ka;
}
var Pa, Fc;
function Iu() {
  if (Fc) return Pa;
  Fc = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, s = r.length; ++n < a; )
      r[s + n] = t[n];
    return r;
  }
  return Pa = e, Pa;
}
var Aa, zc;
function Bt() {
  if (zc) return Aa;
  zc = 1;
  var e = Bp(), r = e(Object.getPrototypeOf, Object);
  return Aa = r, Aa;
}
var Oa, Bc;
function Hp() {
  if (Bc) return Oa;
  Bc = 1;
  var e = Iu(), r = Bt(), t = wu(), n = Vp(), a = Object.getOwnPropertySymbols, s = a ? function(i) {
    for (var o = []; i; )
      e(o, t(i)), i = r(i);
    return o;
  } : n;
  return Oa = s, Oa;
}
var Na, Gc;
function Gy() {
  if (Gc) return Na;
  Gc = 1;
  var e = dt(), r = Hp();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Na = t, Na;
}
var Da, Uc;
function Wp() {
  if (Uc) return Da;
  Uc = 1;
  var e = Iu(), r = $e();
  function t(n, a, s) {
    var i = a(n);
    return r(n) ? i : e(i, s(n));
  }
  return Da = t, Da;
}
var Ma, Kc;
function Qp() {
  if (Kc) return Ma;
  Kc = 1;
  var e = Wp(), r = wu(), t = Tr();
  function n(a) {
    return e(a, t, r);
  }
  return Ma = n, Ma;
}
var $a, Vc;
function Uy() {
  if (Vc) return $a;
  Vc = 1;
  var e = Wp(), r = Hp(), t = $r();
  function n(a) {
    return e(a, t, r);
  }
  return $a = n, $a;
}
var La, Hc;
function Ky() {
  if (Hc) return La;
  Hc = 1;
  var e = Mr(), r = sr(), t = e(r, "DataView");
  return La = t, La;
}
var ja, Wc;
function Vy() {
  if (Wc) return ja;
  Wc = 1;
  var e = Mr(), r = sr(), t = e(r, "Promise");
  return ja = t, ja;
}
var Fa, Qc;
function Yp() {
  if (Qc) return Fa;
  Qc = 1;
  var e = Mr(), r = sr(), t = e(r, "Set");
  return Fa = t, Fa;
}
var za, Yc;
function Hy() {
  if (Yc) return za;
  Yc = 1;
  var e = Mr(), r = sr(), t = e(r, "WeakMap");
  return za = t, za;
}
var Ba, Jc;
function Qr() {
  if (Jc) return Ba;
  Jc = 1;
  var e = Ky(), r = gu(), t = Vy(), n = Yp(), a = Hy(), s = Dr(), i = jp(), o = "[object Map]", u = "[object Object]", c = "[object Promise]", l = "[object Set]", d = "[object WeakMap]", p = "[object DataView]", g = i(e), y = i(r), v = i(t), m = i(n), A = i(a), k = s;
  return (e && k(new e(new ArrayBuffer(1))) != p || r && k(new r()) != o || t && k(t.resolve()) != c || n && k(new n()) != l || a && k(new a()) != d) && (k = function(w) {
    var $ = s(w), B = $ == u ? w.constructor : void 0, b = B ? i(B) : "";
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
  }), Ba = k, Ba;
}
var Ga, Xc;
function Wy() {
  if (Xc) return Ga;
  Xc = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, s = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (s.index = n.index, s.input = n.input), s;
  }
  return Ga = t, Ga;
}
var Ua, Zc;
function Jp() {
  if (Zc) return Ua;
  Zc = 1;
  var e = sr(), r = e.Uint8Array;
  return Ua = r, Ua;
}
var Ka, ed;
function Cu() {
  if (ed) return Ka;
  ed = 1;
  var e = Jp();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Ka = r, Ka;
}
var Va, rd;
function Qy() {
  if (rd) return Va;
  rd = 1;
  var e = Cu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return Va = r, Va;
}
var Ha, td;
function Yy() {
  if (td) return Ha;
  td = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Ha = r, Ha;
}
var Wa, nd;
function Jy() {
  if (nd) return Wa;
  nd = 1;
  var e = Hr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return Wa = n, Wa;
}
var Qa, ad;
function Xp() {
  if (ad) return Qa;
  ad = 1;
  var e = Cu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return Qa = r, Qa;
}
var Ya, id;
function Xy() {
  if (id) return Ya;
  id = 1;
  var e = Cu(), r = Qy(), t = Yy(), n = Jy(), a = Xp(), s = "[object Boolean]", i = "[object Date]", o = "[object Map]", u = "[object Number]", c = "[object RegExp]", l = "[object Set]", d = "[object String]", p = "[object Symbol]", g = "[object ArrayBuffer]", y = "[object DataView]", v = "[object Float32Array]", m = "[object Float64Array]", A = "[object Int8Array]", k = "[object Int16Array]", w = "[object Int32Array]", $ = "[object Uint8Array]", B = "[object Uint8ClampedArray]", b = "[object Uint16Array]", x = "[object Uint32Array]";
  function N(Y, U, z) {
    var ee = Y.constructor;
    switch (U) {
      case g:
        return e(Y);
      case s:
      case i:
        return new ee(+Y);
      case y:
        return r(Y, z);
      case v:
      case m:
      case A:
      case k:
      case w:
      case $:
      case B:
      case b:
      case x:
        return a(Y, z);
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
  return Ya = N, Ya;
}
var Ja, sd;
function Zp() {
  if (sd) return Ja;
  sd = 1;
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
  return Ja = t, Ja;
}
var Xa, od;
function eg() {
  if (od) return Xa;
  od = 1;
  var e = Zp(), r = Bt(), t = zt();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return Xa = n, Xa;
}
var Za, ud;
function Zy() {
  if (ud) return Za;
  ud = 1;
  var e = Qr(), r = dr(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return Za = n, Za;
}
var ei, ld;
function em() {
  if (ld) return ei;
  ld = 1;
  var e = Zy(), r = Ft(), t = bu(), n = t && t.isMap, a = n ? r(n) : e;
  return ei = a, ei;
}
var ri, cd;
function rm() {
  if (cd) return ri;
  cd = 1;
  var e = Qr(), r = dr(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ri = n, ri;
}
var ti, dd;
function tm() {
  if (dd) return ti;
  dd = 1;
  var e = rm(), r = Ft(), t = bu(), n = t && t.isSet, a = n ? r(n) : e;
  return ti = a, ti;
}
var ni, fd;
function rg() {
  if (fd) return ni;
  fd = 1;
  var e = Mt(), r = yu(), t = Lt(), n = Ly(), a = zy(), s = Gp(), i = Up(), o = By(), u = Gy(), c = Qp(), l = Uy(), d = Qr(), p = Wy(), g = Xy(), y = eg(), v = $e(), m = Wr(), A = em(), k = nr(), w = tm(), $ = Tr(), B = $r(), b = 1, x = 2, N = 4, Y = "[object Arguments]", U = "[object Array]", z = "[object Boolean]", ee = "[object Date]", ae = "[object Error]", ue = "[object Function]", j = "[object GeneratorFunction]", le = "[object Map]", W = "[object Number]", P = "[object Object]", X = "[object RegExp]", O = "[object Set]", S = "[object String]", R = "[object Symbol]", H = "[object WeakMap]", Q = "[object ArrayBuffer]", we = "[object DataView]", qe = "[object Float32Array]", Se = "[object Float64Array]", ur = "[object Int8Array]", Fr = "[object Int16Array]", kr = "[object Int32Array]", zr = "[object Uint8Array]", lr = "[object Uint8ClampedArray]", _r = "[object Uint16Array]", Ke = "[object Uint32Array]", pe = {};
  pe[Y] = pe[U] = pe[Q] = pe[we] = pe[z] = pe[ee] = pe[qe] = pe[Se] = pe[ur] = pe[Fr] = pe[kr] = pe[le] = pe[W] = pe[P] = pe[X] = pe[O] = pe[S] = pe[R] = pe[zr] = pe[lr] = pe[_r] = pe[Ke] = !0, pe[ae] = pe[ue] = pe[H] = !1;
  function He(he, ge, Ge, Ie, Je, Oe) {
    var xe, rr = ge & b, wr = ge & x, Pr = ge & N;
    if (Ge && (xe = Je ? Ge(he, Ie, Je, Oe) : Ge(he)), xe !== void 0)
      return xe;
    if (!k(he))
      return he;
    var ye = v(he);
    if (ye) {
      if (xe = p(he), !rr)
        return i(he, xe);
    } else {
      var Z = d(he), Ne = Z == ue || Z == j;
      if (m(he))
        return s(he, rr);
      if (Z == P || Z == Y || Ne && !Je) {
        if (xe = wr || Ne ? {} : y(he), !rr)
          return wr ? u(he, a(xe, he)) : o(he, n(xe, he));
      } else {
        if (!pe[Z])
          return Je ? he : {};
        xe = g(he, Z, rr);
      }
    }
    Oe || (Oe = new e());
    var ze = Oe.get(he);
    if (ze)
      return ze;
    Oe.set(he, xe), w(he) ? he.forEach(function(Xe) {
      xe.add(He(Xe, ge, Ge, Xe, he, Oe));
    }) : A(he) && he.forEach(function(Xe, Be) {
      xe.set(Be, He(Xe, ge, Ge, Be, he, Oe));
    });
    var fr = Pr ? wr ? l : c : wr ? B : $, Ir = ye ? void 0 : fr(he);
    return r(Ir || he, function(Xe, Be) {
      Ir && (Be = Xe, Xe = he[Be]), t(xe, Be, He(Xe, ge, Ge, Be, he, Oe));
    }), xe;
  }
  return ni = He, ni;
}
var ai, hd;
function nm() {
  if (hd) return ai;
  hd = 1;
  var e = rg(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return ai = t, ai;
}
var ii, pd;
function qu() {
  if (pd) return ii;
  pd = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return ii = e, ii;
}
var si, gd;
function am() {
  if (gd) return si;
  gd = 1;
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
  return si = e, si;
}
var oi, vd;
function Su() {
  if (vd) return oi;
  vd = 1;
  var e = am(), r = e();
  return oi = r, oi;
}
var ui, yd;
function Eu() {
  if (yd) return ui;
  yd = 1;
  var e = Su(), r = Tr();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return ui = t, ui;
}
var li, md;
function im() {
  if (md) return li;
  md = 1;
  var e = mr();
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
  return li = r, li;
}
var ci, bd;
function Gt() {
  if (bd) return ci;
  bd = 1;
  var e = Eu(), r = im(), t = r(e);
  return ci = t, ci;
}
var di, _d;
function Lr() {
  if (_d) return di;
  _d = 1;
  function e(r) {
    return r;
  }
  return di = e, di;
}
var fi, wd;
function tg() {
  if (wd) return fi;
  wd = 1;
  var e = Lr();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return fi = r, fi;
}
var hi, Id;
function ng() {
  if (Id) return hi;
  Id = 1;
  var e = yu(), r = Gt(), t = tg(), n = $e();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i));
  }
  return hi = a, hi;
}
var pi, Cd;
function ag() {
  return Cd || (Cd = 1, pi = ng()), pi;
}
var gi, qd;
function sm() {
  if (qd) return gi;
  qd = 1;
  var e = Gt();
  function r(t, n) {
    var a = [];
    return e(t, function(s, i, o) {
      n(s, i, o) && a.push(s);
    }), a;
  }
  return gi = r, gi;
}
var vi, Sd;
function om() {
  if (Sd) return vi;
  Sd = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return vi = r, vi;
}
var yi, Ed;
function um() {
  if (Ed) return yi;
  Ed = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return yi = e, yi;
}
var mi, xd;
function ig() {
  if (xd) return mi;
  xd = 1;
  var e = vu(), r = om(), t = um();
  function n(a) {
    var s = -1, i = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++s < i; )
      this.add(a[s]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, mi = n, mi;
}
var bi, Rd;
function lm() {
  if (Rd) return bi;
  Rd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return bi = e, bi;
}
var _i, Td;
function sg() {
  if (Td) return _i;
  Td = 1;
  function e(r, t) {
    return r.has(t);
  }
  return _i = e, _i;
}
var wi, kd;
function og() {
  if (kd) return wi;
  kd = 1;
  var e = ig(), r = lm(), t = sg(), n = 1, a = 2;
  function s(i, o, u, c, l, d) {
    var p = u & n, g = i.length, y = o.length;
    if (g != y && !(p && y > g))
      return !1;
    var v = d.get(i), m = d.get(o);
    if (v && m)
      return v == o && m == i;
    var A = -1, k = !0, w = u & a ? new e() : void 0;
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
      if (w) {
        if (!r(o, function(x, N) {
          if (!t(w, N) && ($ === x || l($, x, u, c, d)))
            return w.push(N);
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
  return wi = s, wi;
}
var Ii, Pd;
function cm() {
  if (Pd) return Ii;
  Pd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, s) {
      n[++t] = [s, a];
    }), n;
  }
  return Ii = e, Ii;
}
var Ci, Ad;
function xu() {
  if (Ad) return Ci;
  Ad = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return Ci = e, Ci;
}
var qi, Od;
function dm() {
  if (Od) return qi;
  Od = 1;
  var e = Hr(), r = Jp(), t = Vr(), n = og(), a = cm(), s = xu(), i = 1, o = 2, u = "[object Boolean]", c = "[object Date]", l = "[object Error]", d = "[object Map]", p = "[object Number]", g = "[object RegExp]", y = "[object Set]", v = "[object String]", m = "[object Symbol]", A = "[object ArrayBuffer]", k = "[object DataView]", w = e ? e.prototype : void 0, $ = w ? w.valueOf : void 0;
  function B(b, x, N, Y, U, z, ee) {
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
        var j = ee.get(b);
        if (j)
          return j == x;
        Y |= o, ee.set(b, x);
        var le = n(ae(b), ae(x), Y, U, z, ee);
        return ee.delete(b), le;
      case m:
        if ($)
          return $.call(b) == $.call(x);
    }
    return !1;
  }
  return qi = B, qi;
}
var Si, Nd;
function fm() {
  if (Nd) return Si;
  Nd = 1;
  var e = Qp(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o, u, c, l) {
    var d = o & r, p = e(s), g = p.length, y = e(i), v = y.length;
    if (g != v && !d)
      return !1;
    for (var m = g; m--; ) {
      var A = p[m];
      if (!(d ? A in i : n.call(i, A)))
        return !1;
    }
    var k = l.get(s), w = l.get(i);
    if (k && w)
      return k == i && w == s;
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
  return Si = a, Si;
}
var Ei, Dd;
function hm() {
  if (Dd) return Ei;
  Dd = 1;
  var e = Mt(), r = og(), t = dm(), n = fm(), a = Qr(), s = $e(), i = Wr(), o = ht(), u = 1, c = "[object Arguments]", l = "[object Array]", d = "[object Object]", p = Object.prototype, g = p.hasOwnProperty;
  function y(v, m, A, k, w, $) {
    var B = s(v), b = s(m), x = B ? l : a(v), N = b ? l : a(m);
    x = x == c ? d : x, N = N == c ? d : N;
    var Y = x == d, U = N == d, z = x == N;
    if (z && i(v)) {
      if (!i(m))
        return !1;
      B = !0, Y = !1;
    }
    if (z && !Y)
      return $ || ($ = new e()), B || o(v) ? r(v, m, A, k, w, $) : t(v, m, x, A, k, w, $);
    if (!(A & u)) {
      var ee = Y && g.call(v, "__wrapped__"), ae = U && g.call(m, "__wrapped__");
      if (ee || ae) {
        var ue = ee ? v.value() : v, j = ae ? m.value() : m;
        return $ || ($ = new e()), w(ue, j, A, k, $);
      }
    }
    return z ? ($ || ($ = new e()), n(v, m, A, k, w, $)) : !1;
  }
  return Ei = y, Ei;
}
var xi, Md;
function ug() {
  if (Md) return xi;
  Md = 1;
  var e = hm(), r = dr();
  function t(n, a, s, i, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, s, i, t, o);
  }
  return xi = t, xi;
}
var Ri, $d;
function pm() {
  if ($d) return Ri;
  $d = 1;
  var e = Mt(), r = ug(), t = 1, n = 2;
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
  return Ri = a, Ri;
}
var Ti, Ld;
function lg() {
  if (Ld) return Ti;
  Ld = 1;
  var e = nr();
  function r(t) {
    return t === t && !e(t);
  }
  return Ti = r, Ti;
}
var ki, jd;
function gm() {
  if (jd) return ki;
  jd = 1;
  var e = lg(), r = Tr();
  function t(n) {
    for (var a = r(n), s = a.length; s--; ) {
      var i = a[s], o = n[i];
      a[s] = [i, o, e(o)];
    }
    return a;
  }
  return ki = t, ki;
}
var Pi, Fd;
function cg() {
  if (Fd) return Pi;
  Fd = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return Pi = e, Pi;
}
var Ai, zd;
function vm() {
  if (zd) return Ai;
  zd = 1;
  var e = pm(), r = gm(), t = cg();
  function n(a) {
    var s = r(a);
    return s.length == 1 && s[0][2] ? t(s[0][0], s[0][1]) : function(i) {
      return i === a || e(i, a, s);
    };
  }
  return Ai = n, Ai;
}
var Oi, Bd;
function Yr() {
  if (Bd) return Oi;
  Bd = 1;
  var e = Dr(), r = dr(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return Oi = n, Oi;
}
var Ni, Gd;
function Ru() {
  if (Gd) return Ni;
  Gd = 1;
  var e = $e(), r = Yr(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(s, i) {
    if (e(s))
      return !1;
    var o = typeof s;
    return o == "number" || o == "symbol" || o == "boolean" || s == null || r(s) ? !0 : n.test(s) || !t.test(s) || i != null && s in Object(i);
  }
  return Ni = a, Ni;
}
var Di, Ud;
function ym() {
  if (Ud) return Di;
  Ud = 1;
  var e = vu(), r = "Expected a function";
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
  return t.Cache = e, Di = t, Di;
}
var Mi, Kd;
function mm() {
  if (Kd) return Mi;
  Kd = 1;
  var e = ym(), r = 500;
  function t(n) {
    var a = e(n, function(i) {
      return s.size === r && s.clear(), i;
    }), s = a.cache;
    return a;
  }
  return Mi = t, Mi;
}
var $i, Vd;
function bm() {
  if (Vd) return $i;
  Vd = 1;
  var e = mm(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var s = [];
    return a.charCodeAt(0) === 46 && s.push(""), a.replace(r, function(i, o, u, c) {
      s.push(u ? c.replace(t, "$1") : o || i);
    }), s;
  });
  return $i = n, $i;
}
var Li, Hd;
function Ut() {
  if (Hd) return Li;
  Hd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = Array(a); ++n < a; )
      s[n] = t(r[n], n, r);
    return s;
  }
  return Li = e, Li;
}
var ji, Wd;
function _m() {
  if (Wd) return ji;
  Wd = 1;
  var e = Hr(), r = Ut(), t = $e(), n = Yr(), a = e ? e.prototype : void 0, s = a ? a.toString : void 0;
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
  return ji = i, ji;
}
var Fi, Qd;
function dg() {
  if (Qd) return Fi;
  Qd = 1;
  var e = _m();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return Fi = r, Fi;
}
var zi, Yd;
function Kt() {
  if (Yd) return zi;
  Yd = 1;
  var e = $e(), r = Ru(), t = bm(), n = dg();
  function a(s, i) {
    return e(s) ? s : r(s, i) ? [s] : t(n(s));
  }
  return zi = a, zi;
}
var Bi, Jd;
function pt() {
  if (Jd) return Bi;
  Jd = 1;
  var e = Yr();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return Bi = r, Bi;
}
var Gi, Xd;
function Vt() {
  if (Xd) return Gi;
  Xd = 1;
  var e = Kt(), r = pt();
  function t(n, a) {
    a = e(a, n);
    for (var s = 0, i = a.length; n != null && s < i; )
      n = n[r(a[s++])];
    return s && s == i ? n : void 0;
  }
  return Gi = t, Gi;
}
var Ui, Zd;
function wm() {
  if (Zd) return Ui;
  Zd = 1;
  var e = Vt();
  function r(t, n, a) {
    var s = t == null ? void 0 : e(t, n);
    return s === void 0 ? a : s;
  }
  return Ui = r, Ui;
}
var Ki, ef;
function Im() {
  if (ef) return Ki;
  ef = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Ki = e, Ki;
}
var Vi, rf;
function fg() {
  if (rf) return Vi;
  rf = 1;
  var e = Kt(), r = ft(), t = $e(), n = jt(), a = mu(), s = pt();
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
  return Vi = i, Vi;
}
var Hi, tf;
function hg() {
  if (tf) return Hi;
  tf = 1;
  var e = Im(), r = fg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Hi = t, Hi;
}
var Wi, nf;
function Cm() {
  if (nf) return Wi;
  nf = 1;
  var e = ug(), r = wm(), t = hg(), n = Ru(), a = lg(), s = cg(), i = pt(), o = 1, u = 2;
  function c(l, d) {
    return n(l) && a(d) ? s(i(l), d) : function(p) {
      var g = r(p, l);
      return g === void 0 && g === d ? t(p, l) : e(d, g, o | u);
    };
  }
  return Wi = c, Wi;
}
var Qi, af;
function pg() {
  if (af) return Qi;
  af = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Qi = e, Qi;
}
var Yi, sf;
function qm() {
  if (sf) return Yi;
  sf = 1;
  var e = Vt();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return Yi = r, Yi;
}
var Ji, of;
function Sm() {
  if (of) return Ji;
  of = 1;
  var e = pg(), r = qm(), t = Ru(), n = pt();
  function a(s) {
    return t(s) ? e(n(s)) : r(s);
  }
  return Ji = a, Ji;
}
var Xi, uf;
function br() {
  if (uf) return Xi;
  uf = 1;
  var e = vm(), r = Cm(), t = Lr(), n = $e(), a = Sm();
  function s(i) {
    return typeof i == "function" ? i : i == null ? t : typeof i == "object" ? n(i) ? r(i[0], i[1]) : e(i) : a(i);
  }
  return Xi = s, Xi;
}
var Zi, lf;
function gg() {
  if (lf) return Zi;
  lf = 1;
  var e = Kp(), r = sm(), t = br(), n = $e();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i, 3));
  }
  return Zi = a, Zi;
}
var es, cf;
function Em() {
  if (cf) return es;
  cf = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return es = t, es;
}
var rs, df;
function vg() {
  if (df) return rs;
  df = 1;
  var e = Em(), r = fg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return rs = t, rs;
}
var ts, ff;
function xm() {
  if (ff) return ts;
  ff = 1;
  var e = _u(), r = Qr(), t = ft(), n = $e(), a = mr(), s = Wr(), i = zt(), o = ht(), u = "[object Map]", c = "[object Set]", l = Object.prototype, d = l.hasOwnProperty;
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
  return ts = p, ts;
}
var ns, hf;
function yg() {
  if (hf) return ns;
  hf = 1;
  function e(r) {
    return r === void 0;
  }
  return ns = e, ns;
}
var as, pf;
function mg() {
  if (pf) return as;
  pf = 1;
  var e = Gt(), r = mr();
  function t(n, a) {
    var s = -1, i = r(n) ? Array(n.length) : [];
    return e(n, function(o, u, c) {
      i[++s] = a(o, u, c);
    }), i;
  }
  return as = t, as;
}
var is, gf;
function bg() {
  if (gf) return is;
  gf = 1;
  var e = Ut(), r = br(), t = mg(), n = $e();
  function a(s, i) {
    var o = n(s) ? e : t;
    return o(s, r(i, 3));
  }
  return is = a, is;
}
var ss, vf;
function Rm() {
  if (vf) return ss;
  vf = 1;
  function e(r, t, n, a) {
    var s = -1, i = r == null ? 0 : r.length;
    for (a && i && (n = r[++s]); ++s < i; )
      n = t(n, r[s], s, r);
    return n;
  }
  return ss = e, ss;
}
var os, yf;
function Tm() {
  if (yf) return os;
  yf = 1;
  function e(r, t, n, a, s) {
    return s(r, function(i, o, u) {
      n = a ? (a = !1, i) : t(n, i, o, u);
    }), n;
  }
  return os = e, os;
}
var us, mf;
function _g() {
  if (mf) return us;
  mf = 1;
  var e = Rm(), r = Gt(), t = br(), n = Tm(), a = $e();
  function s(i, o, u) {
    var c = a(i) ? e : n, l = arguments.length < 3;
    return c(i, t(o, 4), u, l, r);
  }
  return us = s, us;
}
var ls, bf;
function km() {
  if (bf) return ls;
  bf = 1;
  var e = Dr(), r = $e(), t = dr(), n = "[object String]";
  function a(s) {
    return typeof s == "string" || !r(s) && t(s) && e(s) == n;
  }
  return ls = a, ls;
}
var cs, _f;
function Pm() {
  if (_f) return cs;
  _f = 1;
  var e = pg(), r = e("length");
  return cs = r, cs;
}
var ds, wf;
function Am() {
  if (wf) return ds;
  wf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "\\u200d", o = RegExp("[" + i + e + a + s + "]");
  function u(c) {
    return o.test(c);
  }
  return ds = u, ds;
}
var fs, If;
function Om() {
  if (If) return fs;
  If = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "[" + e + "]", o = "[" + a + "]", u = "\\ud83c[\\udffb-\\udfff]", c = "(?:" + o + "|" + u + ")", l = "[^" + e + "]", d = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", g = "\\u200d", y = c + "?", v = "[" + s + "]?", m = "(?:" + g + "(?:" + [l, d, p].join("|") + ")" + v + y + ")*", A = v + y + m, k = "(?:" + [l + o + "?", o, d, p, i].join("|") + ")", w = RegExp(u + "(?=" + u + ")|" + k + A, "g");
  function $(B) {
    for (var b = w.lastIndex = 0; w.test(B); )
      ++b;
    return b;
  }
  return fs = $, fs;
}
var hs, Cf;
function Nm() {
  if (Cf) return hs;
  Cf = 1;
  var e = Pm(), r = Am(), t = Om();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return hs = n, hs;
}
var ps, qf;
function Dm() {
  if (qf) return ps;
  qf = 1;
  var e = _u(), r = Qr(), t = mr(), n = km(), a = Nm(), s = "[object Map]", i = "[object Set]";
  function o(u) {
    if (u == null)
      return 0;
    if (t(u))
      return n(u) ? a(u) : u.length;
    var c = r(u);
    return c == s || c == i ? u.size : e(u).length;
  }
  return ps = o, ps;
}
var gs, Sf;
function Mm() {
  if (Sf) return gs;
  Sf = 1;
  var e = yu(), r = Zp(), t = Eu(), n = br(), a = Bt(), s = $e(), i = Wr(), o = ct(), u = nr(), c = ht();
  function l(d, p, g) {
    var y = s(d), v = y || i(d) || c(d);
    if (p = n(p, 4), g == null) {
      var m = d && d.constructor;
      v ? g = y ? new m() : [] : u(d) ? g = o(m) ? r(a(d)) : {} : g = {};
    }
    return (v ? e : t)(d, function(A, k, w) {
      return p(g, A, k, w);
    }), g;
  }
  return gs = l, gs;
}
var vs, Ef;
function $m() {
  if (Ef) return vs;
  Ef = 1;
  var e = Hr(), r = ft(), t = $e(), n = e ? e.isConcatSpreadable : void 0;
  function a(s) {
    return t(s) || r(s) || !!(n && s && s[n]);
  }
  return vs = a, vs;
}
var ys, xf;
function Tu() {
  if (xf) return ys;
  xf = 1;
  var e = Iu(), r = $m();
  function t(n, a, s, i, o) {
    var u = -1, c = n.length;
    for (s || (s = r), o || (o = []); ++u < c; ) {
      var l = n[u];
      a > 0 && s(l) ? a > 1 ? t(l, a - 1, s, i, o) : e(o, l) : i || (o[o.length] = l);
    }
    return o;
  }
  return ys = t, ys;
}
var ms, Rf;
function Lm() {
  if (Rf) return ms;
  Rf = 1;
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
  return ms = e, ms;
}
var bs, Tf;
function wg() {
  if (Tf) return bs;
  Tf = 1;
  var e = Lm(), r = Math.max;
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
  return bs = t, bs;
}
var _s, kf;
function jm() {
  if (kf) return _s;
  kf = 1;
  var e = qu(), r = Fp(), t = Lr(), n = r ? function(a, s) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(s),
      writable: !0
    });
  } : t;
  return _s = n, _s;
}
var ws, Pf;
function Fm() {
  if (Pf) return ws;
  Pf = 1;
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
  return ws = n, ws;
}
var Is, Af;
function Ig() {
  if (Af) return Is;
  Af = 1;
  var e = jm(), r = Fm(), t = r(e);
  return Is = t, Is;
}
var Cs, Of;
function Ht() {
  if (Of) return Cs;
  Of = 1;
  var e = Lr(), r = wg(), t = Ig();
  function n(a, s) {
    return t(r(a, s, e), a + "");
  }
  return Cs = n, Cs;
}
var qs, Nf;
function Cg() {
  if (Nf) return qs;
  Nf = 1;
  function e(r, t, n, a) {
    for (var s = r.length, i = n + (a ? 1 : -1); a ? i-- : ++i < s; )
      if (t(r[i], i, r))
        return i;
    return -1;
  }
  return qs = e, qs;
}
var Ss, Df;
function zm() {
  if (Df) return Ss;
  Df = 1;
  function e(r) {
    return r !== r;
  }
  return Ss = e, Ss;
}
var Es, Mf;
function Bm() {
  if (Mf) return Es;
  Mf = 1;
  function e(r, t, n) {
    for (var a = n - 1, s = r.length; ++a < s; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return Es = e, Es;
}
var xs, $f;
function Gm() {
  if ($f) return xs;
  $f = 1;
  var e = Cg(), r = zm(), t = Bm();
  function n(a, s, i) {
    return s === s ? t(a, s, i) : e(a, r, i);
  }
  return xs = n, xs;
}
var Rs, Lf;
function Um() {
  if (Lf) return Rs;
  Lf = 1;
  var e = Gm();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return Rs = r, Rs;
}
var Ts, jf;
function Km() {
  if (jf) return Ts;
  jf = 1;
  function e(r, t, n) {
    for (var a = -1, s = r == null ? 0 : r.length; ++a < s; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return Ts = e, Ts;
}
var ks, Ff;
function Vm() {
  if (Ff) return ks;
  Ff = 1;
  function e() {
  }
  return ks = e, ks;
}
var Ps, zf;
function Hm() {
  if (zf) return Ps;
  zf = 1;
  var e = Yp(), r = Vm(), t = xu(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(s) {
    return new e(s);
  } : r;
  return Ps = a, Ps;
}
var As, Bf;
function Wm() {
  if (Bf) return As;
  Bf = 1;
  var e = ig(), r = Um(), t = Km(), n = sg(), a = Hm(), s = xu(), i = 200;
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
        var k = u[d], w = c ? c(k) : k;
        if (k = l || k !== 0 ? k : 0, y && w === w) {
          for (var $ = m.length; $--; )
            if (m[$] === w)
              continue e;
          c && m.push(w), v.push(k);
        } else p(m, w, l) || (m !== v && m.push(w), v.push(k));
      }
    return v;
  }
  return As = o, As;
}
var Os, Gf;
function qg() {
  if (Gf) return Os;
  Gf = 1;
  var e = mr(), r = dr();
  function t(n) {
    return r(n) && e(n);
  }
  return Os = t, Os;
}
var Ns, Uf;
function Qm() {
  if (Uf) return Ns;
  Uf = 1;
  var e = Tu(), r = Ht(), t = Wm(), n = qg(), a = r(function(s) {
    return t(e(s, 1, n, !0));
  });
  return Ns = a, Ns;
}
var Ds, Kf;
function Ym() {
  if (Kf) return Ds;
  Kf = 1;
  var e = Ut();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return Ds = r, Ds;
}
var Ms, Vf;
function Sg() {
  if (Vf) return Ms;
  Vf = 1;
  var e = Ym(), r = Tr();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Ms = t, Ms;
}
var $s, Hf;
function ar() {
  if (Hf) return $s;
  Hf = 1;
  var e;
  if (typeof pu == "function")
    try {
      e = {
        clone: nm(),
        constant: qu(),
        each: ag(),
        filter: gg(),
        has: vg(),
        isArray: $e(),
        isEmpty: xm(),
        isFunction: ct(),
        isUndefined: yg(),
        keys: Tr(),
        map: bg(),
        reduce: _g(),
        size: Dm(),
        transform: Mm(),
        union: Qm(),
        values: Sg()
      };
    } catch {
    }
  return e || (e = window._), $s = e, $s;
}
var Ls, Wf;
function ku() {
  if (Wf) return Ls;
  Wf = 1;
  var e = ar();
  Ls = a;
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
  return Ls;
}
var js, Qf;
function Jm() {
  return Qf || (Qf = 1, js = "2.1.8"), js;
}
var Fs, Yf;
function Xm() {
  return Yf || (Yf = 1, Fs = {
    Graph: ku(),
    version: Jm()
  }), Fs;
}
var zs, Jf;
function Zm() {
  if (Jf) return zs;
  Jf = 1;
  var e = ar(), r = ku();
  zs = {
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
  return zs;
}
var Bs, Xf;
function eb() {
  if (Xf) return Bs;
  Xf = 1;
  var e = ar();
  Bs = r;
  function r(t) {
    var n = {}, a = [], s;
    function i(o) {
      e.has(n, o) || (n[o] = !0, s.push(o), e.each(t.successors(o), i), e.each(t.predecessors(o), i));
    }
    return e.each(t.nodes(), function(o) {
      s = [], i(o), s.length && a.push(s);
    }), a;
  }
  return Bs;
}
var Gs, Zf;
function Eg() {
  if (Zf) return Gs;
  Zf = 1;
  var e = ar();
  Gs = r;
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
  }, Gs;
}
var Us, eh;
function xg() {
  if (eh) return Us;
  eh = 1;
  var e = ar(), r = Eg();
  Us = n;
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
  return Us;
}
var Ks, rh;
function rb() {
  if (rh) return Ks;
  rh = 1;
  var e = xg(), r = ar();
  Ks = t;
  function t(n, a, s) {
    return r.transform(n.nodes(), function(i, o) {
      i[o] = e(n, o, a, s);
    }, {});
  }
  return Ks;
}
var Vs, th;
function Rg() {
  if (th) return Vs;
  th = 1;
  var e = ar();
  Vs = r;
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
  return Vs;
}
var Hs, nh;
function tb() {
  if (nh) return Hs;
  nh = 1;
  var e = ar(), r = Rg();
  Hs = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return Hs;
}
var Ws, ah;
function nb() {
  if (ah) return Ws;
  ah = 1;
  var e = ar();
  Ws = t;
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
  return Ws;
}
var Qs, ih;
function Tg() {
  if (ih) return Qs;
  ih = 1;
  var e = ar();
  Qs = r, r.CycleException = t;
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
  return t.prototype = new Error(), Qs;
}
var Ys, sh;
function ab() {
  if (sh) return Ys;
  sh = 1;
  var e = Tg();
  Ys = r;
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
  return Ys;
}
var Js, oh;
function kg() {
  if (oh) return Js;
  oh = 1;
  var e = ar();
  Js = r;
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
  return Js;
}
var Xs, uh;
function ib() {
  if (uh) return Xs;
  uh = 1;
  var e = kg();
  Xs = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return Xs;
}
var Zs, lh;
function sb() {
  if (lh) return Zs;
  lh = 1;
  var e = kg();
  Zs = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return Zs;
}
var eo, ch;
function ob() {
  if (ch) return eo;
  ch = 1;
  var e = ar(), r = ku(), t = Eg();
  eo = n;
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
  return eo;
}
var ro, dh;
function ub() {
  return dh || (dh = 1, ro = {
    components: eb(),
    dijkstra: xg(),
    dijkstraAll: rb(),
    findCycles: tb(),
    floydWarshall: nb(),
    isAcyclic: ab(),
    postorder: ib(),
    preorder: sb(),
    prim: ob(),
    tarjan: Rg(),
    topsort: Tg()
  }), ro;
}
var to, fh;
function lb() {
  if (fh) return to;
  fh = 1;
  var e = Xm();
  return to = {
    Graph: e.Graph,
    json: Zm(),
    alg: ub(),
    version: e.version
  }, to;
}
var Rt;
if (typeof pu == "function")
  try {
    Rt = lb();
  } catch {
  }
Rt || (Rt = window.graphlib);
var or = Rt, no, hh;
function cb() {
  if (hh) return no;
  hh = 1;
  var e = rg(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return no = n, no;
}
var ao, ph;
function Wt() {
  if (ph) return ao;
  ph = 1;
  var e = Vr(), r = mr(), t = jt(), n = nr();
  function a(s, i, o) {
    if (!n(o))
      return !1;
    var u = typeof i;
    return (u == "number" ? r(o) && t(i, o.length) : u == "string" && i in o) ? e(o[i], s) : !1;
  }
  return ao = a, ao;
}
var io, gh;
function db() {
  if (gh) return io;
  gh = 1;
  var e = Ht(), r = Vr(), t = Wt(), n = $r(), a = Object.prototype, s = a.hasOwnProperty, i = e(function(o, u) {
    o = Object(o);
    var c = -1, l = u.length, d = l > 2 ? u[2] : void 0;
    for (d && t(u[0], u[1], d) && (l = 1); ++c < l; )
      for (var p = u[c], g = n(p), y = -1, v = g.length; ++y < v; ) {
        var m = g[y], A = o[m];
        (A === void 0 || r(A, a[m]) && !s.call(o, m)) && (o[m] = p[m]);
      }
    return o;
  });
  return io = i, io;
}
var so, vh;
function fb() {
  if (vh) return so;
  vh = 1;
  var e = br(), r = mr(), t = Tr();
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
  return so = n, so;
}
var oo, yh;
function hb() {
  if (yh) return oo;
  yh = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return oo = r, oo;
}
var uo, mh;
function pb() {
  if (mh) return uo;
  mh = 1;
  var e = hb(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return uo = t, uo;
}
var lo, bh;
function gb() {
  if (bh) return lo;
  bh = 1;
  var e = pb(), r = nr(), t = Yr(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, s = /^0b[01]+$/i, i = /^0o[0-7]+$/i, o = parseInt;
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
  return lo = u, lo;
}
var co, _h;
function Pg() {
  if (_h) return co;
  _h = 1;
  var e = gb(), r = 1 / 0, t = 17976931348623157e292;
  function n(a) {
    if (!a)
      return a === 0 ? a : 0;
    if (a = e(a), a === r || a === -r) {
      var s = a < 0 ? -1 : 1;
      return s * t;
    }
    return a === a ? a : 0;
  }
  return co = n, co;
}
var fo, wh;
function vb() {
  if (wh) return fo;
  wh = 1;
  var e = Pg();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return fo = r, fo;
}
var ho, Ih;
function yb() {
  if (Ih) return ho;
  Ih = 1;
  var e = Cg(), r = br(), t = vb(), n = Math.max;
  function a(s, i, o) {
    var u = s == null ? 0 : s.length;
    if (!u)
      return -1;
    var c = o == null ? 0 : t(o);
    return c < 0 && (c = n(u + c, 0)), e(s, r(i, 3), c);
  }
  return ho = a, ho;
}
var po, Ch;
function mb() {
  if (Ch) return po;
  Ch = 1;
  var e = fb(), r = yb(), t = e(r);
  return po = t, po;
}
var go, qh;
function Ag() {
  if (qh) return go;
  qh = 1;
  var e = Tu();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return go = r, go;
}
var vo, Sh;
function bb() {
  if (Sh) return vo;
  Sh = 1;
  var e = Su(), r = tg(), t = $r();
  function n(a, s) {
    return a == null ? a : e(a, r(s), t);
  }
  return vo = n, vo;
}
var yo, Eh;
function _b() {
  if (Eh) return yo;
  Eh = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return yo = e, yo;
}
var mo, xh;
function wb() {
  if (xh) return mo;
  xh = 1;
  var e = $t(), r = Eu(), t = br();
  function n(a, s) {
    var i = {};
    return s = t(s, 3), r(a, function(o, u, c) {
      e(i, u, s(o, u, c));
    }), i;
  }
  return mo = n, mo;
}
var bo, Rh;
function Pu() {
  if (Rh) return bo;
  Rh = 1;
  var e = Yr();
  function r(t, n, a) {
    for (var s = -1, i = t.length; ++s < i; ) {
      var o = t[s], u = n(o);
      if (u != null && (c === void 0 ? u === u && !e(u) : a(u, c)))
        var c = u, l = o;
    }
    return l;
  }
  return bo = r, bo;
}
var _o, Th;
function Ib() {
  if (Th) return _o;
  Th = 1;
  function e(r, t) {
    return r > t;
  }
  return _o = e, _o;
}
var wo, kh;
function Cb() {
  if (kh) return wo;
  kh = 1;
  var e = Pu(), r = Ib(), t = Lr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return wo = n, wo;
}
var Io, Ph;
function Og() {
  if (Ph) return Io;
  Ph = 1;
  var e = $t(), r = Vr();
  function t(n, a, s) {
    (s !== void 0 && !r(n[a], s) || s === void 0 && !(a in n)) && e(n, a, s);
  }
  return Io = t, Io;
}
var Co, Ah;
function qb() {
  if (Ah) return Co;
  Ah = 1;
  var e = Dr(), r = Bt(), t = dr(), n = "[object Object]", a = Function.prototype, s = Object.prototype, i = a.toString, o = s.hasOwnProperty, u = i.call(Object);
  function c(l) {
    if (!t(l) || e(l) != n)
      return !1;
    var d = r(l);
    if (d === null)
      return !0;
    var p = o.call(d, "constructor") && d.constructor;
    return typeof p == "function" && p instanceof p && i.call(p) == u;
  }
  return Co = c, Co;
}
var qo, Oh;
function Ng() {
  if (Oh) return qo;
  Oh = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return qo = e, qo;
}
var So, Nh;
function Sb() {
  if (Nh) return So;
  Nh = 1;
  var e = dt(), r = $r();
  function t(n) {
    return e(n, r(n));
  }
  return So = t, So;
}
var Eo, Dh;
function Eb() {
  if (Dh) return Eo;
  Dh = 1;
  var e = Og(), r = Gp(), t = Xp(), n = Up(), a = eg(), s = ft(), i = $e(), o = qg(), u = Wr(), c = ct(), l = nr(), d = qb(), p = ht(), g = Ng(), y = Sb();
  function v(m, A, k, w, $, B, b) {
    var x = g(m, k), N = g(A, k), Y = b.get(N);
    if (Y) {
      e(m, k, Y);
      return;
    }
    var U = B ? B(x, N, k + "", m, A, b) : void 0, z = U === void 0;
    if (z) {
      var ee = i(N), ae = !ee && u(N), ue = !ee && !ae && p(N);
      U = N, ee || ae || ue ? i(x) ? U = x : o(x) ? U = n(x) : ae ? (z = !1, U = r(N, !0)) : ue ? (z = !1, U = t(N, !0)) : U = [] : d(N) || s(N) ? (U = x, s(x) ? U = y(x) : (!l(x) || c(x)) && (U = a(N))) : z = !1;
    }
    z && (b.set(N, U), $(U, N, w, B, b), b.delete(N)), e(m, k, U);
  }
  return Eo = v, Eo;
}
var xo, Mh;
function xb() {
  if (Mh) return xo;
  Mh = 1;
  var e = Mt(), r = Og(), t = Su(), n = Eb(), a = nr(), s = $r(), i = Ng();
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
  return xo = o, xo;
}
var Ro, $h;
function Rb() {
  if ($h) return Ro;
  $h = 1;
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
  return Ro = t, Ro;
}
var To, Lh;
function Tb() {
  if (Lh) return To;
  Lh = 1;
  var e = xb(), r = Rb(), t = r(function(n, a, s) {
    e(n, a, s);
  });
  return To = t, To;
}
var ko, jh;
function Dg() {
  if (jh) return ko;
  jh = 1;
  function e(r, t) {
    return r < t;
  }
  return ko = e, ko;
}
var Po, Fh;
function kb() {
  if (Fh) return Po;
  Fh = 1;
  var e = Pu(), r = Dg(), t = Lr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return Po = n, Po;
}
var Ao, zh;
function Pb() {
  if (zh) return Ao;
  zh = 1;
  var e = Pu(), r = br(), t = Dg();
  function n(a, s) {
    return a && a.length ? e(a, r(s, 2), t) : void 0;
  }
  return Ao = n, Ao;
}
var Oo, Bh;
function Ab() {
  if (Bh) return Oo;
  Bh = 1;
  var e = sr(), r = function() {
    return e.Date.now();
  };
  return Oo = r, Oo;
}
var No, Gh;
function Ob() {
  if (Gh) return No;
  Gh = 1;
  var e = Lt(), r = Kt(), t = jt(), n = nr(), a = pt();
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
  return No = s, No;
}
var Do, Uh;
function Nb() {
  if (Uh) return Do;
  Uh = 1;
  var e = Vt(), r = Ob(), t = Kt();
  function n(a, s, i) {
    for (var o = -1, u = s.length, c = {}; ++o < u; ) {
      var l = s[o], d = e(a, l);
      i(d, l) && r(c, t(l, a), d);
    }
    return c;
  }
  return Do = n, Do;
}
var Mo, Kh;
function Db() {
  if (Kh) return Mo;
  Kh = 1;
  var e = Nb(), r = hg();
  function t(n, a) {
    return e(n, a, function(s, i) {
      return r(n, i);
    });
  }
  return Mo = t, Mo;
}
var $o, Vh;
function Mb() {
  if (Vh) return $o;
  Vh = 1;
  var e = Ag(), r = wg(), t = Ig();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return $o = n, $o;
}
var Lo, Hh;
function $b() {
  if (Hh) return Lo;
  Hh = 1;
  var e = Db(), r = Mb(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return Lo = t, Lo;
}
var jo, Wh;
function Lb() {
  if (Wh) return jo;
  Wh = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, s, i) {
    for (var o = -1, u = r(e((a - n) / (s || 1)), 0), c = Array(u); u--; )
      c[i ? u : ++o] = n, n += s;
    return c;
  }
  return jo = t, jo;
}
var Fo, Qh;
function jb() {
  if (Qh) return Fo;
  Qh = 1;
  var e = Lb(), r = Wt(), t = Pg();
  function n(a) {
    return function(s, i, o) {
      return o && typeof o != "number" && r(s, i, o) && (i = o = void 0), s = t(s), i === void 0 ? (i = s, s = 0) : i = t(i), o = o === void 0 ? s < i ? 1 : -1 : t(o), e(s, i, o, a);
    };
  }
  return Fo = n, Fo;
}
var zo, Yh;
function Fb() {
  if (Yh) return zo;
  Yh = 1;
  var e = jb(), r = e();
  return zo = r, zo;
}
var Bo, Jh;
function zb() {
  if (Jh) return Bo;
  Jh = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return Bo = e, Bo;
}
var Go, Xh;
function Bb() {
  if (Xh) return Go;
  Xh = 1;
  var e = Yr();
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
  return Go = r, Go;
}
var Uo, Zh;
function Gb() {
  if (Zh) return Uo;
  Zh = 1;
  var e = Bb();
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
  return Uo = r, Uo;
}
var Ko, ep;
function Ub() {
  if (ep) return Ko;
  ep = 1;
  var e = Ut(), r = Vt(), t = br(), n = mg(), a = zb(), s = Ft(), i = Gb(), o = Lr(), u = $e();
  function c(l, d, p) {
    d.length ? d = e(d, function(v) {
      return u(v) ? function(m) {
        return r(m, v.length === 1 ? v[0] : v);
      } : v;
    }) : d = [o];
    var g = -1;
    d = e(d, s(t));
    var y = n(l, function(v, m, A) {
      var k = e(d, function(w) {
        return w(v);
      });
      return { criteria: k, index: ++g, value: v };
    });
    return a(y, function(v, m) {
      return i(v, m, p);
    });
  }
  return Ko = c, Ko;
}
var Vo, rp;
function Kb() {
  if (rp) return Vo;
  rp = 1;
  var e = Tu(), r = Ub(), t = Ht(), n = Wt(), a = t(function(s, i) {
    if (s == null)
      return [];
    var o = i.length;
    return o > 1 && n(s, i[0], i[1]) ? i = [] : o > 2 && n(i[0], i[1], i[2]) && (i = [i[0]]), r(s, e(i, 1), []);
  });
  return Vo = a, Vo;
}
var Ho, tp;
function Vb() {
  if (tp) return Ho;
  tp = 1;
  var e = dg(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return Ho = t, Ho;
}
var Wo, np;
function Hb() {
  if (np) return Wo;
  np = 1;
  function e(r, t, n) {
    for (var a = -1, s = r.length, i = t.length, o = {}; ++a < s; ) {
      var u = a < i ? t[a] : void 0;
      n(o, r[a], u);
    }
    return o;
  }
  return Wo = e, Wo;
}
var Qo, ap;
function Wb() {
  if (ap) return Qo;
  ap = 1;
  var e = Lt(), r = Hb();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return Qo = t, Qo;
}
var Tt;
if (typeof pu == "function")
  try {
    Tt = {
      cloneDeep: cb(),
      constant: qu(),
      defaults: db(),
      each: ag(),
      filter: gg(),
      find: mb(),
      flatten: Ag(),
      forEach: ng(),
      forIn: bb(),
      has: vg(),
      isUndefined: yg(),
      last: _b(),
      map: bg(),
      mapValues: wb(),
      max: Cb(),
      merge: Tb(),
      min: kb(),
      minBy: Pb(),
      now: Ab(),
      pick: $b(),
      range: Fb(),
      reduce: _g(),
      sortBy: Kb(),
      uniqueId: Vb(),
      values: Sg(),
      zipObject: Wb()
    };
  } catch {
  }
Tt || (Tt = window._);
var Ae = Tt, Qb = Qt;
function Qt() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
Qt.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return Mg(r), r;
};
Qt.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && Mg(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Qt.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, Yb)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function Mg(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function Yb(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var pr = Ae, Jb = or.Graph, Xb = Qb, Zb = r_, e_ = pr.constant(1);
function r_(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = n_(e, r || e_), n = t_(t.graph, t.buckets, t.zeroIdx);
  return pr.flatten(pr.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function t_(e, r, t) {
  for (var n = [], a = r[r.length - 1], s = r[0], i; e.nodeCount(); ) {
    for (; i = s.dequeue(); )
      Yo(e, r, t, i);
    for (; i = a.dequeue(); )
      Yo(e, r, t, i);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (i = r[o].dequeue(), i) {
          n = n.concat(Yo(e, r, t, i, !0));
          break;
        }
    }
  }
  return n;
}
function Yo(e, r, t, n, a) {
  var s = a ? [] : void 0;
  return pr.forEach(e.inEdges(n.v), function(i) {
    var o = e.edge(i), u = e.node(i.v);
    a && s.push({ v: i.v, w: i.w }), u.out -= o, cu(r, t, u);
  }), pr.forEach(e.outEdges(n.v), function(i) {
    var o = e.edge(i), u = i.w, c = e.node(u);
    c.in -= o, cu(r, t, c);
  }), e.removeNode(n.v), s;
}
function n_(e, r) {
  var t = new Jb(), n = 0, a = 0;
  pr.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), pr.forEach(e.edges(), function(o) {
    var u = t.edge(o.v, o.w) || 0, c = r(o), l = u + c;
    t.setEdge(o.v, o.w, l), a = Math.max(a, t.node(o.v).out += c), n = Math.max(n, t.node(o.w).in += c);
  });
  var s = pr.range(a + n + 3).map(function() {
    return new Xb();
  }), i = n + 1;
  return pr.forEach(t.nodes(), function(o) {
    cu(s, i, t.node(o));
  }), { graph: t, buckets: s, zeroIdx: i };
}
function cu(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var Nr = Ae, a_ = Zb, i_ = {
  run: s_,
  undo: u_
};
function s_(e) {
  var r = e.graph().acyclicer === "greedy" ? a_(e, t(e)) : o_(e);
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
function o_(e) {
  var r = [], t = {}, n = {};
  function a(s) {
    Nr.has(n, s) || (n[s] = !0, t[s] = !0, Nr.forEach(e.outEdges(s), function(i) {
      Nr.has(t, i.w) ? r.push(i) : a(i.w);
    }), delete t[s]);
  }
  return Nr.forEach(e.nodes(), a), r;
}
function u_(e) {
  Nr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var _e = Ae, $g = or.Graph, Ye = {
  addDummyNode: Lg,
  simplify: l_,
  asNonCompoundGraph: c_,
  successorWeights: d_,
  predecessorWeights: f_,
  intersectRect: h_,
  buildLayerMatrix: p_,
  normalizeRanks: g_,
  removeEmptyRanks: v_,
  addBorderNode: y_,
  maxRank: jg,
  partition: m_,
  time: b_,
  notime: __
};
function Lg(e, r, t, n) {
  var a;
  do
    a = _e.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function l_(e) {
  var r = new $g().setGraph(e.graph());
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
function c_(e) {
  var r = new $g({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return _e.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), _e.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function d_(e) {
  var r = _e.map(e.nodes(), function(t) {
    var n = {};
    return _e.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return _e.zipObject(e.nodes(), r);
}
function f_(e) {
  var r = _e.map(e.nodes(), function(t) {
    var n = {};
    return _e.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return _e.zipObject(e.nodes(), r);
}
function h_(e, r) {
  var t = e.x, n = e.y, a = r.x - t, s = r.y - n, i = e.width / 2, o = e.height / 2;
  if (!a && !s)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var u, c;
  return Math.abs(s) * i > Math.abs(a) * o ? (s < 0 && (o = -o), u = o * a / s, c = o) : (a < 0 && (i = -i), u = i, c = i * s / a), { x: t + u, y: n + c };
}
function p_(e) {
  var r = _e.map(_e.range(jg(e) + 1), function() {
    return [];
  });
  return _e.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    _e.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function g_(e) {
  var r = _e.min(_e.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  _e.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    _e.has(n, "rank") && (n.rank -= r);
  });
}
function v_(e) {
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
function y_(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), Lg(e, "border", a, r);
}
function jg(e) {
  return _e.max(_e.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!_e.isUndefined(t))
      return t;
  }));
}
function m_(e, r) {
  var t = { lhs: [], rhs: [] };
  return _e.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function b_(e, r) {
  var t = _e.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (_e.now() - t) + "ms");
  }
}
function __(e, r) {
  return r();
}
var Fg = Ae, w_ = Ye, I_ = {
  run: C_,
  undo: S_
};
function C_(e) {
  e.graph().dummyChains = [], Fg.forEach(e.edges(), function(r) {
    q_(e, r);
  });
}
function q_(e, r) {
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
      }, c = w_.addDummyNode(e, "edge", l, "_d"), n === u && (l.width = o.width, l.height = o.height, l.dummy = "edge-label", l.labelpos = o.labelpos), e.setEdge(t, c, { weight: o.weight }, i), d === 0 && e.graph().dummyChains.push(c), t = c;
    e.setEdge(t, a, { weight: o.weight }, i);
  }
}
function S_(e) {
  Fg.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var It = Ae, Yt = {
  longestPath: E_,
  slack: x_
};
function E_(e) {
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
function x_(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var kt = Ae, R_ = or.Graph, Pt = Yt.slack, zg = T_;
function T_(e) {
  var r = new R_({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, s; k_(r, e) < n; )
    a = P_(r, e), s = r.hasNode(a.v) ? Pt(e, a) : -Pt(e, a), A_(r, e, s);
  return r;
}
function k_(e, r) {
  function t(n) {
    kt.forEach(r.nodeEdges(n), function(a) {
      var s = a.v, i = n === s ? a.w : s;
      !e.hasNode(i) && !Pt(r, a) && (e.setNode(i, {}), e.setEdge(n, i, {}), t(i));
    });
  }
  return kt.forEach(e.nodes(), t), e.nodeCount();
}
function P_(e, r) {
  return kt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return Pt(r, t);
  });
}
function A_(e, r, t) {
  kt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var yr = Ae, O_ = zg, N_ = Yt.slack, D_ = Yt.longestPath, M_ = or.alg.preorder, $_ = or.alg.postorder, L_ = Ye.simplify, j_ = jr;
jr.initLowLimValues = Ou;
jr.initCutValues = Au;
jr.calcCutValue = Bg;
jr.leaveEdge = Ug;
jr.enterEdge = Kg;
jr.exchangeEdges = Vg;
function jr(e) {
  e = L_(e), D_(e);
  var r = O_(e);
  Ou(r), Au(r, e);
  for (var t, n; t = Ug(r); )
    n = Kg(r, e, t), Vg(r, e, t, n);
}
function Au(e, r) {
  var t = $_(e, e.nodes());
  t = t.slice(0, t.length - 1), yr.forEach(t, function(n) {
    F_(e, r, n);
  });
}
function F_(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = Bg(e, r, t);
}
function Bg(e, r, t) {
  var n = e.node(t), a = n.parent, s = !0, i = r.edge(t, a), o = 0;
  return i || (s = !1, i = r.edge(a, t)), o = i.weight, yr.forEach(r.nodeEdges(t), function(u) {
    var c = u.v === t, l = c ? u.w : u.v;
    if (l !== a) {
      var d = c === s, p = r.edge(u).weight;
      if (o += d ? p : -p, B_(e, t, l)) {
        var g = e.edge(t, l).cutvalue;
        o += d ? -g : g;
      }
    }
  }), o;
}
function Ou(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), Gg(e, {}, 1, r);
}
function Gg(e, r, t, n, a) {
  var s = t, i = e.node(n);
  return r[n] = !0, yr.forEach(e.neighbors(n), function(o) {
    yr.has(r, o) || (t = Gg(e, r, t, o, n));
  }), i.low = s, i.lim = t++, a ? i.parent = a : delete i.parent, t;
}
function Ug(e) {
  return yr.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function Kg(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var s = e.node(n), i = e.node(a), o = s, u = !1;
  s.lim > i.lim && (o = i, u = !0);
  var c = yr.filter(r.edges(), function(l) {
    return u === ip(e, e.node(l.v), o) && u !== ip(e, e.node(l.w), o);
  });
  return yr.minBy(c, function(l) {
    return N_(r, l);
  });
}
function Vg(e, r, t, n) {
  var a = t.v, s = t.w;
  e.removeEdge(a, s), e.setEdge(n.v, n.w, {}), Ou(e), Au(e, r), z_(e, r);
}
function z_(e, r) {
  var t = yr.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = M_(e, t);
  n = n.slice(1), yr.forEach(n, function(a) {
    var s = e.node(a).parent, i = r.edge(a, s), o = !1;
    i || (i = r.edge(s, a), o = !0), r.node(a).rank = r.node(s).rank + (o ? i.minlen : -i.minlen);
  });
}
function B_(e, r, t) {
  return e.hasEdge(r, t);
}
function ip(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var G_ = Yt, Hg = G_.longestPath, U_ = zg, K_ = j_, V_ = H_;
function H_(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      sp(e);
      break;
    case "tight-tree":
      Q_(e);
      break;
    case "longest-path":
      W_(e);
      break;
    default:
      sp(e);
  }
}
var W_ = Hg;
function Q_(e) {
  Hg(e), U_(e);
}
function sp(e) {
  K_(e);
}
var du = Ae, Y_ = J_;
function J_(e) {
  var r = Z_(e);
  du.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, s = X_(e, r, a.v, a.w), i = s.path, o = s.lca, u = 0, c = i[u], l = !0; t !== a.w; ) {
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
function X_(e, r, t, n) {
  var a = [], s = [], i = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), u, c;
  u = t;
  do
    u = e.parent(u), a.push(u);
  while (u && (r[u].low > i || o > r[u].lim));
  for (c = u, u = n; (u = e.parent(u)) !== c; )
    s.push(u);
  return { path: a.concat(s.reverse()), lca: c };
}
function Z_(e) {
  var r = {}, t = 0;
  function n(a) {
    var s = t;
    du.forEach(e.children(a), n), r[a] = { low: s, lim: t++ };
  }
  return du.forEach(e.children(), n), r;
}
var gr = Ae, fu = Ye, ew = {
  run: rw,
  cleanup: aw
};
function rw(e) {
  var r = fu.addDummyNode(e, "root", {}, "_root"), t = tw(e), n = gr.max(gr.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, gr.forEach(e.edges(), function(i) {
    e.edge(i).minlen *= a;
  });
  var s = nw(e) + 1;
  gr.forEach(e.children(), function(i) {
    Wg(e, r, a, s, n, t, i);
  }), e.graph().nodeRankFactor = a;
}
function Wg(e, r, t, n, a, s, i) {
  var o = e.children(i);
  if (!o.length) {
    i !== r && e.setEdge(r, i, { weight: 0, minlen: t });
    return;
  }
  var u = fu.addBorderNode(e, "_bt"), c = fu.addBorderNode(e, "_bb"), l = e.node(i);
  e.setParent(u, i), l.borderTop = u, e.setParent(c, i), l.borderBottom = c, gr.forEach(o, function(d) {
    Wg(e, r, t, n, a, s, d);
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
function tw(e) {
  var r = {};
  function t(n, a) {
    var s = e.children(n);
    s && s.length && gr.forEach(s, function(i) {
      t(i, a + 1);
    }), r[n] = a;
  }
  return gr.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function nw(e) {
  return gr.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function aw(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, gr.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var Jo = Ae, iw = Ye, sw = ow;
function ow(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && Jo.forEach(n, r), Jo.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var s = a.minRank, i = a.maxRank + 1; s < i; ++s)
        op(e, "borderLeft", "_bl", t, a, s), op(e, "borderRight", "_br", t, a, s);
    }
  }
  Jo.forEach(e.children(), r);
}
function op(e, r, t, n, a, s) {
  var i = { width: 0, height: 0, rank: s, borderType: r }, o = a[r][s - 1], u = iw.addDummyNode(e, "border", i, t);
  a[r][s] = u, e.setParent(u, n), o && e.setEdge(o, u, { weight: 1 });
}
var cr = Ae, uw = {
  adjust: lw,
  undo: cw
};
function lw(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && Qg(e);
}
function cw(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && dw(e), (r === "lr" || r === "rl") && (fw(e), Qg(e));
}
function Qg(e) {
  cr.forEach(e.nodes(), function(r) {
    up(e.node(r));
  }), cr.forEach(e.edges(), function(r) {
    up(e.edge(r));
  });
}
function up(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function dw(e) {
  cr.forEach(e.nodes(), function(r) {
    Xo(e.node(r));
  }), cr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    cr.forEach(t.points, Xo), cr.has(t, "y") && Xo(t);
  });
}
function Xo(e) {
  e.y = -e.y;
}
function fw(e) {
  cr.forEach(e.nodes(), function(r) {
    Zo(e.node(r));
  }), cr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    cr.forEach(t.points, Zo), cr.has(t, "x") && Zo(t);
  });
}
function Zo(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var hr = Ae, hw = pw;
function pw(e) {
  var r = {}, t = hr.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = hr.max(hr.map(t, function(o) {
    return e.node(o).rank;
  })), a = hr.map(hr.range(n + 1), function() {
    return [];
  });
  function s(o) {
    if (!hr.has(r, o)) {
      r[o] = !0;
      var u = e.node(o);
      a[u.rank].push(o), hr.forEach(e.successors(o), s);
    }
  }
  var i = hr.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return hr.forEach(i, s), a;
}
var Cr = Ae, gw = vw;
function vw(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += yw(e, r[n - 1], r[n]);
  return t;
}
function yw(e, r, t) {
  for (var n = Cr.zipObject(
    t,
    Cr.map(t, function(c, l) {
      return l;
    })
  ), a = Cr.flatten(Cr.map(r, function(c) {
    return Cr.sortBy(Cr.map(e.outEdges(c), function(l) {
      return { pos: n[l.w], weight: e.edge(l).weight };
    }), "pos");
  }), !0), s = 1; s < t.length; ) s <<= 1;
  var i = 2 * s - 1;
  s -= 1;
  var o = Cr.map(new Array(i), function() {
    return 0;
  }), u = 0;
  return Cr.forEach(a.forEach(function(c) {
    var l = c.pos + s;
    o[l] += c.weight;
    for (var d = 0; l > 0; )
      l % 2 && (d += o[l + 1]), l = l - 1 >> 1, o[l] += c.weight;
    u += c.weight * d;
  })), u;
}
var lp = Ae, mw = bw;
function bw(e, r) {
  return lp.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = lp.reduce(n, function(s, i) {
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
var Ze = Ae, _w = ww;
function ww(e, r) {
  var t = {};
  Ze.forEach(e, function(a, s) {
    var i = t[a.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [a.v],
      i: s
    };
    Ze.isUndefined(a.barycenter) || (i.barycenter = a.barycenter, i.weight = a.weight);
  }), Ze.forEach(r.edges(), function(a) {
    var s = t[a.v], i = t[a.w];
    !Ze.isUndefined(s) && !Ze.isUndefined(i) && (i.indegree++, s.out.push(t[a.w]));
  });
  var n = Ze.filter(t, function(a) {
    return !a.indegree;
  });
  return Iw(n);
}
function Iw(e) {
  var r = [];
  function t(s) {
    return function(i) {
      i.merged || (Ze.isUndefined(i.barycenter) || Ze.isUndefined(s.barycenter) || i.barycenter >= s.barycenter) && Cw(s, i);
    };
  }
  function n(s) {
    return function(i) {
      i.in.push(s), --i.indegree === 0 && e.push(i);
    };
  }
  for (; e.length; ) {
    var a = e.pop();
    r.push(a), Ze.forEach(a.in.reverse(), t(a)), Ze.forEach(a.out, n(a));
  }
  return Ze.map(
    Ze.filter(r, function(s) {
      return !s.merged;
    }),
    function(s) {
      return Ze.pick(s, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function Cw(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var it = Ae, qw = Ye, Sw = Ew;
function Ew(e, r) {
  var t = qw.partition(e, function(l) {
    return it.has(l, "barycenter");
  }), n = t.lhs, a = it.sortBy(t.rhs, function(l) {
    return -l.i;
  }), s = [], i = 0, o = 0, u = 0;
  n.sort(xw(!!r)), u = cp(s, a, u), it.forEach(n, function(l) {
    u += l.vs.length, s.push(l.vs), i += l.barycenter * l.weight, o += l.weight, u = cp(s, a, u);
  });
  var c = { vs: it.flatten(s, !0) };
  return o && (c.barycenter = i / o, c.weight = o), c;
}
function cp(e, r, t) {
  for (var n; r.length && (n = it.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function xw(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Sr = Ae, Rw = mw, Tw = _w, kw = Sw, Pw = Yg;
function Yg(e, r, t, n) {
  var a = e.children(r), s = e.node(r), i = s ? s.borderLeft : void 0, o = s ? s.borderRight : void 0, u = {};
  i && (a = Sr.filter(a, function(y) {
    return y !== i && y !== o;
  }));
  var c = Rw(e, a);
  Sr.forEach(c, function(y) {
    if (e.children(y.v).length) {
      var v = Yg(e, y.v, t, n);
      u[y.v] = v, Sr.has(v, "barycenter") && Ow(y, v);
    }
  });
  var l = Tw(c, t);
  Aw(l, u);
  var d = kw(l, n);
  if (i && (d.vs = Sr.flatten([i, d.vs, o], !0), e.predecessors(i).length)) {
    var p = e.node(e.predecessors(i)[0]), g = e.node(e.predecessors(o)[0]);
    Sr.has(d, "barycenter") || (d.barycenter = 0, d.weight = 0), d.barycenter = (d.barycenter * d.weight + p.order + g.order) / (d.weight + 2), d.weight += 2;
  }
  return d;
}
function Aw(e, r) {
  Sr.forEach(e, function(t) {
    t.vs = Sr.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function Ow(e, r) {
  Sr.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var st = Ae, Nw = or.Graph, Dw = Mw;
function Mw(e, r, t) {
  var n = $w(e), a = new Nw({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(s) {
    return e.node(s);
  });
  return st.forEach(e.nodes(), function(s) {
    var i = e.node(s), o = e.parent(s);
    (i.rank === r || i.minRank <= r && r <= i.maxRank) && (a.setNode(s), a.setParent(s, o || n), st.forEach(e[t](s), function(u) {
      var c = u.v === s ? u.w : u.v, l = a.edge(c, s), d = st.isUndefined(l) ? 0 : l.weight;
      a.setEdge(c, s, { weight: e.edge(u).weight + d });
    }), st.has(i, "minRank") && a.setNode(s, {
      borderLeft: i.borderLeft[r],
      borderRight: i.borderRight[r]
    }));
  }), a;
}
function $w(e) {
  for (var r; e.hasNode(r = st.uniqueId("_root")); ) ;
  return r;
}
var Lw = Ae, jw = Fw;
function Fw(e, r, t) {
  var n = {}, a;
  Lw.forEach(t, function(s) {
    for (var i = e.parent(s), o, u; i; ) {
      if (o = e.parent(i), o ? (u = n[o], n[o] = i) : (u = a, a = i), u && u !== i) {
        r.setEdge(u, i);
        return;
      }
      i = o;
    }
  });
}
var xr = Ae, zw = hw, Bw = gw, Gw = Pw, Uw = Dw, Kw = jw, Vw = or.Graph, dp = Ye, Hw = Ww;
function Ww(e) {
  var r = dp.maxRank(e), t = fp(e, xr.range(1, r + 1), "inEdges"), n = fp(e, xr.range(r - 1, -1, -1), "outEdges"), a = zw(e);
  hp(e, a);
  for (var s = Number.POSITIVE_INFINITY, i, o = 0, u = 0; u < 4; ++o, ++u) {
    Qw(o % 2 ? t : n, o % 4 >= 2), a = dp.buildLayerMatrix(e);
    var c = Bw(e, a);
    c < s && (u = 0, i = xr.cloneDeep(a), s = c);
  }
  hp(e, i);
}
function fp(e, r, t) {
  return xr.map(r, function(n) {
    return Uw(e, n, t);
  });
}
function Qw(e, r) {
  var t = new Vw();
  xr.forEach(e, function(n) {
    var a = n.graph().root, s = Gw(n, a, t, r);
    xr.forEach(s.vs, function(i, o) {
      n.node(i).order = o;
    }), Kw(n, t, s.vs);
  });
}
function hp(e, r) {
  xr.forEach(r, function(t) {
    xr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var ie = Ae, Yw = or.Graph, Jw = Ye, Xw = {
  positionX: l1
};
function Zw(e, r) {
  var t = {};
  function n(a, s) {
    var i = 0, o = 0, u = a.length, c = ie.last(s);
    return ie.forEach(s, function(l, d) {
      var p = r1(e, l), g = p ? e.node(p).order : u;
      (p || l === c) && (ie.forEach(s.slice(o, d + 1), function(y) {
        ie.forEach(e.predecessors(y), function(v) {
          var m = e.node(v), A = m.order;
          (A < i || g < A) && !(m.dummy && e.node(y).dummy) && Jg(t, v, y);
        });
      }), o = d + 1, i = g);
    }), s;
  }
  return ie.reduce(r, n), t;
}
function e1(e, r) {
  var t = {};
  function n(s, i, o, u, c) {
    var l;
    ie.forEach(ie.range(i, o), function(d) {
      l = s[d], e.node(l).dummy && ie.forEach(e.predecessors(l), function(p) {
        var g = e.node(p);
        g.dummy && (g.order < u || g.order > c) && Jg(t, p, l);
      });
    });
  }
  function a(s, i) {
    var o = -1, u, c = 0;
    return ie.forEach(i, function(l, d) {
      if (e.node(l).dummy === "border") {
        var p = e.predecessors(l);
        p.length && (u = e.node(p[0]).order, n(i, c, d, o, u), c = d, o = u);
      }
      n(i, c, i.length, u, s.length);
    }), i;
  }
  return ie.reduce(r, a), t;
}
function r1(e, r) {
  if (e.node(r).dummy)
    return ie.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function Jg(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var a = e[r];
  a || (e[r] = a = {}), a[t] = !0;
}
function t1(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return ie.has(e[r], t);
}
function n1(e, r, t, n) {
  var a = {}, s = {}, i = {};
  return ie.forEach(r, function(o) {
    ie.forEach(o, function(u, c) {
      a[u] = u, s[u] = u, i[u] = c;
    });
  }), ie.forEach(r, function(o) {
    var u = -1;
    ie.forEach(o, function(c) {
      var l = n(c);
      if (l.length) {
        l = ie.sortBy(l, function(v) {
          return i[v];
        });
        for (var d = (l.length - 1) / 2, p = Math.floor(d), g = Math.ceil(d); p <= g; ++p) {
          var y = l[p];
          s[c] === c && u < i[y] && !t1(t, c, y) && (s[y] = c, s[c] = a[c] = a[y], u = i[y]);
        }
      }
    });
  }), { root: a, align: s };
}
function a1(e, r, t, n, a) {
  var s = {}, i = i1(e, r, t, a), o = a ? "borderLeft" : "borderRight";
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
  return u(c, i.predecessors.bind(i)), u(l, i.successors.bind(i)), ie.forEach(n, function(d) {
    s[d] = s[t[d]];
  }), s;
}
function i1(e, r, t, n) {
  var a = new Yw(), s = e.graph(), i = c1(s.nodesep, s.edgesep, n);
  return ie.forEach(r, function(o) {
    var u;
    ie.forEach(o, function(c) {
      var l = t[c];
      if (a.setNode(l), u) {
        var d = t[u], p = a.edge(d, l);
        a.setEdge(d, l, Math.max(i(e, c, u), p || 0));
      }
      u = c;
    });
  }), a;
}
function s1(e, r) {
  return ie.minBy(ie.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return ie.forIn(t, function(s, i) {
      var o = d1(e, i) / 2;
      n = Math.max(s + o, n), a = Math.min(s - o, a);
    }), n - a;
  });
}
function o1(e, r) {
  var t = ie.values(r), n = ie.min(t), a = ie.max(t);
  ie.forEach(["u", "d"], function(s) {
    ie.forEach(["l", "r"], function(i) {
      var o = s + i, u = e[o], c;
      if (u !== r) {
        var l = ie.values(u);
        c = i === "l" ? n - ie.min(l) : a - ie.max(l), c && (e[o] = ie.mapValues(u, function(d) {
          return d + c;
        }));
      }
    });
  });
}
function u1(e, r) {
  return ie.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = ie.sortBy(ie.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function l1(e) {
  var r = Jw.buildLayerMatrix(e), t = ie.merge(
    Zw(e, r),
    e1(e, r)
  ), n = {}, a;
  ie.forEach(["u", "d"], function(i) {
    a = i === "u" ? r : ie.values(r).reverse(), ie.forEach(["l", "r"], function(o) {
      o === "r" && (a = ie.map(a, function(d) {
        return ie.values(d).reverse();
      }));
      var u = (i === "u" ? e.predecessors : e.successors).bind(e), c = n1(e, a, t, u), l = a1(
        e,
        a,
        c.root,
        c.align,
        o === "r"
      );
      o === "r" && (l = ie.mapValues(l, function(d) {
        return -d;
      })), n[i + o] = l;
    });
  });
  var s = s1(e, n);
  return o1(n, s), u1(n, e.graph().align);
}
function c1(e, r, t) {
  return function(n, a, s) {
    var i = n.node(a), o = n.node(s), u = 0, c;
    if (u += i.width / 2, ie.has(i, "labelpos"))
      switch (i.labelpos.toLowerCase()) {
        case "l":
          c = -i.width / 2;
          break;
        case "r":
          c = i.width / 2;
          break;
      }
    if (c && (u += t ? c : -c), c = 0, u += (i.dummy ? r : e) / 2, u += (o.dummy ? r : e) / 2, u += o.width / 2, ie.has(o, "labelpos"))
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
function d1(e, r) {
  return e.node(r).width;
}
var ot = Ae, Xg = Ye, f1 = Xw.positionX, h1 = p1;
function p1(e) {
  e = Xg.asNonCompoundGraph(e), g1(e), ot.forEach(f1(e), function(r, t) {
    e.node(t).x = r;
  });
}
function g1(e) {
  var r = Xg.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  ot.forEach(r, function(a) {
    var s = ot.max(ot.map(a, function(i) {
      return e.node(i).height;
    }));
    ot.forEach(a, function(i) {
      e.node(i).y = n + s / 2;
    }), n += s + t;
  });
}
var fe = Ae, pp = i_, gp = I_, v1 = V_, y1 = Ye.normalizeRanks, m1 = Y_, b1 = Ye.removeEmptyRanks, vp = ew, _1 = sw, yp = uw, w1 = Hw, I1 = h1, Rr = Ye, C1 = or.Graph, q1 = S1;
function S1(e, r) {
  var t = r && r.debugTiming ? Rr.time : Rr.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return M1(e);
    });
    t("  runLayout", function() {
      E1(n, t);
    }), t("  updateInputGraph", function() {
      x1(e, n);
    });
  });
}
function E1(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    $1(e);
  }), r("    removeSelfEdges", function() {
    V1(e);
  }), r("    acyclic", function() {
    pp.run(e);
  }), r("    nestingGraph.run", function() {
    vp.run(e);
  }), r("    rank", function() {
    v1(Rr.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    L1(e);
  }), r("    removeEmptyRanks", function() {
    b1(e);
  }), r("    nestingGraph.cleanup", function() {
    vp.cleanup(e);
  }), r("    normalizeRanks", function() {
    y1(e);
  }), r("    assignRankMinMax", function() {
    j1(e);
  }), r("    removeEdgeLabelProxies", function() {
    F1(e);
  }), r("    normalize.run", function() {
    gp.run(e);
  }), r("    parentDummyChains", function() {
    m1(e);
  }), r("    addBorderSegments", function() {
    _1(e);
  }), r("    order", function() {
    w1(e);
  }), r("    insertSelfEdges", function() {
    H1(e);
  }), r("    adjustCoordinateSystem", function() {
    yp.adjust(e);
  }), r("    position", function() {
    I1(e);
  }), r("    positionSelfEdges", function() {
    W1(e);
  }), r("    removeBorderNodes", function() {
    K1(e);
  }), r("    normalize.undo", function() {
    gp.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    G1(e);
  }), r("    undoCoordinateSystem", function() {
    yp.undo(e);
  }), r("    translateGraph", function() {
    z1(e);
  }), r("    assignNodeIntersects", function() {
    B1(e);
  }), r("    reversePoints", function() {
    U1(e);
  }), r("    acyclic.undo", function() {
    pp.undo(e);
  });
}
function x1(e, r) {
  fe.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), fe.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, fe.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var R1 = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], T1 = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, k1 = ["acyclicer", "ranker", "rankdir", "align"], P1 = ["width", "height"], A1 = { width: 0, height: 0 }, O1 = ["minlen", "weight", "width", "height", "labeloffset"], N1 = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, D1 = ["labelpos"];
function M1(e) {
  var r = new C1({ multigraph: !0, compound: !0 }), t = ru(e.graph());
  return r.setGraph(fe.merge(
    {},
    T1,
    eu(t, R1),
    fe.pick(t, k1)
  )), fe.forEach(e.nodes(), function(n) {
    var a = ru(e.node(n));
    r.setNode(n, fe.defaults(eu(a, P1), A1)), r.setParent(n, e.parent(n));
  }), fe.forEach(e.edges(), function(n) {
    var a = ru(e.edge(n));
    r.setEdge(n, fe.merge(
      {},
      N1,
      eu(a, O1),
      fe.pick(a, D1)
    ));
  }), r;
}
function $1(e) {
  var r = e.graph();
  r.ranksep /= 2, fe.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function L1(e) {
  fe.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), s = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      Rr.addDummyNode(e, "edge-proxy", s, "_ep");
    }
  });
}
function j1(e) {
  var r = 0;
  fe.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = fe.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function F1(e) {
  fe.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function z1(e) {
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
function B1(e) {
  fe.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), s, i;
    t.points ? (s = t.points[0], i = t.points[t.points.length - 1]) : (t.points = [], s = a, i = n), t.points.unshift(Rr.intersectRect(n, s)), t.points.push(Rr.intersectRect(a, i));
  });
}
function G1(e) {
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
function U1(e) {
  fe.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function K1(e) {
  fe.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), s = e.node(fe.last(t.borderLeft)), i = e.node(fe.last(t.borderRight));
      t.width = Math.abs(i.x - s.x), t.height = Math.abs(a.y - n.y), t.x = s.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), fe.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function V1(e) {
  fe.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function H1(e) {
  var r = Rr.buildLayerMatrix(e);
  fe.forEach(r, function(t) {
    var n = 0;
    fe.forEach(t, function(a, s) {
      var i = e.node(a);
      i.order = s + n, fe.forEach(i.selfEdges, function(o) {
        Rr.addDummyNode(e, "selfedge", {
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
function W1(e) {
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
function eu(e, r) {
  return fe.mapValues(fe.pick(e, r), Number);
}
function ru(e) {
  var r = {};
  return fe.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var Ct = Ae, Q1 = Ye, Y1 = or.Graph, J1 = {
  debugOrdering: X1
};
function X1(e) {
  var r = Q1.buildLayerMatrix(e), t = new Y1({ compound: !0, multigraph: !0 }).setGraph({});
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
var Z1 = "0.8.5", eI = {
  graphlib: or,
  layout: q1,
  debug: J1,
  util: {
    time: Ye.time,
    notime: Ye.notime
  },
  version: Z1
};
const mp = /* @__PURE__ */ ay(eI), ut = 148, lt = 46, Nu = 80, Du = 44;
function rI(e) {
  if (e.nodes.length === 0) return e;
  const r = new mp.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: ut, height: lt });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  mp.layout(r);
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
const Zg = (e, r) => Math.abs(e.x - r.x) < ut + Nu && Math.abs(e.y - r.y) < lt + Du;
function bp(e) {
  const r = [], t = e.nodes.map((a) => {
    let s = Number.isFinite(a.x) ? a.x : 0, i = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((u) => Zg({ x: s, y: i }, u)) && o++ < 200; )
      s += ut + Nu, s > 2400 && (s = 80, i += lt + Du);
    return r.push({ x: s, y: i }), { ...a, x: s, y: i };
  });
  if (t.every((a, s) => a.x === e.nodes[s].x && a.y === e.nodes[s].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function tu(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((s) => Zg(n, s)) && a++ < 200; )
    n = { x: n.x + ut + Nu, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + lt + Du });
  return n;
}
const { Header: tI, Content: nI } = vv;
function aI({ ctx: e }) {
  var be, Or;
  const [r, t] = yv.useMessage(), [n, a] = C([]), [s, i] = C([]), [o, u] = C([]), [c, l] = C([]), [d, p] = C(""), [g, y] = C(1), [v, m] = C(!0), [A, k] = C([]), [w, $] = C(() => St()), [B, b] = C([]), x = B[0] ?? null, [N, Y] = C(null), [U, z] = C([]), [ee, ae] = C(!1), [ue, j] = C(!0), [le, W] = C(!1), [P, X] = C(!1), [O, S] = C(0), R = je([]), H = je([]), Q = je(null), we = je([]), qe = je(null), [Se, ur] = C(null), [Fr, kr] = C({}), [zr, lr] = C(!1), [_r, Ke] = C(!1), pe = je(1), He = je(e);
  He.current = e;
  const he = je(w.trigger);
  Pe(() => {
    he.current = w.trigger;
  }, [w.trigger]), Pe(() => {
    let _ = !0;
    const T = He.current.hubQuery;
    return Promise.allSettled([
      T("industrial/nodes"),
      T("industrial/workflows"),
      T("industrial/resources")
    ]).then(async ([J, ne, te]) => {
      var Re;
      if (!_) return;
      const de = [];
      if (J.status === "fulfilled" ? a(Ap(J.value)) : de.push(`节点描述: ${String(J.reason)}`), ne.status === "fulfilled") {
        const ce = Dp(ne.value);
        i(ce);
        const me = new URLSearchParams(window.location.search).get("workflowId"), Ee = me && ce.some((tr) => tr.workflowId === me) ? me : (Re = ce[0]) == null ? void 0 : Re.workflowId;
        Ee && Oe(Ee);
      } else de.push(`工作流: ${String(ne.reason)}`);
      if (te.status === "fulfilled") {
        const ce = Op(te.value);
        l(ce);
        const me = ce.map((Ee) => Ee.id);
        u(me), p((Ee) => Ee || me[0] || "");
      } else de.push(`资源: ${String(te.reason)}`);
      k(de);
      try {
        const ce = await He.current.hubQuery("industrial/file-samples");
        _ && kr((ce == null ? void 0 : ce.data) ?? ce ?? {});
      } catch {
      }
    }).finally(() => {
      _ && m(!1);
    }), () => {
      _ = !1;
    };
  }, []);
  const ge = qr(
    () => new Map(n.map((_) => [_.nodeTypeId, _])),
    [n]
  ), Ge = w.nodes.find((_) => _.id === x) ?? null, Ie = L((_) => {
    const T = _.filter(Boolean);
    b(T), Y(null), T.length && W(!0);
  }, []), Je = L(async (_, T, J) => {
    ae(!0);
    try {
      return await Qe().api.hubCommand(_, T), r.success(J), !0;
    } catch (ne) {
      return r.error(`${_} failed: ${ne instanceof Error ? ne.message : String(ne)}`), !1;
    } finally {
      ae(!1);
    }
  }, [r]), Oe = L(async (_) => {
    try {
      const T = await e.hubQuery("industrial/workflow-definitions"), ne = (Ue(T) ?? []).find((ce) => {
        const me = ce;
        return String((me == null ? void 0 : me.workflowId) ?? "") === _;
      }), te = ne === void 0 ? { ...St(_), name: _ } : fl(ne), de = bp(te);
      $(de), R.current = [], H.current = [], S((ce) => ce + 1), y(Number(de.layout.lookbackDays ?? 1) || 1);
      const Re = te.nodes.map((ce) => /^n(\d+)$/.exec(ce.id)).filter(Boolean).reduce((ce, me) => Math.max(ce, Number(me[1])), 0);
      pe.current = Re + 1, b([]), Y(null), ur(null), W(!1), z([]), X(!1);
    } catch (T) {
      r.error(`加载工作流失败: ${T instanceof Error ? T.message : String(T)}`);
    }
  }, [e, r]);
  Pe(() => {
    w.workflowId && z(ll(w, ge, new Set(c.map((_) => _.id))));
  }, [ge, w, c]);
  const xe = L(async () => {
    try {
      const _ = Xv(await e.hubQuery("industrial/execution"));
      if (_ === null) return;
      ur(_);
    } catch {
    }
  }, [e]), rr = L(async () => {
    var J;
    const _ = new Set(w.resourceReferences ?? []);
    for (const ne of w.nodes)
      for (const te of ["resourceId", "targetResourceId"]) {
        const de = (J = ne.config) == null ? void 0 : J[te];
        typeof de == "string" && de.trim() && _.add(de.trim());
      }
    const T = {
      ...w,
      trigger: he.current,
      resourceReferences: [..._],
      layout: { ...w.layout, lookbackDays: g }
    };
    await Je("industrial/save-workflow", T, "已保存") && ($(T), X(!1));
  }, [Je, w, g]), wr = L(async () => {
    if (P) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await Je("industrial/publish-workflow", { workflowId: w.workflowId }, "已发布") && await xe();
  }, [Je, w.workflowId, P, r, xe]), Pr = L(async () => {
    if (P) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await Je(
      "industrial/run-workflow",
      { workflowId: w.workflowId, resourceId: d },
      "采集已启动"
    ) && await xe();
  }, [Je, w.workflowId, P, r, xe, d]), ye = L((_) => {
    _ !== w && (R.current.length >= 50 && R.current.shift(), R.current.push(w), H.current = [], S((T) => T + 1), $(_), X(!0));
  }, [w]), Z = L(() => {
    const _ = R.current.pop();
    _ && (H.current.push(w), $(_), X(!0), S((T) => T + 1));
  }, [w]), Ne = L(() => {
    const _ = H.current.pop();
    _ && (R.current.push(w), $(_), X(!0), S((T) => T + 1));
  }, [w]), ze = L(() => {
    if (N) {
      const _ = w.edges.findIndex((T) => xp(T) === N);
      _ >= 0 && ye(sn(w, _)), Y(null);
      return;
    }
    B.length && (ye(B.reduce((_, T) => an(_, T), w)), Ie([]));
  }, [ye, w, Ie, N, B]), fr = L((_) => {
    const T = _ === "duplicate" ? w.nodes.filter((te) => B.includes(te.id)) : we.current;
    if (!T.length) return;
    let J = w;
    const ne = [];
    for (const te of T) {
      const de = ir(ge, te.type);
      if (!de) continue;
      const Re = `n${pe.current++}`, ce = tu(J, te.x + 40, te.y + 40);
      J = { ...J, nodes: [
        ...J.nodes,
        { ...nn(de, Re, ce.x, ce.y), config: { ...te.config } }
      ] }, ne.push(Re);
    }
    ne.length && (ye(J), Ie(ne));
  }, [ge, ye, w, Ie, B]);
  Pe(() => {
    const _ = (T) => {
      const J = T.target;
      if (J && /INPUT|TEXTAREA|SELECT/.test(J.tagName)) return;
      const ne = T.key.toLowerCase(), te = T.ctrlKey || T.metaKey;
      if (te && ne === "z") {
        T.preventDefault(), T.shiftKey ? Ne() : Z();
        return;
      }
      if (te && ne === "y") {
        T.preventDefault(), Ne();
        return;
      }
      if (T.key === "Escape") {
        Ie([]), Y(null);
        return;
      }
      if (T.key === "Delete" || T.key === "Backspace") {
        T.preventDefault(), ze();
        return;
      }
      if (te && ne === "a") {
        T.preventDefault(), Ie(w.nodes.map((de) => de.id));
        return;
      }
      if (te && ne === "c") {
        we.current = w.nodes.filter((de) => B.includes(de.id));
        return;
      }
      if (te && ne === "d") {
        T.preventDefault(), fr("duplicate");
        return;
      }
      if (te && ne === "v") {
        T.preventDefault(), fr("paste");
        return;
      }
      if (B.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(T.key)) {
        T.preventDefault();
        const de = te ? 10 : 1, Re = T.key === "ArrowLeft" ? -de : T.key === "ArrowRight" ? de : 0, ce = T.key === "ArrowUp" ? -de : T.key === "ArrowDown" ? de : 0, me = Object.fromEntries(w.nodes.filter((Ee) => B.includes(Ee.id)).map((Ee) => [Ee.id, { x: Ee.x + Re, y: Ee.y + ce }]));
        ye(on(w, me));
      }
    };
    return window.addEventListener("keydown", _), () => window.removeEventListener("keydown", _);
  }, [fr, ye, w, ze, Ne, Ie, B, Z]);
  const Ir = L(() => {
    var T, J;
    const _ = Se == null ? void 0 : Se.nodes.find((ne) => !!ne.error || /fail|error|interrupted/i.test(ne.status ?? ""));
    if (!_) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!w.nodes.some((ne) => ne.id === _.nodeId)) {
      r.warning(`失败节点 ${_.nodeId} 不在当前工作流中`);
      return;
    }
    (J = (T = Q.current) == null ? void 0 : T.focusElement) == null || J.call(T, _.nodeId), Ie([_.nodeId]), r.warning(_.error || `节点 ${_.nodeId} 运行失败`);
  }, [w.nodes, Se, r, Ie]), Xe = L(() => {
    ye(rI(w)), requestAnimationFrame(() => {
      var _, T;
      return (T = (_ = Q.current) == null ? void 0 : _.fitView) == null ? void 0 : T.call(_, { when: "always" });
    });
  }, [ye, w]), Be = L((_, T, J) => {
    const ne = ir(ge, _);
    if (!ne) return;
    const te = `n${pe.current++}`, de = tu(w, T, J);
    ye({ ...w, nodes: [...w.nodes, nn(ne, te, de.x, de.y)] }), Ie([te]), z([]);
  }, [ge, ye, w, Ie]), gt = L((_) => {
    const T = pe.current - 1;
    Be(_, 80 + T % 3 * 190, 80 + Math.floor(T / 3) * 130);
  }, [Be]), Ar = L((_, T) => {
    const J = w.nodes.find((tr) => tr.id === _), ne = w.nodes.find((tr) => tr.id === T);
    if (!J || !ne)
      return r.warning("连线失败：端点不在画布上"), null;
    const te = ir(ge, J.type), de = ir(ge, ne.type);
    if (!te || !de) return null;
    let Re = J, ce = ne, me = bt(te, de);
    if (!me) {
      const tr = bt(de, te);
      if (!tr)
        return r.warning(`端口类型不兼容：${te.name} → ${de.name}`), null;
      Re = ne, ce = J, me = tr;
    }
    const Ee = Ev(w, {
      source: Re.id,
      sourcePort: me.sourcePort,
      target: ce.id,
      targetPort: me.targetPort
    }, ge);
    return Ee.issue ? (r.warning(`${Ee.issue.code}: ${Ee.issue.message}`), z((tr) => [...tr, Ee.issue]), null) : Ee.definition === w ? (r.info("这条连线已经存在"), null) : (ye(Ee.definition), me);
  }, [ge, ye, w, r]), Jt = L(() => {
    const _ = ll(w, ge, new Set(o));
    z(_), _.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${_.length} 个问题，见属性抽屉定位列表`), W(!0));
  }, [w, ge, o, r]), Br = L((_) => {
    ye(an(w, _)), B.includes(_) && Ie(B.filter((T) => T !== _));
  }, [ye, w, Ie, B]), Xt = L((_) => {
    const T = w.nodes.find((de) => de.id === _);
    if (!T) return;
    const J = ir(ge, T.type);
    if (!J) return;
    const ne = `n${pe.current++}`, te = tu(w, T.x + 40, T.y + 40);
    ye({ ...w, nodes: [
      ...w.nodes,
      { ...nn(J, ne, te.x, te.y), config: { ...T.config } }
    ] }), Ie([ne]);
  }, [ge, ye, w, Ie]), Jr = L((_) => {
    const T = w.edges.findIndex((J) => `e:${J.source}:${J.sourcePort}>${J.target}:${J.targetPort}` === _);
    T >= 0 && ye(sn(w, T));
  }, [ye, w]), Zt = L((_, T) => {
    const J = w.nodes.find((me) => me.id === T.source), ne = w.nodes.find((me) => me.id === T.target), te = J && ir(ge, J.type), de = ne && ir(ge, ne.type);
    if (!te || !de) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let Re = T;
    const ce = bt(te, de);
    if (ce)
      Re = { ...T, sourcePort: ce.sourcePort, targetPort: ce.targetPort };
    else {
      const me = bt(de, te);
      if (!me) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      Re = {
        source: T.target,
        sourcePort: me.sourcePort,
        target: T.source,
        targetPort: me.targetPort
      };
    }
    if (w.edges.some((me, Ee) => Ee !== _ && kp(me, Re))) {
      r.info("这条连线已经存在");
      return;
    }
    ye({
      ...w,
      edges: w.edges.map((me, Ee) => Ee === _ ? Re : me)
    });
  }, [ge, ye, w, r]), vt = L(() => {
    if (B.length < 2) return;
    const _ = w.nodes.find((T) => T.id === x);
    _ && ye(on(
      w,
      Object.fromEntries(B.map((T) => [T, { x: _.x, y: _.y }]))
    ));
  }, [ye, w, x, B]), oe = L(() => {
    const _ = {
      ...w,
      trigger: he.current,
      resourceReferences: w.resourceReferences ?? [],
      layout: { ...w.layout, lookbackDays: g }
    }, T = URL.createObjectURL(new Blob(
      [JSON.stringify(_, null, 2)],
      { type: "application/json" }
    )), J = document.createElement("a");
    J.href = T, J.download = `${w.workflowId || "workflow"}.json`, J.click(), URL.revokeObjectURL(T), r.success("设计图 JSON 已导出");
  }, [g, w, r]), We = L(async (_) => {
    if (_)
      try {
        const T = bp(fl(JSON.parse(await _.text())));
        he.current = T.trigger, $(T), R.current = [], H.current = [], S((J) => J + 1), y(Number(T.layout.lookbackDays ?? 1) || 1), Ie([]), Y(null), z([]), X(!0), r.success("设计图已导入，请检查后保存");
      } catch (T) {
        r.error(`图导入失败: ${T instanceof Error ? T.message : String(T)}`);
      }
  }, [r, Ie]);
  return v ? /* @__PURE__ */ f(qp, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ q("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ q(tI, { className: "industrial-header", children: [
      /* @__PURE__ */ q("div", { className: "industrial-title", children: [
        /* @__PURE__ */ f(F.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ f(F.Text, { type: "secondary", children: w.name || w.workflowId }),
        P && /* @__PURE__ */ f(er, { color: "orange", children: "未保存" }),
        Se && /* @__PURE__ */ f(er, { color: Se.error ? "error" : "success", children: Se.status })
      ] }),
      /* @__PURE__ */ q("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": ue,
            onClick: () => j((_) => !_),
            children: ue ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => W((_) => !_),
            children: "属性"
          }
        ),
        /* @__PURE__ */ f(D, { size: "small", "data-testid": "open-trigger", onClick: () => lr(!0), children: "触发器" }),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => Ke(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: R.current.length === 0,
            onClick: Z,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: H.current.length === 0,
            onClick: Ne,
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
            onClick: vt,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(Se != null && Se.nodes.some((_) => !!_.error || /fail|error|interrupted/i.test(_.status ?? ""))),
            onClick: Ir,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ f(D, { size: "small", "data-testid": "designer-auto-layout", onClick: Xe, children: "自动布局" }),
        /* @__PURE__ */ f(D, { size: "small", "data-testid": "designer-export", onClick: oe, children: "导出图" }),
        /* @__PURE__ */ f(D, { size: "small", "data-testid": "designer-import", onClick: () => {
          var _;
          return (_ = qe.current) == null ? void 0 : _.click();
        }, children: "导入图" }),
        /* @__PURE__ */ f(
          "input",
          {
            ref: qe,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (_) => {
              var T;
              We((T = _.target.files) == null ? void 0 : T[0]), _.target.value = "";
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
              var _, T;
              return (T = (_ = Q.current) == null ? void 0 : _.fitView) == null ? void 0 : T.call(_, { when: "always" });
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
              var _, T;
              return (T = (_ = Q.current) == null ? void 0 : _.fitCenter) == null ? void 0 : T.call(_);
            },
            children: "居中"
          }
        ),
        /* @__PURE__ */ f("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ q(V, { size: 4, children: [
          /* @__PURE__ */ f(D, { size: "small", loading: ee, onClick: () => void rr(), children: "保存" }),
          /* @__PURE__ */ f(D, { size: "small", onClick: Jt, children: "校验" }),
          /* @__PURE__ */ f(D, { size: "small", loading: ee, onClick: () => void wr(), children: "发布" }),
          /* @__PURE__ */ f(D, { size: "small", type: "primary", loading: ee, onClick: () => void Pr(), children: "运行" })
        ] }),
        /* @__PURE__ */ q(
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
          Gr,
          {
            className: "industrial-backfill-input",
            size: "small",
            min: 1,
            max: 365,
            value: g,
            onChange: (_) => {
              y(Number(_) || 1), X(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ q(nI, { className: `industrial-body${ue ? "" : " industrial-body--collapsed"}`, children: [
      ue ? /* @__PURE__ */ q("aside", { className: "industrial-palette", children: [
        s.length > 0 && /* @__PURE__ */ f(
          Te,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: w.workflowId,
            placeholder: "选择工作流",
            onChange: (_) => void Oe(_),
            options: s.map((_) => ({ value: _.workflowId, label: _.name }))
          }
        ),
        /* @__PURE__ */ f(qv, { descriptors: n, loading: !1, onAdd: gt })
      ] }) : /* @__PURE__ */ f("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ f(D, { type: "text", size: "small", onClick: () => j(!0), children: "节点库" }) }),
      /* @__PURE__ */ q("section", { className: "industrial-center", children: [
        A.length > 0 && /* @__PURE__ */ f(
          Le,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: A.join("；")
          }
        ),
        /* @__PURE__ */ f(
          Cv,
          {
            definition: w,
            catalog: ge,
            selectedId: x,
            selectedIds: B,
            execution: Se,
            onSelect: (_) => Ie(_ ? [_] : []),
            onDropNode: Be,
            onCreateEdge: Ar,
            onPositions: (_) => ye(on(w, _)),
            onSelectIds: (_) => Ie(_),
            onGraphReady: (_) => {
              Q.current = _;
            },
            onSelectEdge: (_) => Y(_),
            onDeleteNodeById: Br,
            onDuplicateNode: Xt,
            onDeleteEdgeById: Jr
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ q(
      gv,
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
          Se && /* @__PURE__ */ f(
            Le,
            {
              style: { marginBottom: 12 },
              type: Se.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${Se.status}`,
              description: /* @__PURE__ */ q(V, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                Se.error && /* @__PURE__ */ f("span", { children: Se.error }),
                Se.executed.length > 0 && /* @__PURE__ */ q("span", { children: [
                  "已执行节点: ",
                  Se.executed.join(", ")
                ] }),
                Se.nodes.length > 0 && /* @__PURE__ */ f(
                  Fe,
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
                        render: (_, T) => T.error ?? (T.samples.length > 0 ? T.samples.join(", ") : "—")
                      }
                    ]
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ f(
            $v,
            {
              node: Ge,
              descriptor: Ge ? ir(ge, Ge.type) ?? null : null,
              nodes: w.nodes,
              edges: w.edges,
              catalog: ge,
              resources: c,
              issues: U,
              onApplyConfig: (_) => {
                x && ye(Rv(w, x, _));
              },
              onDeleteNode: () => {
                x && ye(an(w, x)), Ie([]);
              },
              onDeleteEdge: (_) => ye(sn(w, _)),
              onCreateEdge: (_, T) => void Ar(_, T),
              onUpdateEdge: Zt,
              onCreateResource: () => {
                var _;
                return (_ = e.navigate) == null ? void 0 : _.call(e, "/industrial/resources");
              },
              selectedEdgeId: N,
              sampleLines: Ge ? Fr[String(((be = Ge.config) == null ? void 0 : be.resourceId) ?? ((Or = Ge.config) == null ? void 0 : Or.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (_) => Ie([_])
            }
          )
        ]
      }
    ),
    zr && /* @__PURE__ */ f(
      ry,
      {
        open: zr,
        onClose: () => lr(!1),
        trigger: w.trigger,
        resourceIds: o,
        workflowId: w.workflowId,
        ctx: e,
        onSave: (_) => {
          he.current = _, ye({ ...w, trigger: _ });
        }
      }
    ),
    _r && /* @__PURE__ */ f(
      ny,
      {
        open: _r,
        onClose: () => Ke(!1),
        ctx: e,
        workflowId: w.workflowId,
        resourceId: d,
        lookbackDays: g
      }
    )
  ] });
}
function iI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(!1), [i, o] = C(""), [u, c] = C(null), [l, d] = C(!1), p = L(async () => {
    try {
      n(Dp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (v) {
      c(v instanceof Error ? v.message : String(v));
    }
  }, [e == null ? void 0 : e.query, r]);
  Pe(() => {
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
        ...St(k),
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
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ q(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(F.Title, { level: 4, style: { margin: 0 }, children: "采集工作流" }),
      /* @__PURE__ */ f(D, { type: "primary", onClick: () => s(!0), children: "新建工作流" })
    ] }),
    u && /* @__PURE__ */ f(F.Text, { type: "danger", children: u }),
    /* @__PURE__ */ f(
      Fe,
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
      vr,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: l,
        onCancel: () => s(!1),
        onOk: () => void g(),
        children: /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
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
}, sI = [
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
}, _p = {
  sqlserver: { table: "IndustrialRecords" },
  ftp: { port: "21", root: "/" },
  postgresql: { port: "5432" },
  mysql: { port: "3306" }
};
function oI(e) {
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
function uI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [u, c] = C(Xr), [l, d] = C(!1), [p, g] = C(null), [y, v] = C(!1), m = L(async () => {
    try {
      const [b, x, N] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(Vv(b)), s(Mp(x)), o(Hv(N));
    } catch (b) {
      g(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  Pe(() => {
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
        config: oI(u),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: u.credentialId || null,
        enabled: u.enabled
      }), o((x) => x.filter((N) => N.resourceId !== b)), d(!1), c(Xr), await m();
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
  }, [r, m]), B = new Map(i.map((b) => [b.resourceId, b]));
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ q(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(F.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ q(V, { children: [
        /* @__PURE__ */ f(D, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ f(D, { type: "primary", onClick: () => {
          const b = _p[Xr.type] ?? {};
          c({ ...Xr, ...b, provider: qt[Xr.type] ?? "manual" }), d(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    p && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: p }),
    /* @__PURE__ */ f(
      Fe,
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
            render: (b, x) => /* @__PURE__ */ q(V, { size: 4, children: [
              /* @__PURE__ */ f(D, { size: "small", onClick: () => void w(x.id), children: "测试连接" }),
              /* @__PURE__ */ f(D, { size: "small", onClick: () => A(x), children: "编辑" }),
              /* @__PURE__ */ f(D, { size: "small", danger: !0, onClick: () => void $(x.id), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      vr,
      {
        open: l,
        title: u.id ? "编辑资源" : "新建资源",
        okText: "保存资源",
        cancelText: "取消",
        confirmLoading: y,
        onCancel: () => d(!1),
        onOk: () => void k(),
        children: /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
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
          /* @__PURE__ */ f(V, { wrap: !0, children: sI.map((b) => /* @__PURE__ */ f(
            D,
            {
              size: "small",
              type: u.type === b.value ? "primary" : "default",
              onClick: () => {
                const x = _p[b.value] ?? {};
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
          u.type === "ftp" && /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ f(
              G,
              {
                "aria-label": "FTP 主机",
                placeholder: "FTP 服务器地址",
                value: u.host,
                onChange: (b) => c({ ...u, host: b.target.value })
              }
            ),
            /* @__PURE__ */ q(V, { children: [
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
              Te,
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
            /* @__PURE__ */ f(F.Text, { type: "secondary", children: "允许无效证书仅用于受控测试环境。" })
          ] }),
          (u.type === "sqlserver" || u.type === "postgresql" || u.type === "mysql") && /* @__PURE__ */ q(V, { children: [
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
            Te,
            {
              "aria-label": "凭证",
              allowClear: !0,
              placeholder: "凭证（可选）",
              value: u.credentialId || void 0,
              options: a.map((b) => ({ value: b.id, label: b.name })),
              onChange: (b) => c({ ...u, credentialId: b ?? "" })
            }
          ),
          /* @__PURE__ */ q(V, { children: [
            /* @__PURE__ */ f(
              Kr,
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
const nu = ["username-password", "domain-account", "api-token"];
function lI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(nu), [i, o] = C(!1), [u, c] = C(""), [l, d] = C(""), [p, g] = C(nu[0]), [y, v] = C(""), [m, A] = C(""), [k, w] = C(""), [$, B] = C(""), [b, x] = C(""), [N, Y] = C(!1), [U, z] = C(null), [ee, ae] = C(!1), ue = L(async () => {
    try {
      n(Mp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const S = await r.hubQuery("industrial/credential-types"), R = Array.isArray(S) ? S : Array.isArray(S == null ? void 0 : S.data) ? S.data : [];
      R.length && s(R.map((H) => H.kind));
    } catch (S) {
      z(S instanceof Error ? S.message : String(S));
    }
  }, [e == null ? void 0 : e.query, r]);
  Pe(() => {
    ue();
  }, [ue]);
  const j = L(() => {
    c(""), d(""), g(nu[0]), v(""), A(""), w(""), B(""), x(""), Y(!1), z(null);
  }, []), le = L(() => {
    j(), o(!0);
  }, [j]), W = L((S) => {
    j(), c(S.id), d(S.name), a.includes(S.kind) && g(S.kind), Y(!0), o(!0);
  }, [a, j]), P = L(() => b.trim() ? b.trim() : p === "api-token" ? $.trim() ? JSON.stringify({ token: $.trim() }) : null : !y.trim() || !m.trim() ? null : JSON.stringify(p === "domain-account" ? { username: y.trim(), password: m.trim(), domain: k.trim() } : { username: y.trim(), password: m.trim() }), [k, p, m, b, $, y]), X = L(async () => {
    if (!u.trim()) {
      z("请输入凭证 ID");
      return;
    }
    const S = P();
    if (!S) {
      z("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    ae(!0), z(null);
    try {
      N ? await r.hubCommand("industrial/rotate-credential", { id: u, secret: S }) : await r.hubCommand("industrial/save-credential", { id: u, name: l || u, kind: p, secret: S }), o(!1), await ue();
    } catch (R) {
      z(R instanceof Error ? R.message : String(R));
    } finally {
      ae(!1);
    }
  }, [P, r, u, p, ue, l, N, b]), O = L(async (S) => {
    z(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: S.id }), await ue();
    } catch (R) {
      z(R instanceof Error ? R.message : String(R));
    }
  }, [r, ue]);
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ q(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(F.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ f(D, { type: "primary", onClick: le, children: "新建凭证" })
    ] }),
    U && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: U }),
    /* @__PURE__ */ f(
      Fe,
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
            render: (S, R) => /* @__PURE__ */ q(V, { children: [
              /* @__PURE__ */ f(D, { size: "small", onClick: () => W(R), children: "轮换" }),
              /* @__PURE__ */ f(D, { size: "small", danger: !0, onClick: () => void O(R), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      vr,
      {
        open: i,
        title: N ? "轮换凭证" : "新建凭证",
        okText: N ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: ee,
        onCancel: () => o(!1),
        onOk: () => void X(),
        children: /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "凭证 ID",
              placeholder: "凭证 ID",
              value: u,
              disabled: N,
              onChange: (S) => c(S.target.value)
            }
          ),
          !N && /* @__PURE__ */ f(
            G,
            {
              "aria-label": "凭证名称",
              placeholder: "显示名称",
              value: l,
              onChange: (S) => d(S.target.value)
            }
          ),
          /* @__PURE__ */ f(
            Te,
            {
              "aria-label": "凭证类型",
              style: { width: "100%" },
              value: p,
              onChange: (S) => g(S),
              options: a.map((S) => ({ value: S, label: S }))
            }
          ),
          p === "api-token" ? /* @__PURE__ */ f(
            G.Password,
            {
              "aria-label": "令牌",
              placeholder: "令牌",
              value: $,
              onChange: (S) => B(S.target.value)
            }
          ) : /* @__PURE__ */ q(Er, { children: [
            /* @__PURE__ */ f(
              G,
              {
                "aria-label": "用户名",
                placeholder: "用户名",
                value: y,
                onChange: (S) => v(S.target.value)
              }
            ),
            /* @__PURE__ */ f(
              G.Password,
              {
                "aria-label": "密码",
                placeholder: "密码",
                value: m,
                onChange: (S) => A(S.target.value)
              }
            ),
            p === "domain-account" && /* @__PURE__ */ f(
              G,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: k,
                onChange: (S) => w(S.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ f(
            G.Password,
            {
              "aria-label": "凭证内容",
              placeholder: "高级：直接提供凭证内容（优先）",
              value: b,
              onChange: (S) => x(S.target.value)
            }
          ),
          U && /* @__PURE__ */ f(F.Text, { type: "danger", children: U })
        ] })
      }
    )
  ] });
}
const cI = 20;
function Mu({ page: e, hasNext: r, onPage: t }) {
  return /* @__PURE__ */ q(V, { size: 8, children: [
    /* @__PURE__ */ f(D, { size: "small", disabled: e === 0, onClick: () => t(e - 1), children: "上一页" }),
    /* @__PURE__ */ q(F.Text, { type: "secondary", children: [
      "第 ",
      e + 1,
      " 页"
    ] }),
    /* @__PURE__ */ f(
      D,
      {
        size: "small",
        disabled: !r || e >= cI,
        onClick: () => t(e + 1),
        children: "下一页"
      }
    )
  ] });
}
const $u = (e, r) => `${e}/page/${r}`, wp = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function dI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [u, c] = C(0), [l, d] = C(null), [p, g] = C(null), [y, v] = C(!1), m = L(async () => {
    try {
      const k = $u((e == null ? void 0 : e.query) ?? "industrial/execution-center", u), w = Jv(await r.hubQuery(k));
      n(w.runs), s(w.deliveries);
    } catch (k) {
      d(k instanceof Error ? k.message : String(k));
    }
  }, [e == null ? void 0 : e.query, r, u]);
  Pe(() => {
    m();
  }, [m]);
  const A = L(async (k) => {
    v(!0), d(null), g(null);
    try {
      await r.hubCommand("industrial/retry-failed", {
        deliveryId: k.id,
        targetId: k.targetId
      }), g(`已提交目标 ${k.targetId} 的重试`), await m();
    } catch (w) {
      d(w instanceof Error ? w.message : String(w));
    } finally {
      v(!1);
    }
  }, [r, m]);
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(F.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    /* @__PURE__ */ f(
      Mu,
      {
        page: u,
        hasNext: t.length > 0 || a.length > 0,
        onPage: c
      }
    ),
    l && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: l }),
    p && /* @__PURE__ */ f(Le, { type: "success", showIcon: !0, message: p }),
    i && /* @__PURE__ */ q(V, { children: [
      /* @__PURE__ */ q(F.Text, { type: "secondary", children: [
        "来自采集配置：仅显示工作流 ",
        i,
        " 的运行"
      ] }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => o(""), children: "显示全部运行" })
    ] }),
    /* @__PURE__ */ f(
      Fe,
      {
        rowKey: "id",
        dataSource: i ? t.filter((k) => k.workflowId === i) : t,
        pagination: !1,
        title: () => "采集运行",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", render: (k) => /* @__PURE__ */ f(er, { color: wp(k), children: k }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (k) => k ?? "—" },
          { title: "错误", dataIndex: "error", render: (k) => k ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Fe,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        title: () => "交付目标",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "文件 ID", dataIndex: "collectionFileId" },
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (k) => /* @__PURE__ */ f(er, { color: wp(k), children: k }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (k, w) => w.diagnosis ? /* @__PURE__ */ q(V, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ f(F.Text, { children: w.diagnosis.message }),
              /* @__PURE__ */ f(F.Text, { type: "secondary", children: w.diagnosis.action })
            ] }) : w.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (k, w) => /* @__PURE__ */ q(V, { size: 4, children: [
              /* @__PURE__ */ f(
                D,
                {
                  size: "small",
                  disabled: !w.runId || !w.collectionFileId,
                  onClick: () => {
                    const $ = new URLSearchParams({
                      runId: w.runId,
                      fileId: w.collectionFileId
                    });
                    window.location.href = `/industrial/files?${$.toString()}`;
                  },
                  children: "查看文件"
                }
              ),
              /* @__PURE__ */ f(
                D,
                {
                  size: "small",
                  disabled: y || w.status !== "Failed" && w.status !== "Interrupted",
                  onClick: () => void A(w),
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
function fI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(0), [i, o] = C(() => {
    const y = new URLSearchParams(window.location.search);
    return { runId: y.get("runId") ?? "", fileId: y.get("fileId") ?? "" };
  }), [u, c] = C(null), l = L(async () => {
    try {
      n(Yv(await r.hubQuery(
        $u((e == null ? void 0 : e.query) ?? "industrial/file-details", a)
      )));
    } catch (y) {
      c(y instanceof Error ? y.message : String(y));
    }
  }, [e == null ? void 0 : e.query, r, a]);
  Pe(() => {
    l();
  }, [l]);
  const d = t.filter((y) => (!i.runId || y.runId === i.runId) && (!i.fileId || y.id === i.fileId)), p = !!(i.runId || i.fileId), g = (y) => /* @__PURE__ */ f(
    Fe,
    {
      rowKey: "id",
      dataSource: y.deliveries,
      pagination: !1,
      size: "small",
      columns: [
        { title: "目标", dataIndex: "targetId" },
        { title: "状态", dataIndex: "status", render: (v) => /* @__PURE__ */ f(er, { children: v }) },
        { title: "记录", dataIndex: "records" },
        {
          title: "接受/拒绝/警告",
          key: "counts",
          render: (v, m) => `${m.accepted} / ${m.rejected} / ${m.warnings}`
        },
        {
          title: "原因与下一步",
          key: "diagnosis",
          render: (v, m) => m.diagnosis ? /* @__PURE__ */ q(V, { direction: "vertical", size: 0, children: [
            /* @__PURE__ */ f(F.Text, { children: m.diagnosis.message }),
            /* @__PURE__ */ f(F.Text, { type: "secondary", children: m.diagnosis.action }),
            m.error && /* @__PURE__ */ f(F.Text, { type: "secondary", children: m.error })
          ] }) : m.error ?? "—"
        }
      ]
    }
  );
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(F.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    /* @__PURE__ */ f(Mu, { page: a, hasNext: t.length > 0, onPage: s }),
    u && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: u }),
    p && /* @__PURE__ */ q(V, { children: [
      /* @__PURE__ */ f(F.Text, { type: "secondary", children: "来自执行记录：仅显示当前页中的指定文件" }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => o({ runId: "", fileId: "" }), children: "显示全部文件" })
    ] }),
    /* @__PURE__ */ f(
      Fe,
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
const au = (e) => {
  const r = Ue(e);
  return Array.isArray(r) ? r : [];
}, hI = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function pI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [u, c] = C(null), [l, d] = C(""), [p, g] = C(""), [y, v] = C(), [m, A] = C(""), [k, w] = C(!0), [$, B] = C(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [b, x] = C(null), N = L(async () => {
    try {
      n(au(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), s(au(await r.hubQuery("industrial/resources"))), o(au(await r.hubQuery("industrial/credentials")));
    } catch (j) {
      x(j instanceof Error ? j.message : String(j));
    }
  }, [e == null ? void 0 : e.query, r]);
  Pe(() => {
    N();
  }, [N]);
  const Y = L(() => {
    c({ id: hI(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), d(""), g(""), v(void 0), A(""), w(!0), x(null);
  }, []), U = L((j) => {
    c(j), d(j.name), g(j.endpoint), v(j.credentialId ?? void 0), A(j.group ?? ""), w(j.enabled), x(null);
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
  }, [r, y, u, p, k, m, N, l]), ee = L(async (j) => {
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
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ q(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(F.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ f(D, { type: "primary", onClick: Y, children: "新增设备" })
    ] }),
    /* @__PURE__ */ f(F.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    b && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: b }),
    $ && /* @__PURE__ */ q(V, { children: [
      /* @__PURE__ */ q(F.Text, { type: "secondary", children: [
        "来自采集配置：定位设备 ",
        $
      ] }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => B(""), children: "显示全部设备" })
    ] }),
    /* @__PURE__ */ f(
      Fe,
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
              Kr,
              {
                "aria-label": `设备 ${le.name} 启用`,
                checked: j,
                onChange: (W) => void ae(le, W)
              }
            )
          },
          { title: "操作", key: "actions", render: (j, le) => /* @__PURE__ */ q(V, { children: [
            /* @__PURE__ */ f(D, { size: "small", onClick: () => U(le), children: "编辑" }),
            /* @__PURE__ */ f(
              D,
              {
                size: "small",
                onClick: () => {
                  window.location.href = `/industrial/bindings?machineId=${encodeURIComponent(le.id)}`;
                },
                children: "采集配置"
              }
            ),
            /* @__PURE__ */ f(D, { size: "small", danger: !0, onClick: () => void ee(le), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ f(
      Fe,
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
              Te,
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
      vr,
      {
        open: u !== null,
        title: u != null && u.name ? "编辑设备" : "新增设备",
        okText: "保存设备",
        cancelText: "取消",
        onCancel: () => c(null),
        onOk: () => void z(),
        children: /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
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
            Te,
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
const gI = ["filesystem.local", "filesystem.unc"], vI = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql"];
function yI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C(""), [u, c] = C(""), [l, d] = C("csv"), [p, g] = C([]), [y, v] = C(null), [m, A] = C(!1);
  Pe(() => {
    (async () => {
      try {
        n(Op(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"))), s(Ap(await r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes")));
      } catch (b) {
        v(b instanceof Error ? b.message : String(b));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const k = t.filter((b) => gI.includes(b.type)), w = t.filter((b) => vI.some((x) => b.type === x.split(".")[1])), $ = qr(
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
      const N = `quick-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`, U = `industrial.${t.find((P) => P.id === u).type}`, z = `industrial.reader.${l}`, ee = (P, X, O, S, R) => ({ id: P, type: X, config: R, x: O, y: S }), ae = (P, X) => {
        var R, H;
        const O = $.get(j[P]), S = $.get(j[X]);
        return {
          source: P,
          sourcePort: ((R = O.outputs[0]) == null ? void 0 : R.name) ?? "output",
          target: X,
          targetPort: ((H = S.inputs[0]) == null ? void 0 : H.name) ?? "input"
        };
      }, ue = [
        ee("src", U, 80, 120, { resourceId: u }),
        ee("read", z, 280, 120, {}),
        ...p.map((P, X) => ee(
          `sink${X + 1}`,
          `industrial.sink.${t.find((O) => O.id === P).type}`,
          500,
          80 + X * 120,
          { targetResourceId: P }
        ))
      ], j = Object.fromEntries(ue.map((P) => [P.id, P.type])), le = [ae("src", "read"), ...p.map((P, X) => ae("read", `sink${X + 1}`))], W = {
        ...St(N),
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
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(F.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ f(F.Text, { type: "secondary", children: "生成标准工作流，可在设计器中继续修改。" }),
    y && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: y }),
    /* @__PURE__ */ f(
      G,
      {
        "aria-label": "任务名称",
        placeholder: "任务名称",
        value: i,
        onChange: (b) => o(b.target.value)
      }
    ),
    /* @__PURE__ */ q(V, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Te,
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
        Te,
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
        children: w.map((b) => /* @__PURE__ */ q("option", { value: b.id, children: [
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
const mI = (e) => {
  const r = Ue(e);
  return Array.isArray(r) ? r : [];
}, bI = () => ({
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
function _I({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(null), [i, o] = C(""), [u, c] = C(""), [l, d] = C(""), [p, g] = C(""), [y, v] = C("0"), [m, A] = C(""), [k, w] = C(""), [$, B] = C(""), [b, x] = C(""), [N, Y] = C(null), [U, z] = C(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [ee, ae] = C(null), ue = L(async () => {
    try {
      n(mI(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (P) {
      ae(P instanceof Error ? P.message : String(P));
    }
  }, [e == null ? void 0 : e.query, r]);
  Pe(() => {
    ue();
  }, [ue]);
  const j = L((P) => {
    const X = P ? { ...P } : bI();
    s(X), Y(null), o(Object.entries(X.mapping ?? {}).map(([S, R]) => `${S}=${R}`).join(",")), c((X.requiredFields ?? []).join(",")), d((X.metadataRules ?? []).map((S) => `${S.from}|${S.pattern}|${S.key}|${S.required}`).join(`
`));
    const O = X.readerOptions;
    g(((O == null ? void 0 : O.extensions) ?? []).join(",")), v(String((O == null ? void 0 : O.skipLines) ?? 0)), A((O == null ? void 0 : O.commentPrefix) ?? ""), w(Object.entries((O == null ? void 0 : O.columnMap) ?? {}).map(([S, R]) => `${S}=${R}`).join(",")), B(((O == null ? void 0 : O.contentMetadataRules) ?? []).map((S) => `${S.pattern}|${S.key}|${S.required}`).join(`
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
        const X = l.split(/\r?\n/).map((R) => R.split("|")).filter((R) => R.length >= 3 && R[0].trim() && R[1].trim() && R[2].trim()).map((R, H) => {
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
        const S = $.split(/\r?\n/).map((R) => R.split("|")).filter((R) => R.length >= 2 && R[0].trim() && R[1].trim()).map((R, H) => {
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
          metadataRules: X,
          reader: {
            extensions: p.split(/[,;]/).map((R) => R.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
            commentPrefix: m,
            columnMap: O,
            contentMetadataRules: S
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
        for (const S of k.split(/[,;]/)) {
          const [R, H] = S.split("=").map((Q) => Q == null ? void 0 : Q.trim());
          R && H && (P[R] = H);
        }
        const X = $.split(/\r?\n/).map((S) => S.split("|")).filter((S) => S.length >= 2 && S[0].trim() && S[1].trim()).map((S) => {
          var H;
          const R = S[0].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(R);
          } catch (Q) {
            throw new Error(`内容元数据规则正则无效：${Q instanceof Error ? Q.message : String(Q)}`);
          }
          return { pattern: R, key: S[1].trim(), required: ((H = S[2]) == null ? void 0 : H.trim()) !== "false" };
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
          contentMetadataRules: X
        }), Y(await r.hubQuery(`industrial/preview-result/${O}`));
      } catch (P) {
        ae(P instanceof Error ? P.message : String(P));
      }
    }
  }, [k, m, $, r, a, b, y]);
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ q(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(F.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ f(D, { type: "primary", onClick: () => j(), children: "新建文件配置" })
    ] }),
    ee && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: ee }),
    U && /* @__PURE__ */ q(V, { children: [
      /* @__PURE__ */ q(F.Text, { type: "secondary", children: [
        "来自采集配置：定位格式 ",
        U
      ] }),
      /* @__PURE__ */ f(D, { size: "small", onClick: () => z(""), children: "显示全部格式" })
    ] }),
    /* @__PURE__ */ f(
      Fe,
      {
        rowKey: "id",
        dataSource: U ? t.filter((P) => P.id === U) : t,
        pagination: !1,
        columns: [
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (P, X) => /* @__PURE__ */ f(D, { size: "small", onClick: () => j(X), children: "编辑" }) }
        ]
      }
    ),
    /* @__PURE__ */ f(
      vr,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => s(null),
        onOk: () => void le(),
        children: a && /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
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
            Kr,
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
            Kr,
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
              onChange: (P) => w(P.target.value)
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
          /* @__PURE__ */ f(D, { size: "small", onClick: () => void W(), children: "试解析样本" }),
          N && /* @__PURE__ */ q("div", { "data-testid": "profile-trial-result", children: [
            /* @__PURE__ */ q(F.Text, { type: "secondary", children: [
              "前 20 行中解析 ",
              N.count,
              " 行，告警 ",
              N.warnings
            ] }),
            /* @__PURE__ */ f(
              Fe,
              {
                rowKey: "__index",
                size: "small",
                pagination: !1,
                dataSource: (N.records ?? []).map((P, X) => ({ ...P, __index: X })),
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
  const r = Ue(e);
  return Array.isArray(r) ? r : [];
}, wI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
}), Ip = [
  { title: "机台", dataIndex: "machineId" },
  { title: "文件格式", dataIndex: "fileProfileId" },
  { title: "来源资源", dataIndex: "sourceResourceId" },
  { title: "来源解析", dataIndex: "sourceResolution" },
  { title: "结果", dataIndex: "status" }
];
function II({ block: e, ctx: r }) {
  var Bu, Gu, Uu, Ku, Vu, Hu, Wu, Qu, Yu, Ju, Xu, Zu, el, rl, tl, nl, al;
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [u, c] = C([]), [l, d] = C([]), [p, g] = C([]), [y, v] = C([]), [m, A] = C(), [k, w] = C(1), [$, B] = C("resource-{machine}"), [b, x] = C([]), [N, Y] = C(""), [U, z] = C(""), [ee, ae] = C(null), [ue, j] = C(""), [le, W] = C(""), [P, X] = C(null), [O, S] = C("manual"), [R, H] = C(""), [Q, we] = C(""), [qe, Se] = C(""), [ur, Fr] = C(""), [kr, zr] = C(""), [lr, _r] = C(""), [Ke, pe] = C(null), [He, he] = C(null), [ge, Ge] = C(null), [Ie, Je] = C(1), [Oe, xe] = C(0), [rr, wr] = C(""), [Pr, ye] = C(0), [Z, Ne] = C(null), [ze, fr] = C(null), [Ir, Xe] = C(""), [Be, gt] = C(""), [Ar, Jt] = C(), [Br, Xt] = C(""), [Jr, Zt] = C("machine maintenance"), [vt, oe] = C(null), [We, be] = C(!1), Or = je(null), _ = L(async () => {
    try {
      const h = rr.trim() ? (e == null ? void 0 : e.query) ?? "industrial/bindings" : $u((e == null ? void 0 : e.query) ?? "industrial/bindings", Pr);
      n(Zr(await r.hubQuery(h)));
      const E = Zr(await r.hubQuery("industrial/machines"));
      s(E), g((K) => K.filter((re) => E.some((De) => De.id === re))), o(Zr(await r.hubQuery("industrial/file-profiles"))), c(Zr(await r.hubQuery("industrial/workflows"))), d(Zr(await r.hubQuery("industrial/resources")));
      try {
        X(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    }
  }, [e == null ? void 0 : e.query, Pr, r, rr]);
  Pe(() => {
    _();
  }, [_]), Pe(() => {
    const h = new URLSearchParams(window.location.search).get("machineId");
    h && g((E) => E.includes(h) ? E : [...E, h]);
  }, []);
  const T = (h, E) => `${h}:${E}`, J = qr(
    () => p.flatMap((h) => y.map((E) => T(h, E))),
    [p, y]
  ), ne = qr(
    () => new Set(lr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean)),
    [lr]
  ), te = qr(
    () => new Set(J.filter((h) => !ne.has(h))),
    [J, ne]
  ), de = qr(
    () => [...new Set(a.map((h) => h.group).filter(Boolean))].sort(),
    [a]
  ), Re = qr(
    () => a.filter((h) => p.includes(h.id) && (!Be || h.group === Be)),
    [Be, p, a]
  ), ce = L((h) => {
    const E = [...ne].filter((re) => !J.includes(re)), K = J.filter((re) => !h.has(re));
    _r([.../* @__PURE__ */ new Set([...E, ...K])].join(","));
  }, [J, ne]), me = L((h, E) => {
    const K = new Set(te), re = T(h, E);
    K.has(re) ? K.delete(re) : K.add(re), ce(K);
  }, [te, ce]), Ee = L((h) => {
    const E = new Set(te), K = y.every((re) => E.has(T(h, re)));
    for (const re of y)
      K ? E.delete(T(h, re)) : E.add(T(h, re));
    ce(E);
  }, [y, te, ce]), tr = L((h) => {
    const E = new Set(te), K = Re.every((re) => E.has(T(re.id, h)));
    for (const re of Re)
      K ? E.delete(T(re.id, h)) : E.add(T(re.id, h));
    ce(E);
  }, [te, ce, Re]), en = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, ev = L((h) => {
    Ne({ ...h }), Xe(Object.entries(h.parameters ?? {}).map(([E, K]) => `${E}=${K}`).join(";")), oe(null);
  }, []), rv = L(async () => {
    var h, E, K, re, De;
    if (Z) {
      be(!0), oe(null);
      try {
        await r.hubCommand("industrial/save-binding", {
          id: Z.id,
          name: Z.name,
          workflowId: Z.workflowId,
          workflowVersion: Number(Z.workflowVersion) || 1,
          machineId: Z.machineId,
          fileProfileId: Z.fileProfileId,
          fileProfileVersion: Number(Z.fileProfileVersion) || 0,
          sourceResourceId: Z.sourceResourceId,
          targetResourceIds: Z.targetResourceIds ?? [],
          triggerKind: ((h = Z.trigger) == null ? void 0 : h.kind) ?? "manual",
          cron: ((E = Z.trigger) == null ? void 0 : E.cron) ?? null,
          eventName: ((K = Z.trigger) == null ? void 0 : K.eventName) ?? null,
          timezone: ((De = (re = Z.trigger) == null ? void 0 : re.config) == null ? void 0 : De.timezone) ?? null,
          parameters: Object.fromEntries(Ir.split(";").map((se) => se.split("=")).filter((se) => se.length === 2 && se[0].trim() && se[1].trim()).map((se) => [se[0].trim(), se[1].trim()])),
          enabled: Z.enabled
        }), Ne(null), await _();
      } catch (se) {
        oe(se instanceof Error ? se.message : String(se));
      } finally {
        be(!1);
      }
    }
  }, [Ir, r, Z, _]), Lu = L(async (h) => {
    if (!Ar || !/^\d{4}-\d{2}-\d{2}$/.test(Br)) {
      oe("请选择绑定并输入 yyyy-MM-dd 日期");
      return;
    }
    be(!0), oe(null);
    try {
      await r.hubCommand(h, {
        bindingId: Ar,
        date: Br,
        reason: Jr
      }), await _();
    } catch (E) {
      oe(E instanceof Error ? E.message : String(E));
    } finally {
      be(!1);
    }
  }, [r, _, Ar, Br, Jr]), ju = () => {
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
    parameters: Object.fromEntries(kr.split(";").map((h) => h.split("=")).filter((h) => h.length === 2 && h[0].trim() && h[1].trim()).map((h) => [h[0].trim(), h[1].trim()])),
    exclusions: lr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean),
    // Explicit relation set: only checked matrix cells become bindings.
    combinations: [...te].map((h) => {
      const [E, K] = h.split(":");
      return { machineId: E, fileProfileId: K };
    })
  }), [
    R,
    lr,
    p,
    y,
    kr,
    te,
    $,
    b,
    Q,
    O,
    k,
    m
  ]), mt = L(async (h, E = !1) => {
    var se;
    const K = JSON.stringify(h);
    if (E && ((se = Or.current) == null ? void 0 : se.signature) === K)
      return pe(Or.current.report), Or.current.report;
    const re = en();
    await r.hubCommand("industrial/preview-combinations", { ...h, requestId: re });
    const De = await r.hubQuery(`industrial/preview-result/${re}`);
    return Or.current = { signature: K, report: De }, pe(De), De;
  }, [r]), tv = L(async () => {
    var K, re, De;
    if (!m || p.length === 0 || y.length === 0 || b.length === 0) {
      oe("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const h = ju();
    if (h) {
      oe(h);
      return;
    }
    const E = yt();
    be(!0), oe(null);
    try {
      const se = await mt(E, !0);
      if ((((K = se == null ? void 0 : se.errors) == null ? void 0 : K.length) ?? 0) > 0 || (((re = se == null ? void 0 : se.missing) == null ? void 0 : re.length) ?? 0) > 0 || (((De = se == null ? void 0 : se.conflicts) == null ? void 0 : De.length) ?? 0) > 0) {
        oe("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((se == null ? void 0 : se.create) ?? 0) === 0) {
        oe("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      fr({ payload: E, report: se });
    } catch (se) {
      oe(se instanceof Error ? se.message : String(se));
    } finally {
      be(!1);
    }
  }, [yt, p, y, mt, b, m]), nv = L(async () => {
    if (ze) {
      be(!0), oe(null);
      try {
        await r.hubCommand("industrial/create-combinations", ze.payload), fr(null), await _();
      } catch (h) {
        oe(h instanceof Error ? h.message : String(h));
      } finally {
        be(!1);
      }
    }
  }, [r, _, ze]), av = L(async (h, E) => {
    be(!0), oe(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: h.id, enabled: E }), await _();
    } catch (K) {
      oe(K instanceof Error ? K.message : String(K));
    } finally {
      be(!1);
    }
  }, [r, _]), Fu = L(async (h, E) => {
    be(!0), oe(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: h.id,
        lookbackDays: E
      }), X(await r.hubQuery("industrial/binding-status"));
    } catch (K) {
      oe(K instanceof Error ? K.message : String(K));
    } finally {
      be(!1);
    }
  }, [r]), iv = L(async () => {
    be(!0), oe(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: qe }), Se(""), await _();
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      be(!1);
    }
  }, [r, _, qe]), sv = L(async () => {
    be(!0), oe(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: ur }), Fr(""), await _();
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      be(!1);
    }
  }, [r, _, ur]), rn = L(async (h, E) => {
    if (E) {
      be(!0), oe(null);
      try {
        const K = h === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${h}`;
        await r.hubCommand(K, { xlsx: await wI(E) }), await _();
      } catch (K) {
        oe(K instanceof Error ? K.message : String(K));
      } finally {
        be(!1);
      }
    }
  }, [r, _]), ov = L(async () => {
    const h = ju();
    if (h) {
      oe(h);
      return;
    }
    be(!0), oe(null);
    try {
      await mt(yt(), !0);
    } catch (E) {
      oe(E instanceof Error ? E.message : String(E));
    } finally {
      be(!1);
    }
  }, [yt, mt]), uv = L(async () => {
    be(!0), oe(null);
    try {
      const h = en();
      await r.hubCommand("industrial/preview-import", { csv: ur, requestId: h }), he(await r.hubQuery(`industrial/preview-result/${h}`));
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      be(!1);
    }
  }, [r, ur]), lv = L(async () => {
    be(!0), oe(null);
    try {
      const h = t.filter((E) => E.workflowId === m).map((E) => E.id);
      await r.hubCommand("industrial/upgrade-binding-version", { ids: h, version: Ie }), await _();
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      be(!1);
    }
  }, [t, r, _, Ie, m]), cv = L(async () => {
    be(!0), oe(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: N }), Y(""), await _();
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      be(!1);
    }
  }, [r, N, _]), dv = L(async () => {
    oe(null);
    try {
      const h = await r.hubQuery("industrial/export-config"), E = (h == null ? void 0 : h.data) ?? h, K = JSON.stringify(E, null, 2);
      z(K), ae(E);
      const re = new Blob([K], { type: "application/json" }), De = window.URL.createObjectURL(re), se = document.createElement("a");
      se.href = De, se.download = `gocordis-industrial-config-v${(E == null ? void 0 : E.formatVersion) ?? 1}.json`, se.click(), window.URL.revokeObjectURL(De);
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    }
  }, [r]), zu = (h) => {
    const E = {};
    for (const K of h.split(/[\n,;]/)) {
      const [re, De] = K.split("=").map((se) => se == null ? void 0 : se.trim());
      re && De && (E[re] = De);
    }
    return E;
  }, fv = L(async (h) => {
    if (h) {
      oe(null);
      try {
        const E = await h.text();
        z(E), ae(JSON.parse(E));
      } catch (E) {
        oe(E instanceof Error ? E.message : String(E));
      }
    }
  }, []), hv = L(async () => {
    be(!0), oe(null), Ge(null);
    try {
      const h = JSON.parse(U), E = zu(ue), K = zu(le);
      Object.keys(E).length > 0 && (h.resourceMap = { ...h.resourceMap ?? {}, ...E }), Object.keys(K).length > 0 && (h.credentialMap = { ...h.credentialMap ?? {}, ...K });
      const re = en();
      await r.hubCommand("industrial/import-config", { ...h, requestId: re }), Ge(await r.hubQuery(`industrial/preview-result/${re}`)), await _();
    } catch (h) {
      oe(h instanceof Error ? h.message : String(h));
    } finally {
      be(!1);
    }
  }, [r, le, _, U, ue]);
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ q(F.Title, { level: 4, style: { margin: 0 }, children: [
      "采集任务绑定",
      /* @__PURE__ */ f("a", { href: "/industrial/wizard", style: { marginLeft: 12, fontSize: 13 }, children: "快速创建采集任务" })
    ] }),
    vt && /* @__PURE__ */ f(Le, { type: "error", showIcon: !0, message: vt }),
    /* @__PURE__ */ q(V, { wrap: !0, children: [
      /* @__PURE__ */ f(
        D,
        {
          size: "small",
          type: Oe === 0 ? "primary" : "default",
          onClick: () => xe(0),
          children: "1 配置与关系"
        }
      ),
      /* @__PURE__ */ f(
        D,
        {
          size: "small",
          type: Oe === 1 ? "primary" : "default",
          onClick: () => xe(1),
          children: "2 预览并创建"
        }
      ),
      /* @__PURE__ */ f(
        D,
        {
          size: "small",
          type: Oe === 3 ? "primary" : "default",
          onClick: () => xe(3),
          children: "3 批量导入"
        }
      ),
      /* @__PURE__ */ f(
        D,
        {
          size: "small",
          type: Oe === 2 ? "primary" : "default",
          onClick: () => xe(2),
          children: "4 已建立绑定"
        }
      )
    ] }),
    /* @__PURE__ */ q("div", { hidden: Oe !== 0, children: [
      /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: "1. 选择采集配置" }),
      /* @__PURE__ */ q(V, { wrap: !0, children: [
        /* @__PURE__ */ f(
          Te,
          {
            "aria-label": "选择工作流",
            placeholder: "选择已发布工作流",
            value: m || void 0,
            style: { minWidth: 240 },
            onChange: (h) => {
              A(h);
              const E = u.find((K) => K.workflowId === h);
              E && w(Number(E.version) || 1);
            },
            options: u.map((h) => ({
              value: h.workflowId,
              label: `${h.name} (v${h.version})`
            }))
          }
        ),
        /* @__PURE__ */ f(
          Te,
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
          Te,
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
      /* @__PURE__ */ q(F.Text, { type: "secondary", children: [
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
      /* @__PURE__ */ q(V, { wrap: !0, children: [
        /* @__PURE__ */ f(
          Te,
          {
            "aria-label": "维护绑定",
            allowClear: !0,
            placeholder: "选择绑定以管理业务日期",
            value: Ar,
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
            value: Jr,
            onChange: (h) => Zt(h.target.value)
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            loading: We,
            onClick: () => void Lu("industrial/mark-date-maintenance"),
            children: "标记维护日"
          }
        ),
        /* @__PURE__ */ f(
          D,
          {
            size: "small",
            loading: We,
            onClick: () => void Lu("industrial/reopen-date"),
            children: "重开日期"
          }
        )
      ] }),
      /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: "2. 设备 × 格式关系（显式组合）" }),
      /* @__PURE__ */ f(F.Text, { type: "secondary", children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
      /* @__PURE__ */ q(V, { wrap: !0, children: [
        /* @__PURE__ */ f(
          Te,
          {
            "aria-label": "设备分组筛选",
            allowClear: !0,
            placeholder: "全部设备分组",
            value: Be || void 0,
            style: { width: 200 },
            onChange: (h) => gt(h ?? ""),
            options: de.map((h) => ({ value: h, label: h }))
          }
        ),
        /* @__PURE__ */ f(D, { size: "small", disabled: !Be, onClick: () => gt(""), children: "清除分组" }),
        /* @__PURE__ */ f(D, { size: "small", onClick: () => ce(new Set(J)), children: "全选关系" }),
        /* @__PURE__ */ f(D, { size: "small", onClick: () => ce(/* @__PURE__ */ new Set()), children: "清空关系" })
      ] }),
      /* @__PURE__ */ f("div", { "data-testid": "binding-relation-matrix", style: { overflowX: "auto" }, children: /* @__PURE__ */ q("table", { style: { borderCollapse: "collapse", width: "100%", fontSize: 12 }, children: [
        /* @__PURE__ */ f("thead", { children: /* @__PURE__ */ q("tr", { children: [
          /* @__PURE__ */ f("th", { style: { textAlign: "left", padding: 4 }, children: "设备 / 格式" }),
          y.map((h) => {
            var E, K;
            return /* @__PURE__ */ q("th", { style: { padding: 4 }, children: [
              /* @__PURE__ */ f(
                "input",
                {
                  type: "checkbox",
                  "aria-label": `全选文件格式 ${((E = i.find((re) => re.id === h)) == null ? void 0 : E.name) ?? h}`,
                  checked: Re.length > 0 && Re.every((re) => te.has(T(re.id, h))),
                  onChange: () => tr(h)
                }
              ),
              /* @__PURE__ */ f("div", { children: ((K = i.find((re) => re.id === h)) == null ? void 0 : K.name) ?? h })
            ] }, h);
          })
        ] }) }),
        /* @__PURE__ */ f("tbody", { children: Re.map((h) => /* @__PURE__ */ q("tr", { "data-testid": `relation-row-${h.id}`, children: [
          /* @__PURE__ */ q("td", { style: { padding: 4, whiteSpace: "nowrap" }, children: [
            /* @__PURE__ */ f(
              "button",
              {
                type: "button",
                "aria-label": `${h.name} 整行切换`,
                onClick: () => Ee(h.id),
                style: { marginRight: 6 },
                children: "整行"
              }
            ),
            h.name,
            " ",
            /* @__PURE__ */ q(F.Text, { type: "secondary", children: [
              "(",
              h.group || "未分组",
              ")"
            ] })
          ] }),
          y.map((E) => {
            var De;
            const K = T(h.id, E), re = te.has(K);
            return /* @__PURE__ */ f("td", { style: { textAlign: "center", padding: 4 }, children: /* @__PURE__ */ f(
              "input",
              {
                type: "checkbox",
                "aria-label": `${h.name} 使用 ${((De = i.find((se) => se.id === E)) == null ? void 0 : De.name) ?? E}`,
                checked: re,
                onChange: () => me(h.id, E)
              }
            ) }, E);
          })
        ] }, h.id)) })
      ] }) }),
      /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: "3. 采集流程与参数" }),
      /* @__PURE__ */ q("details", { children: [
        /* @__PURE__ */ f("summary", { children: "高级：原始 ID 与批量字段（兼容/粘贴）" }),
        /* @__PURE__ */ q(V, { wrap: !0, children: [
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
            Gr,
            {
              "aria-label": "模板版本",
              min: 1,
              value: k,
              onChange: (h) => w(Number(h) || 1)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "机台 ID 列表",
              placeholder: "机台 ID，逗号分隔",
              value: p.join(","),
              onChange: (h) => g(h.target.value.split(",").map((E) => E.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "文件配置 ID 列表",
              placeholder: "文件配置 ID，逗号分隔",
              value: y.join(","),
              onChange: (h) => v(h.target.value.split(",").map((E) => E.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "目标资源 ID 列表",
              placeholder: "目标资源 ID，逗号分隔",
              value: b.join(","),
              onChange: (h) => x(h.target.value.split(",").map((E) => E.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ q(
            "select",
            {
              "aria-label": "绑定触发策略",
              value: O,
              onChange: (h) => S(h.target.value),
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
              value: kr,
              onChange: (h) => zr(h.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "例外规则",
              placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
              value: lr,
              onChange: (h) => _r(h.target.value)
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ q("div", { hidden: Oe !== 1, children: [
      /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: "4. 预览并创建" }),
      /* @__PURE__ */ q(V, { wrap: !0, children: [
        /* @__PURE__ */ f(D, { size: "small", onClick: () => {
          g(a.map((h) => h.id)), v(i.map((h) => h.id));
        }, children: "全选范围" }),
        /* @__PURE__ */ f(D, { size: "small", onClick: () => {
          _r([...ne].filter((h) => !J.includes(h)).join(",")), g([]), v([]);
        }, children: "清空范围" })
      ] }),
      /* @__PURE__ */ q(V, { wrap: !0, children: [
        /* @__PURE__ */ f(D, { type: "primary", loading: We, onClick: () => void tv(), children: "生成绑定" }),
        /* @__PURE__ */ f(D, { loading: We, onClick: () => void ov(), children: "预览绑定" })
      ] }),
      Ke && /* @__PURE__ */ f(
        Le,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "binding-preview-report",
          message: `批量预览：${Ke.total} 组合，创建 ${Ke.create}`,
          description: `冲突 ${((Bu = Ke.conflicts) == null ? void 0 : Bu.length) ?? 0}；缺失 ${((Gu = Ke.missing) == null ? void 0 : Gu.length) ?? 0}；错误 ${((Uu = Ke.errors) == null ? void 0 : Uu.length) ?? 0}`
        }
      ),
      ((Ku = Ke == null ? void 0 : Ke.items) == null ? void 0 : Ku.length) > 0 && /* @__PURE__ */ f(
        Fe,
        {
          rowKey: "bindingId",
          size: "small",
          pagination: !1,
          "data-testid": "binding-preview-items",
          dataSource: Ke.items,
          columns: Ip
        }
      ),
      He && /* @__PURE__ */ f(
        Le,
        {
          type: (Vu = He.errors) != null && Vu.length ? "warning" : "success",
          showIcon: !0,
          "data-testid": "import-preview-report",
          message: `导入预览：${He.valid ?? 0}/${He.total ?? 0} 行有效`,
          description: (He.errors ?? []).map((h, E) => /* @__PURE__ */ q("div", { "data-testid": `import-error-row-${h.row}`, children: [
            "第 ",
            h.row,
            " 行：",
            h.message
          ] }, E))
        }
      )
    ] }),
    /* @__PURE__ */ f("div", { hidden: Oe !== 2, children: /* @__PURE__ */ q(V, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Gr,
        {
          "aria-label": "升级到模板版本",
          min: 1,
          value: Ie,
          onChange: (h) => Je(Number(h) || 1)
        }
      ),
      /* @__PURE__ */ f(D, { loading: We, onClick: () => void lv(), children: "升级当前工作流绑定版本" })
    ] }) }),
    /* @__PURE__ */ q("div", { hidden: Oe !== 3, children: [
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
      /* @__PURE__ */ f(D, { loading: We, onClick: () => void cv(), children: "导入机台" }),
      /* @__PURE__ */ q("details", { children: [
        /* @__PURE__ */ f("summary", { children: "更多批量导入：文件格式、采集绑定、Excel 与配置包" }),
        /* @__PURE__ */ f(
          G.TextArea,
          {
            "aria-label": "文件配置 CSV",
            rows: 3,
            value: qe,
            placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
            onChange: (h) => Se(h.target.value)
          }
        ),
        /* @__PURE__ */ f(D, { loading: We, onClick: () => void iv(), children: "导入文件配置" }),
        /* @__PURE__ */ f(
          G.TextArea,
          {
            "aria-label": "绑定 CSV",
            rows: 3,
            value: ur,
            placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
            onChange: (h) => Fr(h.target.value)
          }
        ),
        /* @__PURE__ */ f(D, { loading: We, onClick: () => void uv(), children: "预览导入" }),
        /* @__PURE__ */ f(D, { loading: We, onClick: () => void sv(), children: "导入采集绑定" }),
        /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
        /* @__PURE__ */ q(V, { wrap: !0, children: [
          /* @__PURE__ */ q("label", { children: [
            "机台 Excel",
            /* @__PURE__ */ f(
              "input",
              {
                type: "file",
                accept: ".xlsx",
                "aria-label": "机台 Excel 文件",
                onChange: (h) => {
                  var E;
                  return void rn("machines", (E = h.target.files) == null ? void 0 : E[0]);
                }
              }
            )
          ] }),
          /* @__PURE__ */ q("label", { children: [
            "文件配置 Excel",
            /* @__PURE__ */ f(
              "input",
              {
                type: "file",
                accept: ".xlsx",
                "aria-label": "文件配置 Excel 文件",
                onChange: (h) => {
                  var E;
                  return void rn("profiles", (E = h.target.files) == null ? void 0 : E[0]);
                }
              }
            )
          ] }),
          /* @__PURE__ */ q("label", { children: [
            "采集绑定 Excel",
            /* @__PURE__ */ f(
              "input",
              {
                type: "file",
                accept: ".xlsx",
                "aria-label": "绑定 Excel 文件",
                onChange: (h) => {
                  var E;
                  return void rn("bindings", (E = h.target.files) == null ? void 0 : E[0]);
                }
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
        /* @__PURE__ */ q(V, { wrap: !0, children: [
          /* @__PURE__ */ f(D, { onClick: () => void dv(), children: "导出配置" }),
          /* @__PURE__ */ f(D, { loading: We, onClick: () => void hv(), children: "导入配置" }),
          /* @__PURE__ */ q("label", { children: [
            "上传配置文件",
            /* @__PURE__ */ f(
              "input",
              {
                type: "file",
                accept: ".json,application/json",
                "aria-label": "上传配置文件",
                onChange: (h) => {
                  var E;
                  return void fv((E = h.target.files) == null ? void 0 : E[0]);
                }
              }
            )
          ] })
        ] }),
        ge && /* @__PURE__ */ f(
          Le,
          {
            type: "warning",
            showIcon: !0,
            "data-testid": "config-import-report",
            message: `配置导入：工作流 ${ge.workflows ?? 0} · 机台 ${ge.machines ?? 0} · 资源 ${ge.resources ?? 0} · 绑定 ${ge.bindings ?? 0}`,
            description: ge.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : ge.message
          }
        ),
        (ee == null ? void 0 : ee.dependencies) && /* @__PURE__ */ f(
          Le,
          {
            type: "info",
            showIcon: !0,
            "data-testid": "package-dependencies",
            message: `配置包 v${ee.formatVersion ?? 1} · ${ee.dependencies.length} 项依赖`,
            description: ee.dependencies.map((h, E) => /* @__PURE__ */ q("div", { children: [
              h.kind,
              ": ",
              h.id,
              h.version ? ` @ ${h.version}` : ""
            ] }, E))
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
      ] })
    ] }),
    /* @__PURE__ */ q("div", { hidden: Oe !== 2, children: [
      /* @__PURE__ */ f(F.Title, { level: 5, style: { margin: 0 }, children: "5. 已建立的采集配置" }),
      /* @__PURE__ */ q(F.Text, { type: "secondary", children: [
        "全局诊断：最近 ",
        ((Hu = P == null ? void 0 : P.runs) == null ? void 0 : Hu.length) ?? 0,
        " 次运行， 失败交付 ",
        ((P == null ? void 0 : P.deliveries) ?? []).filter((h) => h.status === "Failed").length,
        " 条（不按绑定归属拆分）"
      ] }),
      /* @__PURE__ */ f(
        Mu,
        {
          page: Pr,
          hasNext: !rr.trim() && t.length > 0,
          onPage: ye
        }
      ),
      /* @__PURE__ */ f(
        G,
        {
          "aria-label": "绑定筛选",
          placeholder: "按绑定名称/ID筛选",
          value: rr,
          onChange: (h) => {
            wr(h.target.value), ye(0);
          }
        }
      ),
      /* @__PURE__ */ f(
        Fe,
        {
          rowKey: "id",
          dataSource: t.filter((h) => {
            const E = rr.trim().toLocaleLowerCase();
            return E ? [
              h.id,
              h.name,
              h.machineId,
              h.fileProfileId,
              h.workflowId,
              h.workflowVersion,
              h.sourceResourceId,
              ...h.targetResourceIds ?? [],
              ...Object.entries(h.parameters ?? {}).flatMap(([K, re]) => [K, String(re)]),
              h.enabled ? "恢复" : "暂停"
            ].some((K) => String(K ?? "").toLocaleLowerCase().includes(E)) : !0;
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
            { title: "运行参数", key: "parameters", render: (h, E) => /* @__PURE__ */ f("span", { "data-testid": `binding-parameters-${E.id}`, children: Object.entries(E.parameters ?? {}).map(([K, re]) => `${K}=${re}`).join(";") || "—" }) },
            { title: "状态", dataIndex: "enabled", render: (h, E) => /* @__PURE__ */ q(V, { children: [
              /* @__PURE__ */ f(D, { size: "small", onClick: () => ev(E), children: "编辑" }),
              /* @__PURE__ */ f(D, { size: "small", onClick: () => void av(E, !E.enabled), children: E.enabled ? "暂停" : "恢复" }),
              /* @__PURE__ */ f(D, { size: "small", onClick: () => void Fu(E, 7), children: "补采 7 天" }),
              /* @__PURE__ */ f(D, { size: "small", onClick: () => void Fu(E, 1), children: "运行" })
            ] }) },
            { title: "关联对象", key: "links", render: (h, E) => /* @__PURE__ */ q(V, { size: 2, children: [
              /* @__PURE__ */ f(D, { size: "small", onClick: () => {
                window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(E.workflowId)}`;
              }, children: "流程" }),
              /* @__PURE__ */ f(D, { size: "small", onClick: () => {
                window.location.href = `/industrial/machines?machineId=${encodeURIComponent(E.machineId)}`;
              }, children: "设备" }),
              /* @__PURE__ */ f(D, { size: "small", onClick: () => {
                window.location.href = `/industrial/file-profiles?profileId=${encodeURIComponent(E.fileProfileId)}`;
              }, children: "格式" }),
              /* @__PURE__ */ f(D, { size: "small", onClick: () => {
                window.location.href = `/industrial/executions?workflowId=${encodeURIComponent(E.workflowId)}`;
              }, children: "诊断" })
            ] }) },
            { title: "排障", key: "diagnostics", render: (h, E) => {
              const K = ((P == null ? void 0 : P.runs) ?? []).filter((re) => re.workflowId === E.workflowId);
              return /* @__PURE__ */ f(F.Text, { style: { fontSize: 11 }, children: K.length ? `最近运行 ${K[0].status}` : "暂无运行" });
            } }
          ]
        }
      )
    ] }),
    /* @__PURE__ */ f(
      vr,
      {
        open: ze !== null,
        "data-testid": "binding-create-confirm",
        title: "确认创建采集绑定",
        okText: "确认创建",
        cancelText: "取消",
        onCancel: () => fr(null),
        onOk: () => void nv(),
        width: 880,
        confirmLoading: We,
        children: ze && /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            Le,
            {
              type: "info",
              showIcon: !0,
              message: `即将创建 ${((Wu = ze.report) == null ? void 0 : Wu.create) ?? 0} 条绑定，共 ${((Qu = ze.report) == null ? void 0 : Qu.total) ?? 0} 个组合`,
              description: `冲突 ${((Ju = (Yu = ze.report) == null ? void 0 : Yu.conflicts) == null ? void 0 : Ju.length) ?? 0}；缺失 ${((Zu = (Xu = ze.report) == null ? void 0 : Xu.missing) == null ? void 0 : Zu.length) ?? 0}；错误 ${((rl = (el = ze.report) == null ? void 0 : el.errors) == null ? void 0 : rl.length) ?? 0}`
            }
          ),
          /* @__PURE__ */ f(
            Fe,
            {
              rowKey: "bindingId",
              size: "small",
              pagination: !1,
              "data-testid": "binding-create-items",
              dataSource: ((tl = ze.report) == null ? void 0 : tl.items) ?? [],
              columns: Ip
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ f(
      vr,
      {
        open: Z !== null,
        title: "编辑采集绑定",
        okText: "保存绑定",
        cancelText: "取消",
        onCancel: () => Ne(null),
        onOk: () => void rv(),
        width: 720,
        confirmLoading: We,
        children: Z && /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "绑定名称",
              value: Z.name ?? "",
              onChange: (h) => Ne({ ...Z, name: h.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Te,
            {
              "aria-label": "编辑工作流",
              value: Z.workflowId || void 0,
              onChange: (h) => Ne({ ...Z, workflowId: h }),
              options: u.map((h) => ({ value: h.workflowId, label: `${h.name} (v${h.version})` }))
            }
          ),
          /* @__PURE__ */ f(
            Gr,
            {
              "aria-label": "编辑工作流版本",
              min: 1,
              value: Number(Z.workflowVersion) || 1,
              onChange: (h) => Ne({
                ...Z,
                workflowVersion: Number(h) || 1
              })
            }
          ),
          /* @__PURE__ */ f(
            Te,
            {
              "aria-label": "编辑机台",
              value: Z.machineId || void 0,
              options: a.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => Ne({ ...Z, machineId: h })
            }
          ),
          /* @__PURE__ */ f(
            Te,
            {
              "aria-label": "编辑文件格式",
              value: Z.fileProfileId || void 0,
              options: i.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => Ne({ ...Z, fileProfileId: h })
            }
          ),
          /* @__PURE__ */ f(
            Gr,
            {
              "aria-label": "文件格式版本锁定",
              min: 0,
              value: Number(Z.fileProfileVersion) || 0,
              onChange: (h) => Ne({
                ...Z,
                fileProfileVersion: Number(h) || 0
              })
            }
          ),
          /* @__PURE__ */ f(
            Te,
            {
              "aria-label": "编辑来源资源",
              value: Z.sourceResourceId || void 0,
              options: l.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => Ne({ ...Z, sourceResourceId: h })
            }
          ),
          /* @__PURE__ */ f(
            Te,
            {
              "aria-label": "编辑目标资源",
              mode: "multiple",
              value: Z.targetResourceIds ?? [],
              options: l.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => Ne({ ...Z, targetResourceIds: h })
            }
          ),
          /* @__PURE__ */ f(
            Te,
            {
              "aria-label": "编辑触发策略",
              value: ((nl = Z.trigger) == null ? void 0 : nl.kind) ?? "manual",
              onChange: (h) => Ne({
                ...Z,
                trigger: { ...Z.trigger, kind: h }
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
              value: ((al = Z.trigger) == null ? void 0 : al.cron) ?? "",
              placeholder: "定时策略的 cron",
              onChange: (h) => Ne({
                ...Z,
                trigger: { ...Z.trigger, cron: h.target.value || null }
              })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "编辑运行参数",
              value: Ir,
              placeholder: "key=value;key2=value2",
              onChange: (h) => Xe(h.target.value)
            }
          )
        ] })
      }
    )
  ] });
}
const CI = `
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
function qI(e) {
  pv(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = CI, document.head.appendChild(r));
  const t = ({ ctx: s }) => iu(aI, { ctx: s });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (s, i) => {
    const o = ({ block: u, ctx: c }) => iu(i, { block: u, ctx: c });
    return o.displayName = s, e.blocks.register(s, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", iI),
    n("industrial-resource-console", uI),
    n("industrial-credential-console", lI),
    n("industrial-execution-center", dI),
    n("industrial-file-details", fI),
    n("industrial-machine-console", pI),
    n("industrial-collection-wizard", yI),
    n("industrial-file-profiles", _I),
    n("industrial-binding-console", II)
  ];
  return () => {
    for (const s of a) s == null || s();
    r == null || r.remove();
  };
}
export {
  ay as g,
  qI as r
};
