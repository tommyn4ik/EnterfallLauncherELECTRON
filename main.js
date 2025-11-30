const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

app.setName('Enterfall Launcher'); // <-- Устанавливаем имя приложения

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1360,
    height: 768,
    resizable: false,
    frame: false,
    titleBarStyle: 'hidden',
    icon: path.join(__dirname, 'assets/app.ico'), // <-- Добавляем иконку
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  mainWindow.loadFile('index.html');

  // Обработчик закрытия окна
  mainWindow.on('closed', () => {
    mainWindow = null; // Убираем ссылку
  });
}

ipcMain.handle('close-window', () => {
  if (mainWindow) {
    mainWindow.close();
  }
});

ipcMain.handle('minimize-window', () => {
  if (mainWindow) {
    mainWindow.minimize();
  }
});

app.whenReady().then(() => {
  createWindow();

  // Убедимся, что приложение завершается при закрытии окна
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Завершаем приложение, когда все окна закрыты
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit(); // Завершаем приложение на Windows/Linux
  }
});

// Дополнительно: завершаем приложение при выходе
app.on('quit', () => {
  console.log('Приложение завершено.');
});