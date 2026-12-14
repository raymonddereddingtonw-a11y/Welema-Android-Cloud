const shortcuts = {
  "1": "overview",
  "2": "mining",
  "3": "mainpower",
  "4": "bitcoin",
  "5": "wallet",
  "6": "market",
  "7": "settings"
};

export function initKeyboardShortcuts() {
  if (typeof document === "undefined" || document.documentElement.dataset.wmKeys) return;
  document.documentElement.dataset.wmKeys = "active";

  document.addEventListener("keydown", event => {
    if (!event.altKey || event.ctrlKey || event.metaKey) return;
    const page = shortcuts[event.key];
    if (!page) return;
    const target = document.querySelector(`[data-page="${page}"]`);
    if (target) {
      event.preventDefault();
      target.click();
    }
  });
}
