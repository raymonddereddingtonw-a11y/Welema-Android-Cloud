export function lineChart(points=[],label="Série temporal",unit="") {
  if(!Array.isArray(points) || points.length<2) {
    return `<div class="chart-empty">
      <span>◈</span>
      <strong>À espera de dados</strong>
      <small>${label}: o gráfico será atualizado quando a fonte estiver ligada.</small>
    </div>`;
  }

  const values=points.map(p=>Number(p.value)).filter(Number.isFinite);
  if(values.length<2) return `<div class="chart-empty">Dados insuficientes</div>`;

  const min=Math.min(...values),max=Math.max(...values);
  const range=max-min || 1;
  const coords=values.map((v,i)=>{
    const x=12+i*(376/(values.length-1));
    const y=112-((v-min)/range)*92;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");

  return `<div class="chart-wrap">
    <div class="chart-caption"><span>${label}</span><span>${unit}</span></div>
    <svg viewBox="0 0 400 130" role="img" aria-label="${label}">
      <path d="M12 112 H388" stroke="#27303b" fill="none"/>
      <polyline points="${coords}" fill="none" stroke="#ffc928"
        stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <div class="chart-caption"><span>Mínimo: ${min}</span><span>Máximo: ${max}</span></div>
  </div>`;
}

export function chartEmpty(label) {
  return `<div class="chart-empty">
    <span>⌁</span><strong>Fonte de dados não ligada</strong>
    <small>${label}</small>
  </div>`;
}
