# Gocordis Windows 发布包

单个 zip，Windows x64，框架依赖部署（需要 .NET 10 SDK/Runtime，含 ASP.NET Core 10）。

## 目录

```text
platform\     gocordis-platform.exe + 运行时（仅 win-x64）
cli\          Gocordis.Cli.exe（插件安装/启停/校验）
desktop\      Gocordis.Desktop.exe（自包含单文件，双击进托盘）+ manifest
app\          *.gocordis-plugin 工业插件包 + 原始 manifest
install.ps1   把插件安装到本机 store（首次运行）
run.ps1       启动平台 + Web Console
gocordis.app.json  可编辑的应用声明（install.ps1 生成）
store\        安装后的插件（install.ps1 生成，不要放进版本库）
data\         工业持久化数据（run.ps1 生成，需备份）
```

## 运行

```powershell
# 1. 安装插件并注册桌面外壳（只需一次；更新包时重跑即可）
#    install.ps1 会写桌面快捷方式 Gocordis.lnk 和当前用户开机启动项
powershell -ExecutionPolicy Bypass -File .\install.ps1

# 2a. 直接双击 desktop\Gocordis.Desktop.exe：托盘运行，右键可打开控制台、重启、开关机启动
# 2b. 或用脚本启动（控制台/服务形态），浏览器打开 http://127.0.0.1:8170/
powershell -ExecutionPolicy Bypass -File .\run.ps1

# 只校验声明与能力图，不监听端口
powershell -ExecutionPolicy Bypass -File .\run.ps1 -ValidateOnly
```

也可用 CLI 直接管理：`.\cli\Gocordis.Cli.exe plugin list --store .\store`、`console disable industrial.ui --address http://127.0.0.1:8170` 等。禁用/卸载通过插件自身 Fiber 的严格 LIFO 逆操作撤销页面、查询和 ESM，不留残留。

## 说明

- 插件是 **可安装包**，不是预置 store。发布包里没有 `installed.json`，因此不存在构建机绝对路径；把整个目录复制到任意位置都能用。
- `run.ps1` 设置的 `GOCORDIS_INDUSTRIAL_ALLOW_DEV_KEY=true` 和本地 `data\` 仅用于开箱即用的试用。生产环境必须设置 `GOCORDIS_INDUSTRIAL_KEY`、指向持久 `GOCORDIS_INDUSTRIAL_ROOT`，并关闭 dev-key 开关，详见 `industrial/docs/operations/field-deployment.md`（在源码仓库中）。
- 平台是可信代码，AssemblyLoadContext 不是沙箱；运行不可信插件请用 Process/WASM 后端。
