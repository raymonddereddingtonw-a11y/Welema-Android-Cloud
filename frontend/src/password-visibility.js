export function initPasswordVisibility() {
  if (typeof document === "undefined") return;
  ["wm-new-password", "wm-confirm-password"].forEach(id => {
    const input = document.getElementById(id);
    if (!input || input.dataset.visibilityReady) return;
    input.dataset.visibilityReady = "true";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "wm-security-button";
    button.textContent = "MOSTRAR PALAVRA-PASSE";
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => {
      const visible = input.type === "password";
      input.type = visible ? "text" : "password";
      button.textContent = visible ? "OCULTAR PALAVRA-PASSE" : "MOSTRAR PALAVRA-PASSE";
      button.setAttribute("aria-pressed", String(visible));
      input.focus();
    });
    input.insertAdjacentElement("afterend", button);
  });
}
