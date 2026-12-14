export function renderSparkline(container, values, label = "Série de dados") {
  if (!container) return false;
  const data = Array.isArray(values)
    ? values.map(Number).filter(value => Number.isFinite(value))
    : [];

  container.replaceChildren();
  container.setAttribute("role", "img");
  container.setAttribute("aria-label", label);

  if (data.length < 2) {
    const note = document.createElement("p");
    note.className = "wm-cc-muted";
    note.textContent = "Dados insuficientes para gerar este gráfico.";
    container.append(note);
    return false;
  }

  const width = 600;
  const height = 150;
  const padding = 12;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((value, index) => {
    const x = padding + index * (width - padding * 2) / (data.length - 1);
    const y = height - padding - ((value - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  }).join(" ");

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "150");
  svg.setAttribute("preserveAspectRatio", "none");

  const line = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
  line.setAttribute("points", points);
  line.setAttribute("fill", "none");
  line.setAttribute("stroke", "#d6aa4b");
  line.setAttribute("stroke-width", "3");
  line.setAttribute("stroke-linecap", "round");
  line.setAttribute("stroke-linejoin", "round");

  svg.append(line);
  container.append(svg);
  return true;
}
