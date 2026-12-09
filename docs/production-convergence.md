# Gocordis Industrial V1 — 生产收敛报告

- 状态：**进行中**（生产阻断项未全部关闭，禁止宣告 1.0）
- 审查基准：`dotnet` 分支；RC 提交 `a9ac26e5`（标签 `v1.0.0-rc5`）。活跃门禁为 Windows 五个工作流（`windows-dotnet`、`windows-unc`、`windows-unc-browser`、`windows-scm`、`windows-desktop`）与 Linux 五个数据库/兼容/演练/方言/性能工作流（`database-evidence`、`go-compat`、`backup-restore-drill`、`database-dialect-replay`、`industrial-perf`）。`industrial-perf` 的 6 分钟 soak 是非阻断信息项，72 小时 soak 仍为现场任务。Linux 发布工作流已移除，发布由 `windows-release.yml` 在 Windows 上产出单一 zip；桌面外壳已纳入发布包。`v1.0.0-rc4` 及更早标签为历史候选。
- 历史审查基准（仅作参考，不代表当前）：`b7c9749`、`dfc2f57c`、`0f5cfda2`
- Go 只读对照仓库：`industrial-data-collector` @ `ccb81d3`（不作为开发目标）
- 判据：**关闭已确认缺陷 / 补生产证据，不创造新设计方向**

本文件是 V1 生产验收的唯一事实源。冲突时以本文件为准；`docs/current-status.md` 与 `docs/convergence-report.md` 中的基线 SHA 是历史快照，不随 HEAD 滚动，不构成本报告的通过证据。

---

## 0. 裁决页（先裁决，再执行）

以下四项决定 P0 清单的大小。未签字前不得扩大开发范围。

| # | 裁决项 | 建议 | 当前状态 |
|---|---|---|---|
| D1 | V1 部署形态 | **共用 Go 现有生产目标表**（用户裁决 2026-12-05） | **已裁决：共用生产表** |
| D2 | Go 兼容范围 | 承诺 **typed 四键 + file_key 数据模型**；不承诺全部 legacy JSON 表；历史台账/TOML 走显式迁移 | **已裁决（用户 2026-12-06 确认）**：现场仅 typed 四键 + file_key 表在用，legacy JSON 表已停用 |
| D3 | 现场容量包络 | 最大文件字节、日行数、绑定数、目标数、并发、数据库版本、网络、完成时限、RPO/RTO 必须先填写 | **已填写（2026-12-06）**：无实时，仅采昨天及更早；80 台并发；每台 1 个目标库；目标库 PostgreSQL / MSSQL（版本按最近稳定版，现场未给具体号，当前 CI 基线为 SQL Server 2019 / PostgreSQL 16，PostgreSQL job 已在候选 `8987e2d0` 通过）；网络千兆；最大文件 10 MB；完成时限 10 分钟；RPO = 0（不允许丢数据）；RTO = 24 小时（一天一次）。日行数有大有小、未固定。→ **CI 性能门禁已通过；现场实测仍缺**（见第 4 节） |
| D4 | P1 降级审批人 | 任何带限制发布需指定审批人；无审批人不得降级 | **已指定：ccb1900（2026-12-06）** |

D1 已裁决为**共用生产表**，由此产生三条硬约束：

1. **P0-10 整体提升为 RC 阻断**：文件身份、headerCheck 默认值、编码 auto、bool/timestamp/date 解析必须全部关闭，不能留到切换阶段。任何一项差异都会在同一张表里造成重复入库、登记分裂或静默错值。
2. **试运行不得在独立库上「证明兼容」**：必须在**生产表快照或等价复制库**上做跨版本重放（见阶段 3），验证的是同一套 schema 与真实历史数据。
3. **禁止双写真实生产表**：Go 与 C# 不能同时对线上表写入；切换必须是停机窗口内的一次性切换，并保留回滚点。

D2 的兼容范围不能再按「只承诺 typed/file_key」裁剪——必须以**生产库中实际存在且仍在写入的表结构**为准。用户 2026-12-06 已确认现场仅 typed 四键 + file_key 表在用、legacy JSON 表已停用，D2 据此定稿；P0-10 的同库重放按此范围验收。CI 的 10 MB / 100k 行性能门禁与真实样本方言回放已在 RC `a9ac26e5` 上通过；现场容量与吞吐实测仍缺。

RPO = 0 是比默认目标更严的要求：不允许丢失已确认的数据。当前有不可变快照与交付账本，但**空环境备份恢复演练尚未执行**，所以 RPO = 0 仍是待证明的目标，不能只凭声明视为达标。RTO 指故障发生后允许采集服务中断多久；用户已给出 **24 小时**（采集频率本就是一天一次），已填入 D3。

---

## 1. 当前事实（可核实，不推断）

### 1.1 CI

| workflow | job | 结果 | 依据 |
|---|---|---|---|
| `windows-dotnet` | `frontend` / `windows-tests` / integration shards / `industrial-aux` | RC `a9ac26e5` **passed** | run `48202673545` |
| `database-evidence` | SQL Server / PostgreSQL / MySQL / Oracle / 多目标部分失败恢复 | RC `a9ac26e5` **passed** | run `48202726073` |
| `windows-unc` | `unc-integration` | RC `a9ac26e5` **passed** | run `48202732476` |
| `windows-unc-browser` | `shop-floor` + `wide-regression` | RC `a9ac26e5` **passed**（两个视口） | run `48202738290` |
| `windows-scm` | `scm-acceptance` | RC `a9ac26e5` **passed**：真实 SCM 安装/启动/停止/卸载 + 受限服务 SID + ACL | run `48202743049` |
| `windows-desktop` | `desktop-smoke` / autostart | RC `a9ac26e5` **passed**：监听就绪、托盘无创建失败日志、进程正常退出、Run 项与快捷方式安装/卸载校验 | run `48202748599` |
| `go-compat` | Go/C# 同库双向重放 | RC `a9ac26e5` **passed** | run `48202753758` |
| `backup-restore-drill` | 模拟 RPO/RTO 空目录恢复演练 | RC `a9ac26e5` **passed**，模拟 `simulatedRpo=0`（非现场实测） | run `48202758633` |
| `database-dialect-replay` | SQL Server / PostgreSQL 真实样本 Go→C# 回放 | RC `a9ac26e5` **passed**：两方言均命中同一 file_key、无重复行 | run `48202763204` |
| `industrial-perf` | 10 MB / 100k 行门禁 | RC `a9ac26e5` **passed**：10 MB 文件 7.4 s、100k 行分页 6 ms；soak smoke 为信息项，不阻断 | run `48202771018` |

**发布**：Linux `release` 工作流已移除；发布由 `windows-release.yml` 在 Windows 上产出单一 Windows zip。

**业务层 CI 与发布在 Windows**：`.github/workflows/ci.yml` 的 Linux job 已移除，plugin-kit 测试、Console 测试/类型检查/生产构建与 .NET build/test 已迁入 `windows-dotnet.yml`。Linux 仅保留 `database-evidence`、`go-compat`、`backup-restore-drill`、`database-dialect-replay`、`industrial-perf` 五个质量门禁，发布打包由 `windows-release.yml` 在 Windows 上完成。最终程序执行环境是 Windows，仓库没有 macOS 工作流。

### 1.2 证据文件与绑定提交

| 证据 | 绑定提交 | 状态 |
|---|---|---|
| `artifacts/sqlserver-result.json`、`postgresql-result.json`、`mysql-result.json`、`oracle-result.json`、`multi-target-result.json` | `a9ac26e5` | passed，CI 发出后逐字提交 |
| `artifacts/windows-unc-result.json` | `a9ac26e5` | passed |
| `artifacts/windows-unc-browser-result.json` | `a9ac26e5` | passed（两个视口） |
| `artifacts/windows-scm-result.json` | `a9ac26e5` | passed，真机 SCM 在 RC 提交上重跑 |
| `artifacts/go-compat-result.json` | `a9ac26e5` | passed，Go↔C# 双向同库重放 |
| `artifacts/backup-restore-result.json` | `a9ac26e5` | passed，模拟 RPO/RTO（非现场实测） |
| `artifacts/dialect-sqlserver-result.json`、`artifacts/dialect-postgres-result.json` | `a9ac26e5` | passed，真实样本方言回放 |
| `artifacts/perf-gate-result.json` | `a9ac26e5` | passed，10 MB / 100k 行门禁 |
| `artifacts/perf-baseline.json` | `77da264c` | 历史基准，非当前 HEAD |
| GitHub Release `v1.0.0-rc5` / `gocordis-windows-v1.0.0-rc5.zip` | `v1.0.0-rc5`（tag → `a9ac26e5`） | Windows zip 已发布，含 `Gocordis.Desktop.exe`；sha256 `0a95a0c4a57398c6ac1e51f10652d8939ee003e29d5bd20e0c689e742e9e53b2` |

**证据口径**：RC 提交 `a9ac26e5` 上的十个 CI 工作流发出带 `headSha` 的 JSON 附件；本仓库 `artifacts/*-result.json` 是从对应附件逐字复制的正式记录，两者 `headSha` 一致（历史 `ftp-result.json` 为例外，属早期阻断样本，不在当前门禁集）。现场生产表快照与现场 RPO/RTO 实测仍缺，不能由模拟值替代。

## 2. P0 — 生产发布阻断项

每项必须满足「通过条件」并有绑定候选提交的证据文件，方可关闭。

| 编号 | 项 | 代码位置 | 测试命令 | 证据文件 | 通过条件 | 状态 |
|---|---|---|---|---|---|---|
| P0-01 | Windows 插件卸载/升级后 DLL 可立即删除 | `src/Gocordis.Runtime.Managed/PluginLoadContext.cs`（`Unload`/`Detach`/`WaitForReclaim`）；`src/Gocordis.Platform/PlatformApplication.cs`（`StopAsync` 释放顺序）；Industrial SQLite 文件锁 | `dotnet test Gocordis.sln --nologo --no-build -m:1`（workflow `windows-dotnet` / job `windows-tests`） | CI run + 聚焦文件释放门禁 | `windows-tests` 0 failed；临时目标库可在每个测试结束后立即删除 | 候选 `8987e2d0` 的 `windows-tests` 0 failed；测试临时目录统一经 `TempFiles.DeleteDirectory` 有界重试，持久句柄仍失败。**已关闭（CI）** |
| P0-02 | 上传流在取消/异常时释放 | `src/Gocordis.Packaging/PluginControlService.cs` `UploadAsync`；回归测试 `tests/Gocordis.Product.Tests/ControlBoundaryTests.cs::CancellationBeforeGateEntryStillDisposesTheUploadStream` | 同上 | CI run | 取消 semaphore 等待时流被释放且未获取时不 `Release()` | 候选 `8987e2d0` CI green。**已关闭（CI）** |
| P0-03 | 更正文件状态机与多目标补偿 | `industrial/src/Industrial.Core/RecordSinks.cs`；`ExtendedIo.cs`；`OracleSink.cs`；`SinkWriteOptions.cs`；`IndustrialElsaComponent.Runs.cs`；`CollectionLedger.cs`（`CollectionDateCorrections`） | `dotnet test industrial/Industrial.slnx --no-build --nologo -m:1` + 真实 SQL Server/MySQL 故障注入 | `industrial/docs/architecture/correction-state-machine.md` + `artifacts/multi-target-result.json`（已绑定 `a9ac26e5`） | 覆盖同内容重放、同路径新内容、迟到、手工更正、部分目标失败、崩溃恢复；书面决策为同路径替换、成功日期自动重开且留痕 | 同路径新内容身份识别、成功日期自动重开、有界审计链与五后端旧路径版本清理已实现并有回归；隔离容器下真实多目标故障注入 + SQL Server/MySQL 方言更正回归本机通过。状态机文档已补齐；`multi-target-result.json` 由真实 SQL Server/MySQL 故障注入发出并逐字提交，已在 RC `a9ac26e5` 重跑。**已关闭（CI）** |
| P0-04 | 调度/恢复失败结构化持久化 | `industrial/src/Industrial.Elsa/IndustrialElsaComponent.cs`；`IndustrialElsaComponent.BindingScheduler.cs`、`.Schedules.cs`、`.Runs.cs`、`.Recovery.cs`；`CollectionLedger.cs`（`RuntimeDiagnostics`） | `dotnet test industrial/Industrial.slnx --no-build --nologo -m:1` | CI run + `RuntimeDiagnosticsTests`（重启后查询） | 重启后仍能回答：哪些绑定连续失败、从何时、最后成功何时、是否重试中 | 顶层恢复结果、调度器 tick 与错误已写盘并在重启时回填到 `industrial/recovery` / `industrial/binding-scheduler-status`；绑定级 fire 摘要本就在账本。RC `a9ac26e5` 十门禁全绿；新增两条重启回归。**已关闭（CI）** |
| P0-05 | 备份恢复 + 主密钥恢复演练 | `industrial/src/Industrial.Core/CredentialVault.cs:15,30-46`；`industrial/deploy/windows/install-service.ps1:48`（密钥写注册表）；`industrial/docs/operations/field-deployment.md:71-83`；`industrial/tests/Industrial.Integration.Tests/BackupRestoreDrillTests.cs` | 演练脚本/手册 + 空环境恢复 | 恢复演练报告（含实测 RPO/RTO） | 空目录恢复台账+密钥+配置后，原凭证可用，历史日期重放幂等 | **等价环境演练已通过**：真实运行时产生提交后备份 → 空目录恢复 → 新宿主查回同一运行/交付 → 重放同日不重复入库（RPO=0 在等价环境验证）。`backup-restore-drill.yml` 在 CI 上自动跑该演练并产出绑定候选 SHA 的 `artifacts/backup-restore-result.json`（`simulatedRpo` / `simulatedRestoreMs` / `simulatedRtoMs`，明确标注**模拟值，不是现场实测**）。另补主密钥恢复回归：备份凭证库 → 清空 → 用同一密钥恢复后 `RevealAsync` 成功、错误密钥失败。仍缺生产快照与现场实测 RPO/RTO，**未完全关闭（待现场）** |
| P0-06 | Windows 服务最小权限 ACL 进入正式安装 | `industrial/deploy/windows/install-service.ps1`（`sidtype restricted`、`obj= NT SERVICE\…`、`icacls` F/RX）；`industrial/e2e-windows-scm.ps1`；`.github/workflows/windows-scm.yml` | `pwsh industrial/e2e-windows-scm.ps1`（CI `windows-latest` 真机） | `artifacts/windows-scm-result.json`（`a9ac26e5`） | 安装脚本自动配置受限服务 SID + data/store/logs/source 的 `icacls`；卸载/重装保持密钥一致 | CI 在 `windows-latest` 上完成 `sc.exe` 安装/启动/停止/卸载、AUTO_START、受限制服务 SID 与 ACL 校验；`headSha` 绑定 `a9ac26e5`。**已关闭（CI）** |
| P0-07 | 日志敏感信息扫描 | `industrial/src/Industrial.Core/SensitiveDataRedactor.cs`；`Industrial.Elsa` 错误出口；`CollectionLedger.cs`；`ResourceConnectionTester.cs`；`SensitiveDataApiBoundaryTests.cs` | `dotnet test industrial/Industrial.slnx --no-build --nologo -m:1` | CI run + 注入回归 | 注入测试密码后触发连接/解析/导入/FTP 失败，日志、审计、错误响应、导出均无敏感值 | 已覆盖命令错误、连接测试失败、账本审计与 `industrial/export-config` 导出；新增凭证注入回归。CI `8987e2d0` 全绿。**已关闭（CI）**；FTP/导入路径的独立注入样本仍建议后续补 |
| P0-08 | UI：1366×768 现场走查 + 破坏性操作保护 | `industrial/web/playwright.config.ts`；`industrial/web/e2e/unc-browser-e2e.spec.ts`；`CredentialConsole.tsx`、`MachineConsole.tsx`、`ResourceConsole.tsx` | `npx playwright test`（两个 viewport project） | 绑定候选提交的走查记录 | 用户故事通过；删除确认可见；无横向溢出与按钮遮挡 | `windows-unc-browser` 在 `8987e2d0` 的 `shop-floor` 与 `wide-regression` 两个视口均 passed；删除确认与无横向溢出由该场景覆盖。**已关闭（CI）** |
| P0-09 | 候选提交全量 CI 全绿 + 证据绑定 | `.github/workflows/windows-dotnet.yml`、`database-evidence.yml`、`windows-unc.yml`、`windows-unc-browser.yml`、`windows-scm.yml`、`windows-desktop.yml`、`go-compat.yml`、`backup-restore-drill.yml`、`database-dialect-replay.yml`、`industrial-perf.yml` | 各 workflow 在 RC 提交上重跑 | 候选提交上重新发出的 `artifacts/*-result.json` | 所有 check 全绿；证据由 `context.sha` 发出并 verbatim 提交；无历史 SHA 冒充 | RC `a9ac26e5`：十个门禁工作流全绿，`artifacts/*-result.json` 的 `headSha` 均为 `a9ac26e5`；Linux `release` 已由 Windows `windows-release.yml` 替代，Release `v1.0.0-rc5` 已实际发布含桌面外壳的 Windows zip（sha256 `0a95a0c4…e9e53b2`）。**已关闭** |
| P0-10 | Go 文件身份 / 解析语义兼容（RC 阻断，共用生产表） | C# `FileSource.cs` identity；Go `app/model/model.go` identity；`IndustrialDbContext.cs` HeaderCheck 默认；`EncodingCatalog.cs`；`SinkColumns.cs` bool/date/timestamp 解析 | 跨仓库黄金样本 + 同库重放 | 黄金样本报告 + 同库共存测试报告 | 同一文件双方身份字符串一致；Go 写→C# 重放、C# 写→Go 重放后行数与登记唯一；覆盖现场实际使用的目标数据库 | **实现层语义已对齐并有本地测试**：identity 为 `SourceID|完整路径|小写 SHA256`（无长度）；HeaderCheck 默认 strict；bool 对齐 Go `strconv.ParseBool`；encoding `auto` 对齐 BOM→严格 UTF-8→GB18030；日期与 timestamp 有 Go layout 测试。D2 已确认。Go 基线生产配置 `laser_prod_mssql.toml` 使用 `file_key=true` / `file_table=laser_files`；`dedupe_content_hash` 源码默认 `true`（生产配置文件未显式设置）。等价 SQLite 上已完成 **Go 写→C# 重放**与 **C# 写→Go 重放**双向验证：同一 `SourceID|Path|小写SHA256` 身份命中同一 `file_key`，行数与登记均不重复。另用 Go 基线**生产格式清单 + 228 个真实样本日志**在本地 SQL Server 上跑了一次采集（15 张 `laser_*` 表 / 840 个文件登记），并完成双向重放：`10#-m307` 的 **Go 写→C# 重放 0 新增行**；**C# 写→Go 重放**后同一 file_key 仍为 19 行 / 1 条登记。仍缺现场生产表快照与生产 Go 配置实值确认，**未完全关闭（待现场）** |

P0-01/02/03/04/06/07/08/09 已由 CI 证据关闭；全部十个门禁工作流已在 RC 提交 `a9ac26e5` 上重跑通过。P0-05 与 P0-10 已完成等价环境演练/双向重放（含真实样本 + 本地 SQL Server），但生产快照与现场实测仍缺。其余 P0 按各行状态跟踪，不能以本机绿色测试替代现场验收。

---

## 3. P1 — 可带限制发布

每项必须同时具备**明确限制、监控告警、书面审批**，否则不得作为「通过」。
审批人已按 D4 指定为 **ccb1900**（2026-12-06）；限制与告警齐备后由其书面批准带限制发布。

| 项 | 限制 | 告警 | 代码位置 |
|---|---|---|---|
| JSON 全量加载 | 用户 2026-12-06 确认现场量级不会 OOM，**接受** `JsonDocument.ParseAsync` 全量加载；上限按 D3 的 **10 MB** | 文件接近 10 MB 时告警 | `industrial/src/Industrial.Core/JsonRecordReader.cs:15-16`。CSV 读取器是逐行流式（`CsvRecordReader.cs:112-137`），JSON 读取器不是；「流式采集」指 CSV 路径，不等同于 JSON 全量加载已消除。D4 已指定 ccb1900，限制与告警齐备后可带限制发布 |
| Stage 校验结果缓存 | 大文件重复顺序 IO 暂时容忍 | Stage 目录磁盘水位 | `industrial/src/Industrial.Core/StageOutputStore.cs:181-219`（每消费者读两遍） |
| 快照清理分页/按运行隔离 | 限制保留期 | 磁盘水位 + 非终态运行时长 | `industrial/src/Industrial.Core/SnapshotMaintenance.cs:56-75`（全量加载，非终态阻塞） |
| 密钥版本与在线轮换 | V1 受控停机轮换 + 保留旧密钥恢复窗口 | 密钥到期提醒 | `CredentialVault.cs` |
| 更多数据库 dialect 迁移工具 | 现场实际使用的 dialect 才纳入 | — | — |
| 设计器高级能力（端点拖拽重连、折叠分组、批量启停、机器级维护日历） | 进入 V1.1 | — | `industrial/web/e2e/`、`BindingConsole.tsx` |

---

## 4. 性能 — 部分关闭，现场项未验收

`artifacts/perf-baseline.json`（基线 `77da264c`）只证明固定规模的调度器不是瓶颈：启动 4270 ms、800 绑定导入 352 ms、tick 中位 39 ms、单文件采集 1388 ms。

**已关闭（CI 门禁，RC `a9ac26e5`）**：`artifacts/perf-gate-result.json` 证明 10 MB 文件采集 7.4 s（包络 10 分钟）、100k 行分页查询 6 ms；`industrial/bench.sh` 的计时边界已改为「命令开始 → Succeeded 业务日期」，并独立核对目标库记录。此项不再是未验收。

D3 已按 10 MB / 80 台 / 千兆 / 10 分钟 / RPO 0 / RTO 24 小时填写，但以下仍缺**现场实测证据**，保持**未验收**，不得写成「已达标」：

- 72 小时持续运行的内存、句柄、磁盘增长（CI 的 6 分钟 soak smoke 为非阻断信息项，hosted runner 会提前关闭托盘宿主；`tools/release/soak.ps1` 为现场脚本）
- UNC 中断 / 数据库不可用后的恢复耗时
- 生产规模（数十万～百万级运行与文件记录）的查询性能；100k 行 CI 门禁只是代理指标
- 80 台并发、千兆网络下的现场吞吐与内存峰值

---

## 5. 版本外 — 不进入 1.0

多租户与完整 RBAC；分布式调度与跨节点 exactly-once；WASM/Process 作为不可信插件沙箱；原生 WinForms/Avalonia 宿主；任意规模元数据自动演进；与 Go 控制面/配置格式/API 完全等价；SFTP；为追平 draw.io 而扩展设计器。

---

## 6. 收敛阶段

1. **关闭生产阻断项**：P0-01 → P0-02 → P0-03/04 → P0-05/06/07 → P0-08。不增加新机制。
2. **形成 RC**：固定 `v1.0.0-rc5` 提交（`a9ac26e5`），在该提交上执行 P0-09 的全部门禁与外部证据、SCM 真机验收、72 小时 soak、人工走查。所有证据绑定该提交；现场四项未完成前禁止宣告 1.0。
3. **生产表快照重放试运行**：因 D1 裁决共用生产表，试运行必须在**生产表快照或等价复制库**（同 schema、同历史数据）上进行，少量机台 + 典型文件格式跑 1～2 周；对比 Go 历史结果、C# 结果、目标记录数和文件登记结果。试运行只证明兼容性，不产生线上数据；**严禁 Go 与 C# 双写同一张线上生产表。**
4. **正式切换与冻结**：完成备份、主密钥保管、历史配置迁移、切换检查；发布 1.0；之后只接受数据正确性/安全/可靠性 P0/P1 修复，新功能进 V1.1。

---

## 7. 1.0 发布定义

全部满足才可称生产 1.0：

- 所有 P0 关闭且证据可复现，绑定同一 RC 提交。
- P1 降级项有限制、告警、书面审批。
- D1/D2/D3/D4 已签字。
- 跨版本兼容矩阵在目标现场数据库上通过。
- 备份恢复演练成功，RPO/RTO 有实测值。
- 候选提交、构建制品、配置模板、迁移脚本、验收报告使用同一版本号。
- 发布说明明确支持范围、限制、升级与回滚步骤。
- 上线后 72 小时有人值守，监控失败绑定、采集延迟、磁盘水位、内存。

---

## 8. 准入判据（每个改动都要回答）

> 它是在关闭一个已确认的缺陷，还是在创造一个新的设计方向？

后者先暂停。当前队列中所有条目均为缺陷关闭或证据补齐，无一项是新设计方向。若出现「重设 Registry / Fiber / ALC 模型、引入工业专用 Host、把基线 SHA 落后当缺陷」，一律拒绝。

---

## 9. 外部验收环境清单（由用户/现场提供）

以下三项无法由本机代码验证，需按下表提供环境；证据必须绑定同一候选提交。

| 项 | 需要的环境 | 验证方法 | 当前状态 |
|---|---|---|---|
| P0-05 备份恢复 | 一个空目录；工业台账库、Elsa 库、Stage、快照、配置、凭证密钥的备份副本；生产表快照或等价库；一个可重放的历史日期文件 | 在空目录恢复全部组件，重放该历史日期，验证幂等与凭证可用；记录实测 RPO / RTO（目标 RPO=0、RTO=24h） | 等价环境演练已通过；仍缺生产快照、主密钥真机与现场 RPO/RTO |
| P0-06 Windows 服务 ACL | GitHub `windows-latest` runner（具备管理员权限）+ 发布制品 | `pwsh industrial/e2e-windows-scm.ps1`，产出 `artifacts/windows-scm-result.json`（含 `headSha`） | CI 在 RC `a9ac26e5` 上通过，已关闭（现场真机仍建议在部署环境复跑） |
| P0-10 Go↔C# 同库重放 | 生产表快照或等价库（同 schema + 历史数据）；Go 编译产物与生产配置中 `dedupe_content_hash` 实值；数天真实历史文件 | 在同一库上先 Go 写→C# 重放、再 C# 写→Go 重放；比对行数与文件登记唯一性。**严禁两边同时写线上表** | 等价 SQLite 双向重放已通过；仍缺生产快照、配置实值确认与真实历史文件 |
