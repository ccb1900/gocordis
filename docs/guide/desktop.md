# Desktop shell (Windows tray)

`Gocordis.Desktop` is the platform's Windows desktop entry. It is a **shell**, not a
second runtime and not a second UI host:

- It starts the same `PlatformApplication` used by `src/Gocordis.Platform`.
- One process owns one Runtime, one Registry and one web listener at a time.
- The tray only opens the web console, restarts the same composition, toggles
  per-user autostart and manages the desktop shortcut.
- No page registry, renderer table or lifecycle authority is added. All UI
  pages still arrive as plugin contributions through the Web Console.

## Publish

On a Windows build host:

```powershell
.\tools\release\publish-desktop.ps1 -Runtime win-x64
```

The output is `artifacts/desktop/win-x64/Gocordis.Desktop.exe` (self-contained,
single file). Put the application's `gocordis.app.json` beside the exe, or pass
`--manifest` and `--store` explicitly. A portable folder looks like:

```text
Gocordis\
  Gocordis.Desktop.exe
  gocordis.app.json
  store\
```

Framework-dependent publishing is available with `-FrameworkDependent` when the
.NET Desktop runtime is already installed; the self-contained build is the
default so a double-click never depends on a developer SDK.

## First run

Double-click `Gocordis.Desktop.exe`:

1. one tray icon appears;
2. the platform starts in-process with `--host web`;
3. the default browser opens the console at the resolved address;
4. a desktop shortcut `Gocordis.lnk` is created;
5. a per-user autostart entry (`HKCU\Software\Microsoft\Windows\CurrentVersion\Run`,
   value `GocordisDesktop`) is written;
6. logs go to `%LOCALAPPDATA%\Gocordis\logs\desktop.log`.

Double-clicking the exe or shortcut again does **not** start a second platform.
The second process sends an `open` request to the first over a per-user named
pipe, and the first opens the existing console.

## Tray menu

| Item | Behavior |
| --- | --- |
| 打开控制台 | Open the running Web Console in the default browser |
| 状态：… | Read-only state: 启动中 / 运行中 / 停止中 / 启动失败 / 已停止 |
| 重启服务 | Dispose the current `PlatformApplication`, then start a fresh one with the same options |
| 打开数据目录 | Open the store's parent directory |
| 打开日志目录 | Open `%LOCALAPPDATA%\Gocordis\logs` |
| 开机启动 | Toggle the per-user Run key; checked means enabled |
| 创建桌面快捷方式 | Recreate `Gocordis.lnk` |
| 退出 | Stop and dispose the platform, remove the tray icon |

A startup failure keeps the tray alive with a balloon and the log path, so an
operator can fix the manifest/store and choose “重启服务” without a console.

## Command line

```text
Gocordis.Desktop.exe [--manifest <file>] [--store <dir>] [--address <url>]
                     [--no-browser] [--no-first-run] [--autostart]
                     [--install | --uninstall]
```

- `--manifest`: application manifest. Defaults to `gocordis.app.json` beside the
  exe, then `%LOCALAPPDATA%\Gocordis\app\gocordis.app.json`, then the current
  directory.
- `--store`: installed plugin store. Defaults to `store\` beside the exe when it
  exists, otherwise `%LOCALAPPDATA%\Gocordis\plugins`.
- `--address`: listener address. Defaults to `http://127.0.0.1:8170` so the
  desktop shortcut and bookmarks remain stable. Remote binding still requires an
  explicit host access policy; this shell never enables remote writes.
- `--no-browser`: start hidden in the tray.
- `--autostart`: used by the Run key; starts hidden and does not open the browser.
- `--no-first-run`: do not create the shortcut/autostart on this start.
- `--install`: create the shortcut and enable autostart, then exit.
- `--uninstall`: remove the shortcut, autostart value and first-run marker; data,
  plugins and logs are kept.

`--install`/`--uninstall` are user-scoped and do not require elevation. The shell
never writes `HKLM`, never installs a service and never changes the machine-wide
trust policy.

## Architecture boundaries

- The desktop project references `Gocordis.Platform` only; it does not reference
  builtin UI plugins directly and never pre-registers raw factories.
- `PlatformApplication` remains the composition root. The tray calls
  `StartAsync`/`DisposeAsync`; it does not call internal plugin APIs.
- Tray state, shortcut creation, Run-key writes and the named pipe are desktop
  shell concerns. They are not product capabilities and are not visible to
  plugins.
- A restart is sequential: dispose the old application, then construct one new
  `PlatformApplication`. No two runtimes are alive at once.
- The web console remains the only runnable UI host. The tray is a Windows
  presentation shell around that host.

## Windows acceptance checklist

The macOS development host can compile the Windows target and unit-test the
platform-neutral option/quoting/login logic, but it cannot execute the tray.
Before calling the desktop shell accepted on Windows, verify:

1. `dotnet build Gocordis.sln` and `dotnet test tests/Gocordis.Desktop.Tests`.
2. `.\tools\release\publish-desktop.ps1`; the single-file exe starts by
   double-click.
3. A desktop shortcut exists and points at the published exe (or `dotnet` plus
   the DLL in a development build).
4. `HKCU\...\Run\GocordisDesktop` exists and survives sign-out/sign-in.
5. The tray menu opens the console, restarts, toggles autostart, opens the log
   directory and exits cleanly (listener gone, no orphan process).
6. A second double-click focuses/opens the existing console and does not create
   a second listener.
7. A missing manifest shows the failure balloon/log without leaving a half-started
   listener.
8. Uninstall removes the shortcut and Run value but leaves `store\`, data and
   logs untouched.

A headless smoke check (listener + tray window + graceful WM_CLOSE) can run
without touching the Desktop/Run key:

```powershell
.\tools\release\check-desktop.ps1 `
  -Manifest .\app\gocordis.app.json -Store .\app\store `
  -Exe .\artifacts\desktop\win-x64\Gocordis.Desktop.exe
```

