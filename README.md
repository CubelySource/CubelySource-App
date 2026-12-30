# CubelySource

**A modern speedcubing timer and training app for Windows.**

CubelySource is designed for speedcubers who want a clean, simple and powerful desktop experience.

## Features

- **Timer** – Built-in speedcubing timer.
- **Manual Time Entry** – Enter times manually, including results from external Stackmat timers.
- **Statistics** – Track your performance, averages and progress.
- **History** – View and manage your previous solves.
- **Practice** – Dedicated tools for improving your solving skills.
- **Learn** – Learn algorithms and improve your knowledge.
- **Algorithms** – Browse useful speedcubing algorithms.

## Download and Installation

You can use CubelySource directly without installing Go or any development tools.

1. Find `CubelySource.exe` in the repository.
2. Download the file.
3. Open your Downloads folder.
4. Double-click `CubelySource.exe`.
5. CubelySource should launch in its own application window.

No traditional installation is required.

### Windows Security Warning

Windows may display a Microsoft Defender SmartScreen warning because the application is not code-signed.

Only run the application if you trust its source and downloaded it from the official CubelySource repository.

## Build from Source

If you want to compile CubelySource yourself, you will need:

- Windows 10 or Windows 11 (64-bit)
- Go
- Microsoft Edge WebView2 Runtime

### Build Instructions

1. Clone or download this repository.
2. Open PowerShell in the project folder.
3. Run:

```powershell
go mod tidy
go build -ldflags "-H windowsgui -s -w" -o CubelySource.exe .
```

4. The compiled application will be created as `CubelySource.exe`.

**Important:** Keep the `site` folder in the project directory. It contains the interface embedded into the Windows application.

## Data Storage

Solve data is stored locally on your computer.

Your solves are not automatically synchronized between the desktop application and the online website.

## Internet Connection

Some features, such as retrieving scrambles and algorithm data, may require an internet connection.

## Open Source

CubelySource is open source and welcomes contributions, improvements and bug reports.

If you find a bug or have an idea for a new feature, feel free to open an issue or submit a pull request.

## License

CubelySource is licensed under the MIT License. See the `LICENSE` file for details.

---

**CubelySource – Built for speedcubers.**
