export function formatNumber(value,digits=2) {
  const number=Number(value);
  if(!Number.isFinite(number)) return "INDISPONÍVEL";
  return new Intl.NumberFormat("pt-PT",{
    maximumFractionDigits:digits
  }).format(number);
}

export function formatDate(value) {
  const date=new Date(value);
  if(Number.isNaN(date.getTime())) return "Sem data";
  return date.toLocaleString("pt-PT");
}

export function escapeText(value) {
  return String(value??"").replace(/[&<>"']/g,char=>({
    "&":"&amp;","<":"&lt;",">":"&gt;",
    '"':"&quot;","'":"&#39;"
  })[char]);
}

export function shortAddress(value) {
  const text=String(value??"");
  if(text.length<18) return text || "Não configurado";
  return text.slice(0,9)+"..."+text.slice(-6);
}
