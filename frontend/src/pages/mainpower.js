import {metric,panel,infoRow} from "../ui.js";
import {serviceBadge} from "../service-status.js";
import {subnav,dataTable} from "../components.js";

export function renderMainPower() {
  const rows=[
    ["Mining Engine","Pendente","Motor por integrar"],
    ["Hash Laboratory","Pendente","Medições por integrar"],
    ["Bitcoin Core","Pendente","RPC não ligado"],
    ["Data Monitor","Pendente","Monitorização por integrar"],
    ["Update Manager","Pendente","Gestor não ligado"]
  ];

  return `${subnav([
    {label:"Mining Center",page:"mining"},
    {label:"Bitcoin Core",page:"bitcoin"},
    {label:"Definições",page:"settings"}
  ])}
  <div class="page-grid">
    ${metric("CONTROLADOR",serviceBadge("PENDENTE"),"Integração operacional")}
    ${metric("AGENDADOR",serviceBadge("PARADO","stopped"),"Sem tarefas ativas")}
    ${metric("GESTÃO DE RECURSOS",serviceBadge("PENDENTE"),"Aguardando motor")}
    ${metric("INTERFACE",serviceBadge("ONLINE","running"),"Painel disponível")}
    ${panel("REGISTO DOS SERVIÇOS",
      dataTable(["MÓDULO","ESTADO","INFORMAÇÃO"],rows),"span-12")}
    ${panel("CONTROLO CENTRAL",
      infoRow("Gestão de tarefas","Preparada")+
      infoRow("Orquestração","Por integrar")+
      infoRow("Monitorização","Interface disponível"),"span-6")}
    ${panel("GESTÃO DE RECURSOS",
      `<p>O controlador reunirá os dados dos motores, tarefas e serviços quando as integrações estiverem concluídas.</p>`,"span-6")}
  </div>`;
}
