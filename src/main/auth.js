const { PublicClientApplication } = require('@azure/msal-node');
const { TENANT_ID, CLIENT_ID, SCOPES } = require('./config');
const { shell } = require('electron');

const pca = new PublicClientApplication({
  auth: {
    clientId: CLIENT_ID,
    authority: `https://login.microsoftonline.com/${TENANT_ID}`,
  },
})


//Logs in the user using their organization (It is multi-tenant for now). 
export async function getToken() {
    const accounts = await pca.getTokenCache().getAllAccounts();

    if (accounts.length > 0) {
        try {
            const res = await pca.acquireTokenSilent({ account: accounts[0], SCOPES });
            return res.accessToken;
        } catch (e) {
            //error handling
        }
    }
    const res = await pca.acquireTokenInteractive({
        scopes: SCOPES,
        prompt: 'login',
        openBrowser: async (url) => { await shell.openExternal(url); },
        successTemplate: '<h1>Signed in. You can close this tab.<h1>',
        failureTemplate: '<h1>Sign-in failed. Please return to the app. <h1>',
    });

    return res.accessToken;

}

export async function getCurrentAccount(){
    const accounts = await pca.getTokenCache().getAllAccounts();
    return accounts[0] ?? null;
}
