# 工业采集现场部署与运维

本文只描述现有 `pack.sh` 产物和 `Industrial.PackagedHost` 的现场用法，不引入第二套运行时。Windows 服务控制适配已编译进 `net10.0-windows` 目标；SCM 真实启动/停止仍必须在 Windows runner 上验收。

## 1. 部署布局

```text
C:\gocordis\
  host\net10.0-windows\Industrial.PackagedHost.dll
  app\gocordis.app.json
  app\store\                         # 已安装的 .gocordis-plugin 与包状态
  data\                              # GOCORDIS_INDUSTRIAL_ROOT，持久数据根
    industrial-ledger.db
    industrial-target.db
    industrial-elsa.db
    industrial-snapshots\
    archive\
  logs\
  deploy\service-config.json         # 由 example 复制，禁止提交密钥明文
```

`pack.sh <out>` 产出 `gocordis.app.json`、`store/`、`packages/`。现场部署时把 `packages/` 中的包安装到持久 `store/`，不要用 E2E 的临时目录或 `--seed-resource`。

## 2. 配置契约

从 `industrial/deploy/windows/service-config.example.json` 复制配置并填写真实路径。关键规则：

- `hostAssembly` 必须使用 `net10.0-windows\Industrial.PackagedHost.dll`。
- `address` 只绑定 `127.0.0.1` 或 `localhost`；需要远程访问时放在带认证的反向代理后面。
- `GOCORDIS_INDUSTRIAL_ROOT` 必须是持久目录，不能是临时目录。
- `GOCORDIS_INDUSTRIAL_KEY` 用 `${GOCORDIS_INDUSTRIAL_KEY}` 占位，安装脚本从进程环境读取；不要把明文写入 JSON 或版本库。
- 禁止 `GOCORDIS_INDUSTRIAL_ALLOW_DEV_KEY`、`GOCORDIS_INDUSTRIAL_ALLOW_TEMP_ROOT`、`GOCORDIS_INDUSTRIAL_SEED_RESOURCE` 为 true。
- 禁止把 `GOCORDIS_UNC_*`、`GOCORDIS_*_CONNECTION` 等测试夹具变量写入服务环境。
- 目标资源凭据通过 UI 写入 vault；不要把口令放进工作流定义、导入包或普通配置文件。

静态检查：

```bash
bash industrial/deploy/check-config.sh industrial/deploy/windows/service-config.json
```

## 3. 安装与卸载（Windows）

在安装服务前，以管理员 PowerShell 设置密钥环境变量：

```powershell
$env:GOCORDIS_INDUSTRIAL_KEY = '<现场注入的密钥>'
.\industrial\deploy\windows\install-service.ps1 -Config .\industrial\deploy\windows\service-config.json
```

卸载：

```powershell
.\industrial\deploy\windows\uninstall-service.ps1 -Name GocordisIndustrial
```

卸载脚本只删除服务注册和服务环境变量，默认保留 `data/` 与 `store/`。升级顺序：停服 → 备份 `data/` 与 `store/` → 替换宿主/包 → 启动 → 健康检查。当前插件包版本固定为 `1.0.0`，同版本重新安装会被 store 视为 `Unchanged`；前端 bundle 升级必须显式替换 `store`，不能只覆盖包目录。

`install-service.ps1` 注册的是使用 `UseWindowsService()` 的 `net10.0-windows` 宿主，SCM 的 Start/Stop 会转成同一个 `PlatformApplication` 的 `StartAsync`/`StopAsync`，不会新建 Runtime 或第二套生命周期。

## 4. 健康检查

```bash
curl http://127.0.0.1:8170/api/query/industrial/recovery
curl http://127.0.0.1:8170/api/ui/client-modules | grep industrial-designer
curl http://127.0.0.1:8170/api/ui/pages
```

启动失败常见原因：密钥缺失、数据根指向临时目录、端口占用、store 路径权限、插件签名/信任策略不匹配。

## 5. 备份与恢复

必须备份：

- `data/industrial-ledger.db`
- `data/industrial-target.db`
- `data/industrial-elsa.db`
- `data/industrial-snapshots/`
- `data/archive/`
- `app/gocordis.app.json`
- `app/store/`

崩溃后由持久化 Elsa 实例与 Ledger 恢复，不要用 `Snapshot()` 作为恢复源。字段/目标故障的恢复语义见 `docs/product-requirements.md` 与 `docs/current-status.md`。

## 6. 仍未完成的外部验收

以下不能由 macOS 本地脚本或 mock 证明，必须在 Windows/真实后端 runner 上执行并绑定证据：

- ~~`sc.exe create/start/stop/delete`、服务账户 ACL、自动启动与停止超时~~ **已完成**：Windows 真机验收见 `industrial/e2e-windows-scm.ps1` 与 `artifacts/windows-scm-result.json`（AUTO_START、停止 0.3 s、`NT SERVICE\GocordisIndustrial` 虚拟账户 + 每服务 SID 的 icacls 显式授权后重启并健康；`install-service.ps1` 在 Windows PowerShell 5.1 下需 `Start-Process` 原始命令行传递 binPath，已修复）；
- 服务账户会话下的 UNC/SMB 凭据与浏览器采集；
- 真实 SQL Server / MySQL 目标及多目标中途失败恢复；
- ~~发布目录中的 SQLite 原生资产在 Windows collectible ALC 下的加载~~ 部署侧已关闭：`pack.sh` 现在为 `net10.0-windows` 宿主种子 `e_sqlite3`（Windows 服务宿主此前缺该原生资产），SCM 验收运行已实际加载；
- 远程监听与认证代理组合。
