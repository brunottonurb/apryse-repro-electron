const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  getPdfTronPublicPath: () => ipcRenderer.invoke('get-pdftron-public-path'),
});
