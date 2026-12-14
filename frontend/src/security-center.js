const securityMethods = [
  {
    id:"password",
    title:"Palavra-passe",
    description:"Autenticação por credencial validada pelo servidor.",
    status:"PENDENTE DE INTEGRAÇÃO",
    ready:false
  },
  {
    id:"passkey",
    title:"Biometria / Passkey",
    description:"Autenticação através do mecanismo seguro do dispositivo.",
    status:"NÃO CONFIGURADA",
    ready:false
  },
  {
    id:"face-2d",
    title:"Reconhecimento facial 2D",
    description:"Verificação facial através de câmara e serviço especializado.",
    status:"NÃO CONFIGURADO",
    ready:false
  },
  {
    id:"face-3d",
    title:"Reconhecimento facial 3D",
    description:"Verificação de profundidade, presença e compatibilidade do sensor.",
    status:"NÃO CONFIGURADO",
    ready:false
  }
];

export function getSecurityCenterStatus() {
  return {
    methods:securityMethods.map(item=>({...item})),
    authenticationEnabled:false,
    biometricEnabled:false,
    facialRecognitionEnabled:false
  };
}

export function renderSecurityCenter(container) {
  if(!container) return false;
  const status=getSecurityCenterStatus();
  container.replaceChildren();
  const heading=document.createElement("h2");
  heading.textContent="CENTRO DE SEGURANÇA";
  container.append(heading);
  status.methods.forEach(method=>{
    const card=document.createElement("article");
    card.className="wm-g10-security-method";
    const title=document.createElement("h3");
    title.textContent=method.title;
    const description=document.createElement("p");
    description.textContent=method.description;
    const state=document.createElement("span");
    state.textContent=method.status;
    card.append(title,description,state);
    container.append(card);
  });
  return true;
}
