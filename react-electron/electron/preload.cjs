const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('formStore', {
  platform: process.platform
});
