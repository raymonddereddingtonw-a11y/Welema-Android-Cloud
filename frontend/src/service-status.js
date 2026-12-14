export function serviceState(value) {
  const key=String(value||"unknown").trim().toLowerCase();

  const states = {
    running:{label:"ATIVO",className:"running"},
    "em execução":{label:"EM EXECUÇÃO",className:"running"},
    online:{label:"ONLINE",className:"running"},
    stopped:{label:"PARADO",className:"stopped"},
    parado:{label:"PARADO",className:"stopped"},
    offline:{label:"OFFLINE",className:"stopped"},
    frozen:{label:"CONGELADO",className:"frozen"},
    congelado:{label:"CONGELADO",className:"frozen"},
    warning:{label:"ATENÇÃO",className:"frozen"},
    atenção:{label:"ATENÇÃO",className:"frozen"},
    pending:{label:"PENDENTE",className:""},
    pendente:{label:"PENDENTE",className:""}
  };

  return states[key] || {label:"DESCONHECIDO",className:""};
}

export function serviceBadge(value) {
  const state=serviceState(value);
  return `<span class="state-pill ${state.className}">${state.label}</span>`;
}
