const labels = {
  prepared: "PREPARAÇÃO",
  pending: "PENDENTE",
  configured: "CONFIGURADO",
  unavailable: "INDISPONÍVEL",
  protected: "PROTEGIDO"
};

export function securityStatus(value) {
  const key = String(value || "pending").toLowerCase();
  return {
    key,
    label: labels[key] || "NÃO CONFIRMADO",
    verified: key === "protected"
  };
}

export function renderSecurityStatus(target, value) {
  if (!target) return;
  const state = securityStatus(value);
  target.textContent = state.label;
  target.dataset.securityState = state.key;
  target.setAttribute("aria-label", `Estado de segurança: ${state.label}`);
}
