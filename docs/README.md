# docs — Authority Model (2026-09-08)

## 应用开发指南(用户入口)

**[docs/guide/developing-applications.md](./guide/developing-applications.md)**
——面向插件/应用开发者的实操文档:组件模型、生命周期语义、外部资源绑定、
声明式配置与插件开关、事件、观测与测试。

## 唯一规范来源 (Sole Normative Source)

**论文原文**: [`论文.pdf`](./论文.pdf)
*A Programming Paradigm for Spatiotemporal Composability* — Yifan Shi, Wei Zhang, Tianyi Cui (PKU / DeepSeek-AI).

本仓库的目标是实现这篇论文。一切语义争议以论文原文裁决;
`stc-go` 与 JS Cordis 仅是历史参考,**不再是规范来源,也不再被引用**。

## 权威层级

```text
论文原文 (docs/论文.pdf)  >  本仓库 ADR (docs/adr/)  >  实现与测试
```

- 每项语义必须能锚定到论文的 Definition / Theorem / Section 编号;
- 论文未规定而实现所必需的操作规则,必须在 ADR 中显式声明为 operational refinement;
- 当前状态与验证见 [`current-status.md`](./current-status.md)；对照表与已知偏差见
  [`ACCEPTED-DIFFERENCES.md`](./ACCEPTED-DIFFERENCES.md) 与
  [`migration/paper-coverage-matrix.md`](./migration/paper-coverage-matrix.md)（`ROADMAP.md` 是 Go 基线归档）。

## 已归档文档

`docs/` 下 2026-09-08 之前的全部规格/计划/评审文档(38 份,含 `plan/`、`review/`、`specs/`
子目录)均已标注 **ARCHIVED**,仅作历史参考,不再被引用。其内容(尤其定理编号 T59/T61/
T63/T66/T73、isolation/intercept 的映射表述)已被论文原文复核修正,以
 当前口径以 [`current-status.md`](./current-status.md) 与 `docs/adr/` 为准。另有少量 Go 时代文档位于 `docs/` 顶层或 `plan/`、`review/` 目录且尚未移入 `docs/migration/`（如 `FINAL-ACCEPTANCE.md`、`ACCEPTED-DIFFERENCES.md`、`JS-CORDIS-ALIGNMENT.md`、`r1.md`、`collector.md` 及 `plan/2026-09-20-paper-gap-plan.md`、`review/2026-09-*.md`）；它们只作历史参考，不作为当前产品状态依据。
