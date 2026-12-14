const { app, BrowserWindow, ipcMain, Notification } = require('electron');
const path = require('path');
const fs = require('fs');

const isDev = process.argv.includes('--dev');
const DATA_FILE = () => path.join(app.getPath('userData'), 'whoareyou-data.json');

let mainWindow = null;

// Required on Windows 10/11 so desktop toast notifications appear with the app identity
if (process.platform === 'win32') {
  app.setAppUserModelId('com.whoareyou.desktop');
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1320,
    height: 860,
    minWidth: 980,
    minHeight: 660,
    backgroundColor: '#0d0f11',
    title: 'WhoAreYou',
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    autoHideMenuBar: true,
    show: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  mainWindow.once('ready-to-show', () => {
    if (mainWindow) {
      mainWindow.center();
      mainWindow.show();
      mainWindow.setAlwaysOnTop(true);
      mainWindow.focus();
      setTimeout(() => {
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.setAlwaysOnTop(false);
        }
      }, 400);
    }
  });

  mainWindow.webContents.on('did-fail-load', (_e, code, desc) => {
    console.error('Failed to load renderer:', code, desc);
  });

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
  } else {
    mainWindow.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

ipcMain.handle('desktop:notify', (_event, payload) => {
  try {
    if (!Notification.isSupported()) {
      return { ok: false, reason: 'unsupported' };
    }
    const title = typeof payload?.title === 'string' ? payload.title : 'WhoAreYou';
    const body = typeof payload?.body === 'string' ? payload.body : '';
    const notif = new Notification({
      title,
      body,
      silent: Boolean(payload?.silent)
    });
    notif.on('click', () => {
      if (mainWindow) {
        if (mainWindow.isMinimized()) mainWindow.restore();
        mainWindow.focus();
      }
    });
    notif.show();
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: String(err) };
  }
});

ipcMain.handle('desktop:loadData', () => {
  try {
    const file = DATA_FILE();
    if (!fs.existsSync(file)) return null;
    const raw = fs.readFileSync(file, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
});

ipcMain.handle('desktop:saveData', (_event, data) => {
  try {
    const file = DATA_FILE();
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf-8');
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: String(err) };
  }
});

ipcMain.handle('desktop:getInfo', () => ({
  isElectron: true,
  platform: process.platform,
  version: app.getVersion()
}));

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
