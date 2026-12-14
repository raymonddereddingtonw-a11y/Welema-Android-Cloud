let lastUpdate = null;

export function markInterfaceUpdated(date = new Date()) {
  const parsed = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(parsed.getTime())) return null;
  lastUpdate = parsed;

  document.querySelectorAll("[data-wm-last-update]").forEach(element => {
    element.textContent = parsed.toLocaleTimeString();
    element.setAttribute("title", `Interface atualizada às ${parsed.toLocaleString()}`);
  });
  return parsed;
}

export function getLastInterfaceUpdate() {
  return lastUpdate ? new Date(lastUpdate) : null;
}
