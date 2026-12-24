import { ipcMain } from 'electron';
import { registerSheetHandlers } from "./sheet";
import { registerAuthHandlers } from './auth';
import { registerLinkHandlers } from './links';

export function registerIPCHandlers() {
  registerSheetHandlers();
  registerAuthHandlers();
  registerLinkHandlers();
}