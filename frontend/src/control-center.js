import { getActivities, recordActivity, subscribeActivities } from "./activity-log.js";

let initialized = false;

function make(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content !== undefined) element.textContent = content;
  return element;
}

function renderActivity(list) {
  const target = document.querySelector("#wm-cc-activity");
  if (!target) return;
  target.replaceChildren();
  if (!list.length) {
    target.append(make("p", "wm-cc-muted", "As atividades desta sessão aparecerão aqui."));
    return;
  }
  const ul = make("ul", "wm-cc-list");
  list.forEach(item => {
    const li = make("li");
    const time = item.time instanceof Date ? item.time : new Date(item.time);
    li.textContent = `${time.toLocaleTimeString()} · ${item.category} · ${item.message}`;
    ul.append(li);
  });
  target.append(ul);
}

export function initControlCenter() {
  if (initialized || typeof document === "undefined") return;
  initialized = true;

  const mount = document.querySelector("main") ||
    document.querySelector("#app") ||
    document.body;
  if (!mount) return;

  const panel = make("section", "wm-control-center");
  panel.id = "wm-control-center";
  panel.setAttribute("aria-label", "Centro de controlo avançado");

  const head = make("div", "wm-cc-head");
  const title = make("div", "wm-cc-title", "WELEMA · ADVANCED CONTROL CENTER");
  const live = make("div", "wm-cc-live");
  live.append(make("span", "wm-cc-dot"), make("span", "", "SESSÃO DE INTERFACE"));
  head.append(title, live);

  const tabs = make("div", "wm-cc-tabs");
  tabs.setAttribute("role", "tablist");
  const content = make("div", "wm-cc-content");
  const views = {
    overview: () => {
      content.replaceChildren();
      const grid = make("div", "wm-cc-grid");
      [
        ["INTERFACE", "CARREGADA"],
        ["ATIVIDADES", String(getActivities().length)],
        ["DADOS DE MINERAÇÃO", "AGUARDAM MEDIÇÃO"]
      ].forEach(([label, value]) => {
        const card = make("div", "wm-cc-card");
        card.append(make("small", "", label), make("strong", "", value));
        grid.append(card);
      });
      content.append(grid);
      content.append(make("p", "wm-cc-muted", "Este painel apresenta o estado da interface. Não representa hashrate, saldo ou mineração confirmada."));
    },
    activity: () => {
      content.replaceChildren();
      const heading = make("div", "wm-cc-title", "ATIVIDADE DA SESSÃO");
      const list = make("div");
      list.id = "wm-cc-activity";
      content.append(heading, list);
      renderActivity(getActivities());
    },
    integrity: () => {
      content.replaceChildren();
      const grid = make("div", "wm-cc-grid");
      [
        ["NAVEGAÇÃO", "ROTAS PRESERVADAS"],
        ["SERVIDOR", "NÃO ALTERADO"],
        ["ATUALIZAÇÃO", "MANUAL NO NAVEGADOR"]
      ].forEach(([label, value]) => {
        const card = make("div", "wm-cc-card");
        card.append(make("small", "", label), make("strong", "", value));
        grid.append(card);
      });
      content.append(grid);
      content.append(make("p", "wm-cc-muted", "A integridade aqui refere-se aos elementos desta interface; não é uma auditoria de segurança do sistema."));
    }
  };

  const definitions = [
    ["overview", "Resumo"],
    ["activity", "Atividades"],
    ["integrity", "Integridade"]
  ];

  definitions.forEach(([key, label], index) => {
    const button = make("button", "wm-cc-tab", label);
    button.type = "button";
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", index === 0 ? "true" : "false");
    button.addEventListener("click", () => {
      tabs.querySelectorAll("button").forEach(item => item.setAttribute("aria-selected", "false"));
      button.setAttribute("aria-selected", "true");
      views[key]();
    });
    tabs.append(button);
  });

  panel.append(head, tabs, content);
  mount.prepend(panel);
  views.overview();

  document.addEventListener("click", event => {
    const action = event.target.closest("[data-action]");
    const page = event.target.closest("[data-page]");
    if (action) recordActivity(`Ação: ${action.dataset.action}`, "CONTROLO");
    else if (page) recordActivity(`Navegação: ${page.dataset.page}`, "NAVEGAÇÃO");
  });

  subscribeActivities(renderActivity);
  recordActivity("Centro de controlo inicializado", "SISTEMA");
}
