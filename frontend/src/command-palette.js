import { recordActivity } from "./activity-log.js";

const pages = [
  { id: "overview", label: "Overview", description: "Visão geral" },
  { id: "mining", label: "Mining", description: "Painel de mineração" },
  { id: "mainpower", label: "Main Power", description: "Centro de energia" },
  { id: "bitcoin", label: "Bitcoin Core", description: "Estado da rede Bitcoin" },
  { id: "wallet", label: "Wallet", description: "Carteira e movimentos" },
  { id: "market", label: "Market", description: "Mercado e cotações" },
  { id: "settings", label: "Settings", description: "Configurações" }
];

let initialized = false;

function create(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function initCommandPalette() {
  if (initialized || typeof document === "undefined") return;
  initialized = true;

  const launcher = create("button", "wm-command-launcher", "PESQUISA / COMANDOS");
  launcher.type = "button";
  launcher.setAttribute("aria-haspopup", "dialog");
  launcher.setAttribute("aria-expanded", "false");

  const overlay = create("div", "wm-command-overlay");
  overlay.hidden = true;
  overlay.id = "wm-command-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Pesquisa e navegação");

  const box = create("div", "wm-command-box");
  const heading = create("div", "wm-command-heading");
  heading.append(
    create("strong", "", "WELEMA COMMAND CENTER"),
    create("span", "", "NAVEGAÇÃO INTERNA")
  );

  const search = create("input", "wm-command-search");
  search.type = "search";
  search.placeholder = "Pesquisar uma página…";
  search.autocomplete = "off";
  search.setAttribute("aria-label", "Pesquisar páginas");

  const results = create("div", "wm-command-results");
  results.setAttribute("role", "listbox");

  const footer = create("p", "wm-command-footer", "ESC para fechar · Ctrl + K para abrir");
  box.append(heading, search, results, footer);
  overlay.append(box);
  document.body.append(launcher, overlay);

  let previousFocus = null;

  function close() {
    overlay.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
  }

  function open() {
    previousFocus = document.activeElement;
    overlay.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    search.value = "";
    render("");
    search.focus();
  }

  function navigate(page) {
    const target = document.querySelector(`[data-page="${page.id}"]`);
    if (!target) {
      results.replaceChildren(create("p", "wm-command-empty", "Controlo de navegação não encontrado."));
      return;
    }
    close();
    target.click();
    recordActivity(`Acesso pela pesquisa: ${page.label}`, "NAVEGAÇÃO");
  }

  function render(query) {
    const normalized = String(query || "").trim().toLowerCase();
    const filtered = pages.filter(page =>
      `${page.label} ${page.description} ${page.id}`.toLowerCase().includes(normalized)
    );

    results.replaceChildren();
    if (!filtered.length) {
      results.append(create("p", "wm-command-empty", "Nenhuma página encontrada."));
      return;
    }

    filtered.forEach(page => {
      const button = create("button", "wm-command-item");
      button.type = "button";
      button.setAttribute("role", "option");
      button.append(
        create("strong", "", page.label),
        create("span", "", page.description)
      );
      button.addEventListener("click", () => navigate(page));
      results.append(button);
    });
  }

  launcher.addEventListener("click", open);
  search.addEventListener("input", () => render(search.value));

  overlay.addEventListener("click", event => {
    if (event.target === overlay) close();
  });

  document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (overlay.hidden) open();
      else close();
    } else if (event.key === "Escape" && !overlay.hidden) {
      close();
    }
  });

  render("");
}
