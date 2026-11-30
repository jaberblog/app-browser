const { app, BrowserWindow, session } = require('electron');
const path = require('path');

// دور زدن کامل پروکسی ویندوز و اتصال مستقیم مثل CMD
app.commandLine.appendSwitch('no-proxy-server');
app.commandLine.appendSwitch('disable-features', 'WinHttpProxyResolver');

async function createWindow() {
  // تنظیم نشست (Session) روی حالت اتصال مستقیم بدون پروکسی سیستم
  await session.defaultSession.setProxy({ mode: 'direct' });

  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    title: 'Direct WebView Browser',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      webviewTag: true
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
