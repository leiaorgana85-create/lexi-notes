(() => {
  'use strict';
  // Preserve unsynced device drafts; never read, copy or send credentials.
  const section=document.getElementById('recovery'),status=document.getElementById('recoveryStatus'),button=document.getElementById('showDrafts'),data=document.getElementById('draftData');
  try{
    const pending=JSON.parse(localStorage.getItem('lexiNotesPendingUpsertsV1')||'{}')||{};
    const deletes=JSON.parse(localStorage.getItem('lexiNotesPendingDeletesV1')||'{}')||{};
    if(Object.keys(pending).length||Object.keys(deletes).length){
      section.hidden=false;status.textContent='Unsynced changes remain on this device. Keep this shortcut until you recover them.';
      button.addEventListener('click',()=>{data.value=JSON.stringify({pending,deletes},null,2);data.hidden=false;data.focus();data.select()});
    }
  }catch(_){section.hidden=false;status.textContent='Local recovery state could not be read. Keep this shortcut if it contains unsynced edits.';button.hidden=true;}
  if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
