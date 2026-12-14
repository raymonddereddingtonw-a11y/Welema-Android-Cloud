import {panel,infoRow} from "../ui.js";
import {APP} from "../config.js";
import {serviceBadge} from "../service-status.js";
import {subnav,dataTable} from "../components.js";

export function renderSettings() {
  return `${subnav([
    {label:"Visão geral",page:"overview"},
    {label:"Mining Center",page:"mining"},
    {label:"Main Power",page:"mainpower"}
  ])}
  <div class="page-grid">
    ${panel("CONFIGURAÇÃO GERAL",
      infoRow("Aplicação",APP.name)+
      infoRow("Versão",APP.version)+
      infoRow("Rede",APP.network)+
      infoRow("Algoritmo",APP.algorithm)+
      infoRow("Meta",APP.target),"span-6")}
    ${panel("ESTADO DE SEGURANÇA",
      infoRow("Autenticação",serviceBadge("PENDENTE"))+
      infoRow("Carteira",serviceBadge("PENDENTE"))+
      infoRow("Atualizações",serviceBadge("PENDENTE"))+
      infoRow("Interface",serviceBadge("ONLINE","running")),"span-6")}
    ${panel("MÓDULOS DO SISTEMA",
      dataTable(["MÓDULO","INTEGRAÇÃO"],[
        ["Interface Web","Disponível"],
        ["API local","Em funcionamento"],
        ["Mining Engine","Pendente"],
        ["Bitcoin Core","Pendente"],
        ["Wallet Core","Pendente"]
      ]),"span-12")}
    ${panel("ADAPTAÇÃO GLOBAL",
      `<p>Suporte visual para Android, tablets e computadores, com painéis reorganizados conforme a largura do ecrã.</p>`,"span-12")}
  </div>`;
}
