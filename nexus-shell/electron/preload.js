const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('nexus', {
  closeWindow: () => ipcRenderer.send('win:close'),
  minimizeWindow: () => ipcRenderer.send('win:minimize'),
});
