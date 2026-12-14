/*
 * WELEMA MINING — configuração pública do cliente de autenticação.
 * Preencher apenas com a URL do projeto e a chave publishable/anon.
 * Nunca colocar service_role, secret key ou palavra-passe neste ficheiro.
 */
export const WELEMA_AUTH_CONFIG = Object.freeze({
  provider:"supabase",
  projectUrl:"",
  publishableKey:"",
  passkeysEnabled:false,
  passwordEnabled:false,
  presentationMode:true
});

export function authConfigurationReady(){
  const config=WELEMA_AUTH_CONFIG;
  return Boolean(
    config.provider==="supabase" &&
    /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(config.projectUrl) &&
    config.publishableKey.length>20
  );
}
