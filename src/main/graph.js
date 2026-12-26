//File Type for Excel sheets for validation 
const XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

//Returns meta data on the sharepoint/onedrive excel sheet, returns driveId and itemid. 
//This can be done as long as the share link is used, once you click the three action dots and click share or copy link. 
async function ResolveShareUrl(token, raw) {

  const toShareId = (url) =>
    'u!' + Buffer.from(url).toString('base64')
      .replace(/=+$/, '').
      replace(/\//g, '_')
      replace(/\+/g, '-');

  const res = await fetch(
    `https://graph.microsoft.com/v1.0/shares/${toShareId(raw)}/driveItem`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  if (!res.ok) {
    throw new Error(`Could not resolve Sharepoint/OneDrive URL (${res.status}): ${await res.text()}`);
  }

  const item = await res.json();

  return {
    driveId: item.parentReference.driveId,
    itemId: item.id,
    isExcel: !!item.file && item.file.mimeType === XLSX_MIME
    isFolder: !!item.folder,
  };
}

//Gets the driveIds and itemIds of each individual valid excel sheet
function getSheetsInFolder(driveId, itemId){
    return []
}


//converts any driveId and itemId into a request url. 
function convertToRequestUrl(driveId, itemId){
    return ``
}



export async function getSheetData(token, shareUrl, sheet){
    
    try{
        const response = await fetch(ResolveShareUrl(token, shareUrl), {
            method: "GET",
            headers: {
                "Authorization" : `Bearer ${token}`,
                "Content-Type" : "application/json"
            }
        })
        if (!response.ok){
            throw new Error(`Graph API Error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        console.log(data.values);
    } catch(err){
        console.error("Failed to fetch Excel data:", err);
    }
}

export async function updateSheetData(token, shareUrl, sheet){
    return 0;
}