import {metric,panel,infoRow} from "../ui.js";
import {APP} from "../config.js";
import {serviceBadge} from "../service-status.js";
import {subnav} from "../components.js";

export function renderOverview(status={}) {
  return `${subnav([
    {label:"Mining Center",page:"mining"},
    {label:"Main Power",page:"mainpower"},
    {label:"Bitcoin Core",page:"bitcoin"}
  ])}
  <div class="page-grid">
    ${metric("HASHRATE REAL","NÃO MEDIDO","Motor ainda não integrado")}
    ${metric("META DO PROJETO",APP.target,"Objetivo aspiracional")}
    ${metric("ALGORITMO",APP.algorithm,"SHA-256d")}
    ${metric("VERSÃO",APP.version,"WELEMA MINING")}
    ${panel("ESTADO DOS SERVIÇOS",
      infoRow("Interface",serviceBadge("ONLINE","running"))+
      infoRow("API",serviceBadge(status.api||"PENDENTE",status.api==="ONLINE"?"running":"frozen"))+
      infoRow("Motor",serviceBadge("PENDENTE"))+
      infoRow("Bitcoin Core",serviceBadge("PENDENTE")),"span-6")}
    ${panel("ACESSO RÁPIDO",
      `<div class="control-row">
        <button class="action-btn primary" data-page="mining">ABRIR MINING</button>
        <button class="action-btn" data-page="mainpower">MAIN POWER</button>
        <button class="action-btn" data-page="bitcoin">BITCOIN CORE</button>
      </div>`,"span-6")}
    ${panel("INTEGRIDADE DO ECOSSISTEMA",
      `<p>Os dados operacionais só serão apresentados como confirmados depois de ligados às respetivas fontes.</p>
      ${infoRow("Rede configurada","Bitcoin Mainnet")}
      ${infoRow("Prova de trabalho","Não iniciada")}
      ${infoRow("Dados de mercado","Aguardando fornecedor")}`,"span-12")}
  </div>`;
}
