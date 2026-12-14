import {createClient} from "https://esm.sh/@supabase/supabase-js@2.105.0";
import {WELEMA_AUTH_CONFIG,authConfigurationReady} from "./auth-config.js";

let clientPromise=null;

export async function getAuthClient(){
  if(!authConfigurationReady()){
    throw new Error("Configuração Supabase ainda não preenchida.");
  }
  if(!clientPromise){
    clientPromise=Promise.resolve(createClient(
      WELEMA_AUTH_CONFIG.projectUrl,
      WELEMA_AUTH_CONFIG.publishableKey,
      {
        auth:{
          persistSession:true,
          autoRefreshToken:true,
          detectSessionInUrl:true,
          experimental:{passkey:true}
        }
      }
    ));
  }
  return clientPromise;
}

export async function passwordSignIn(email,password){
  if(!WELEMA_AUTH_CONFIG.passwordEnabled){
    throw new Error("Autenticação por palavra-passe ainda não ativada na configuração.");
  }
  if(!email || !password) throw new Error("Preenche o email e a palavra-passe.");
  const client=await getAuthClient();
  const {data,error}=await client.auth.signInWithPassword({email,password});
  if(error) throw error;
  if(!data.session) throw new Error("O servidor não devolveu uma sessão válida.");
  return data;
}

export async function passkeySignIn(){
  if(!WELEMA_AUTH_CONFIG.passkeysEnabled){
    throw new Error("Passkeys ainda não ativadas no projeto Supabase.");
  }
  if(!window.PublicKeyCredential || !navigator.credentials){
    throw new Error("Este navegador não disponibiliza WebAuthn.");
  }
  const client=await getAuthClient();
  const {data,error}=await client.auth.signInWithPasskey();
  if(error) throw error;
  if(!data.session) throw new Error("A autenticação por passkey não criou uma sessão.");
  return data;
}

export async function getCurrentSession(){
  const client=await getAuthClient();
  const {data,error}=await client.auth.getSession();
  if(error) throw error;
  return data.session;
}

export async function signOut(){
  const client=await getAuthClient();
  const {error}=await client.auth.signOut();
  if(error) throw error;
  return true;
}
