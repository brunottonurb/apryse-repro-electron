const { app, BrowserWindow, ipcMain, WebContentsView } = require('electron');
const path = require('path');

ipcMain.handle('get-pdftron-public-path', () => {
  return "/Users/brunopejac/Library/Application Support/LSP/Applications/@procilon/pdf-module/public"
  //path.join(__dirname, 'node_modules', '@pdftron', 'webviewer', 'public');
});

function createWindow() {
  const window = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  const contentBounds = window.getContentBounds();
  const view = new WebContentsView({
    webPreferences: {
      devTools: true,
      webviewTag: true,
      preload: path.join(__dirname, 'preload.js'),
    },
  });
  window.contentView.children.forEach((child) => {
    window.contentView.removeChildView(child);
  });
  window.contentView.addChildView(view);
  view.setBounds({
    x: 0,
    y: 0,
    width: contentBounds.width,
    height: contentBounds.height,
  });
  const resizeListener = () => {
    const contentBounds = window.getContentBounds();
    view.setBounds({
      x: 0,
      y: 0,
      width: contentBounds.width,
      height: contentBounds.height,
    });
  };
  window.on('resize', resizeListener);
  view.webContents.on('destroyed', () => {
    window.removeListener('resize', resizeListener);
  });

  console.log('Loading UI from:', 'file://' + path.resolve(__dirname, 'ui', 'index.html'));

  view.webContents.loadURL('file://' + path.resolve(__dirname, 'ui', 'index.html'));

  view.webContents.openDevTools();
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
