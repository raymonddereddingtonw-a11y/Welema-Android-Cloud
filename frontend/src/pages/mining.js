import {metric,panel,infoRow} from "../ui.js";
import {miningState,formatDuration} from "../state.js";
import {serviceBadge} from "../service-status.js";
import {subnav} from "../components.js";
import {chartEmpty} from "../charts.js";

export function renderMining() {
  const s=miningState;
  const mode=s.mode==="running"?"running":s.mode==="frozen"?"frozen":"stopped";
  const label=s.mode==="running"?"EM EXECUÇÃO":s.mode==="frozen"?"CONGELADO":"PARADO";
  const freezeLabel=s.mode==="frozen"?"▶ RETOMAR":"Ⅱ CONGELAR";

  return `${subnav([
    {label:"Visão geral",page:"overview"},
    {label:"Main Power",page:"mainpower"},
    {label:"Bitcoin Core",page:"bitcoin"}
  ])}
  <div class="page-grid">
    ${metric("ESTADO DA SESSÃO",serviceBadge(label,mode),"Controlo local")}
    ${metric("TEMPO DE EXECUÇÃO",formatDuration(s.elapsed),"Atualizado por segundo")}
    ${metric("CICLOS LOCAIS",s.demoCycles.toLocaleString("pt-PT"),"Contador demonstrativo")}
    ${metric("HASHRATE REAL","NÃO MEDIDO","Motor real ainda não ligado")}
    ${panel("COMANDOS DE OPERAÇÃO",`
      <p>Controlos da sessão computacional.</p>
      <div class="control-row">
        <button class="action-btn primary" data-action="start" ${s.mode==="running"?"disabled":""}>▶ INICIAR MINERAÇÃO</button>
        <button class="action-btn danger" data-action="stop">■ PARAR MINERAÇÃO</button>
        <button class="action-btn" data-action="freeze" ${s.mode==="stopped"?"disabled":""}>${freezeLabel}</button>
      </div>
      ${infoRow("Estado atual",label)}
      ${infoRow("Rede","Bitcoin Mainnet")}
      ${infoRow("Algoritmo","SHA-256d")}
    `,"span-8")}
    ${panel("ESTATÍSTICAS",
      infoRow("Shares aceites","Não disponíveis")+
      infoRow("Blocos encontrados","Não disponíveis")+
      infoRow("Recompensas BTC","Não disponíveis")+
      infoRow("Motor real","Por integrar"),"span-4")}
    ${panel("GRÁFICO DE HASHRATE",
      chartEmpty("O gráfico receberá dados do motor real quando estiver integrado."),"span-12")}
    ${panel("ESTADO DA PROVA DE TRABALHO",
      `<p>Os ciclos locais são demonstrativos. Não representam hashes Bitcoin, shares aceites ou blocos encontrados.</p>`,"span-12")}
  </div>`;
}
