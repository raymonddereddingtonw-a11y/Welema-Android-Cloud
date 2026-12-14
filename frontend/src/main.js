import { initAuthUI } from "./auth-ui.js";
import { initPageAdapter } from "./page-adapter.js";
import { initExperienceShell } from "./experience-shell.js";
import { initDialogAccessibility } from "./dialog-accessibility.js";
import { initCommandPalette } from "./command-palette.js";
import { initPasswordLiveFeedback } from "./password-live-feedback.js";
import { initInterfaceObserver } from "./interface-observer.js";
import { initPasswordVisibility } from "./password-visibility.js";
import { initSecurityAccess } from "./security-access.js";
import { initAccessibility } from "./accessibility.js";
import { initKeyboardShortcuts } from "./keyboard-shortcuts.js";
import { initControlCenter } from "./control-center.js";
import {MENU,APP} from "./config.js";
import {getPage,navigate} from "./router.js";
import {miningState,startMining,stopMining,freezeMining,tickMining} from "./state.js";
import {renderOverview} from "./pages/overview.js";
import {renderMining} from "./pages/mining.js";
import {renderMainPower} from "./pages/mainpower.js";
import {renderBitcoin} from "./pages/bitcoin.js";
import {renderWallet} from "./pages/wallet.js";
import {renderMarket} from "./pages/market.js";
import {renderSettings} from "./pages/settings.js";
import {notify} from "./notifications.js";

const content=document.getElementById("app-content");
const navigation=document.getElementById("navigation");
const title=document.getElementById("page-title");
const connection=document.getElementById("connection");
const clock=document.getElementById("live-clock");

let apiStatus={};
let bitcoinData=null;
let apiOnline=false;
let lastSync=null;

const pages={
  overview:()=>renderOverview(apiStatus),
  mining:()=>renderMining(),
  mainpower:()=>renderMainPower(),
  bitcoin:()=>renderBitcoin(bitcoinData),
  wallet:()=>renderWallet(),
  market:()=>renderMarket(),
  settings:()=>renderSettings()
};

function renderNavigation() {
  navigation.innerHTML=MENU.map(item=>`
    <button class="nav-link ${getPage()===item.id?"active":""}" data-page="${item.id}">
      <span class="nav-icon">${item.icon}</span>
      <span class="nav-label">${item.label}</span>
    </button>
  `).join("");
}

function render() {
  const page=getPage();
  const selected=MENU.find(item=>item.id===page)||MENU[0];
  title.textContent=selected.label;
  renderNavigation();
  content.innerHTML=(pages[page]||pages.overview)();
}

navigation.addEventListener("click",event=>{
  const button=event.target.closest("[data-page]");
  if(button) navigate(button.dataset.page);
});

content.addEventListener("click",event=>{
  const pageButton=event.target.closest("[data-page]");
  if(pageButton) {
    navigate(pageButton.dataset.page);
    return;
  }

  const button=event.target.closest("[data-action]");
  if(!button) return;

  const action=button.dataset.action;
  if(action==="start") {
    startMining();
    notify("Sessão local iniciada.","success");
  } else if(action==="stop") {
    stopMining();
    notify("Sessão local parada.","warning");
  } else if(action==="freeze") {
    freezeMining();
    notify(miningState.mode==="frozen"?"Sessão congelada.":"Sessão retomada.","success");
  }
  render();
});

window.addEventListener("welema:navigate",render);

async function refreshAPI() {
  try {
    const response=await fetch("/api/status",{cache:"no-store"});
    if(!response.ok) throw new Error("API indisponível");
    apiStatus=await response.json();
    apiStatus.api="ONLINE";
    apiOnline=true;
    lastSync=new Date();
    connection.textContent="API ONLINE";
    connection.style.color="var(--green)";
  } catch(error) {
    apiOnline=false;
    apiStatus.api="PENDENTE";
    connection.textContent="API LOCAL";
    connection.style.color="var(--amber)";
  }
  if(getPage()==="overview") render();
}

async function refreshBitcoin() {
  try {
    const response = await fetch("/api/bitcoin", {cache:"no-store"});
    if (!response.ok) throw new Error("API Bitcoin indisponível");
    bitcoinData = await response.json();
  } catch (error) {
    bitcoinData = {status:"API_UNAVAILABLE", error:error.message};
  }

  if (getPage() === "bitcoin") render();
}

function updateClock() {
  clock.textContent=new Date().toLocaleTimeString("pt-PT");
}

function updateInterface() {
  tickMining();
  updateClock();
  if(getPage()==="mining") render();
}

render();
updateClock();
refreshAPI();
refreshBitcoin();
setInterval(updateInterface,1000);
setInterval(refreshAPI,5000);
setInterval(refreshBitcoin,30000);

console.info(`${APP.name} ${APP.version} carregado.`);
initControlCenter();
initKeyboardShortcuts();
initAccessibility();
initSecurityAccess();
initPasswordVisibility();
initInterfaceObserver();
initPasswordLiveFeedback();
initCommandPalette();
initDialogAccessibility();


// GENESIS 10 — entrada e navegação principal
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initExperienceShell, { once: true });
} else {
  initExperienceShell();
}

// GENESIS 12 — page and authentication integration
const wm12Initialize = () => {
  initPageAdapter();
  initAuthUI();
};
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", wm12Initialize, { once: true });
} else {
  wm12Initialize();
}
