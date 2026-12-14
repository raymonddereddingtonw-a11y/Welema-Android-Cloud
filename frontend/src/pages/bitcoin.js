import {metric,panel,infoRow} from "../ui.js";
import {serviceBadge} from "../service-status.js";
import {subnav,dataTable} from "../components.js";

export function renderBitcoin(result) {
  const connected = result?.status === "CONNECTED";
  const data = result?.data || {};
  const height = data.height;
  const mempool = data.mempool || {};
  const fees = data.fees || {};
  const difficulty = data.difficulty || {};

  const number = value =>
    typeof value === "number"
      ? value.toLocaleString("pt-PT")
      : "A aguardar";

  const rows = [
    ["Bitcoin Mainnet", connected ? "ONLINE" : "PENDENTE", "API pública"],
    ["Blockchain", height != null ? "CONECTADA" : "PENDENTE", height != null ? number(height) : "Sem dados"],
    ["Mempool", mempool.count != null ? "ONLINE" : "PENDENTE", mempool.count != null ? number(mempool.count) + " transações" : "Sem dados"],
    ["Taxas", fees.fastestFee != null ? "DISPONÍVEIS" : "PENDENTE", fees.fastestFee != null ? number(fees.fastestFee) + " sat/vB (rápida)" : "Sem dados"],
    ["Dificuldade", difficulty.difficultyChange != null ? "DISPONÍVEL" : "PENDENTE", difficulty.difficultyChange != null ? Number(difficulty.difficultyChange).toFixed(2) + "%" : "Sem dados"]
  ];

  return `${subnav([
    {label:"Mining Center",page:"mining"},
    {label:"Carteira",page:"wallet"},
    {label:"Mercado",page:"market"}
  ])}
  <div class="page-grid">
    ${metric("ESTADO DA REDE",serviceBadge(connected?"ONLINE":"OFFLINE",connected?"running":"stopped"),connected?"API Bitcoin ligada":"Aguardando ligação")}
    ${metric("ALTURA",height != null ? number(height) : "INDISPONÍVEL","Blockchain Mainnet")}
    ${metric("MEMPOOL",mempool.count != null ? number(mempool.count) : "INDISPONÍVEL","Transações pendentes")}
    ${metric("TAXA RÁPIDA",fees.fastestFee != null ? number(fees.fastestFee)+" sat/vB" : "INDISPONÍVEL","Taxa recomendada")}
    ${panel("DADOS REAIS DA REDE",dataTable(["COMPONENTE","ESTADO","DETALHE"],rows),"span-12")}
    ${panel("TAXAS DE TRANSAÇÃO",
      infoRow("Rápida",fees.fastestFee != null ? fees.fastestFee+" sat/vB" : "—")+
      infoRow("30 minutos",fees.halfHourFee != null ? fees.halfHourFee+" sat/vB" : "—")+
      infoRow("1 hora",fees.hourFee != null ? fees.hourFee+" sat/vB" : "—")+
      infoRow("Económica",fees.economyFee != null ? fees.economyFee+" sat/vB" : "—"),"span-6")}
    ${panel("AJUSTE DE DIFICULDADE",
      infoRow("Variação prevista",difficulty.difficultyChange != null ? Number(difficulty.difficultyChange).toFixed(2)+"%" : "—")+
      infoRow("Progresso",difficulty.progressPercent != null ? Number(difficulty.progressPercent).toFixed(2)+"%" : "—")+
      infoRow("Blocos restantes",difficulty.remainingBlocks != null ? number(difficulty.remainingBlocks) : "—"),"span-6")}
    ${panel("MINERAÇÃO",
      infoRow("Algoritmo","SHA-256d")+
      infoRow("Hashrate","NÃO MEDIDO")+
      infoRow("Meta do projeto","3 EH/s"),"span-12")}
  </div>`;
}
