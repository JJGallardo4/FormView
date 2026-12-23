/**
 * This file will automatically be loaded by vite and run in the "renderer" context.
 * To learn more about the differences between the "main" and the "renderer" context in
 * Electron, visit:
 *
 * https://electronjs.org/docs/tutorial/process-model
 *
 * By default, Node.js integration in this file is disabled. When enabling Node.js integration
 * in a renderer process, please be aware of potential security implications. You can read
 * more about security risks here:
 *
 * https://electronjs.org/docs/tutorial/security
 */

import './index.css';
const signInButton = document.getElementById('signInButton');
const statusLogin = document.getElementById('statusLogin');


//Sign In Bottom for Microsoft
signInButton.onclick = async () => {
  console.log("sign in clicked");
  try{
    signInButton.disabled = true;
    statusLogin.textContent = `Waiting for Microsoft sign in..`

    const user = await window.api.signIn();
    statusLogin.textContent = `Signed in as ${user.name ?? user.username}`;

  } catch (err){
    statusLogin.textContent = `Sign in failed. Please try again`;
  } finally {
    signInButton.disabled = false;
  }
    
};
