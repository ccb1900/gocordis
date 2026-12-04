# 工业文件采集产品需求（当前）

本文件是**当前产品需求基线**，不是迁移历史。它回答一个问题：工业现场停机、断网、文件变化、数据库故障之后，用户的数据究竟能不能完整回来，并且配置和操作是否足够简单。

规范词：**MUST**（必须）、**SHOULD**（应该）、**MAY**（可以）。状态列中的“部分”表示已有能力但不满足目标，不能当作完成。当前外部证据绑定于代码提交 `f1bd44f8`；后续产品代码提交仅由本地全量报告验证，外部证据未重新绑定，不能视为当前代码的生产验收。

| 编号 | 需求 | 当前状态 | 目标状态 / 验收证据 |
|---|---|---|---|
| PR-01 | Windows 优先部署 | 已有真实 UNC/SMB 会话、打包宿主与旧 Windows runner 证据；`Industrial.PackagedHost` 新增 `net10.0-windows` 目标并用 `UseWindowsService()` 将 SCM Start/Stop 接到同一 `PlatformApplication`；提供配置模板、静态检查、安装/卸载脚本与现场运维手册；**Windows 真机 SCM/ACL 已验收**（`e2e-windows-scm.ps1`：sc.exe create/start/stop/delete、AUTO_START、停止 0.3 s 转换为 `PlatformApplication.StopAsync`、`NT SERVICE\` 虚拟账户 + 每服务 SID 的 icacls 显式授权下重启并健康、卸载清理注册表环境，证据 `artifacts/windows-scm-result.json`）；`install-service.ps1` 已修复 Windows PowerShell 5.1 的 binPath 引号传递（`sc.exe` 1639）；`pack.sh` 已补 `net10.0-windows` 宿主的 SQLite 原生资产种子 | `windows-unc`、`windows-unc-browser` 证据绑定当前代码提交；服务账户会话下的 UNC/SMB 浏览器采集待 CI 证据 |
| PR-02 | 本地目录采集 | 已实现 `LocalFileSource`，支持目录/单文件路径、静默期与哈希身份 | 保持；`FileDiscoveryStabilityTests`、`BindingRunIntegrityTests` |
| PR-03 | UNC/SMB 采集 | 已实现凭证会话、`SourceSessionScope` 整工作流 lease 与 Windows E2E；`FileSource.cs` 注释已与整工作流 lease 对齐 | 保持；`UncConnectionLease`、`SourceSessionScope`、Windows runner 证据 |
| PR-04 | FTP/SFTP 采集 | FTP/FTPS 已实现并**绑定真实 FTP E2E**（`industrial/e2e-ftp.sh`：pyftpdlib 真实 FTP 服务器 + FluentFTP 真实客户端，三机三种现场 CSV 语料——表头/无表头 `columnMap`/前置工单键值段——经 凭证 vault → FTP 资源 → 真实连接测试 → FileProfile → 发布工作流 → 绑定 → FTP 下载本地缓存 → 同一 ledger/stage/delivery 管线 → SQLite 目标，交付 Succeeded 行数精确 3/3/2、文件校验三元组一致、目标表值校验通过，证据 `artifacts/ftp-result.json`）；该 E2E 曾暴露并修复 `FileConsistency.Coverage` 的保留列计数下溢（Profile 显式声明 `record_id` 列源时 int.MaxValue+1 溢出为假"未入库"告警）；**SFTP 未实现** | SFTP 作为独立资源类型 |
| PR-05 | 单个文件监听 | 已实现：`file` 触发器由现有 Timer 轮询资源，发现身份变化后运行已发布工作流；幂等 ledger 防重复；**浏览器配置 E2E 与重启重放尚未绑定** | 浏览器配置 E2E 与重启后重放验证 |
| PR-06 | 多种格式：有/无表头 | CSV 支持 `hasHeaderRecord`；Excel 用 `headerRow`；无表头可通过 `columnMap` 映射 `ColumnN`；`.log/.txt` 已纳入通用 reader broker 并有真实目标表 E2E | 保持；混合格式继续以 FileProfile 为唯一配置权威 |
| PR-07 | 扩展名 `.log` / `.txt` | 已实现：FileProfile 的 `reader.extensions` 扩展发现集合；通用 broker 路由 `.log/.txt` 到同一个 `CsvRecordReader`，无新插件；真实 `.log` 文件已走完 发布工作流 → 目标表 全链 E2E | 保持；界面引导文案 |
| PR-08 | 自带元数据（工单等） | 已实现：路径/文件名规则 + `reader.contentMetadataRules`；新增 `reader.preamble` 前置键值段（`:` / `：` / `=` / Tab 分隔、键映射、必填告警、结束标记、与 CSV 分隔符相同的字符不作前置分隔符），键值注入每条记录并参与映射/业务时间；试解析返回 `preamble`；`PreambleCsvTests` + `PreambleMetadataRunsThroughThePublishedWorkflowIntoTheTarget`（发布→绑定→SQLite）+ 打包浏览器 `preamble-e2e.spec.ts`（源文件→配置→发布→绑定→交付行/文件校验）覆盖 | 保持 |
| PR-09 | 配置简单、不写代码 | 已实现：文件配置的字段映射/无表头列映射/元数据规则改为结构化表格编辑；真实样本试解析复用生产 reader 并给出列名与表头建议；快速向导发布后直接跳到绑定页并预选工作流；文件配置页直接提供 CSV 模板下载、CSV/Excel 导入和可保存的示例草稿 | 逐行校验定位、复制配置与版本差异；新增协议仍只改配置 |
| PR-10 | 80 机台 × 10 格式规模 | 已有 800 行绑定注册表（导入/分页/重启持久化证据）与 100 次调度触发门（受限并发、隔离失败）证据；绑定表已改为服务端分页/筛选 + 全量 GROUP BY 摘要，>1000 条不再整表进浏览器。调度门只验证分发语义（并发上限、故障隔离），不追求与注册表同量级的真实执行 | 规模是上界不是强制笛卡尔积；支持子集、机器分组、例外、覆盖；非笛卡尔导入 E2E |
| PR-11 | 绑定例外与覆盖 | 已实现：显式机台-格式组合、行列批量选择、来源关联优先的逐条预览、创建前确认、分步 UI、单条绑定编辑、文件格式版本锁定；仍缺一等分组与版本影响视图 | 更强的一等分组与版本影响视图、被排除组合明细 |
| PR-12 | 启停语义 | 已实现：手动与定时绑定运行共用执行边界，统一执行 Machine/FileProfile Enabled；调度仍单独过滤 binding.Enabled 以支持暂停后手动补采；导入保留引用/依赖/秘密校验 | 跨配置包唯一性校验 |
| PR-13 | 每天采集昨天 | 已实现业务时区 + `lastCompleted = 本地昨天`；自动运行拒绝任何显式日期，手工显式日期不得晚于本地昨天 | 保持；`BusinessDateLedgerTests` |
| PR-14 | 停机维护不丢数据 | 已实现：`Maintenance` 为终态；`NoData` 在迟到窗口内可重新认领并转 `Succeeded`，窗口外保持终态；`reopen-date` 不再覆盖已成功日期；完成校验与原因留痕已对齐；绑定页可标记维护日/重开日期 | 机器级维护日历（当前按 binding/date 标记）；维护 E2E |
| PR-15 | 迟到/更正文件 | 已实现：`industrial/reopen-date` 显式重开可恢复终态日期，幂等 ledger 防重复；路径日期优先使迟到文件按正确业务日发现；绑定参数 `lateProbeDays` 控制 1–366 天迟到窗口（默认 30），`NoData` 重探测有账本闭环；迟到更正文件全链 E2E 未绑定 | 迟到更正文件全链 E2E |
| PR-16 | 设计器交互以 draw.io 为标准 | 部分：已有 G6 拖拽/网格/Dagre、多选/组操作、快捷键、属性面板端口校验重连、图 JSON 导入导出；失败节点红边与“定位失败节点”已有 E2E 断言，交付失败现在也标记到对应节点；设计器是工作流子页面，从工作流行进入，不再作为顶层菜单；仍缺画布端点直接重连与折叠分组 | 画布端点直接重连、复杂图分组/折叠 |
| PR-17 | 多余/无意义按钮 | 已实现：拖拽参考线按当前节点过滤；“适应画布/居中”合并为单一视图菜单；移除全局“已对齐 …”提示；菜单、页面标题和动作中文化；可见交互控件统一 Ant Design；E2E 断言无重复/无误导控件 | 保持 |
| PR-18 | 执行链唯一 | Elsa 是唯一生产执行链；旧 `CollectionCoordinator` 能力/重试实现已删除，`CollectionCoordinator.cs` 保留且现仅含 `HistoricalRangePlanner`；发布门禁把工作流图形状固定为单 source 有根树：允许 fan-out，禁止 merge（`MULTIPLE_DATA_INPUTS`），delivery 节点必须是叶子（`DELIVERY_MUST_BE_TERMINAL`） | 保持；不得为新来源/格式新建第二执行引擎 |
| PR-19 | 交付与恢复不变量 | 目标级 ledger、claim/lease、阶段缓存边界、重试恢复已有真实证据 | 保持；新来源/格式必须走同一 FileIdentity → Stage → Delivery → Ledger 链 |
| PR-20 | 秘密不落盘到定义 | 工作流与导入包侧已守秘密；日志侧仅样本预览脱敏，缺少通用日志扫描证据 | 保持；新增 FTP 同样适用 |
| PR-21 | 目标库建表与 Go 版本一致 | 已实现：SQLite/SQL Server 配置文件登记表时使用 Go 的 file_key 模式——数据表 `file_key, row_number` + 映射业务列，主键 `(file_key, row_number)`；`file_key` 为 Go 雪花布局（41 位毫秒，2026-01-01 纪元，16 位节点，6 位序号），节点号可配置、注册表唯一索引兜底；登记表含 `file_key` 唯一索引、`collection_date`/`source_id` 索引与 `business_group` 分组；每个业务可在 FileProfile 声明独立文件登记表（同一目标资源下不同业务不共用），每格式独立数据表；FileProfile 支持结构化 typed columns（text/int/bigint/float/bool/timestamp/date）、required/optional、aliases、occurrence、headerCheck=strict/warn、autoColumns；PostgreSQL/MySQL/Oracle 现已支持同一 file_key 模式与类型化参数（Oracle 为大写引号标识 + MERGE 窗口，append 回放零行）；未配置文件登记表时使用四列身份骨架。写入身份固定为 file_key/row_number 或四键骨架，没有独立 businessKey 索引 | 保持；SQL Server 2022 本机真实容器已验证 append/file_key/登记表/索引/列类型/replace/8 路并发；PostgreSQL 16、MySQL 8.4 与 Oracle XE 11g 本机真实容器已验证 typed file_key、批量写与 replace；Oracle CI 证据待首次运行 |

## 采集绑定是什么

`CollectionBinding` 是**一次真实部署关系**，不是工作流副本：

```text
机台（Machine）
  × 文件配置（FileProfile：解析/映射/校验/目标表/文件登记表）
  × 工作流模板版本（WorkflowDefinition + published version）
  → 一条 CollectionBinding
     sourceResourceId      # 从哪台机台/哪个资源取文件
     targetResourceIds     # 写到哪些目标
     trigger               # 手动/定时/文件监听
     parameters            # catchUpDays、lateProbeDays 等运行参数
     enabled               # 操作员的启停开关
```

职责边界：

- `WorkflowDefinition` 只描述“怎么处理文件”，是可复用模板。
- `FileProfile` 只描述“怎么解析/映射/校验”，可被多条绑定复用。
- `Machine`、`Resource`、`Credential` 只描述环境与秘密，不进入工作流定义。
- **`CollectionBinding` 才是业务部署实例**：80 台机台 × 10 个格式 = 800 条绑定，仍然只有一份工作流模板。操作员对绑定做运行、补采、暂停、升级模板版本、标记维护日；调度器也以绑定为自动运行单位。
- 一个工作流一旦被任一绑定引用，模板级 schedule/file 自动触发就被抑制，绑定 trigger 是唯一自动调度权威；手动设计器运行仍可用于调试模板。
- **一个绑定对应一个采集源**：绑定的 `sourceResourceId` 是单值，发布校验（`MULTIPLE_DATA_ROOTS`）保证一个工作流模板只有一个数据根。一台机台需要同时采集两个完全独立的文件来源时，建立两条绑定（复用同一模板版本），而不是把两个来源塞进一个工作流。多个来源在目标端的汇合是正常形态（多绑定写同一目标，file_key 身份保证不互相覆盖）。

## 业务日期语义分析

“每天采集昨天”不是“采集今天看到的所有文件”，也不是“从上次成功时间到现在的所有文件”：

1. 每天调度运行的业务目标是 `businessDate = 本地昨天`（按绑定业务时区）。对带 FileProfile 的绑定运行，路径/文件名日期优先于 mtime；无路径日期时按 UTC mtime 兜底；`file` 触发器只看本地昨天并传 `profile: null`。
2. 机台停机维护时，某一天没有文件是**预期结果**，不是可无限重试的故障。维护原因与自动 `NoData` 原因均已留痕，Elsa 完成校验已与持久化语义对齐。
3. 维护结束后，后续日期必须继续自动采集；不能因为中间缺一天就卡住，也不能把缺失日伪造成已采集成功。此项已由规划器跳过终态预期日期实现。
4. 迟到文件可能在上游延后落盘。当前有 30 天迟到探测窗口：`NoData` 在窗口内自动重探测，超窗转终态；终态后可显式 `industrial/reopen-date` 重开。UI 已提供维护/重开入口；完整 Elsa 迟到更正 E2E 未绑定。
5. “不丢数据”指的是：只要文件存在于可达来源、能被身份规则识别、落在当前计划日期范围或显式重开窗口内，系统就必须最终把它交付到所有目标；成功目标不得因其他目标失败或重试而重复交付。

当前实现：1、2、3、4、5 的机制均已落地（4 仍缺全链 E2E）；剩余缺口：机器级维护日历与迟到更正的端到端 E2E。

## 分层职责（不得混淆）

- Cordis：运行时、插件、能力、effect 与生命周期。
- Elsa：唯一工作流执行引擎；所有来源、格式、目标、恢复都通过已发布工作流节点表达。
- Ledger：业务日期、文件身份、目标级交付、claim/lease、重试与终态。
- StageOutputStore：可恢复中间数据；只有节点级全部交付成功才提交节点缓存。
- UI：配置、导入导出、运行、诊断；设计器交互对标 draw.io，但不替换 G6 或自研布局算法。

## 明确不做

- 不恢复旧 `CollectionCoordinator` 能力或建立第二套执行/重试机制。
- 不把 FTP/格式扩展实现成第二个采集管线。
- 不用数据库预置数据或手工 JSON 编辑作为普通用户主要配置方式。
- 不把密码写入工作流定义、导入包或日志。
- 不为追求视觉相似替换 React + TypeScript + Ant Design + AntV G6。
