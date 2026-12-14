export function initAccessibility() {
  if (typeof document === "undefined" || document.documentElement.dataset.wmA11y) return;
  document.documentElement.dataset.wmA11y = "active";

  const apply = () => {
    document.querySelectorAll("button, a, input, select, textarea").forEach(element => {
      if (!element.getAttribute("aria-label") && !element.getAttribute("aria-labelledby")) {
        const text = (element.innerText || element.value || element.title || "").trim();
        if (text) element.setAttribute("aria-label", text.slice(0, 100));
      }
    });
  };

  apply();
  const observer = new MutationObserver(apply);
  observer.observe(document.body, { childList: true, subtree: true });
}
