export async function getAuthCapabilities(){
  const supported=Boolean(
    window.PublicKeyCredential &&
    navigator.credentials &&
    typeof navigator.credentials.get==="function"
  );
  let platformAuthenticator=false;
  let conditionalUI=false;

  if(supported){
    try{
      platformAuthenticator=
        await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    }catch{}
    try{
      conditionalUI=
        typeof PublicKeyCredential.isConditionalMediationAvailable==="function" &&
        await PublicKeyCredential.isConditionalMediationAvailable();
    }catch{}
  }

  return {
    webauthn:supported,
    platformAuthenticator,
    conditionalUI,
    facial2D:false,
    facial3D:false,
    note:"WebAuthn utiliza o autenticador do dispositivo; não identifica diretamente o tipo de sensor facial."
  };
}
