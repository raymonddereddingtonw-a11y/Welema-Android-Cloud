import {metric,panel,infoRow} from "../ui.js";
import {serviceBadge} from "../service-status.js";
import {subnav,dataTable} from "../components.js";

export function renderWallet() {
  return `${subnav([
    {label:"Bitcoin Core",page:"bitcoin"},
    {label:"Mercado",page:"market"},
    {label:"Segurança",page:"settings"}
  ])}
  <div class="page-grid">
    ${metric("SALDO BTC","INDISPONÍVEL","Carteira não conectada")}
    ${metric("SALDO CONFIRMADO","INDISPONÍVEL","Sem consulta à blockchain")}
    ${metric("TRANSAÇÕES","0","Nenhum histórico carregado")}
    ${metric("SEGURANÇA",serviceBadge("PENDENTE"),"Módulo por integrar")}
    ${panel("DADOS DA CARTEIRA",
      infoRow("Endereço","Não configurado")+
      infoRow("Rede","Bitcoin Mainnet")+
      infoRow("Assinatura","Não ativada")+
      infoRow("Transferências",serviceBadge("PARADAS","stopped")),"span-6")}
    ${panel("SEGURANÇA DOS ATIVOS",
      `<p>A gestão de chaves, endereços e assinaturas será ligada ao módulo de carteira.</p>`,"span-6")}
    ${panel("HISTÓRICO DE TRANSAÇÕES",
      dataTable(["DATA","TIPO","VALOR","ESTADO"],[
        ["—","—","—","Sem transações"]
      ]),"span-12")}
  </div>`;
}
