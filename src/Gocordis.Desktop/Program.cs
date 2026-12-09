using System.Runtime.InteropServices;

namespace Gocordis.Desktop;

internal static class Program
{
    [STAThread]
    private static int Main(string[] args)
    {
        var localApplicationData = Environment.GetFolderPath(
            Environment.SpecialFolder.LocalApplicationData);
        var logPath = DesktopPaths.LogPath(localApplicationData);
        using var log = new DesktopLog(logPath);
        var originalOut = Console.Out;
        var originalError = Console.Error;
        Console.SetOut(log.Tee(originalOut));
        Console.SetError(log.Tee(originalError));
        AppDomain.CurrentDomain.UnhandledException += (_, eventArgs) =>
        {
            var exception = eventArgs.ExceptionObject as Exception
                            ?? new InvalidOperationException("unknown desktop failure");
            log.Error("unhandled desktop failure", exception);
        };

        if (args.Any(arg => arg is "--help" or "-h"))
        {
            NativeTray.MessageBox(IntPtr.Zero, DesktopOptions.UsageText,
                "Gocordis Desktop", 0x00000040);
            return 0;
        }

        // A self-contained single-file exe has AppContext.BaseDirectory in a
        // temporary extraction folder. The portable release lives next to the
        // PROCESS executable, so resolve manifest/store/env from there.
        var executableDirectory = Path.GetDirectoryName(Environment.ProcessPath ?? string.Empty)
                                  ?? AppContext.BaseDirectory;
        DesktopOptions options;
        try
        {
            options = DesktopOptions.Parse(args, executableDirectory,
                localApplicationData, Environment.CurrentDirectory);
        }
        catch (Exception exception)
        {
            log.Error("invalid desktop options", exception);
            NativeTray.MessageBox(IntPtr.Zero,
                $"{exception.Message}{Environment.NewLine}{Environment.NewLine}" +
                DesktopOptions.UsageText,
                "Gocordis Desktop", 0x00000010);
            return 1;
        }

        log.Write($"desktop options: manifest={options.ManifestPath}, store={options.StorePath}");

        // Portable releases ship product environment beside the manifest. Apply
        // it in this process BEFORE PlatformApplication starts, so a plain
        // double-click gets the same capabilities as an explicit CLI launch.
        DesktopEnvironmentConfig.Load(options.ManifestPath, executableDirectory).Apply();

        var environment = new DesktopEnvironment(options, localApplicationData, log);
        switch (options.Command)
        {
            case DesktopCommand.Install:
                var installed = environment.Install();
                // --quiet is for headless acceptance: no modal MessageBox, only
                // the exit code and log. DesktopEnvironment still writes the
                // same shortcut and Run key as an interactive install.
                if (!options.Quiet)
                    NativeTray.MessageBox(IntPtr.Zero,
                        installed
                            ? "已创建桌面图标并启用当前用户开机启动。"
                            : $"桌面集成未完全成功，请查看日志：{logPath}",
                        "Gocordis Desktop", installed ? 0x00000040u : 0x00000030u);
                return installed ? 0 : 1;
            case DesktopCommand.Uninstall:
                environment.Uninstall();
                if (!options.Quiet)
                    NativeTray.MessageBox(IntPtr.Zero,
                        "已删除桌面图标和开机启动项；数据与插件未删除。",
                        "Gocordis Desktop", 0x00000040);
                return 0;
        }

        using var singleInstance = new SingleInstance();
        if (!singleInstance.IsOwner)
        {
            singleInstance.SignalOpen();
            return 0;
        }

        // Portable release: install the shipped packages into the release store
        // the first time, before any fiber is created. No user script is needed.
        if (!PackageBootstrap.EnsureInstalled(executableDirectory, options.StorePath, log))
        {
            NativeTray.MessageBox(IntPtr.Zero,
                $"首次安装插件失败，请查看日志：{logPath}",
                "Gocordis Desktop", 0x00000010);
            return 1;
        }

        if (options.FirstRunSetup) environment.EnsureFirstRunSetup();
        using var tray = new TrayHost(options, environment, log);
        singleInstance.OpenRequested += tray.OpenConsoleWhenReady;
        singleInstance.StartServing();
        try
        {
            return tray.Run();
        }
        catch (Exception exception)
        {
            log.Error("tray host failed", exception);
            NativeTray.MessageBox(IntPtr.Zero,
                $"Gocordis 桌面壳启动失败：{exception.Message}{Environment.NewLine}" +
                $"日志：{logPath}",
                "Gocordis Desktop", 0x00000010);
            return 1;
        }
    }
}
