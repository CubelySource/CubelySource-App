# CubelySource for Windows

CubelySource is a Windows desktop speedcubing timer and training app. This repository contains the Windows app source and the app's embedded web interface. It does **not** contain the separate CubelySource website source code.

## Features

- Built-in timer and manual time entry
- Solve history and statistics
- Practice, Learn and Algorithms
- Local solve storage; no account required

## Build on Windows

Requirements:

- Go 1.25 or newer
- Microsoft Edge WebView2 Runtime
- A Windows `amd64` build environment

Open PowerShell in the repository folder and run:

```powershell
go mod tidy
go build -ldflags "-H windowsgui -s -w" -o CubelySource.exe .
```

The `site` directory is embedded into the executable at build time. Do not remove it.

## Data storage

The app stores its local data under `%APPDATA%\CubelySource`.

## Network use

The app may use external services to retrieve cubing scrambles and algorithm data. Those features require an internet connection. No website account or private website backend is bundled with this app.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

Third-party libraries and data remain subject to their respective licenses. The app references Cube Trainer 2.0 algorithm data, which is identified in the app as MIT-licensed: <https://github.com/cellonty/cube-trainer>.
