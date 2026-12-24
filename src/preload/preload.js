// oxlint-disable eslint-plugin-unicorn/no-empty-file
// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('api', {

    //auth
    signIn: () => ipcRenderer.invoke('auth:sign-in'),

    //sheet
    getSheetData: () => ipcRenderer.invoke('sheet:get-sheet-data'),

    //links
    
    setLink: (role, url) => ipcRenderer.invoke('links:set-link', role, url),
    loadLinks: () => ipcRenderer.invoke('links:load-links'),


});