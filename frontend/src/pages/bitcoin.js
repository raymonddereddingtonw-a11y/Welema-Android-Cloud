import {metric,panel,infoRow} from "../ui.js";
import {serviceBadge} from "../service-status.js";
import {subnav,dataTable} from "../components.js";
import {chartEmpty} from "../charts.js";

export function renderBitcoin() {
  const rows=[
    ["Rede","Bitcoin Mainnet","Configurada"],
    ["Bitcoin Core","Desconectado","RPC pendente"],
    ["Blockchain","Indisponível","Sem sincronização"],
    ["Mempool","Indisponível","Sem dados"],
    ["Peers","Não confirmados","Sem ligação"]
  ];

  return `${subnav([
    {label:"Mining Center",page:"mining"},
    {label:"Carteira",page:"wallet"},
    {label:"Mercado",page:"market"}
  ])}
  <div class="page-grid">
    ${metric("ESTADO DO NÓ",serviceBadge("OFFLINE","stopped"),"RPC não ligado")}
    ${metric("ALTURA","INDISPONÍVEL","Aguardando nó")}
    ${metric("PEERS","NÃO CONFIRMADOS","Sem ligação")}
    ${metric("MEMPOOL","INDISPONÍVEL","Sem dados")}
    ${panel("QUADRO DE REDE",
      dataTable(["COMPONENTE","ESTADO","DETALHE"],rows),"span-12")}
    ${panel("ATIVIDADE DA BLOCKCHAIN",
      chartEmpty("Aguardando dados reais do Bitcoin Core."),"span-8")}
    ${panel("INFORMAÇÃO DO NÓ",
      infoRow("Protocolo","Bitcoin Core")+
      infoRow("RPC","Pendente")+
      infoRow("Sincronização","Não iniciada"),"span-4")}
  </div>`;
}
