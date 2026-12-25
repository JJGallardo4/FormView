import { ipcMain } from 'electron';
import { registerAuthHandlers } from './auth';
import { registerLinkHandlers } from './links';

export function registerIPCHandlers() {
  registerAuthHandlers();
  registerLinkHandlers();
}