using System.ComponentModel;
using System.Runtime.InteropServices;

namespace Gocordis.Desktop;

/// <summary>Message-only window plus Shell_NotifyIcon. Menu actions delegate
/// to PlatformService/DesktopEnvironment; the tray owns no product state.</summary>
internal sealed class TrayHost : IDisposable
{
    private const string WindowClassName = "Gocordis.Desktop.Tray";
    private const uint TrayMessage = NativeTray.WM_APP + 1;
    private const uint StateMessage = NativeTray.WM_APP + 2;
    private const uint TrayIconId = 1;

    private readonly DesktopOptions _options;
    private readonly DesktopEnvironment _environment;
    private readonly PlatformService _service;
    private readonly DesktopLog _log;
    private readonly NativeTray.WndProc _windowProcedure;
    private NativeTray.NOTIFYICONDATA _icon;
    private IntPtr _window;
    private IntPtr _appIcon;
    private bool _failureBalloonShown;
    private bool _exitRequested;
    private bool _disposed;

    public TrayHost(
        DesktopOptions options, DesktopEnvironment environment, DesktopLog log)
    {
        _options = options;
        _environment = environment;
        _log = log;
        _service = new PlatformService(options, log);
        _windowProcedure = WindowProcedure;
        _service.Changed += OnServiceChanged;
    }

    public void OpenConsoleWhenReady() => _service.OpenWhenReady();

    public int Run()
    {
        CreateWindow();
        AddIcon();
        _ = _service.StartAsync();
        while (NativeTray.GetMessage(out var message, IntPtr.Zero, 0, 0) > 0)
        {
            NativeTray.TranslateMessage(ref message);
            NativeTray.DispatchMessage(ref message);
        }
        RemoveIcon();
        return 0;
    }

    private void CreateWindow()
    {
        var instance = NativeTray.GetModuleHandle(null);
        _appIcon = NativeTray.LoadAppIcon();
        var windowClass = new NativeTray.WNDCLASSEX
        {
            cbSize = (uint)Marshal.SizeOf<NativeTray.WNDCLASSEX>(),
            lpfnWndProc = _windowProcedure,
            hInstance = instance,
            hIcon = _appIcon,
            lpszClassName = WindowClassName,
        };
        if (NativeTray.RegisterClassEx(ref windowClass) == 0)
            throw new Win32Exception(Marshal.GetLastWin32Error(), "cannot register the tray window");
        _window = NativeTray.CreateWindowEx(
            0, WindowClassName, "Gocordis", 0, 0, 0, 0, 0,
            NativeTray.HWND_MESSAGE, IntPtr.Zero, instance, IntPtr.Zero);
        if (_window == IntPtr.Zero)
            throw new Win32Exception(Marshal.GetLastWin32Error(), "cannot create the tray window");
    }

    private void AddIcon()
    {
        _icon = new NativeTray.NOTIFYICONDATA
        {
            cbSize = Marshal.SizeOf<NativeTray.NOTIFYICONDATA>(),
            hWnd = _window,
            uID = TrayIconId,
            uFlags = NativeTray.NIF_MESSAGE | NativeTray.NIF_ICON | NativeTray.NIF_TIP,
            uCallbackMessage = TrayMessage,
            hIcon = _appIcon,
            szTip = "Gocordis - 启动中",
            szInfo = string.Empty,
            szInfoTitle = string.Empty,
        };
        if (!NativeTray.Shell_NotifyIcon(NativeTray.NIM_ADD, ref _icon))
            throw new Win32Exception(Marshal.GetLastWin32Error(), "cannot add the tray icon");
    }

    private void RemoveIcon()
    {
        if (_window != IntPtr.Zero && _icon.hWnd != IntPtr.Zero)
            NativeTray.Shell_NotifyIcon(NativeTray.NIM_DELETE, ref _icon);
    }

    private IntPtr WindowProcedure(IntPtr hWnd, uint message, IntPtr wParam, IntPtr lParam)
    {
        switch (message)
        {
            case StateMessage:
                UpdateStatus();
                return IntPtr.Zero;
            case TrayMessage:
                var mouse = (int)lParam.ToInt64();
                if (mouse == NativeTray.WM_LBUTTONUP) _service.OpenConsole();
                else if (mouse == NativeTray.WM_RBUTTONUP) ShowMenu();
                return IntPtr.Zero;
            case NativeTray.WM_CLOSE:
                BeginExit();
                return IntPtr.Zero;
            case NativeTray.WM_DESTROY:
                NativeTray.PostQuitMessage(0);
                return IntPtr.Zero;
            default:
                return NativeTray.DefWindowProc(hWnd, message, wParam, lParam);
        }
    }

    private void OnServiceChanged(PlatformStatus status)
    {
        if (_window != IntPtr.Zero)
            NativeTray.PostMessage(_window, StateMessage, IntPtr.Zero, IntPtr.Zero);
    }

    private void UpdateStatus()
    {
        _icon.szTip = NativeTray.Truncate(
            $"Gocordis - {Label(_service.Status.State)}", 120);
        _icon.uFlags = NativeTray.NIF_MESSAGE | NativeTray.NIF_ICON | NativeTray.NIF_TIP;
        NativeTray.Shell_NotifyIcon(NativeTray.NIM_MODIFY, ref _icon);
        if (_service.Status.State == PlatformState.Failed && !_failureBalloonShown)
        {
            _failureBalloonShown = true;
            ShowBalloon("Gocordis 启动失败",
                NativeTray.Truncate(_service.Status.Error ?? "打开日志查看原因", 200), error: true);
        }
    }

    private void ShowBalloon(string title, string text, bool error)
    {
        _icon.szInfoTitle = title;
        _icon.szInfo = text;
        _icon.dwInfoFlags = error ? 0x00000003u : 0x00000001u; // NIIF_ERROR / NIIF_INFO
        _icon.uFlags = NativeTray.NIF_INFO;
        NativeTray.Shell_NotifyIcon(NativeTray.NIM_MODIFY, ref _icon);
        _icon.uFlags = NativeTray.NIF_MESSAGE | NativeTray.NIF_ICON | NativeTray.NIF_TIP;
    }

    private void ShowMenu()
    {
        var status = _service.Status;
        var menu = NativeTray.CreatePopupMenu();
        try
        {
            Append(menu, 1, "打开控制台",
                status.State == PlatformState.Running);
            AppendSeparator(menu);
            NativeTray.AppendMenu(menu, NativeTray.MF_STRING | NativeTray.MF_GRAYED,
                IntPtr.Zero, $"状态：{Label(status.State)}");
            AppendSeparator(menu);
            Append(menu, 2, "重启服务",
                status.State is PlatformState.Running or PlatformState.Failed);
            Append(menu, 3, "打开数据目录", true);
            Append(menu, 4, "打开日志目录", true);
            AppendSeparator(menu);
            var autoStart = _environment.IsAutostartEnabled();
            NativeTray.AppendMenu(menu,
                (uint)(NativeTray.MF_STRING | (autoStart ? NativeTray.MF_CHECKED : 0)),
                (IntPtr)5, "开机启动");
            Append(menu, 6, "创建桌面快捷方式", true);
            AppendSeparator(menu);
            Append(menu, 7, "退出", true);

            NativeTray.GetCursorPos(out var point);
            NativeTray.SetForegroundWindow(_window);
            var command = NativeTray.TrackPopupMenu(
                menu, NativeTray.TPM_RETURNCMD | NativeTray.TPM_RIGHTBUTTON | NativeTray.TPM_LEFTALIGN,
                point.X, point.Y, 0, _window, IntPtr.Zero);
            if (command > 0) HandleCommand(command);
        }
        finally
        {
            NativeTray.DestroyMenu(menu);
            NativeTray.PostMessage(_window, NativeTray.WM_NULL, IntPtr.Zero, IntPtr.Zero);
        }
    }

    private static void Append(IntPtr menu, int id, string text, bool enabled) =>
        NativeTray.AppendMenu(menu,
            (uint)(NativeTray.MF_STRING | (enabled ? 0 : NativeTray.MF_GRAYED)),
            (IntPtr)id, text);

    private static void AppendSeparator(IntPtr menu) =>
        NativeTray.AppendMenu(menu, NativeTray.MF_SEPARATOR, IntPtr.Zero, null);

    private void HandleCommand(int command)
    {
        switch (command)
        {
            case 1:
                _service.OpenConsole();
                break;
            case 2:
                _ = RestartAsync();
                break;
            case 3:
                _environment.OpenDataDirectory();
                break;
            case 4:
                _environment.OpenLogDirectory();
                break;
            case 5:
                _environment.SetAutostart(!_environment.IsAutostartEnabled());
                break;
            case 6:
                _environment.CreateShortcut();
                break;
            case 7:
                BeginExit();
                break;
        }
    }

    private async Task RestartAsync()
    {
        _log.Write("restart requested from tray");
        await _service.RestartAsync();
    }

    private void BeginExit()
    {
        if (_exitRequested) return;
        _exitRequested = true;
        _ = ExitAsync();
    }

    private async Task ExitAsync()
    {
        try
        {
            await _service.StopAsync();
        }
        finally
        {
            if (_window != IntPtr.Zero) NativeTray.DestroyWindow(_window);
        }
    }

    private static string Label(PlatformState state) => state switch
    {
        PlatformState.Starting => "启动中",
        PlatformState.Running => "运行中",
        PlatformState.Stopping => "停止中",
        PlatformState.Failed => "启动失败",
        _ => "已停止",
    };

    public void Dispose()
    {
        if (_disposed) return;
        _disposed = true;
        RemoveIcon();
        _service.Changed -= OnServiceChanged;
        _service.DisposeAsync().AsTask().GetAwaiter().GetResult();
        if (_window != IntPtr.Zero) NativeTray.DestroyWindow(_window);
        if (_appIcon != IntPtr.Zero) NativeTray.DestroyIcon(_appIcon);
    }
}
