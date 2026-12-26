
//Returns meta data on the sharepoint excel sheet, returns driveId and itemid. 
//This can be done as long as the share link is used, once you click the three action dots and click share or copy link. 
export async function resolveSharepointUrl(token, raw) {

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
    isFolder: !!item.folder,
  };
}

//Returns meta data of the OneDrive excel sheet, returns driveId and itemId (validation occurs in convertToRequestUrl)
export function resolveOneDriveUrl(raw){
    let paramMap = {};
    //parses raw url into the seperate paramaters there are
    const urlParams = (raw.split("?")[1]).split("&");

    urlParams.forEach( (data) => {
        const param = data.split("=");

        paramMap[param[0]] = param[1];
    });
    
    return {
        driveId: paramMap["driveId"],
        itemId: paramMap["docId"],

    }

}

//converts any driveId and itemId into a request url. 
export function convertToRequestUrl(driveId, itemId){
    return 0;
}

export async function getSheetData(token, shareUrl, sheet){
    
    try{
        const response = await fetch(shareUrl, {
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