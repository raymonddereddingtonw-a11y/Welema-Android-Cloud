import {metric,panel} from "../ui.js";
import {subnav} from "../components.js";
import {chartEmpty} from "../charts.js";

export function renderMarket() {
  return `${subnav([
    {label:"Visão geral",page:"overview"},
    {label:"Carteira",page:"wallet"},
    {label:"Bitcoin Core",page:"bitcoin"}
  ])}
  <div class="page-grid">
    ${metric("BTC / USD","SEM COTAÇÃO","Fonte não ligada")}
    ${metric("BTC / AOA","SEM COTAÇÃO","Fonte não ligada")}
    ${metric("VOLUME 24H","INDISPONÍVEL","Sem dados")}
    ${metric("VARIAÇÃO 24H","INDISPONÍVEL","Sem dados")}
    ${panel("GRÁFICO BTC / USD",
      chartEmpty("Aguardando fornecedor de cotações em tempo real."),"span-8")}
    ${panel("DADOS DE MERCADO",
      `<div class="info-row"><span>Fonte</span><strong>Não configurada</strong></div>
      <div class="info-row"><span>Intervalo pretendido</span><strong>Segundos</strong></div>
      <div class="info-row"><span>Última atualização</span><strong>Sem dados</strong></div>`,"span-4")}
    ${panel("GRÁFICO BTC / AOA",
      chartEmpty("A cotação em kwanzas será ligada a uma fonte compatível."),"span-12")}
  </div>`;
}
