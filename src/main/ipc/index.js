import { ipcMain } from 'electron';
import { registerSheetHandlers } from "./sheet";
import { registerAuthHandlers } from './auth';

export function registerIPCHandlers() {
  registerSheetHandlers();
  registerAuthHandlers();   // easy to forget
}