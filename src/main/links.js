import { app } from 'electron';
import fs from 'fs';
import path from 'path';


const linksPath = () => path.join(app.getPath("userData"), "links.json");
const ROLES = ["aggregateLink", "clientFolderLink"]

function validateUrl(rawUrl) {
    //validates URL by ensuring that it contains either sharepoint or onedrive
}

export function loadLinks(){
    try{
        const data = JSON.parse(fs.readFileSync(linksPath(), "utf8"));
        return { aggregateLink: data.aggregateLink ?? null, clientFolderLink: data.clientFolderLink ?? null};
    } catch {
        return { aggregateLink: null, clientFolderLink: null};
    }
}

export function setLink(role, url){
    if(!ROLES.includes(role)){
        throw new Error("Unknown link type!");
    }
    const links = loadLinks();
    //links[role] = validateUrl(url);
    links[role] = url;
    fs.writeFileSync(linksPath(), JSON.stringify(links, null, 2));
    return links;
}
