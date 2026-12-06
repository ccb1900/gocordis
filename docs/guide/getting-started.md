# 快速开始：启动与使用 Gocordis

> 适用版本：仓库当前 `dotnet` 分支（.NET 10 产品代码）。
> 本文只讲“怎么把它跑起来、怎么用”；语义与工程约束见 [`AGENTS.md`](../../AGENTS.md)，
> 当前状态与验收证据见 [`docs/current-status.md`](../current-status.md) 和
> [`docs/production-convergence.md`](../production-convergence.md)。

Gocordis 是一个插件化应用平台：一个 Runtime 负责生命周期，插件用强类型能力声明依赖，
所有可撤销后果走 LIFO effect。你可以只用它跑现成示例，也可以把它当成自己应用的宿主。

## 0. 先选一条路径

| 你想做什么 | 走哪一节 | 预计时间 |
|---|---|---|
| 看看运行时到底能做什么 | [§2 一键 Showcase](#2-一键-showcase最短路径) | 5–10 分钟 |
| 启动自己的插件化应用 / 开发插件 | [§3 启动产品宿主](#3-启动产品宿主) + [§5 开发并交付插件](#5-开发并交付自己的插件) | 30 分钟 |
| 跑工业数据采集产品 | [§6 工业采集产品](#6-工业采集产品) | 10 分钟 |
| 在 Windows 上用桌面托盘 | [§7 Windows 桌面壳](#7-windows-桌面壳) | 5 分钟 |

## 1. 环境准备

必需：

- **.NET SDK 10**（版本由根目录 `global.json` 固定）。验证：

  ```bash
  dotnet --version
  ```

- **Bash**（macOS/Linux/Git Bash）用于示例脚本；Windows 服务与桌面壳需要 **PowerShell**。
- 本地端口 `8170`（通用控制台）和 `8191`（工业产品示例）默认空闲。

可选：

- **Node.js 22**：只有从源码重建前端时才需要。仓库已跟踪构建好的 ESM，直接运行宿主不需要 npm。
- **Python 3**：`industrial/pack.sh` 用它生成产品 manifest；只跑平台/Showcase 不需要。
- 浏览器：Chrome/Edge/Firefox 任一现代浏览器。

构建整个解决方案：

```bash
dotnet build Gocordis.sln --nologo -m:1
```

> 只想启动、不改代码时，不必先跑测试。需要验证时：
> `dotnet test Gocordis.sln --nologo --no-build -m:1`。

构建 CLI（后文统一用 `gocordis` 指代）：

```bash
dotnet build tools/Gocordis.Cli/Gocordis.Cli.csproj --nologo

# macOS / Linux / Git Bash
alias gocordis='dotnet "$PWD/tools/Gocordis.Cli/bin/Debug/net10.0/Gocordis.Cli.dll"'
gocordis --help
```

PowerShell：

```powershell
dotnet build tools/Gocordis.Cli/Gocordis.Cli.csproj --nologo
function gocordis { dotnet "$PWD/tools/Gocordis.Cli/bin/Debug/net10.0/Gocordis.Cli.dll" @args }
gocordis --help
```

也可以不建别名，直接用 `dotnet run --project tools/Gocordis.Cli -- <命令>`。

## 2. 一键 Showcase（最短路径）

这个脚本会真实编译 4 个 managed 插件、打成 `.gocordis-plugin`、安装到 store、写应用
manifest，然后可选启动同一个通用宿主：

```bash
bash samples/SpatiotemporalShowcase/build-and-run.sh /tmp/gocordis-showcase
```

产物：

```text
/tmp/gocordis-showcase/
  gocordis.app.json     # 应用声明
  plugins/              # 插件 store
  packages/             # 打好的 .gocordis-plugin
```

启动控制台：

```bash
dotnet run --project src/Gocordis.Platform -- \
  --manifest /tmp/gocordis-showcase/gocordis.app.json \
  --store /tmp/gocordis-showcase/plugins \
  --address http://127.0.0.1:8170
```

或者构建完直接启动：

```bash
bash samples/SpatiotemporalShowcase/build-and-run.sh /tmp/gocordis-showcase --run
```

浏览器打开 `http://127.0.0.1:8170/`。左侧应出现 **时空组合 Showcase** 菜单：

- `Store` / `Worker` 的 KV 块持续变化；
- 在控制台停用 `showcase-store`：依赖它的 worker 与 dashboard 会退回 `Pending`，页面数据停止；
- 重新启用：自动恢复 `Active`，不需要任何重启或手工排序；
- 依赖关系页能看到包依赖、能力依赖与提供关系。

逐步验证与 effect 日志说明见
[`samples/SpatiotemporalShowcase/README.md`](../../samples/SpatiotemporalShowcase/README.md)。

## 3. 启动产品宿主

产品宿主是 `src/Gocordis.Platform`。它只做三件事：读取应用 manifest、从 store 解析插件、
启动一个 Runtime 和 Web Host。**应用里有哪些插件/页面，完全由 manifest 决定。**

### 3.1 最小 manifest

新建 `my-app/gocordis.app.json`：

```json
{
  "Id": "my-app",
  "Version": "1.0.0",
  "HostVersion": "1.0.0",
  "Plugins": [
    { "Id": "gocordis-web-console",      "VersionRange": "[1.0,)", "Enabled": true, "Kind": "builtin" },
    { "Id": "gocordis-control-plane-ui", "VersionRange": "[1.0,)", "Enabled": true, "Kind": "builtin" },
    { "Id": "gocordis-insight-ui",       "VersionRange": "[1.0,)", "Enabled": true, "Kind": "builtin" }
  ]
}
```

三个 `Kind=builtin` 是宿主自带的 UI 面：

- `gocordis-web-console`：HTTP 传输与总览；
- `gocordis-control-plane-ui`：插件安装/启停/配置/事件流；
- `gocordis-insight-ui`：框架概览、依赖图、运行时检视。

**不写就不存在**。例如 [`industrial/pack.sh`](../../industrial/pack.sh) 生成的产品
manifest 只声明 `gocordis-web-console`，所以工业产品里没有通用控制面/洞察页面；这是
组合声明，不是宿主开关。

### 3.2 启动

```bash
dotnet run --project src/Gocordis.Platform -- \
  --manifest ./my-app/gocordis.app.json \
  --store  ~/.gocordis/plugins \
  --address http://127.0.0.1:8170
```

默认值：`--manifest gocordis.app.json`、store 为 `~/.gocordis/plugins`、
`--address http://127.0.0.1:0`（随机端口，启动日志会打印实际地址）。
建议显式写 `8170`，方便浏览器和 CLI 访问。

常用参数：

| 参数 | 作用 |
|---|---|
| `--address <url>` | 监听地址，例如 `http://127.0.0.1:8170` |
| `--validate-only` | 解析声明、装载插件并安装 effect，但跳过内置 UI 面、不监听端口，适合 CI |
| `--host web` | 唯一可运行 UI 宿主；`winforms`/`avalonia` 会被拒绝 |
| `--trust development\|trusted-only` | 默认本地开发信任；`trusted-only` 要求包签名 |
| `--public-key <pem>` | `trusted-only` 下认可的签名公钥，可重复 |
| `--allow-remote` | 只放宽监听；没有宿主 `ConsoleAccessPolicy` 时远程写操作仍被拒绝 |
| `--allowed-host <host>` | 额外允许的 Host 头，可重复 |

`gocordis app run` 是同一入口的 CLI 形态：

```bash
gocordis app run ./my-app/gocordis.app.json --store ~/.gocordis/plugins \
  --address http://127.0.0.1:8170
```

### 3.3 启动时发生了什么

1. 读取 manifest（损坏时可用 `.last-known-good.json` 恢复）；
2. 对每个非 `builtin` 条目在 store 中解析版本并装载包；
3. 插件通过 `Inject()/Provide()` 提交声明；
4. Runtime 按依赖满足情况激活 fiber；依赖缺失就停在 `Pending`，满足后自动激活；
5. 所有外部资源（HTTP 监听、后台任务、UI/API 注册、文件句柄）都登记为 effect；
   停用/卸载时严格 LIFO 撤销。

没有手工启动顺序，也不要写 sleep 等依赖。

## 4. 使用 Web Console

打开 `http://127.0.0.1:8170/`。主要操作：

- **插件**：上传/安装 `.gocordis-plugin`、启用/停用、升级、卸载；
- **配置**：按包声明的 schema 渲染类型化表单（或直接编辑 JSON），保存后重新调和；
- **依赖/运行**：查看包依赖、能力依赖、fiber 状态与最近事件；
- **审计**：安装/启停/恢复等操作记录（不持久化 fiber 状态）。

等价的命令行控制面：

```bash
# 通过 HTTP 上传并安装（同时由控制面写入声明）
gocordis console install ./demo.plugin-1.0.0.gocordis-plugin --address http://127.0.0.1:8170
gocordis console list   --address http://127.0.0.1:8170
gocordis console disable demo.plugin --address http://127.0.0.1:8170
gocordis console enable  demo.plugin --address http://127.0.0.1:8170
gocordis console uninstall demo.plugin --address http://127.0.0.1:8170
gocordis console audit  --address http://127.0.0.1:8170

# 宿主页面/Console 插件故障时，用最小恢复入口恢复最后一次有效声明
gocordis console restore --address http://127.0.0.1:8170
```

常用只读接口：

```bash
BASE=http://127.0.0.1:8170
curl -s $BASE/api/meta
curl -s $BASE/api/plugins
curl -s $BASE/api/ui/pages
curl -s $BASE/api/ui/panels
curl -s $BASE/api/query/framework/dashboard
curl -s $BASE/api/query/devtools/diagnostics
curl -s $BASE/api/plugins/audit
```

> 远程访问：loopback 默认开放。`--allow-remote` 只改变监听，不等于授权；远程写操作需要
> 宿主配置的访问策略/作用域，否则会被拒绝。生产部署不要默认开放到公网。

## 5. 开发并交付自己的插件

完整作者流程见
[`plugin-developer-workflow.md`](plugin-developer-workflow.md)；这里是最小闭环。

### 5.1 创建脚手架

```bash
gocordis plugin create ./demo.plugin \
  --id demo.plugin --name "Demo Plugin" --type demo.plugin \
  --feed <local-feed>
```

`<local-feed>` 是本地 NuGet feed（SDK/Core/Plugins 包）。生成项目后编辑 `Component`：

```csharp
using Gocordis.Core;
using Gocordis.Plugins;

public sealed class DemoComponent : Component
{
    // 能力标识；放在共享契约程序集里，消费方才能解析到同一个 Key
    public static readonly Key<DemoService> Service = new("demo.service");

    public override string Name => "demo";

    // 你消费的能力（没有就留空）
    public override IReadOnlyList<ICapabilityKey> Inject() => [];

    // 你提供的能力
    public override IReadOnlyList<ICapabilityKey> Provide() => [Service];

    public override async ValueTask<Cleanup?> ApplyAsync(Context context)
    {
        context.Provide(Service, new DemoService());

        // 任何外部资源/后台任务都必须是可逆 effect
        var stop = new CancellationTokenSource();
        var worker = Task.Run(() => LoopAsync(stop.Token));
        await context.EffectAsync(
            () => ValueTask.CompletedTask,
            async () =>
            {
                stop.Cancel();
                try { await worker; }
                catch (OperationCanceledException) { }
                finally { stop.Dispose(); }
            });

        return null;
    }
}
```

`DemoService` 换成你的实现。规则：只声明真正使用的 `Inject/Provide`；不要在
`ApplyAsync` 里手工等待依赖；
不要在 effect 之外启动后台任务；包内不要引用其他插件实现。

### 5.2 打包

```bash
gocordis plugin pack ./demo.plugin/bin/Debug/net10.0 ./demo.plugin-1.0.0.gocordis-plugin \
  --id demo.plugin --version 1.0.0 --type demo.plugin \
  --backend managed \
  --entry-assembly demo.plugin.dll \
  --entry-type Demo.DemoComponent \
  --provides demo.service \
  --dependency 'other.plugin@[1.0,2.0)'
```

跨插件强类型 `Key<T>` 必须来自**共享契约程序集**，打包时显式声明：

```bash
gocordis plugin pack ... --shared-assembly Demo.Contracts
```

否则两个包各自带一份 Contracts DLL，Key 的引用标识不同，依赖会静默失效。
共享程序集在宿主进程内只装载一次，升级它需要重启宿主。

### 5.3 安装、声明、启动

```bash
gocordis plugin install ./demo.plugin-1.0.0.gocordis-plugin \
  --store ~/.gocordis/plugins --host-version 1.0.0

gocordis app add ./my-app/gocordis.app.json demo.plugin \
  --range '[1.0,2.0)' --store ~/.gocordis/plugins

# 先只校验，不监听端口
gocordis app run ./my-app/gocordis.app.json --store ~/.gocordis/plugins --validate-only

# 正式启动
gocordis app run ./my-app/gocordis.app.json --store ~/.gocordis/plugins \
  --address http://127.0.0.1:8170
```

`plugin install` 只写 store；`app add` 才把插件加入声明集。两者不要混为一谈：
**包存在 ≠ 已声明 ≠ 能力已 Active**。

### 5.4 带 UI 的插件

页面/面板/客户端模块放在插件包的 `gocordis-ui.json`（包根），不要写进 Console 代码。
安装插件即安装 UI，停用/卸载即逆撤销。TSX 前端用 `@gocordis/plugin-kit` 构建成单个 ESM。
可运行示例：`samples/SpatiotemporalShowcase/UiClientModule`。

## 6. 工业采集产品

工业产品是同一 Runtime 上的一个组合，不是第二套宿主。构建并打包：

```bash
bash industrial/pack.sh /tmp/gocordis-industrial
```

产物：`gocordis.app.json`、`store/`、`packages/`。前台启动：

```bash
GOCORDIS_INDUSTRIAL_ADDR=http://127.0.0.1:8191 \
  bash industrial/pack.sh /tmp/gocordis-industrial --run
```

或直接跑打包宿主：

```bash
dotnet industrial/src/Industrial.PackagedHost/bin/Debug/net10.0/Industrial.PackagedHost.dll \
  /tmp/gocordis-industrial/gocordis.app.json \
  /tmp/gocordis-industrial/store \
  http://127.0.0.1:8191
```

浏览器打开 `http://127.0.0.1:8191/`。首次使用顺序：

1. **凭证**：新建数据库/共享账号；
2. **设备**：机器地址（本机目录或 UNC 共享）；
3. **资源**：数据来源与目标数据库（SQLite/SQL Server/PostgreSQL/MySQL/Oracle）；
4. **文件配置（FileProfile）**：文件名规则、格式、列映射；
5. **工作流**：拖拽 source → reader → mapping → validate → sink，发布；
6. **采集绑定**：选择机器 × 文件配置 × 工作流版本，设触发与参数；
7. **执行中心/文件处理**：查看运行、交付、台账与一致性结果。

`--run` 会带演示用的 `seedResource=true` 与开发密钥，**只用于本机试用**；生产配置不要开启。
Windows 服务安装、ACL、备份与现场参数见
[`industrial/docs/operations/field-deployment.md`](../../industrial/docs/operations/field-deployment.md)。

## 7. Windows 桌面壳

`src/Gocordis.Desktop` 是 Windows 托盘外壳，启动的是同一个 `PlatformApplication`：

```powershell
.\tools\release\publish-desktop.ps1 -Runtime win-x64
```

把应用的 `gocordis.app.json` 和 `store\` 放到 exe 旁边，双击 `Gocordis.Desktop.exe`。
托盘提供打开控制台、重启、数据/日志目录、开机启动、桌面快捷方式和退出。
详见 [`desktop.md`](desktop.md)。

## 8. 常见问题

**端口被占用**：换 `--address http://127.0.0.1:8171`；`--address ...:0` 会随机分配并打印实际地址。

**插件一直是 Pending**：
- 它 `Inject()` 的能力没有 Active 的提供者；
- 打包时漏了 `--shared-assembly`，导致 `Key<T>` 不是同一个引用；
- 包依赖只约束 store，不会自动声明/激活插件；检查 manifest 是否真的包含它。

**`PACKAGE_DEPENDENCY_NOT_DECLARED`**：某个已声明插件依赖的包已安装，但没有出现在
manifest 里。这是只读警告，不会自动激活；把依赖插件加入 manifest。

**页面/菜单不存在**：先确认提供它的插件已声明并 Active；如果缺的是通用控制面/洞察页，
确认 manifest 声明了对应的 `Kind=builtin` 条目。UI 不在 `gocordis-ui.json` 里也不会出现。

**远程访问被拒绝**：loopback 之外的写操作需要宿主访问策略；`--allow-remote` 只负责监听。

**manifest 损坏**：宿主会尝试同目录的 `gocordis.app.json.last-known-good.json`；
也可以 `gocordis console restore --address ...` 通过最小恢复入口恢复。

**Windows 上删不掉插件 DLL**：先停用/卸载或停止宿主，让 collectible ALC 完成回收；
不要在宿主运行时手工删 store 里的文件。

**想看诊断**：控制台“依赖/运行”页，或 `curl -s http://127.0.0.1:8170/api/query/devtools/diagnostics`。

## 9. 验证与下一步

```bash
# 平台
dotnet build Gocordis.sln --nologo -m:1
dotnet test  Gocordis.sln --nologo --no-build -m:1

# 工业产品
dotnet build industrial/Industrial.slnx --nologo -m:1
dotnet test  industrial/Industrial.slnx --nologo --no-build -m:1
bash industrial/e2e-packaged.sh /tmp/gocordis-industrial-e2e

# 前端（只在改前端时需要）
cd web/console && npm ci && npm test && npm run build
cd web/plugin-kit && npm ci && npm test
```

继续阅读：

- 产品入口与当前状态：[`README.md`](../../README.md)、[`docs/current-status.md`](../current-status.md)
- 生产收敛与 P0：[`docs/production-convergence.md`](../production-convergence.md)
- 用户手册（概念/生命周期/配置/观测）：[`user-manual.md`](user-manual.md)
- C# 开发者手册（代码地图/机制/测试）：[`csharp-developer-manual.md`](csharp-developer-manual.md)
- 插件作者流程：[`plugin-developer-workflow.md`](plugin-developer-workflow.md)
- UI 插件生命周期：[`ui-plugin-lifecycle.md`](ui-plugin-lifecycle.md)
