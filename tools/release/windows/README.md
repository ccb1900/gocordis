# Gocordis Windows 发布包

单个 zip，Windows x64。`platform`、`cli` 为框架依赖部署（需要 .NET 10 Runtime，含 ASP.NET Core 10）；`desktop` 为自包含单文件托盘壳，无需安装运行时。

## 目录

```text
platform\          gocordis-platform.exe + 运行时（仅 win-x64）
cli\               Gocordis.Cli.exe（插件安装/启停/校验）
desktop\           Gocordis.Desktop.exe（框架依赖）+ 依赖 DLL + e_sqlite3.dll + manifest
app\               *.gocordis-plugin 工业插件包 + install-order.json + 原始 manifest
store\             首次运行由桌面壳调用 CLI 安装生成（不随 zip 携带，避免重复 130 MB）
（应用声明在 desktop\gocordis.app.json 与 app\gocordis.app.json，可编辑）
gocordis.env.json  随包环境（工业数据根、开发密钥开关）
data\              工业持久化数据（首次运行生成，需备份）
```

## 运行（不需要任何脚本）

双击 `desktop\Gocordis.Desktop.exe`，托盘出现后会自动打开
`http://127.0.0.1:8170/`。首次运行会创建桌面快捷方式和当前用户开机启动项，
它们都指向这个 exe，因此之后双击快捷方式效果相同。

- 不需要运行任何脚本：首次双击桌面壳会按 `app\install-order.json` 调用
  `cli\Gocordis.Cli.exe` 把插件安装到 `store\`（相对路径锁文件），随后启动平台。
- 不需要 PowerShell；没有被 Mark-of-the-Web 拦截的脚本。
- 工业环境变量由桌面壳从 `gocordis.env.json` 在进程内读取，不会写进用户全局环境。
- `platform\`、`cli\`、`desktop\` 均为框架依赖，需要机器已安装 .NET 10 Runtime。
- 也可以直接用控制台宿主：`platform\gocordis-platform.exe --manifest desktop\gocordis.app.json --store store --address http://127.0.0.1:8170`。

插件可用 CLI 管理：`.\cli\Gocordis.Cli.exe plugin list --store .\store`、
`console disable industrial.ui --address http://127.0.0.1:8170`。禁用/卸载通过
插件自身 Fiber 的严格 LIFO 逆操作撤销页面、查询和 ESM，不留残留。

## 说明

- `gocordis.env.json` 的 `./data` 相对于配置文件所在目录解析。开发密钥开关仅用于
  开箱试用；生产环境应删除该开关、设置 `GOCORDIS_INDUSTRIAL_KEY` 和持久
  `GOCORDIS_INDUSTRIAL_ROOT`，详见源码仓库的 `industrial/docs/operations/field-deployment.md`。
- 平台是可信代码，AssemblyLoadContext 不是沙箱；运行不可信插件请用 Process/WASM 后端。
