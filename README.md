# gocordis — Spatiotemporal Composable Runtime (.NET 10)

以论文 *[A Programming Paradigm for Spatiotemporal Composability](docs/论文.pdf)* 为语义来源的插件运行时与应用平台：时间维 = 可逆 effect（LIFO 逆），空间维 = 声明式、反应式解析的 capability。当前仓库是 **.NET 10 产品代码**；Go 树是冻结基线，仅作参照与核验。

## 产品入口

```bash
dotnet run --project src/Gocordis.Platform -- \
  --manifest gocordis.app.json --store ~/.gocordis/plugins --address http://127.0.0.1:8170 \
  [--trust development|trusted-only] [--public-key <pem>]
```

Console 通过 UI 安装、配置、启停、升级、卸载插件，并查看依赖与运行状态；loopback 默认开放，`--allow-remote` 只放宽监听，没有宿主提供的 `AccessPolicy` 时所有远程 API scope 都被拒绝（query 查询除外）。`--host` 只接受 `web`；WinForms/Avalonia 是延期的 render-plan profile，不是可运行宿主。`src/Gocordis.Platform` 才是产品宿主；`samples/PlatformHost` 只是示例。

Windows 发布包是单个 zip（`bash tools/release/pack-windows.sh <outDir> <label>`）：内含 `gocordis-platform.exe`、CLI，以及十个可安装的工业 `.gocordis-plugin`；`install.ps1` 在本机安装插件，`run.ps1` 启动平台。没有预置 store、没有跨平台的原生库副本。详见 [`docs/current-status.md`](docs/current-status.md) 的 “Windows release package”。

Windows 桌面入口是 `src/Gocordis.Desktop`：双击 exe 启动同一个 `PlatformApplication`，托盘管理打开控制台、重启、开机启动、桌面快捷方式和日志；它不是第二套 Runtime/UI host。发布与验收见 [`docs/guide/desktop.md`](docs/guide/desktop.md)。

Web Console 是产品内置插件（`src/Gocordis.Builtin.WebConsole`）：`WebConsoleComponent` 通过 `Inject()` 获取 UI/API/控制面/恢复能力，自己的 Fiber 启动 ASP.NET Core HTTP、SSE、React 前端与插件 ESM，撤销时严格 LIFO 停止；Platform 只 bootstrap Runtime 和受保护内置插件，不再构造或持有 WebUiServer。宿主另外保留一个最小化恢复入口，Web Console 故障时仍可恢复 manifest。

前端按 Cordis 所有权拆分：`web/console-runtime` 是可复用库（扩展注册表、client module、view DSL、API/投影），`web/console` 是极薄 shell（只做布局/路由/主题/组合渲染）。产品 UI 分属三个独立受保护内置插件：`src/Gocordis.Builtin.WebConsole/frontend`（Web Console 传输与 overview）、`src/Gocordis.Builtin.ControlPlaneUi/frontend`（插件控制面与事件流）、`src/Gocordis.Builtin.InsightUi/frontend`（框架概览、依赖/运行图、运行时检视、本地仓库）；每个插件有自己的 C# Component、页面声明和独立 ESM，shell 不再知道任何产品查询名或 renderer 名。

## 从此处开始

- **快速开始（启动 / 使用 / 打包 / 排障）**：[`docs/guide/getting-started.md`](docs/guide/getting-started.md)
- **当前状态 / 分支 / 验证计数 / 已知边界**：[`docs/current-status.md`](docs/current-status.md)
- **V1 生产收敛（唯一事实源：裁决、P0/P1、证据、发布定义）**：[`docs/production-convergence.md`](docs/production-convergence.md)
- **工业采集产品需求（当前基线）**：[`docs/product-requirements.md`](docs/product-requirements.md)
- **工业采集交互审计（当前清单）**：[`docs/ui-interaction-audit.md`](docs/ui-interaction-audit.md)
- **Agent 工程宪章（强制）**：[`AGENTS.md`](AGENTS.md)
- 用户手册：[`docs/guide/user-manual.md`](docs/guide/user-manual.md) · C# 开发手册：[`docs/guide/csharp-developer-manual.md`](docs/guide/csharp-developer-manual.md)
- 语义对照 / 覆盖账本：`docs/migration/semantic-mapping.md`、`docs/migration/paper-coverage-matrix.md`
- 语义裁决：论文 → JS Cordis → Go；Koishi 仅作产品组合参照。冻结差异见 `docs/ACCEPTED-DIFFERENCES.md`。

## 可运行全链路示例

```bash
bash samples/SpatiotemporalShowcase/build-and-run.sh /tmp/gocordis-showcase --run
```

真实编译 4 个 managed 插件包（共享契约 `--shared-assembly`、能力图 `--provides/--dependency`）、安装、声明、启动产品宿主，并演示严格 LIFO 撤销与依赖重激活。详见 `samples/SpatiotemporalShowcase/README.md`。

## 质量门

当前验证命令与最终门控以 [`docs/current-status.md`](docs/current-status.md) 的 “Verification commands / Verification workflow” 为准；唯一最终事实源是：

```bash
bash tools/release/test-report.sh artifacts/test-report
```

增量验证使用 `tools/release/fast-check.sh`；Go 基线漂移检查 `docs/migration/verify-baseline.sh` 只是归档对照，不是当前产品门控。

历史迁移过程与评审轮次都在 `docs/migration/`（归档），其中的分支名、SHA 与测试计数**不代表当前状态**。
