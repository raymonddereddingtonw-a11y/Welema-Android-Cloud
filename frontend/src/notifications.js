let region=null;

function getRegion() {
  if(region && region.isConnected) return region;
  region=document.createElement("div");
  region.className="toast-region";
  region.setAttribute("aria-live","polite");
  region.setAttribute("aria-atomic","false");
  document.body.appendChild(region);
  return region;
}

export function notify(message,type="success",title="WELEMA MINING") {
  const item=document.createElement("div");
  item.className=`toast ${type}`;
  const heading=document.createElement("strong");
  heading.textContent=title;
  const body=document.createElement("div");
  body.textContent=message;
  item.append(heading,body);
  getRegion().appendChild(item);
  window.setTimeout(()=>{
    item.remove();
  },4500);
}

export function clearNotifications() {
  if(region) region.replaceChildren();
}
