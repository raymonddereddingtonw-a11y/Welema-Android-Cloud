export function checkPasswordPolicy(value) {
  const password = String(value || "");
  const checks = {
    length: password.length >= 12,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /\d/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password)
  };
  const passed = Object.values(checks).filter(Boolean).length;
  return {
    checks,
    passed,
    valid: Object.values(checks).every(Boolean),
    label: passed === 5 ? "FORTE" : passed >= 3 ? "EM MELHORIA" : "FRACA"
  };
}
