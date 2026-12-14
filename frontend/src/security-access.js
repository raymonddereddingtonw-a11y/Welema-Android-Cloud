import { checkPasswordPolicy } from "./password-policy.js";
import { recordActivity } from "./activity-log.js";

let mounted = false;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function initSecurityAccess() {
  if (mounted || typeof document === "undefined") return;
  mounted = true;

  const launcher = element("button", "wm-security-launcher", "SEGURANÇA");
  launcher.type = "button";
  launcher.setAttribute("aria-expanded", "false");
  launcher.setAttribute("aria-controls", "wm-security-panel");

  const panel = element("section", "wm-security-panel");
  panel.id = "wm-security-panel";
  panel.hidden = true;
  panel.setAttribute("aria-label", "Centro de segurança");

  const heading = element("div", "wm-security-heading");
  heading.append(
    element("strong", "", "WELEMA SECURITY"),
    element("span", "", "ACESSO E PROTEÇÃO")
  );

  const intro = element("p", "wm-security-description",
    "Área de preparação da entrada protegida. A autenticação real será ativada após integração segura com o servidor."
  );

  const passwordLabel = element("label", "", "PALAVRA-PASSE");
  passwordLabel.htmlFor = "wm-new-password";
  const password = element("input");
  password.id = "wm-new-password";
  password.type = "password";
  password.autocomplete = "new-password";
  password.placeholder = "Introduza uma palavra-passe de teste";
  password.maxLength = 128;

  const confirmLabel = element("label", "", "CONFIRMAR PALAVRA-PASSE");
  confirmLabel.htmlFor = "wm-confirm-password";
  const confirm = element("input");
  confirm.id = "wm-confirm-password";
  confirm.type = "password";
  confirm.autocomplete = "new-password";
  confirm.placeholder = "Repita a palavra-passe";
  confirm.maxLength = 128;

  const meter = element("div", "wm-security-status", "A palavra-passe não foi avaliada.");
  meter.setAttribute("aria-live", "polite");

  const evaluate = element("button", "wm-security-button", "AVALIAR PALAVRA-PASSE");
  evaluate.type = "button";

  const biometric = element("div", "wm-security-status", "Biometria: a verificar compatibilidade…");
  biometric.id = "wm-biometric-status";
  biometric.setAttribute("aria-live", "polite");

  const note = element("p", "wm-security-description",
    "Nenhuma credencial é enviada ou guardada. Este painel ainda não protege o início de sessão."
  );

  const close = element("button", "wm-security-button", "FECHAR");
  close.type = "button";

  panel.append(heading, intro);
  const field1 = element("div", "wm-field");
  field1.append(passwordLabel, password);
  const field2 = element("div", "wm-field");
  field2.append(confirmLabel, confirm);
  panel.append(field1, field2, meter, evaluate, biometric, note, close);
  document.body.append(launcher, panel);

  function closePanel() {
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
  }

  launcher.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    launcher.setAttribute("aria-expanded", String(!panel.hidden));
  });
  close.addEventListener("click", closePanel);

  evaluate.addEventListener("click", () => {
    const result = checkPasswordPolicy(password.value);
    if (!password.value) {
      meter.textContent = "Introduza uma palavra-passe para avaliar os requisitos.";
    } else if (password.value !== confirm.value) {
      meter.textContent = "As duas palavras-passe não coincidem.";
    } else {
      meter.textContent = `Nível: ${result.label}. Requisitos cumpridos: ${result.passed}/5.`;
    }
    recordActivity("Avaliação local da política de palavra-passe", "SEGURANÇA");
    password.value = "";
    confirm.value = "";
  });

  recordActivity("Painel de segurança visual carregado", "SEGURANÇA");
  checkBiometricSupport(biometric);
}

async function checkBiometricSupport(target) {
  try {
    if (!window.isSecureContext || !window.PublicKeyCredential) {
      target.textContent = "Biometria: WebAuthn não disponível neste contexto.";
      return;
    }
    const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    target.textContent = available
      ? "Biometria: autenticador de plataforma detetado. Registo ainda não configurado."
      : "Biometria: autenticador de plataforma não detetado.";
  } catch {
    target.textContent = "Biometria: compatibilidade não confirmada.";
  }
}
