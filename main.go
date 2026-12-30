//go:build windows

// CubelySource as a Windows app: the site is embedded in the .exe and shown in WebView2.
package main

import (
	"embed"
	"io/fs"
	"log"
	"mime"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"unsafe"

	webview2 "github.com/jchv/go-webview2"
	"golang.org/x/sys/windows"
)

//go:embed site
var files embed.FS

// Keep this address the same forever: saved solves belong to it.
const address = "127.0.0.1:47821"
const title = "CubelySource"
const iconID = 2 // icon group number inside rsrc_windows_amd64.syso

var user32 = windows.NewLazySystemDLL("user32.dll")

func message(text string) {
	t, _ := windows.UTF16PtrFromString(text)
	c, _ := windows.UTF16PtrFromString(title)
	windows.MessageBox(0, t, c, windows.MB_OK|windows.MB_ICONINFORMATION)
}

// showRunningApp brings an already open CubelySource window to the front.
func showRunningApp() bool {
	class, _ := windows.UTF16PtrFromString("webview")
	name, _ := windows.UTF16PtrFromString(title)
	hwnd, _, _ := user32.NewProc("FindWindowW").Call(uintptr(unsafe.Pointer(class)), uintptr(unsafe.Pointer(name)))
	if hwnd == 0 {
		return false
	}
	user32.NewProc("ShowWindow").Call(hwnd, 9) // SW_RESTORE
	user32.NewProc("SetForegroundWindow").Call(hwnd)
	return true
}

// windowSize is 1280x820 scaled for the display, never larger than the screen.
func windowSize() (uint, uint) {
	dpi, _, _ := user32.NewProc("GetDpiForSystem").Call()
	metrics := user32.NewProc("GetSystemMetrics")
	sw, _, _ := metrics.Call(0)
	sh, _, _ := metrics.Call(1)
	w, h := 1280*uint(dpi)/96, 820*uint(dpi)/96
	return min(w, uint(sw)*95/100), min(h, uint(sh)*90/100)
}

func main() {
	listener, err := net.Listen("tcp", address)
	if err != nil {
		if !showRunningApp() {
			message("CubelySource could not start: " + err.Error())
		}
		return
	}

	site, err := fs.Sub(files, "site")
	if err != nil {
		log.Fatal(err)
	}
	mime.AddExtensionType(".js", "text/javascript; charset=utf-8")
	mime.AddExtensionType(".css", "text/css; charset=utf-8")
	mime.AddExtensionType(".webmanifest", "application/manifest+json")
	static := http.FileServer(http.FS(site))
	go http.Serve(listener, http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// Always read from the current .exe, so an updated app never shows old files.
		w.Header().Set("Cache-Control", "no-store")
		static.ServeHTTP(w, r)
	}))

	width, height := windowSize()
	view := webview2.NewWithOptions(webview2.WebViewOptions{
		AutoFocus: true,
		DataPath:  filepath.Join(os.Getenv("APPDATA"), title),
		WindowOptions: webview2.WindowOptions{
			Title: title, Width: width, Height: height, IconId: iconID, Center: true,
		},
	})
	if view == nil {
		message("CubelySource needs Microsoft Edge WebView2 Runtime.\nInstall it from microsoft.com (search for WebView2) and try again.")
		return
	}
	defer view.Destroy()
	view.Navigate("http://" + address + "/index.html")
	view.Run()
}
