export function initDialogAccessibility() {
  if (typeof document === "undefined" || document.documentElement.dataset.wmDialogA11y) return;
  document.documentElement.dataset.wmDialogA11y = "active";

  document.addEventListener("keydown", event => {
    const dialog = document.querySelector("#wm-command-overlay:not([hidden])");
    if (!dialog || event.key !== "Tab") return;

    const focusable = [...dialog.querySelectorAll(
      'button:not(:disabled),input:not(:disabled),[href],[tabindex]:not([tabindex="-1"])'
    )].filter(element => element.getClientRects().length > 0);

    if (!focusable.length) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}
