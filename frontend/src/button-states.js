const originalLabels = new WeakMap();

export function setButtonState(button, state, message = "") {
  if (!(button instanceof HTMLButtonElement)) return false;

  if (!originalLabels.has(button)) {
    originalLabels.set(button, button.textContent || "");
  }

  const labels = {
    idle: originalLabels.get(button),
    loading: message || "A PROCESSAR…",
    success: message || "CONCLUÍDO",
    error: message || "NÃO CONCLUÍDO",
    disabled: message || originalLabels.get(button)
  };

  const key = Object.hasOwn(labels, state) ? state : "idle";
  button.textContent = labels[key];
  button.dataset.buttonState = key;
  button.setAttribute("aria-busy", String(key === "loading"));

  if (key === "loading" || key === "disabled") {
    button.disabled = true;
  } else {
    button.disabled = false;
  }
  return true;
}

export function resetButtonState(button) {
  return setButtonState(button, "idle");
}
