const WM_G10_PAGES = [
  {id:"overview",name:"Visão geral",desc:"Apresentação e estado geral do ecossistema.",icon:"◈"},
  {id:"mining",name:"Mining",desc:"Operações, controlos e acompanhamento da mineração.",icon:"⌘"},
  {id:"mainpower",name:"Main Power",desc:"Gestão e supervisão do núcleo principal.",icon:"ϟ"},
  {id:"bitcoin",name:"Bitcoin Core",desc:"Estado da infraestrutura e ligação Bitcoin.",icon:"₿"},
  {id:"wallet",name:"Wallet",desc:"Área de carteiras e informações financeiras.",icon:"▣"},
  {id:"market",name:"Market",desc:"Mercado e dados disponíveis.",icon:"⌁"},
  {id:"settings",name:"Definições",desc:"Preferências e configuração da aplicação.",icon:"⚙"}
];

function wmG10Element(tag, className, text) {
  const el=document.createElement(tag);
  if(className) el.className=className;
  if(text!==undefined) el.textContent=text;
  return el;
}

function wmG10Brand() {
  const brand=wmG10Element("div","wm-g10-brand");
  brand.append(wmG10Element("div","wm-g10-brand-mark","W"));
  const words=wmG10Element("div");
  words.append(wmG10Element("div","wm-g10-brand-name","WELEMA MINING"));
  words.append(wmG10Element("div","wm-g10-brand-sub","BITCOIN COMPUTING ECOSYSTEM"));
  brand.append(words);
  return brand;
}

function wmG10SecurityScreen(onEnter) {
  const screen=wmG10Element("section","wm-g10-screen");
  screen.id="wm-g10-security-screen";
  const wrap=wmG10Element("div","wm-g10-wrap");
  wrap.append(wmG10Brand());
  wrap.append(wmG10Element("div","wm-g10-heading","Acesso ao ecossistema"));
  const lead=wmG10Element("p","wm-g10-lead");
  lead.textContent="Uma entrada centralizada para proteger e organizar o ambiente WELEMA MINING.";
  wrap.append(lead);

  const card=wmG10Element("div","wm-g10-card");
  card.append(wmG10Element("div","wm-g10-brand-sub","CENTRO DE SEGURANÇA"));
  card.append(wmG10Element("h2","", "Identificação e proteção"));
  const grid=wmG10Element("div","wm-g10-security-grid");

  const methods=[
    ["▣","Palavra-passe","Campo de acesso preparado. A validação segura depende do serviço de identidade.","AGUARDA INTEGRAÇÃO"],
    ["◉","Biometria","Preparação para autenticação do dispositivo através de passkeys/WebAuthn.","NÃO CONFIGURADA"],
    ["◎","Reconhecimento facial 2D / 3D","Interface preparada para futura ligação à câmara e a um motor de verificação facial.","NÃO CONFIGURADO"]
  ];
  methods.forEach(([icon,title,desc,state])=>{
    const item=wmG10Element("div","wm-g10-security-item");
    item.append(wmG10Element("div","wm-g10-security-icon",icon));
    item.append(wmG10Element("strong","",title));
    item.append(wmG10Element("small","",desc));
    item.append(wmG10Element("span","wm-g10-state",state));
    grid.append(item);
  });
  card.append(grid);
  card.append(wmG10Element("label","","Palavra-passe"));
  const password=document.createElement("input");
  password.className="wm-g10-input";
  password.type="password";
  password.autocomplete="current-password";
  password.placeholder="A autenticação ainda não está ligada ao servidor";
  password.disabled=true;
  password.setAttribute("aria-label","Palavra-passe — integração pendente");
  card.append(password);

  const actions=wmG10Element("div");
  const enter=wmG10Element("button","wm-g10-button","ENTRAR NO MODO DE APRESENTAÇÃO");
  enter.type="button";
  enter.addEventListener("click",onEnter);
  actions.append(enter);
  card.append(actions);

  const note=wmG10Element("p","wm-g10-note");
  note.textContent="Modo de apresentação: este botão abre a interface, mas não autentica nem protege uma conta. Palavra-passe, biometria e reconhecimento facial só serão ativados quando existir validação real ligada ao servidor.";
  card.append(note);
  wrap.append(card);
  wrap.append(wmG10Element("div","wm-g10-footer","WELEMA MINING • SECURITY FIRST • GENESIS 10"));
  screen.append(wrap);
  return screen;
}

function wmG10WelcomeScreen(onNavigate) {
  const screen=wmG10Element("section","wm-g10-screen");
  screen.id="wm-g10-welcome-screen";
  const wrap=wmG10Element("div","wm-g10-wrap");
  wrap.append(wmG10Brand());
  const heading=wmG10Element("h1","wm-g10-heading");
  heading.append(document.createTextNode("O seu centro de "));
  heading.append(wmG10Element("span","", "computação"));
  wrap.append(heading);
  wrap.append(wmG10Element("p","wm-g10-lead","Bem-vindo ao WELEMA MINING. Escolha uma área para continuar. Cada módulo tem o seu próprio espaço, ferramentas e comandos."));
  const menu=wmG10Element("div","wm-g10-menu");
  WM_G10_PAGES.forEach(page=>{
    const button=wmG10Element("button","wm-g10-nav");
    button.type="button";
    button.dataset.wmG10Page=page.id;
    button.append(wmG10Element("span","wm-g10-nav-icon",page.icon));
    button.append(wmG10Element("b","",page.name));
    button.append(wmG10Element("small","",page.desc));
    button.addEventListener("click",()=>onNavigate(page.id));
    menu.append(button);
  });
  wrap.append(menu);
  wrap.append(wmG10Element("div","wm-g10-footer","WELEMA MINING • MAIN MENU"));
  screen.append(wrap);
  return screen;
}

function wmG10Navigate(pageId) {
  const welcome=document.getElementById("wm-g10-welcome-screen");
  const targets=[...document.querySelectorAll("[data-page]")];
  const target=targets.find(el=>el.dataset.page===pageId && !el.closest(".wm-g10-screen"));
  if(target) target.click();
  if(welcome) welcome.remove();
}

function wmG10SeparateMiningCommands() {
  const pattern=/iniciar minera[cç][aã]o|parar minera[cç][aã]o|congelar|retomar minera[cç][aã]o/i;
  const scan=()=>{
    document.querySelectorAll("button,[role='button']").forEach(button=>{
      if(button.closest(".wm-g10-screen")) return;
      if(!pattern.test(button.textContent||"")) return;
      button.classList.add("wm-g10-mining-command");
      const miningArea=button.closest(
        '[data-page-content="mining"],[data-view="mining"],#mining,.page-mining,[data-page="mining"]'
      );
      if(miningArea) button.classList.remove("wm-g10-mining-command");
    });
  };
  scan();
  const observer=new MutationObserver(scan);
  observer.observe(document.body,{childList:true,subtree:true});
}

export function initExperienceShell() {
  if(document.getElementById("wm-g10-security-screen")) return;
  const openWelcome=()=>{
    const security=document.getElementById("wm-g10-security-screen");
    if(security) security.remove();
    if(!document.getElementById("wm-g10-welcome-screen")) {
      document.body.append(wmG10WelcomeScreen(wmG10Navigate));
    }
  };
  document.body.append(wmG10SecurityScreen(openWelcome));
  wmG10SeparateMiningCommands();
}
