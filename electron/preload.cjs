const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('whoAreYouDesktop', {
  sendNotification: (payload) => ipcRenderer.invoke('desktop:notify', payload),
  loadData: () => ipcRenderer.invoke('desktop:loadData'),
  saveData: (data) => ipcRenderer.invoke('desktop:saveData', data),
  getAppInfo: () => ipcRenderer.invoke('desktop:getInfo')
});
