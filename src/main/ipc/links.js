import { ipcMain } from 'electron';
import { setLink,  loadLinks} from '../links';

export function registerLinkHandlers() {
    ipcMain.handle('links:set-link', (_e, role, url) => {
        return setLink(role, url)
    });
    ipcMain.handle('links:load-links', () => {
        return loadLinks();
    });
}