export const WM12_PAGE_PROFILES = {
  overview:{
    title:"Visão geral",
    layout:"overview",
    grid:"three-column",
    sections:["identity","system-status","network-summary","activity"]
  },
  mining:{
    title:"Mining",
    layout:"operations",
    grid:"two-column",
    sections:["engine-status","mining-controls","performance","mining-charts"]
  },
  mainpower:{
    title:"Main Power",
    layout:"infrastructure",
    grid:"two-column",
    sections:["core-status","power-management","services","events"]
  },
  bitcoin:{
    title:"Bitcoin Core",
    layout:"blockchain",
    grid:"two-column",
    sections:["node-status","blockchain-data","synchronization","network"]
  },
  wallet:{
    title:"Wallet",
    layout:"finance",
    grid:"two-column",
    sections:["wallet-overview","balances","transactions","security"]
  },
  market:{
    title:"Market",
    layout:"analytics",
    grid:"two-column",
    sections:["market-overview","price-data","charts","indicators"]
  },
  settings:{
    title:"Definições",
    layout:"configuration",
    grid:"two-column",
    sections:["general","security","appearance","integrations"]
  }
};

export function getPageProfile(pageId){
  return WM12_PAGE_PROFILES[pageId] || null;
}
