import{g as l}from"./chunk-AGKDFMZU.js";import"./chunk-WOT6VMZA.js";var s=document.getElementById("open-desk"),o=document.getElementById("status"),d=document.getElementById("recovery"),a=!1;function n(){try{let e=!!localStorage.getItem("pending-open-doc");return d.hidden=!e,s.disabled=a||e,e}catch{return s.disabled=!0,o.textContent="Browser storage is unavailable. No document was opened.",!0}}s.addEventListener("click",async()=>{if(!(a||n())){a=!0,s.disabled=!0,o.textContent="Loading local template\u2026";try{let e={desk:"desk.json",studio:"studio.json"}[s.dataset.template??"desk"];if(!e)throw Error("Unknown local template");let t=await fetch(new URL("./templates699/"+e,location.href));if(!t.ok)throw Error("Template file unavailable");let i=await t.text(),{Store:r}=await import("./store-A7SUJXIF.js");if((await import("./bounds828-53IJY4EQ.js")).loadBounded828(r,i),n()){o.textContent="A document is waiting. Continue document recovery first.";return}await l(i,{onlyIfEmpty:!0}),location.assign("./index.html")}catch{o.textContent="Could not open the template. Your pending document was not replaced. Try again or use Open / Import in the editor."}finally{a=!1,n()}}});addEventListener("storage",n);addEventListener("pageshow",n);n();for(let e of document.querySelectorAll("[data-spline-bin]"))e.addEventListener("click",()=>{if(a||n())return;let t=document.createElement("input");t.type="file",t.accept=".bin,.spline-data,application/octet-stream",t.onchange=async()=>{let i=t.files[0];if(i){a=!0,e.disabled=!0,o.textContent="Importing Spline file\u2026";try{let r=new Uint8Array(await i.arrayBuffer());await(await import("./splineImport136-5VJA2SVP.js")).stageBytes136(r),location.assign("./index.html")}catch(r){o.textContent="Could not open the file: "+(r.message||"import failed")}finally{a=!1,e.disabled=!1,n()}}},t.click()});

// Load this published demo from its source on demand. No scene asset is shipped here.
const roomCard = document.getElementById('open-spline-room');
roomCard?.addEventListener('click', async () => {
  if (a || n()) return;
  a = true;
  roomCard.disabled = true;
  n();
  o.textContent = 'Loading the room from Spline…';
  try {
    const response = await fetch('https://prod.spline.design/KulznjKEU9TVD98k/scene.splinecode', {
      credentials: 'omit',
      redirect: 'error',
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok || !response.body) throw Error('Spline did not return the room file');
    const limit = 8 * 1024 * 1024;
    const reader = response.body.getReader();
    const chunks = [];
    let length = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        length += value.byteLength;
        if (length > limit) throw Error('room file exceeds the import limit');
        chunks.push(value);
      }
    } finally {
      await reader.cancel().catch(() => {});
      reader.releaseLock();
    }
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    if (n()) throw Error('a document is waiting for recovery');
    const { stageBytes136 } = await import('./splineImport136-5VJA2SVP.js');
    if (n()) throw Error('a document is waiting for recovery');
    await stageBytes136(bytes);
    location.assign('./index.html');
  } catch (error) {
    o.textContent = `Could not open the room: ${error.message || 'import failed'}.`;
  } finally {
    a = false;
    roomCard.disabled = false;
    n();
  }
});
