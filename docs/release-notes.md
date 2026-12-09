# Gocordis Industrial V1 — v1.0.0-rc5 发布说明

- 标签：`v1.0.0-rc5`（指向 `a9ac26e5`）
- 工件：`gocordis-windows-v1.0.0-rc5.zip`
- sha256：`0a95a0c4a57398c6ac1e51f10652d8939ee003e29d5bd20e0c689e742e9e53b2`
- 状态：RC，不是生产 1.0。现场生产表快照、现场 RPO/RTO、72 小时驻留和人工 UI 走查仍未完成。
- 门禁：Windows 五个工作流 + Linux 五个质量门禁（含真实样本方言回放、10 MB / 100k 行性能门禁）全部在 `a9ac26e5` 上重跑通过。

## 支持范围

- Windows x64，单一 zip：`platform\`（托管宿主）、`cli\`、`desktop\`（托盘外壳）、`app\`（可安装插件包）、`install.ps1`、`run.ps1`。
- 目标数据库：SQL Server 2019 / PostgreSQL 16 / MySQL 8 / Oracle XE 11g；生产采用 typed 四键 + `file_key` 骨架（D2 已裁决，不使用 legacy JSON 表）。
- 采集：昨天及更早（不做实时）；D3 包络 80 台并发、每台 1 个目标库、最大 10 MB 文件、10 分钟完成时限、RPO=0、RTO=24h。
- 桌面：`install.ps1` 安装插件后注册 `Gocordis.lnk` 与 `HKCU\...\Run\GocordisDesktop`；双击进托盘，右键菜单管理控制台、状态、重启、数据/日志目录、开机启动和退出；第二次双击打开已有实例。
- 服务：可选 Windows 服务/受限制虚拟账户形态，见 `industrial/e2e-windows-scm.ps1`。

## 已知限制（P1 带限制项，审批人 ccb1900）

- JSON 读取器仍为全量 `JsonDocument.ParseAsync`，上限 10 MB，接近上限需告警；CSV 是逐行流式。
- Stage 校验结果缓存会让部分消费者重复顺序 IO；需监控 Stage 磁盘水位。
- 快照清理按页扫描；需保留期限制与磁盘水位告警。
- 凭证在线轮换按 V1 受控停机处理，保留旧密钥恢复窗口。
- 设计器高级编辑、分布式调度/RBAC/WASM 沙箱等不在 V1。
- 72 小时驻留未在生产环境完成；`tools/release/soak.ps1` 提供现场脚本，CI 中的 6 分钟 soak 仅为非阻断信息项（hosted runner 会提前关闭托盘宿主）。

## 升级

1. 停止托盘或 Windows 服务；备份 `data\`、`store\`、`gocordis.app.json` 和凭证密钥。
2. 解压新 zip 到新目录；运行 `powershell -ExecutionPolicy Bypass -File .\install.ps1` 安装插件并注册桌面集成。
3. 运行 `.\run.ps1 -ValidateOnly` 校验声明与能力图；再启动并核对业务日期与交付账本。
4. 生产环境设置 `GOCORDIS_INDUSTRIAL_KEY`、持久 `GOCORDIS_INDUSTRIAL_ROOT`，关闭 dev-key 开关。

## 回滚

停止新版本宿主，恢复备份的 `data\`、`store\`、`gocordis.app.json` 与旧 zip，重新运行旧版 `install.ps1`。插件卸载通过 Fiber 严格 LIFO 逆操作撤销页面、查询与 ESM，不留第二套生命周期。

## 证据

CI 证据：`artifacts/*-result.json`（数据库、多目标、UNC、浏览器、SCM、Go/C# 重放、恢复演练、桌面、方言回放、性能门禁），`headSha` 均为 `a9ac26e5`；完整状态见 `docs/production-convergence.md`。现场四项（生产表快照、现场 RPO/RTO、72 小时 soak、人工 UI 走查）仍标为未验收，不由 CI 等价证据替代。
