export function getSecurityReadiness() {
  const secureContext = typeof window !== "undefined" && window.isSecureContext;
  const webAuthn = typeof window !== "undefined" &&
    typeof window.PublicKeyCredential !== "undefined";

  return {
    interface: true,
    secureContext: Boolean(secureContext),
    webAuthn: Boolean(webAuthn),
    serverAuthentication: false,
    serverChallenges: false,
    protectedSessions: false,
    biometricEnrollment: false,
    biometricVerification: false
  };
}

export function renderSecurityReadiness(target) {
  if (!target) return;

  const readiness = getSecurityReadiness();
  const items = [
    ["Interface de segurança", readiness.interface],
    ["Contexto seguro do navegador", readiness.secureContext],
    ["API WebAuthn disponível", readiness.webAuthn],
    ["Autenticação validada no servidor", readiness.serverAuthentication],
    ["Desafios criptográficos do servidor", readiness.serverChallenges],
    ["Sessões protegidas", readiness.protectedSessions],
    ["Registo biométrico", readiness.biometricEnrollment],
    ["Verificação biométrica", readiness.biometricVerification]
  ];

  target.replaceChildren();
  const list = document.createElement("ul");
  list.className = "wm-security-checklist";

  items.forEach(([label, ready]) => {
    const item = document.createElement("li");
    const status = document.createElement("span");
    status.textContent = ready ? "DISPONÍVEL" : "POR IMPLEMENTAR";
    status.className = ready ? "ready" : "pending";
    item.append(document.createTextNode(label), status);
    list.append(item);
  });

  target.append(list);
  target.setAttribute("aria-label", "Requisitos técnicos de segurança");
}
