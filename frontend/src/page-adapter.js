import { WM12_PAGE_PROFILES } from "./page-profiles.js";

const PAGE_IDS=Object.keys(WM12_PAGE_PROFILES);
const CARD_SELECTOR=[
  ".stat-card",".metric-card",".dashboard-card",".info-card",
  ".chart-card",".panel",".card","[data-card]"
].join(",");

const COMMAND_PATTERN=/iniciar minera[cç][aã]o|parar minera[cç][aã]o|congelar|retomar minera[cç][aã]o/i;

function pageRoot(id){
  const selectors=[
    `[data-page-content="${id}"]`,
    `[data-view="${id}"]`,
    `[data-route="${id}"]`,
    `#page-${id}`,
    `#${id}`,
    `.page-${id}`
  ];
  for(const selector of selectors){
    const node=document.querySelector(selector);
    if(node && !node.closest(".wm-g10-screen")) return node;
  }
  return null;
}

function activePage(){
  const explicit=document.body.dataset.wm12Page;
  if(PAGE_IDS.includes(explicit)) return explicit;
  const active=document.querySelector(
    '[data-page].active,[data-page][aria-current="page"],[data-page][aria-selected="true"]'
  );
  if(active && PAGE_IDS.includes(active.dataset.page)) return active.dataset.page;
  const hash=location.hash.replace(/^#\/?/,"").split(/[/?]/)[0];
  return PAGE_IDS.includes(hash)?hash:"overview";
}

function decorateCards(root){
  const cards=[...root.querySelectorAll(CARD_SELECTOR)];
  cards.forEach(card=>{
    card.classList.add("wm11-card");
    const parent=card.parentElement;
    if(!parent || parent===root) return;
    const siblings=[...parent.children].filter(el=>el.matches(CARD_SELECTOR));
    if(siblings.length>=2) parent.classList.add("wm12-card-grid");
  });
}

function decorateCharts(root){
  root.querySelectorAll(
    "canvas,svg,.chart-container,[data-chart],.chart-wrapper"
  ).forEach(chart=>{
    const panel=chart.closest(".chart-card,.chart-container,.chart-wrapper,.panel,.card") || chart.parentElement;
    if(panel && panel!==root) panel.classList.add("wm11-chart-panel");
    chart.classList.add("wm12-chart-content");
  });
}

function decorateTables(root){
  root.querySelectorAll("table").forEach(table=>{
    table.classList.add("wm11-table");
    const parent=table.parentElement;
    if(parent) parent.classList.add("wm11-table-wrap");
  });
}

function decorateHeadings(root){
  root.querySelectorAll("header,.page-header,[data-page-header]").forEach(header=>{
    header.classList.add("wm11-page-heading");
  });
  root.querySelectorAll("h2,[data-section-title]").forEach(heading=>{
    if(!heading.closest(".wm-g10-screen")) heading.classList.add("wm12-section-heading");
  });
}

function decorateActions(root){
  root.querySelectorAll("button,[role='button']").forEach(button=>{
    const label=(button.textContent||"").trim();
    if(COMMAND_PATTERN.test(label)){
      button.classList.add("wm12-mining-command");
      return;
    }
    if(!button.classList.contains("wm11-action")){
      button.classList.add("wm11-action");
    }
  });
}

function moveMiningCommands(){
  const mining=pageRoot("mining");
  if(!mining) return;
  let area=mining.querySelector("[data-wm12-mining-actions]");
  if(!area){
    area=document.createElement("section");
    area.className="wm12-mining-actions";
    area.dataset.wm12MiningActions="";
    const heading=document.createElement("div");
    heading.className="wm11-section-heading";
    const title=document.createElement("h2");
    title.textContent="COMANDOS DE MINERAÇÃO";
    heading.append(title);
    area.append(heading);
    mining.prepend(area);
  }
  document.querySelectorAll(".wm12-mining-command").forEach(button=>{
    if(!area.contains(button)) area.append(button);
    button.hidden=false;
  });
}

function decoratePage(id){
  const root=pageRoot(id);
  if(!root) return;
  root.classList.add("wm12-page",`wm12-page--${id}`);
  root.dataset.wm12Enhanced="true";
  decorateCards(root);
  decorateCharts(root);
  decorateTables(root);
  decorateHeadings(root);
  decorateActions(root);
}

function applyAll(){
  PAGE_IDS.forEach(decoratePage);
  moveMiningCommands();
  document.body.dataset.wm12Page=activePage();
}

export function initPageAdapter(){
  if(window.__WM12_PAGE_ADAPTER__) return;
  window.__WM12_PAGE_ADAPTER__=true;

  document.addEventListener("click",event=>{
    const nav=event.target.closest("[data-page]");
    if(nav && PAGE_IDS.includes(nav.dataset.page)){
      document.body.dataset.wm12Page=nav.dataset.page;
      requestAnimationFrame(applyAll);
    }
  },true);

  window.addEventListener("hashchange",()=>{
    document.body.dataset.wm12Page=activePage();
    applyAll();
  });

  const observer=new MutationObserver(()=>{
    if(!document.body.dataset.wm12Applying){
      document.body.dataset.wm12Applying="1";
      requestAnimationFrame(()=>{
        applyAll();
        delete document.body.dataset.wm12Applying;
      });
    }
  });
  observer.observe(document.body,{childList:true,subtree:true});
  applyAll();
}
