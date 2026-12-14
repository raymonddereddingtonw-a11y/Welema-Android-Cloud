const entries = [];
const listeners = new Set();

export function recordActivity(message, category = "SISTEMA") {
  const entry = {
    id: `${Date.now()}-${entries.length}`,
    time: new Date(),
    message: String(message || "Atividade registada"),
    category: String(category || "SISTEMA")
  };
  entries.unshift(entry);
  if (entries.length > 40) entries.length = 40;
  listeners.forEach(listener => listener(getActivities()));
  return entry;
}

export function getActivities() {
  return entries.map(item => ({ ...item }));
}

export function subscribeActivities(listener) {
  if (typeof listener !== "function") return () => {};
  listeners.add(listener);
  return () => listeners.delete(listener);
}
