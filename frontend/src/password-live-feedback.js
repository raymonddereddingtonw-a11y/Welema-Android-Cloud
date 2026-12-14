import { checkPasswordPolicy } from "./password-policy.js";

export function initPasswordLiveFeedback() {
  const password = document.getElementById("wm-new-password");
  const confirmation = document.getElementById("wm-confirm-password");
  const meter = document.querySelector("#wm-security-panel .wm-security-status");

  if (!password || !confirmation || !meter || password.dataset.livePolicyReady) return;
  password.dataset.livePolicyReady = "true";

  const requirements = [
    ["length", "Pelo menos 12 caracteres"],
    ["upper", "Uma letra maiúscula"],
    ["lower", "Uma letra minúscula"],
    ["number", "Um número"],
    ["symbol", "Um símbolo"]
  ];

  function update() {
    if (!password.value) {
      meter.textContent = "A palavra-passe não foi avaliada.";
      return;
    }

    const result = checkPasswordPolicy(password.value);
    const lines = requirements.map(([key, label]) =>
      `${result.checks[key] ? "✓" : "○"} ${label}`
    );

    const match = confirmation.value
      ? (password.value === confirmation.value
          ? "✓ As palavras-passe coincidem."
          : "○ As palavras-passe ainda não coincidem.")
      : "○ Falta confirmar a palavra-passe.";

    meter.textContent = [
      `NÍVEL: ${result.label} · ${result.passed}/5`,
      ...lines,
      match,
      "Avaliação local; não representa autenticação."
    ].join("\n");
    meter.style.whiteSpace = "pre-line";
  }

  password.addEventListener("input", update);
  confirmation.addEventListener("input", update);
  update();
}
