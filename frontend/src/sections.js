export const SECTIONS = {
  overview:[
    {label:"Mining Center",page:"mining"},
    {label:"Main Power",page:"mainpower"},
    {label:"Bitcoin Core",page:"bitcoin"}
  ],
  mining:[
    {label:"Visão geral",page:"overview"},
    {label:"Main Power",page:"mainpower"},
    {label:"Bitcoin Core",page:"bitcoin"}
  ],
  mainpower:[
    {label:"Mining Center",page:"mining"},
    {label:"Bitcoin Core",page:"bitcoin"},
    {label:"Definições",page:"settings"}
  ],
  bitcoin:[
    {label:"Mining Center",page:"mining"},
    {label:"Carteira",page:"wallet"},
    {label:"Mercado",page:"market"}
  ],
  wallet:[
    {label:"Bitcoin Core",page:"bitcoin"},
    {label:"Mercado",page:"market"},
    {label:"Segurança",page:"settings"}
  ],
  market:[
    {label:"Visão geral",page:"overview"},
    {label:"Carteira",page:"wallet"},
    {label:"Bitcoin Core",page:"bitcoin"}
  ],
  settings:[
    {label:"Visão geral",page:"overview"},
    {label:"Mining Center",page:"mining"},
    {label:"Main Power",page:"mainpower"}
  ]
};

export function getSections(page) {
  return SECTIONS[page] || SECTIONS.overview;
}
