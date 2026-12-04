const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const generator = require('./core');
const fileExport = require('./adapters/file-export');

function createWindow() {
  const win = new BrowserWindow({
    width: 700,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  // Navigation und neue Fenster sperren: die App zeigt nur ihre eigene Seite.
  win.webContents.on('will-navigate', (e) => e.preventDefault());
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));

  win.loadFile('index.html');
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

ipcMain.handle('generate', (_event, maschenanzahl, reihenanzahl, mustertyp, customPatternText) => {
  return generator.generateAnleitung(maschenanzahl, reihenanzahl, mustertyp, customPatternText);
});

ipcMain.handle('saveTxt', (event, content) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  return fileExport.saveTxt({ dialog, win, content });
});
