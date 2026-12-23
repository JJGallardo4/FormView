// oxlint-disable eslint-plugin-unicorn/no-empty-file
// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('api', {
    signIn: () => ipcRenderer.invoke('auth:sign-in'),
    getSheetData: () => ipcRenderer.invoke('sheet:get-sheet-data'),
});