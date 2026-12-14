const STORAGE_KEY="welema-mining.ui.preferences.v1";

const defaults={
  density:"comfortable",
  chartRange:"24h",
  lastModule:"overview"
};

function readPreferences(){
  try{
    const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}");
    return {...defaults,...saved};
  }catch{
    return {...defaults};
  }
}

export function getUIPreferences(){
  return Object.freeze(readPreferences());
}

export function saveUIPreference(key,value){
  const allowed={
    density:["comfortable","compact"],
    chartRange:["1h","24h","7d","30d"],
    lastModule:["overview","mining","mainpower","bitcoin","wallet","market","settings"]
  };
  if(!allowed[key] || !allowed[key].includes(value)) return false;
  const next={...readPreferences(),[key]:value};
  try{
    localStorage.setItem(STORAGE_KEY,JSON.stringify(next));
    return true;
  }catch{
    return false;
  }
}

export function clearUIPreferences(){
  try{localStorage.removeItem(STORAGE_KEY);return true;}
  catch{return false;}
}
