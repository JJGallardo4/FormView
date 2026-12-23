import { ipcMain } from 'electron';
import { getCurrentAccount, getToken } from '../auth';

export function registerAuthHandlers() {
    ipcMain.handle('auth:sign-in', async () => {
        await getToken();
        const account = await getCurrentAccount();
        return { name: account?.name ?? null, username: account?.username ?? null };
    })
}