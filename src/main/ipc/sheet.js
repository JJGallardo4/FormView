import { ipcMain } from 'electron';
import { getToken } from '../auth';
import { getSheet } from '../graph';
import { SHARE_URL } from '../config';

export function registerSheetHandlers(){
    ipcMain.handle('get-sheet-data', async () => {
        const token = await getToken();
        return getSheet(token, SHARE_URL);
    });
}