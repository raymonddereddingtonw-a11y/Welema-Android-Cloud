import {WELEMA_AUTH_CONFIG,authConfigurationReady} from "./auth-config.js";
import {passwordSignIn,passkeySignIn,getCurrentSession} from "./auth-provider.js";

function makeInput(type,placeholder,autocomplete){
  const input=document.createElement("input");
  input.className="wm-g10-input";
  input.type=type;
  input.placeholder=placeholder;
  input.autocomplete=autocomplete;
  input.required=true;
  return input;
}

export function initAuthUI(){
  const screen=document.getElementById("wm-g10-security-screen");
  if(!screen || screen.dataset.wm12AuthReady==="true") return;
  screen.dataset.wm12AuthReady="true";

  const card=screen.querySelector(".wm-g10-card");
  const password=card?.querySelector('input[type="password"]');
  if(!card || !password) return;

  const configured=authConfigurationReady();
  const status=document.createElement("p");
  status.className="wm12-auth-status";
  status.setAttribute("role","status");
  status.setAttribute("aria-live","polite");
  status.textContent=configured
    ?"Serviço de autenticação configurado. Aguarda validação da sessão."
    :"Integração externa pendente: falta configurar o projeto Supabase.";
  password.disabled=!configured;
  password.placeholder=configured?"Introduz a tua palavra-passe":"A aguardar configuração segura";
  password.autocomplete="current-password";

  const email=makeInput("email","Email da conta","username");
  email.setAttribute("aria-label","Email da conta");
  const label=document.createElement("label");
  label.textContent="Email";
  card.insertBefore(label,password);
  card.insertBefore(email,password);

  const actions=document.createElement("div");
  actions.className="wm12-auth-actions";
  const login=document.createElement("button");
  login.type="button";
  login.className="wm11-action";
  login.textContent="ENTRAR COM PALAVRA-PASSE";
  login.disabled=!configured || !WELEMA_AUTH_CONFIG.passwordEnabled;

  const passkey=document.createElement("button");
  passkey.type="button";
  passkey.className="wm11-action wm11-action--secondary";
  passkey.textContent="ENTRAR COM BIOMETRIA / PASSKEY";
  passkey.disabled=!configured || !WELEMA_AUTH_CONFIG.passkeysEnabled;

  const setStatus=(message,error=false)=>{
    status.textContent=message;
    status.dataset.state=error?"error":"info";
  };

  const enterApplication=()=>{
    const demo=card.querySelector("button.wm-g10-button");
    if(demo) demo.click();
  };

  login.addEventListener("click",async()=>{
    login.disabled=true;
    setStatus("A validar credenciais com o serviço externo...");
    try{
      await passwordSignIn(email.value.trim(),password.value);
      setStatus("Sessão autenticada com sucesso.");
      enterApplication();
    }catch(error){
      setStatus(error.message||"Não foi possível autenticar.",true);
    }finally{
      login.disabled=false;
    }
  });

  passkey.addEventListener("click",async()=>{
    passkey.disabled=true;
    setStatus("A aguardar a confirmação do autenticador do dispositivo...");
    try{
      await passkeySignIn();
      setStatus("Passkey validada. Sessão autenticada.");
      enterApplication();
    }catch(error){
      setStatus(error.message||"A autenticação por passkey falhou.",true);
    }finally{
      passkey.disabled=false;
    }
  });

  actions.append(login,passkey);
  card.insertBefore(actions,status);
  card.append(status);

  const demo=card.querySelector("button.wm-g10-button");
  if(configured && demo){
    demo.hidden=true;
    getCurrentSession().then(session=>{
      if(session){
        setStatus("Sessão existente reconhecida.");
        enterApplication();
      }
    }).catch(error=>setStatus(error.message,true));
  }
}
